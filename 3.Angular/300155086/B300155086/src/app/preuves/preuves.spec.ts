import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Preuves } from './preuves';

describe('Preuves', () => {
  let component: Preuves;
  let fixture: ComponentFixture<Preuves>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Preuves],
    }).compileComponents();

    fixture = TestBed.createComponent(Preuves);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
