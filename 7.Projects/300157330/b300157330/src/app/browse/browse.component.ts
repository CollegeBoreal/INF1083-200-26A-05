import { Component, inject } from '@angular/core';

import { FavorisService } from '../shared/favoris.service';

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent {
  readonly favoris = inject(FavorisService);
}