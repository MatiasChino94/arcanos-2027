import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'romano' })
export class RomanoPipe implements PipeTransform {

   private readonly tabla: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I']
  ]

  transform(valor: number): string {
    if (valor === 0) return '0';

    let resto = valor;
    let resultado = '';

    for (const [numero, simbolo] of this.tabla) {
      while (resto >= numero) {
        resultado += simbolo;
        resto -= numero;
      }
    }

    return resultado;
  }
}
