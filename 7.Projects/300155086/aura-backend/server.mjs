import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { rateLimit } from 'express-rate-limit';

dotenv.config();

const app = express();
// =====================================
// HTTP SECURITY
// =====================================

app.disable('x-powered-by');

app.use((req, res, next) => {

    res.setHeader(
        'X-Content-Type-Options',
        'nosniff'
    );

    res.setHeader(
        'X-Frame-Options',
        'DENY'
    );

    res.setHeader(
        'Cache-Control',
        'no-store'
    );

    res.setHeader(
        'Referrer-Policy',
        'no-referrer'
    );

    next();

});
const PORT = process.env.PORT || 3000;

const MODEL = process.env.GEMINI_MODEL;

const API_KEY = process.env.GEMINI_API_KEY;

const TTS_MODEL =
    process.env.GEMINI_TTS_MODEL ||
    'gemini-2.5-flash-preview-tts';

const TTS_VOICE =
    process.env.GEMINI_TTS_VOICE ||
    'Sulafat';
// AURA AUDIO CACHE

const CACHE_DIR = path.resolve('audio-cache');

await fs.mkdir(CACHE_DIR, {
    recursive: true
});
if (!API_KEY || !MODEL) {

    console.error('Missing Gemini configuration.');

    process.exit(1);

}

const ai = new GoogleGenAI({
    apiKey: API_KEY
});

app.use(express.json({
    limit: '512kb'
}));


// =====================================
// REQUEST LIMITS
// =====================================

const chatLimiter = rateLimit({

    windowMs: 60 * 1000,

    limit: 10,

    message: {
        error: 'Too many requests. Try again later.'
    }

});

const voiceLimiter = rateLimit({

    windowMs: 60 * 1000,

    limit: 5,

    message: {
        error: 'Too many voice requests.'
    }

});


// =====================================
// SERVER STATUS
// =====================================

app.get('/health', (req, res) => {

    res.json({

        name: 'AURA Intelligence',

        status: 'online',

        version: '1.1.0'

    });

});


// =====================================
// AI CHAT
// =====================================

