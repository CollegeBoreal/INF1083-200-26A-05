import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import { ApplicationSettings } from '@nativescript/core';

export type FocusMode = 'focus' | 'short' | 'long';

interface FocusStats {
  date: string;
  seconds: number;
  sessions: number;
}

@Injectable({
  providedIn: 'root'
})
export class FocusService {

  private durations: Record<FocusMode, number> = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  private timer: ReturnType<typeof setInterval> | null = null;

  private endTime = 0;

  mode = signal<FocusMode>('focus');

  remainingSeconds = signal(25 * 60);

  running = signal(false);

  completed = signal(false);

  stats = signal<FocusStats>(this.loadStats());

  // TIMER DISPLAY

  formattedTime = computed(() => {

    const seconds = this.remainingSeconds();

    const minutes = Math.floor(seconds / 60);

    const remaining = seconds % 60;

    return String(minutes).padStart(2, '0')
      + ':'
      + String(remaining).padStart(2, '0');

  });

  // PROGRESS

  progress = computed(() => {

    const duration = this.durations[this.mode()];

    return Math.round(
      (1 - this.remainingSeconds() / duration) * 100
    );

  });

  // STATISTICS

  focusedMinutes = computed(() => {

    return Math.floor(this.stats().seconds / 60);

  });

  sessionsCompleted = computed(() => {

    return this.stats().sessions;

  });

  // CHANGE MODE

  setMode(mode: FocusMode): void {

    this.stopTimer();

    this.mode.set(mode);

    this.remainingSeconds.set(
      this.durations[mode]
    );

    this.completed.set(false);

  }

  // START

  start(): void {

    if (this.running()) return;

    if (this.remainingSeconds() <= 0) {
      this.reset();
    }

    this.completed.set(false);

    this.endTime =
      Date.now() + this.remainingSeconds() * 1000;

    this.running.set(true);

    this.timer = setInterval(() => {

      this.tick();

    }, 250);

  }

  // UPDATE TIMER

  private tick(): void {

    const remaining = Math.max(
      0,
      Math.ceil(
        (this.endTime - Date.now()) / 1000
      )
    );

    this.remainingSeconds.set(remaining);

    if (remaining === 0) {

      this.finishSession();

    }

  }

  // PAUSE

  pause(): void {

    if (!this.running()) return;

    this.tick();

    this.stopTimer();

  }

  // PLAY / PAUSE

  toggle(): void {

    if (this.running()) {

      this.pause();

    } else {

      this.start();

    }

  }

  // RESET

  reset(): void {

    this.stopTimer();

    this.remainingSeconds.set(
      this.durations[this.mode()]
    );

    this.completed.set(false);

  }

  // NEXT MODE

  nextMode(): void {

    if (this.mode() === 'focus') {

      this.setMode('short');

    } else {

      this.setMode('focus');

    }

  }

  // SESSION COMPLETED

  private finishSession(): void {

    this.stopTimer();

    this.completed.set(true);

    if (this.mode() === 'focus') {

      const today = this.getToday();

      const previous = this.stats().date === today
        ? this.stats()
        : {
            date: today,
            seconds: 0,
            sessions: 0
          };

      this.stats.set({

        date: today,

        seconds:
          previous.seconds + this.durations.focus,

        sessions:
          previous.sessions + 1

      });

      this.saveStats();

    }

  }

  // STOP INTERVAL

  private stopTimer(): void {

    if (this.timer !== null) {

      clearInterval(this.timer);

      this.timer = null;

    }

    this.running.set(false);

  }

  // DATE

  private getToday(): string {

    const date = new Date();

    return date.getFullYear()
      + '-'
      + String(date.getMonth() + 1).padStart(2, '0')
      + '-'
      + String(date.getDate()).padStart(2, '0');

  }

  // SAVE STATISTICS

  private saveStats(): void {

    ApplicationSettings.setString(

      'aura_focus_stats',

      JSON.stringify(this.stats())

    );

  }

  // LOAD STATISTICS

  private loadStats(): FocusStats {

    const today = this.getToday();

    try {

      const saved = JSON.parse(
        ApplicationSettings.getString(
          'aura_focus_stats',
          '{}'
        )
      );

      if (saved.date === today) {

        return saved;

      }

    } catch {

      // Return default statistics

    }

    return {

      date: today,

      seconds: 0,

      sessions: 0

    };

  }

}