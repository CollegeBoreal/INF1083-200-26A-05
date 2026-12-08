import {
    Injectable,
    signal,
    inject,
    NgZone
} from '@angular/core';

import {
    Http,
    WebView
} from '@nativescript/core';
import { VoiceService } from './voice.service';
declare const android: any;

interface NeuralVoiceResponse {
    success: boolean;
    audio: string;
    mimeType: string;
}

@Injectable({
    providedIn: 'root'
})
export class NeuralVoiceService {

    private zone = inject(NgZone);
private localVoice = inject(VoiceService);
    private apiUrl =
        'http://10.0.2.2:3000/api/voice';

    private view: WebView | null = null;

    private requestId = 0;

    private timer: any = null;

    loading = signal(false);

    speaking = signal(false);

    speakingId = signal('');

    completedId = signal('');
engine = signal<'gemini' | 'android'>('gemini');

forceLocalVoice = false;
    error = signal('');

    // CONNECT SPHERE

    attach(view: WebView): void {

        this.view = view;

        if (view.android) {

            view.android.getSettings()
                .setJavaScriptEnabled(true);

            view.android.getSettings()
                .setMediaPlaybackRequiresUserGesture(false);

        }

    }

    // EXECUTE JAVASCRIPT

    private execute(script: string): void {

        this.view?.android?.evaluateJavascript(
            script,
            null
        );

    }

    // GENERATE AND PLAY VOICE

    async speak(
        content: string,
        id: string
    ): Promise<void> {

        if (this.speakingId() === id) {
            this.stop();
            return;
        }

        this.stop();

        if (!this.view?.android) {
            this.error.set('Sphere unavailable');
            return;
        }

        const request = this.requestId;

        this.completedId.set('');
        this.speakingId.set(id);
        this.loading.set(true);
        this.error.set('');
this.engine.set('gemini');

if (this.forceLocalVoice) {

    await this.useLocalVoice(
        content,
        id,
        request
    );

    return;

}
        try {

            const text = content
                .replace(/```[\s\S]*?```/g, '')
                .replace(/[*#_`]/g, '')
                .trim();

            if (!text) {
                throw new Error('No text to read');
            }

            if (text.length > 4000) {
                throw new Error('Response too long');
            }

            const response = await Http.request({

                url: this.apiUrl,

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                content: JSON.stringify({
                    text: text
                }),

                timeout: 120000

            });

            if (request !== this.requestId) return;

            if (response.statusCode !== 200) {
                throw new Error(
                    'Voice HTTP ' + response.statusCode
                );
            }

            const data = response.content.toJSON() as NeuralVoiceResponse;
            if (!data.success || !data.audio) {
                throw new Error('No audio received');
            }

            this.execute(
                'window.auraPrepareAudio();'
            );

            const chunkSize = 48000;

            for (
                let i = 0;
                i < data.audio.length;
                i += chunkSize
            ) {

                const chunk = data.audio.slice(
                    i,
                    i + chunkSize
                );

                this.execute(
                    `window.auraAppendAudio(
                        ${JSON.stringify(chunk)}
                    );`
                );

            }

            this.execute(
                'window.auraPlayAudio();'
            );

            this.monitor(request);

        } catch (error) {

    if (request !== this.requestId) return;

    console.log(
        'Gemini voice unavailable. Switching to Android:',
        error
    );

    this.execute(
        'window.auraStopAudio && window.auraStopAudio();'
    );

    await this.useLocalVoice(
        content,
        id,
        request
    );

}

    }
// ANDROID VOICE FALLBACK

private async useLocalVoice(
    content: string,
    id: string,
    request: number
): Promise<void> {

    if (request !== this.requestId) return;

    this.engine.set('android');

    this.error.set('');

    this.loading.set(false);

    this.speaking.set(true);

    this.speakingId.set(id);

    try {

        const success = await this.localVoice.speak(
            content,
            id,
            'fr-CA'
        );

        if (request !== this.requestId) return;

        this.stop();

        if (success) {

            this.completedId.set(id);

        } else {

            this.error.set(
                this.localVoice.error() ||
                'Android voice unavailable'
            );

        }

    } catch (error) {

        if (request !== this.requestId) return;

        this.stop();

        this.error.set(String(error));

    }

}
    // MONITOR AUDIO PLAYBACK

    private monitor(request: number): void {

        const view = this.view?.android;

        if (!view) {
            this.stop();
            return;
        }

        const start = Date.now();

        this.timer = setInterval(() => {

            if (request !== this.requestId) return;

            view.evaluateJavascript(

                'window.auraAudioState || "unavailable"',

                new android.webkit.ValueCallback({

                    onReceiveValue: (value: any) => {

                        this.zone.run(() => {

                            if (
                                request !== this.requestId
                            ) return;

                            const state = String(value)
                                .replace(/"/g, '');

                            if (state === 'playing') {

                                this.loading.set(false);
                                this.speaking.set(true);

                            }

                           if (state === 'ended') {

    const finishedId = this.speakingId();

    this.stop();

    this.completedId.set(finishedId);

}

                            if (
                                state === 'error' ||
                                state === 'unavailable' ||
                                (
                                    this.loading() &&
                                    Date.now() - start > 20000
                                )
                            ) {

                                this.stop();

                                this.error.set(
                                    'Audio playback failed'
                                );

                            }

                        });

                    }

                })

            );

        }, 200);

    }

    // STOP VOICE

    stop(): void {

        this.requestId++;
this.localVoice.stop();
        if (this.timer) {

            clearInterval(this.timer);

            this.timer = null;

        }

        this.execute(
            'window.auraStopAudio && window.auraStopAudio();'
        );

        this.loading.set(false);
        this.speaking.set(false);
        this.speakingId.set('');

    }

}