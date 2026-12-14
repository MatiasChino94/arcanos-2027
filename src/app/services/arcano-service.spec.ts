import { TestBed } from '@angular/core/testing';
import { ArcanoService } from './arcano-service';

describe('ArcanoService', () => {
  let service: ArcanoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArcanoService);
  });

  it('suma los dígitos de día, mes y año: 17/12 -> 22 -> El Loco', () => {
    expect(service.calcularLectura(17, 12).arcano.numero).toBe(0);
  });

  it('calcula 12/12 -> 17 (La Estrella)', () => {
    expect(service.calcularLectura(12, 12).arcano.numero).toBe(17);
  });

  it('calcula 10/1 -> 13 (La Muerte)', () => {
    expect(service.calcularLectura(10, 1).arcano.numero).toBe(13);
  });

  it('reduce cuando el total supera 21: 29/8 -> 30 -> 3', () => {
    expect(service.calcularLectura(29, 8).arcano.numero).toBe(3);
  });

  it('calcula 31/12 -> 18 (La Luna)', () => {
    expect(service.calcularLectura(31, 12).arcano.numero).toBe(18);
  });

  it('devuelve los 12 meses en orden', () => {
    const meses = service.obtenerMeses();
    expect(meses.length).toBe(12);
    expect(meses[0]).toEqual({ valor: 1, etiqueta: 'Enero' });
    expect(meses[11]).toEqual({ valor: 12, etiqueta: 'Diciembre' });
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

  it('rechaza fechas inexistentes', () => {
    expect(service.esFechaNacimientoValida(31, 4)).toBe(false);
    expect(service.esFechaNacimientoValida(30, 2)).toBe(false);
    expect(service.esFechaNacimientoValida(29, 2)).toBe(true);
    expect(service.esFechaNacimientoValida(0, 1)).toBe(false);
    expect(service.esFechaNacimientoValida(1, 13)).toBe(false);
  });

  it('siempre devuelve un arcano entre 0 y 21', () => {
    for (let mes = 1; mes <= 12; mes++) {
      for (let dia = 1; dia <= 31; dia++) {
        if (!service.esFechaNacimientoValida(dia, mes)) continue;
        const numero = service.calcularLectura(dia, mes).arcano.numero;
        expect(numero).toBeGreaterThanOrEqual(0);
        expect(numero).toBeLessThanOrEqual(21);
      }
    }
  });
});
