import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const liens = (fixture.nativeElement as HTMLElement).querySelectorAll('nav a');
    expect(liens.length).toBe(2);
    expect(liens[0].textContent).toContain('Accueil');
    expect(liens[1].textContent).toContain('Utilisateurs');
  });
});
