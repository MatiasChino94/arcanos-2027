import { ANIO } from '../config';

const MESES = [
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
];

export function obtenerMeses(): readonly { valor: number; etiqueta: string }[] {
  return MESES.map((etiqueta, indice) => ({
    valor: indice + 1,
    etiqueta,
  }));
}

export function esFechaNacimientoValida(dia: number, mes: number): boolean {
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

export function formatearFechaNacimiento(dia: number, mes: number): string | null {
  if (!esFechaNacimientoValida(dia, mes)) {
    return null;
  }

  return `${String(dia).padStart(2, '0')} de ${MESES[mes - 1]}`;
}

export function calcularNumeroArcano(dia: number, mes: number): number {
  let total = sumarDigitos(dia) + sumarDigitos(mes) + sumarDigitos(ANIO);

  while (total > 21) {
    if (total === 22) {
      return 0;
    }
    total = sumarDigitos(total);
  }

  return total;
}

function sumarDigitos(valor: number): number {
  return String(valor)
    .split('')
    .reduce((acumulador, digito) => acumulador + Number(digito), 0);
}
