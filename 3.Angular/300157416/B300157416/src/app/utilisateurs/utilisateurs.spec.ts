import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Utilisateurs } from './utilisateurs';

describe('Utilisateurs', () => {
  let component: Utilisateurs;
  let fixture: ComponentFixture<Utilisateurs>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Utilisateurs],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Utilisateurs);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter users by name', () => {
    http.expectOne('https://jsonplaceholder.typicode.com/users').flush([
      { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'a@b.c', phone: '', website: '', address: { city: 'Gwenborough' }, company: { name: 'X' } },
      { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'd@e.f', phone: '', website: '', address: { city: 'Wisokyburgh' }, company: { name: 'Y' } },
    ]);
    expect(component.filtres().length).toBe(2);
    component.recherche.set('ervin');
    expect(component.filtres().length).toBe(1);
  });
});
