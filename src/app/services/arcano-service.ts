import { Injectable } from '@angular/core';
import { ARCANOS_MAYORES } from '../data/arcanos-mayores';
import { Arcano } from '../models/arcano.model';

@Injectable({ providedIn: 'root' })
export class ArcanoService {
  private readonly arcanosPorNumero = new Map<number, Arcano>(
    ARCANOS_MAYORES.map((arcano) => [arcano.numero, arcano])
  );

  obtenerArcano(numero: number): Arcano | undefined {
    return this.arcanosPorNumero.get(numero);
  }
}
