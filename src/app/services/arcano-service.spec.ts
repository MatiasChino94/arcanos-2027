import { TestBed } from '@angular/core/testing';
import { ArcanoService } from './arcano-service';

describe('ArcanoService', () => {
  let service: ArcanoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArcanoService);
  });

  it('obtiene un arcano por su número', () => {
    expect(service.obtenerArcano(0)?.nombre).toBe('El Loco');
    expect(service.obtenerArcano(21)?.nombre).toBe('El Mundo');
  });

  it('devuelve undefined para números fuera de rango', () => {
    expect(service.obtenerArcano(22)).toBeUndefined();
    expect(service.obtenerArcano(-1)).toBeUndefined();
    expect(service.obtenerArcano(6.5)).toBeUndefined();
  });
});
