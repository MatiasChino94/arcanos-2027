import { RomanoPipe } from './romano-pipe';

describe('RomanoPipe', () => {
  const pipe = new RomanoPipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it.each([
    [0, '0'],
    [4, 'IV'],
    [9, 'IX'],
    [14, 'XIV'],
    [21, 'XXI'],
  ])('convierte %i a %s', (numero, esperado) => {
    expect(pipe.transform(numero)).toBe(esperado);
  });
});
