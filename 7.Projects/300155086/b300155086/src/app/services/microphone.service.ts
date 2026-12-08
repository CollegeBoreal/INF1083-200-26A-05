import {
    Injectable,
    signal,
    inject,
    NgZone
} from '@angular/core';

import {
    Application,
    isAndroid
} from '@nativescript/core';

declare const android: any;

@Injectable({
    providedIn: 'root'
})
export class MicrophoneService {

    private zone = inject(NgZone);

    private recognizer: any = null;

    private session = 0;

    listening = signal(false);

    processing = signal(false);

    transcript = signal('');

    amplitude = signal(0);

    error = signal('');

    // =====================================
    // MICROPHONE PERMISSION
    // =====================================

    private requestPermission(): Promise<boolean> {

        if (!isAndroid) {
            return Promise.resolve(false);
        }

        const activity =
            Application.android.foregroundActivity ||
            Application.android.startActivity;

        if (!activity) {
            return Promise.resolve(false);
        }

        const permission =
            android.Manifest.permission.RECORD_AUDIO;

        const granted =
            android.content.pm.PackageManager.PERMISSION_GRANTED;

        if (
            activity.checkSelfPermission(permission) === granted
        ) {
            return Promise.resolve(true);
        }

        return new Promise(resolve => {

            const requestCode = 2401;

            const handler = (args: any) => {

                if (args.requestCode !== requestCode) return;

                Application.android.off(
                    'activityRequestPermissions',
                    handler
                );

                resolve(
                    args.grantResults?.[0] === granted
                );

            };

            Application.android.on(
                'activityRequestPermissions',
                handler
            );

            activity.requestPermissions(
                [permission],
                requestCode
            );

        });

    }

    // =====================================
    // START LISTENING
    // =====================================

    async start(
        onResult: (text: string) => void,
        language: string = 'fr-CA'
    ): Promise<void> {

        if (!isAndroid) return;

        this.cancel();

        const current = this.session;

        this.error.set('');
        this.transcript.set('');

        const permitted = await this.requestPermission();

        if (current !== this.session) return;

        if (!permitted) {

            this.error.set(
                'Microphone permission denied'
            );

            return;

        }

        try {

            const context = Application.android.context;

            if (
                !android.speech.SpeechRecognizer
                    .isRecognitionAvailable(context)
            ) {

                this.error.set(
                    'Speech recognition unavailable'
                );

                return;

            }

            this.recognizer =
                android.speech.SpeechRecognizer
                    .createSpeechRecognizer(context);

            const intent = new android.content.Intent(
                android.speech.RecognizerIntent
                    .ACTION_RECOGNIZE_SPEECH
            );

            intent.putExtra(
                android.speech.RecognizerIntent
                    .EXTRA_LANGUAGE_MODEL,
                android.speech.RecognizerIntent
                    .LANGUAGE_MODEL_FREE_FORM
            );

            intent.putExtra(
                android.speech.RecognizerIntent
                    .EXTRA_LANGUAGE,
                language
            );

            intent.putExtra(
                android.speech.RecognizerIntent
                    .EXTRA_PARTIAL_RESULTS,
                true
            );

            this.recognizer.setRecognitionListener(

                new android.speech.RecognitionListener({

                    onReadyForSpeech: () => {

                        if (current !== this.session) return;

                        this.zone.run(() => {
                            this.listening.set(true);
                        });

                    },

                    onBeginningOfSpeech: () => {},

                    onRmsChanged: (db: number) => {

                        if (current !== this.session) return;

                        this.zone.run(() => {

                            this.amplitude.set(
                                Math.max(
                                    0,
                                    Math.min(1, (db + 2) / 12)
                                )
                            );

                        });

                    },

                    onBufferReceived: () => {},

                    onEndOfSpeech: () => {

                        if (current !== this.session) return;

                        this.zone.run(() => {

                            this.listening.set(false);
                            this.processing.set(true);
                            this.amplitude.set(0);

                        });

                    },

                    onError: (code: number) => {

                        if (current !== this.session) return;

                        this.zone.run(() => {

                            this.cancel();

                           if (code === 7 || code === 6) {

    this.error.set('No speech detected.');

} else {

    this.error.set('Microphone unavailable.');

}

const currentError = this.error();

setTimeout(() => {

    if (this.error() === currentError) {
        this.error.set('');
    }

}, 4000);

                        });

                    },

                    onPartialResults: (bundle: any) => {

                        if (current !== this.session) return;

                        this.zone.run(() => {

                            const text = this.readResult(bundle);

                            this.transcript.set(text);

                        });

                    },

                    onResults: (bundle: any) => {

                        if (current !== this.session) return;

                        this.zone.run(() => {

                            const text = this.readResult(bundle);

                            this.cancel();

                            this.transcript.set(text);

                            if (text) {

                                onResult(text);

                            }

                        });

                    },

                    onEvent: () => {}

                })

            );

            this.listening.set(true);

            this.recognizer.startListening(intent);

        } catch (error) {

            this.cancel();

            this.error.set(String(error));

            console.log(
                'AURA MICROPHONE:',
                error
            );

        }

    }

    // =====================================
    // READ TRANSCRIPTION
    // =====================================

    private readResult(bundle: any): string {

        const results = bundle.getStringArrayList(
            android.speech.SpeechRecognizer
                .RESULTS_RECOGNITION
        );

        if (!results || results.size() === 0) {
            return '';
        }

        return String(results.get(0));

    }

    // =====================================
    // FINISH LISTENING
    // =====================================

    stop(): void {

        if (this.recognizer) {

            this.listening.set(false);
            this.processing.set(true);

            this.recognizer.stopListening();

        }

    }

    // =====================================
    // CANCEL MICROPHONE
    // =====================================

    cancel(): void {

        this.session++;

        if (this.recognizer) {

            try {

                this.recognizer.cancel();
                this.recognizer.destroy();

            } catch {}

            this.recognizer = null;

        }

        this.listening.set(false);
        this.processing.set(false);
        this.amplitude.set(0);

    }

}