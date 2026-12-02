import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Interrogatoires } from './interrogatoires';

describe('Interrogatoires', () => {
  let component: Interrogatoires;
  let fixture: ComponentFixture<Interrogatoires>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Interrogatoires],
    }).compileComponents();

    fixture = TestBed.createComponent(Interrogatoires);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
