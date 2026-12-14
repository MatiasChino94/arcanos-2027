import { Injectable } from '@angular/core';
import { ANIO } from '../config';
import { ARCANOS_MAYORES } from '../data/arcanos-mayores';
import { LecturaArcano, Arcano } from '../models/arcano.model';


const MESES: string[] = [
  '',
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

@Injectable({ providedIn: 'root', })
export class ArcanoService {

  private readonly arcanosPorNumero = new Map<number, Arcano>(
    ARCANOS_MAYORES.map((arcano) => [arcano.numero, arcano])
  );

  obtenerMeses(): readonly { valor: number; etiqueta: string }[] {
    return MESES.slice(1).map((etiqueta, indice) => ({
      valor: indice + 1,
      etiqueta,
    }));
  }

  obtenerArcano(numero: number): Arcano | undefined {
    return this.arcanosPorNumero.get(numero);
  }

  esFechaNacimientoValida(dia: number, mes: number): boolean {
    if (!Number.isInteger(dia) || !Number.isInteger(mes)) {
      return false;
    }
    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
      return false;
    }

    const fechaVerificada = new Date(2024, mes - 1, dia);
    return (
      fechaVerificada.getFullYear() === 2024 &&
      fechaVerificada.getMonth() === mes - 1 &&
      fechaVerificada.getDate() === dia
    );
  }

  calcularLectura(dia: number, mes: number): LecturaArcano {
    const numeroArcano = this.calcularNumeroArcano(dia, mes);
    const arcano = this.arcanosPorNumero.get(numeroArcano);

    if (!arcano) {
      throw new Error(`No se encontró un arcano mayor para el número ${numeroArcano}`);
    }

    const nombreMes = MESES[mes] ?? '';
    const fechaFormateada = `${String(dia).padStart(2, '0')} de ${nombreMes}`;

    return { arcano, fechaFormateada };
  }

  private calcularNumeroArcano(dia: number, mes: number): number {
    let total =
      this.sumarDigitos(dia) + this.sumarDigitos(mes) + this.sumarDigitos(ANIO);

    while (total > 21) {
      if (total === 22) {
        return 0;
      }
      total = this.sumarDigitos(total);
    }

    return total;
  }

  private sumarDigitos(valor: number): number {
    return String(valor)
      .split('')
      .reduce((acumulador, digito) => acumulador + Number(digito), 0);
  }

}

