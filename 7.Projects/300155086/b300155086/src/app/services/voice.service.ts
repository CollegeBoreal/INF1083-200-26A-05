import { Injectable, signal, NgZone, inject } from '@angular/core';

import {
    Application,
    isAndroid
} from '@nativescript/core';

declare const android: any;
declare const java: any;

@Injectable({
    providedIn: 'root'
})
export class VoiceService {

    private zone = inject(NgZone);

    private tts: any = null;

    private listener: any = null;

    private initialization: Promise<boolean> | null = null;

    private session = 0;

    private utteranceId = '';

    private timer: any = null;

    private resolveSpeech:
        ((success: boolean) => void) | null = null;

    ready = signal(false);

    speaking = signal(false);

    speakingId = signal('');

    completedId = signal('');

    error = signal('');

    // INITIALIZE ANDROID VOICE

    initialize(): Promise<boolean> {

        if (!isAndroid) {
            return Promise.resolve(false);
        }

        if (this.ready()) {
            return Promise.resolve(true);
        }

        if (this.initialization) {
            return this.initialization;
        }

        this.initialization = new Promise<boolean>(resolve => {

            try {

                this.tts = new android.speech.tts.TextToSpeech(

                    Application.android.context,

                    new android.speech.tts.TextToSpeech.OnInitListener({

                        onInit: (status: number) => {

                            this.zone.run(() => {

                                if (
                                    status !==
                                    android.speech.tts.TextToSpeech.SUCCESS
                                ) {
                                    resolve(false);
                                    return;
                                }

                                try {

                                    const Listener =
                                        android.speech.tts
                                        .UtteranceProgressListener.extend({

                                            onStart: (id: string) => {

                                                this.zone.run(() => {

                                                    if (id === this.utteranceId) {
                                                        this.speaking.set(true);
                                                    }

                                                });

                                            },

                                            onDone: (id: string) => {

                                                this.zone.run(() => {

                                                    if (id === this.utteranceId) {
                                                        this.finish(true);
                                                    }

                                                });

                                            },

                                            onError: (id: string) => {

                                                this.zone.run(() => {

                                                    if (id === this.utteranceId) {
                                                        this.error.set(
                                                            'Android voice failed'
                                                        );
                                                        this.finish(false);
                                                    }

                                                });

                                            },

                                            onStop: (id: string) => {

                                                this.zone.run(() => {

                                                    if (id === this.utteranceId) {
                                                        this.finish(false);
                                                    }

                                                });

                                            }

                                        });

                                    this.listener = new Listener();

                                    const result =
                                        this.tts.setOnUtteranceProgressListener(
                                            this.listener
                                        );

                                    if (result !== 0) {
                                        resolve(false);
                                        return;
                                    }

                                    this.tts.setSpeechRate(1.0);

                                    this.tts.setPitch(1.0);

                                    this.ready.set(true);

                                    resolve(true);

                                } catch (error) {

                                    this.error.set(String(error));

                                    resolve(false);

                                }

                            });

                        }

                    })

                );

            } catch (error) {

                this.error.set(String(error));

                resolve(false);

            }

        });

        return this.initialization;

    }

    // SPEAK USING ANDROID

    async speak(
        content: string,
        id: string,
        language: string = 'fr-CA'
    ): Promise<boolean> {

        this.stop();

        const session = this.session;

        this.completedId.set('');

        this.error.set('');

        const available = await this.initialize();

        if (session !== this.session) {
            return false;
        }

        if (!available) {

            this.error.set('Android voice unavailable');

            return false;

        }

        const text = this.cleanText(content);

        if (!text) return false;

        const locale =
            java.util.Locale.forLanguageTag(language);

        const languageResult =
            this.tts.setLanguage(locale);

        if (languageResult < 0) {

            this.error.set('Voice language unavailable');

            return false;

        }

        this.utteranceId = id + '-' + session;

        this.speakingId.set(id);

        return new Promise<boolean>(resolve => {

            this.resolveSpeech = resolve;

            this.timer = setTimeout(() => {

                this.error.set('Android voice timeout');

                this.stop();

            }, 120000);

            try {

                const result = this.tts.speak(

                    text.slice(
                        0,
                        android.speech.tts.TextToSpeech
                            .getMaxSpeechInputLength()
                    ),

                    android.speech.tts.TextToSpeech.QUEUE_FLUSH,

                    null,

                    this.utteranceId

                );

                if (
                    result ===
                    android.speech.tts.TextToSpeech.ERROR
                ) {

                    this.error.set('Unable to play Android voice');

                    this.finish(false);

                }

            } catch (error) {

                this.error.set(String(error));

                this.finish(false);

            }

        });

    }

    // COMPLETE PLAYBACK

    private finish(success: boolean): void {

        const id = this.speakingId();

        const resolve = this.resolveSpeech;

        this.resolveSpeech = null;

        this.utteranceId = '';

        if (this.timer) {

            clearTimeout(this.timer);

            this.timer = null;

        }

        this.speaking.set(false);

        this.speakingId.set('');

        if (success) {

            this.completedId.set(id);

        }

        resolve?.(success);

    }

    // STOP PLAYBACK

    stop(): void {

        this.session++;

        this.finish(false);

        if (this.tts) {

            this.tts.stop();

        }

    }

    // CLEAN TEXT

    private cleanText(text: string): string {

        return text

            .replace(/```[\s\S]*?```/g, '')

            .replace(/[*#_`]/g, '')

            .replace(/•/g, '')

            .trim();

    }

    // RELEASE RESOURCES

    destroy(): void {

        this.stop();

        if (this.tts) {

            this.tts.shutdown();

            this.tts = null;

        }

        this.ready.set(false);

        this.initialization = null;

    }

}