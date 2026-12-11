import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { UtilisateurService } from './utilisateur';

describe('UtilisateurService', () => {
  let service: UtilisateurService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(UtilisateurService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