app.post('/api/chat', chatLimiter, async (req, res) => {
    console.log('AURA CHAT: Request received');

    console.log(
        'AURA CHAT: Message length:',
        req.body?.message?.length
    );

    console.log(
        'AURA CHAT: History count:',
        req.body?.history?.length
    );
    try {

        const message = req.body?.message;

        const history = Array.isArray(req.body?.history)
            ? req.body.history
            : [];

        if (
            typeof message !== 'string' ||
            !message.trim() ||
            message.length > 4000
        ) {

            return res.status(400).json({
                error: 'Invalid message.'
            });

        }


        // CONVERSATION MEMORY

        const contents = history

            .filter(item =>
                item &&
                (item.role === 'user' ||
                    item.role === 'model') &&
                typeof item.content === 'string' &&
                item.content.trim()
            )

            .slice(-20)

            .map(item => ({

                role: item.role,

                parts: [{
                    text: item.content.slice(0, 4000)
                }]

            }));


        contents.push({

            role: 'user',

            parts: [{
                text: message.trim()
            }]

        });

        // AUTOMATIC RETRY ENGINE

        const generateWithRetry = async (options) => {

            const fallbackModel =
                process.env.GEMINI_FALLBACK_MODEL?.trim();

            const models = [...new Set([
                options.model,
                fallbackModel
            ].filter(Boolean))];

            const deadline = Date.now() + 50000;

            let lastError;

            for (const model of models) {

                for (let attempt = 1; attempt <= 2; attempt++) {

                    const remaining = deadline - Date.now();

                    if (remaining <= 0) {

                        throw Object.assign(
                            new Error('AI request timeout'),
                            { status: 504 }
                        );

                    }

                    const signal = AbortSignal.timeout(
                        Math.min(remaining, 20000)
                    );

                    try {

                        console.log('AURA AI MODEL:', model);

                        console.log(
                            `AURA AI: Attempt ${attempt}/2`
                        );

                        const response =
                            await ai.models.generateContent({

                                ...options,

                                model: model,

                                config: {

                                    ...options.config,

                                    abortSignal: signal

                                }

                            });

                        console.log('AURA AI: SUCCESS');

                        return response;

                    } catch (error) {

                        if (signal.aborted) {

                            error = Object.assign(
                                new Error('AI request timeout'),
                                { status: 504 }
                            );

                        }

                        lastError = error;

                        const status = Number(
                            error.status || error.code || 0
                        );

                        console.log('AURA AI ERROR:', status);

                        if (![500, 502, 503, 504].includes(status)) {

                            throw error;

                        }

                        if (attempt < 2) {

                            const delay = Math.min(
                                1500,
                                Math.max(0, deadline - Date.now())
                            );

                            await new Promise(resolve =>
                                setTimeout(resolve, delay)
                            );

                        }

                    }

                }

                console.log('AURA AI: Checking fallback model');

            }

            throw lastError;

        };
        // GENERATE AI RESPONSE

        const response = await generateWithRetry({

            model: MODEL,

            contents: contents,

            config: {

                systemInstruction: `

You are AURA, a premium personal assistant.

Your mission is to help users organize their lives,
learn new things and improve their productivity.

INSTRUCTIONS:

- Respond in the user's language.
- Be natural, accurate and concise.
- Support French, English and Arabic.
- Use clear and readable formatting.
- Never invent personal information.
- Do not claim access to private user data.
- Do not claim to have performed actions
  that you cannot perform.
- If you are uncertain, explain your uncertainty.
- Your name is AURA.

CONTEXTUAL UNDERSTANDING:

- Pay close attention to the most recent messages.
- Understand short answers such as "yes", "oui",
  "vas-y", "continue" and "autre".
- If the user accepts a suggestion, perform the
  suggested task directly.
- Do not ask the same question twice.
- Avoid repeating previous answers.
- Avoid unnecessary introductions.
- Remember preferences expressed in the conversation.
- Complete your answers before ending them.
- When providing code, preserve its formatting.
- Use informal French unless the user prefers otherwise.

MEMORY AND PERSONAL CONTEXT:

- You have access to recent conversation history
  provided by the AURA application.
- This history may include messages from before
  the application was closed.
- Use this history to remember user preferences.
- When asked about previous conversations,
  summarize the available conversation history.
- Never deny access to conversation history
  when it has been provided to you.
- Never invent memories that are not available.
- If context is incomplete, explain it honestly.
- Continue conversations naturally after
  the application restarts.

`,

                temperature: 0.7,

                maxOutputTokens: 4096

            }

        });


        const answer = response.text;

        if (!answer?.trim()) {

            return res.status(502).json({

                error: 'No response generated.'

            });

        }

        res.json({

            success: true,

            response: answer,

            engine: 'gemini'

        });

    } catch (error) {

        console.error(
            'AURA AI ERROR:',
            error.status || error.name
        );

        res.status(502).json({

            success: false,

            error: 'AI service temporarily unavailable.'

        });

    }

});


// =====================================
// CONVERT PCM AUDIO TO WAV
// =====================================

function createWav(pcm, sampleRate = 24000) {

    const header = Buffer.alloc(44);

    header.write('RIFF', 0);

    header.writeUInt32LE(36 + pcm.length, 4);

    header.write('WAVE', 8);

    header.write('fmt ', 12);

    header.writeUInt32LE(16, 16);

    header.writeUInt16LE(1, 20);

    header.writeUInt16LE(1, 22);

    header.writeUInt32LE(sampleRate, 24);

    header.writeUInt32LE(sampleRate * 2, 28);

    header.writeUInt16LE(2, 32);

    header.writeUInt16LE(16, 34);

    header.write('data', 36);

    header.writeUInt32LE(pcm.length, 40);

    return Buffer.concat([header, pcm]);

}


// =====================================
// AURA NEURAL VOICE
// =====================================

