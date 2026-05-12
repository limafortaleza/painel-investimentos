import { TestBed } from '@angular/core/testing';
import { SimulacaoService } from './simulacao.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('SimulacaoService', () => {
  let service: SimulacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // Adicionamos as ferramentas de teste HTTP aqui também
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(SimulacaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
