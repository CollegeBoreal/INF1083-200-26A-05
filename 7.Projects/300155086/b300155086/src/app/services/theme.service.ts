import { Injectable, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

export type AuraTheme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private selectedTheme = signal<AuraTheme>(
    ApplicationSettings.getString('aura_theme', 'dark') === 'light'
      ? 'light'
      : 'dark'
  );

  theme = this.selectedTheme.asReadonly();

  setTheme(theme: AuraTheme): void {
    this.selectedTheme.set(theme);
    ApplicationSettings.setString('aura_theme', theme);
  }

  toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }
}