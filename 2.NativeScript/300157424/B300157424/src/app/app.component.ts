import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { characters } from './people';
@Component({
  selector: 'ns-app',
  standalone: true,
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `<GridLayout rows="auto,*">
    <Label row="0" text="One Piece - Equipage" class="title"></Label>
    <ScrollView row="1"><StackLayout>
      <StackLayout *ngFor="let p of characters" class="entry" (tap)="selected = p">
        <Label [text]="p.name" class="name"></Label>
        <Label [text]="p.role"></Label>
        <Label *ngIf="selected === p" [text]="p.description" textWrap="true"></Label>
      </StackLayout>
    </StackLayout></ScrollView>
  </GridLayout>`,
  styles: ['.title { font-size: 24; padding: 18; background-color: #17365d; color: white; } .entry { padding: 16; border-bottom-width: 1; border-bottom-color: #cccccc; } .name { font-size: 19; font-weight: bold; }']
})
export class AppComponent {
  characters = characters;
  selected: typeof characters[number] | null = null;
}