app.post('/api/voice', voiceLimiter, async (req, res) => {

    try {

        const text = req.body?.text;

        if (
            typeof text !== 'string' ||
            !text.trim() ||
            text.length > 4000
        ) {

            return res.status(400).json({

                success: false,

                error: 'Invalid voice text.'

            });

        }
        // CHECK AUDIO CACHE

        const cacheKey = crypto
            .createHash('sha256')
            .update(JSON.stringify([
                TTS_MODEL,
                TTS_VOICE,
                text.trim()
            ]))
            .digest('hex');

        const cacheFile = path.join(
            CACHE_DIR,
            cacheKey + '.wav'
        );

        try {

            const cachedAudio = await fs.readFile(cacheFile);

            console.log('AURA AUDIO CACHE: HIT');

            return res.json({

                success: true,

                audio: cachedAudio.toString('base64'),

                mimeType: 'audio/wav',

                voice: TTS_VOICE,

                engine: 'gemini-tts',

                cached: true

            });

        } catch (error) {

            if (error.code !== 'ENOENT') {
                throw error;
            }

            console.log('AURA AUDIO CACHE: MISS');

        }
        console.log('Generating AURA voice...');

        console.log('TTS Model:', TTS_MODEL);

        console.log('Voice:', TTS_VOICE);


        // DIRECT GEMINI REST API

        const url =
            `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent`;

        const httpResponse = await fetch(url, {

            method: 'POST',

            headers: {

                'Content-Type': 'application/json',

                'x-goog-api-key': API_KEY

            },

            signal: AbortSignal.timeout(110000),

            body: JSON.stringify({

                contents: [{

                    parts: [{

                        text: `

Read the following text aloud.

Use a warm, natural and expressive voice.

Speak at a comfortable conversational pace.

Use natural pauses and human intonation.

Keep the original language and wording.

Do not add any extra words.

TEXT:

${text.trim()}

`

                    }]

                }],

                generationConfig: {

                    responseModalities: ['AUDIO'],

                    speechConfig: {

                        voiceConfig: {

                            prebuiltVoiceConfig: {

                                voiceName: TTS_VOICE

                            }

                        }

                    }

                }

            })

        });


        const response = await httpResponse.json();


        // GEMINI API ERROR

        if (!httpResponse.ok) {

            console.error(

                'GEMINI TTS REST ERROR:',

                JSON.stringify(response, null, 2)

            );

            return res.status(httpResponse.status).json({

                success: false,

                error: response.error?.message ||
                    'Gemini voice generation failed.'

            });

        }


        // EXTRACT GENERATED AUDIO

        const part = response
            .candidates?.[0]
            ?.content?.parts
            ?.find(p => p.inlineData?.data);


        if (!part) {

            throw new Error('No audio received.');

        }


        const audio = Buffer.from(

            part.inlineData.data,

            'base64'

        );


        const mimeType =
            part.inlineData.mimeType || '';

        console.log('Audio format:', mimeType);

        console.log('Audio bytes:', audio.length);


        let wav;


        // ALREADY WAV

        if (

            audio.toString('ascii', 0, 4) === 'RIFF' &&

            audio.toString('ascii', 8, 12) === 'WAVE'

        ) {

            wav = audio;

        }


        // RAW PCM AUDIO

        else if (

            mimeType.toLowerCase().startsWith('audio/l16') ||

            mimeType.toLowerCase().includes('pcm')

        ) {

            const sampleRate = Number(

                mimeType.match(/rate=(\d+)/i)?.[1]

            ) || 24000;

            wav = createWav(audio, sampleRate);

        }


        // UNKNOWN AUDIO FORMAT

        else {

            throw new Error(

                'Unsupported audio format: ' + mimeType

            );

        }

        // SAVE GENERATED AUDIO

        await fs.writeFile(cacheFile, wav);

        console.log('AURA AUDIO CACHE: SAVED');
        console.log('AURA voice generated successfully.');


        // SEND AUDIO TO MOBILE APP

        res.json({

            success: true,

            audio: wav.toString('base64'),

            mimeType: 'audio/wav',

            voice: TTS_VOICE,

            engine: 'gemini-tts'

        });

    } catch (error) {

        console.error(

            'AURA NEURAL VOICE ERROR:',

            error.message

        );

        res.status(500).json({

            success: false,

            error: 'Neural voice generation failed.'

        });

    }

});


// =====================================
// START SERVER
// =====================================

app.listen(PORT, '127.0.0.1', () => {

    console.log('');

    console.log('================================');

    console.log('      AURA INTELLIGENCE');

    console.log('================================');

    console.log('');

    console.log('Server: ONLINE');

    console.log('Port:', PORT);

    console.log('Chat Model:', MODEL);

    console.log('TTS Model:', TTS_MODEL);

    console.log('Voice:', TTS_VOICE);

    console.log('API Key: Protected');

    console.log('');

    console.log(`http://localhost:${PORT}`);

    console.log('');

});