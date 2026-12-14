import {
  calcularNumeroArcano,
  esFechaNacimientoValida,
  formatearFechaNacimiento,
  obtenerMeses,
} from './arcano-calculo';

describe('calculo de arcano', () => {
  it('suma los dígitos de día, mes y año: 17/12 -> 22 -> El Loco', () => {
    expect(calcularNumeroArcano(17, 12)).toBe(0);
  });

  it('calcula 12/12 -> 17 (La Estrella)', () => {
    expect(calcularNumeroArcano(12, 12)).toBe(17);
  });

  it('calcula 10/1 -> 13 (La Muerte)', () => {
    expect(calcularNumeroArcano(10, 1)).toBe(13);
  });

  it('reduce cuando el total supera 21: 29/8 -> 30 -> 3', () => {
    expect(calcularNumeroArcano(29, 8)).toBe(3);
  });

  it('calcula 31/12 -> 18 (La Luna)', () => {
    expect(calcularNumeroArcano(31, 12)).toBe(18);
  });

  it('devuelve los 12 meses en orden', () => {
    const meses = obtenerMeses();
    expect(meses.length).toBe(12);
    expect(meses[0]).toEqual({ valor: 1, etiqueta: 'Enero' });
    expect(meses[11]).toEqual({ valor: 12, etiqueta: 'Diciembre' });
  });

  it('formatea la fecha consultada', () => {
    expect(formatearFechaNacimiento(17, 12)).toBe('17 de Diciembre');
    expect(formatearFechaNacimiento(5, 1)).toBe('05 de Enero');
  });

  it('no formatea fechas inexistentes', () => {
    expect(formatearFechaNacimiento(31, 4)).toBeNull();
    expect(formatearFechaNacimiento(0, 1)).toBeNull();
    expect(formatearFechaNacimiento(1, 13)).toBeNull();
  });

  it('rechaza fechas inexistentes', () => {
    expect(esFechaNacimientoValida(31, 4)).toBe(false);
    expect(esFechaNacimientoValida(30, 2)).toBe(false);
    expect(esFechaNacimientoValida(29, 2)).toBe(true);
    expect(esFechaNacimientoValida(0, 1)).toBe(false);
    expect(esFechaNacimientoValida(1, 13)).toBe(false);
  });

  it('siempre devuelve un arcano entre 0 y 21', () => {
    for (let mes = 1; mes <= 12; mes++) {
      for (let dia = 1; dia <= 31; dia++) {
        if (!esFechaNacimientoValida(dia, mes)) continue;
        const numero = calcularNumeroArcano(dia, mes);
        expect(numero).toBeGreaterThanOrEqual(0);
        expect(numero).toBeLessThanOrEqual(21);
      }
    }
  });
});
