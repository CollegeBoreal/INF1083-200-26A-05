import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { View } from '@nativescript/core';

@Component({
  selector: 'ns-home',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  styleUrls: ['./home.component.scss'],
  template: `
    <Page>
      <ActionBar title="6.Animations (300155524)"></ActionBar>
      <StackLayout class="background" padding="16">
        <Label text="CSS + Imperative Animation (Gestures)" fontWeight="bold" fontSize="18" marginBottom="12"></Label>
        <Label
          #animTarget
          class="anim-box"
          text="Toucher pour animer"
          (tap)="animate(animTarget)"
        ></Label>
      </StackLayout>
    </Page>
  `,
})
export class HomeComponent {
  animate(view: View): void {
    if (!view) {
      return;
    }
    const duration = 300;
    view
      .animate({ opacity: 0, duration })
      .then(() => view.animate({ opacity: 1, duration }))
      .then(() => view.animate({ translate: { x: 120, y: 120 }, duration }))
      .then(() => view.animate({ translate: { x: 0, y: 0 }, duration }))
      .then(() => view.animate({ scale: { x: 1.5, y: 1.5 }, duration }))
      .then(() => view.animate({ scale: { x: 1, y: 1 }, duration }))
      .then(() => view.animate({ rotate: 180, duration }))
      .then(() => view.animate({ rotate: 0, duration }))
      .then(() => {
        console.log('Animation finished');
      })
      .catch((e: Error) => {
        console.log(e.message);
      });
  }
}
