import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProjectService } from './project.service';
import { ProjectItem } from './project.model';

@Component({
  selector: 'ns-project-list',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="7.Projects (300155524)"></ActionBar>
    <GridLayout rows="auto, *" padding="12">
      <GridLayout row="0" columns="*, auto" marginBottom="10">
        <TextField
          col="0"
          hint="Filtrer un projet..."
          [text]="filterText"
          (textChange)="onFilterChange($event)"
          padding="8"
          borderWidth="1"
          borderColor="#cbd5e1"
          borderRadius="8"
          marginRight="8"
        ></TextField>
        <Button
          col="1"
          text="+ Nouveau"
          (tap)="goToAdd()"
          backgroundColor="#2563eb"
          color="#ffffff"
          borderRadius="8"
          padding="8 12"
        ></Button>
      </GridLayout>

      <ListView row="1" [items]="(filteredItems$ | async) ?? []" (itemTap)="onItemTap($event)">
        <ng-template let-item="item">
          <StackLayout padding="12" borderBottomWidth="1" borderBottomColor="#e2e8f0">
            <Label [text]="item.title" fontWeight="bold" fontSize="16"></Label>
            <Label [text]="item.category + ' • ' + item.status" color="#475569" fontSize="13" marginTop="2"></Label>
          </StackLayout>
        </ng-template>
      </ListView>
    </GridLayout>
  `,
})
export class ProjectListComponent {
  filterText = '';
  private readonly filterSubject = new BehaviorSubject<string>('');
  readonly filteredItems$: Observable<ProjectItem[]>;

  constructor(
    private readonly projectService: ProjectService,
    private readonly router: Router
  ) {
    this.filteredItems$ = combineLatest([
      this.projectService.items$,
      this.filterSubject.asObservable(),
    ]).pipe(
      map(([items, term]) => {
        const q = term.trim().toLowerCase();
        if (!q) {
          return items;
        }
        return items.filter(
          (i) =>
            i.title.toLowerCase().includes(q) ||
            i.category.toLowerCase().includes(q) ||
            i.status.toLowerCase().includes(q)
        );
      })
    );
  }

  onFilterChange(args: { value?: string }): void {
    this.filterText = args?.value ?? '';
    this.filterSubject.next(this.filterText);
  }

  onItemTap(args: { index: number }): void {
    this.projectService.items$.subscribe((items) => {
      const q = this.filterText.trim().toLowerCase();
      const visible = q
        ? items.filter(
            (i) =>
              i.title.toLowerCase().includes(q) ||
              i.category.toLowerCase().includes(q) ||
              i.status.toLowerCase().includes(q)
          )
        : items;
      const chosen = visible[args.index];
      if (chosen) {
        this.router.navigate(['/detail', chosen.id]);
      }
    }).unsubscribe();
  }

  goToAdd(): void {
    this.router.navigate(['/add']);
  }
}
