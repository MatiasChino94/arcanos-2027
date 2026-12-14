import { Component, computed, input, output } from '@angular/core';
import { ANIO } from '../../config';
import { RomanoPipe } from '../../pipes/romano-pipe';
import { Arcano } from '../../models/arcano.model';

@Component({
  selector: 'app-pantalla-detalle',
  imports: [RomanoPipe],
  templateUrl: './pantalla-detalle.component.html',
})
export class PantallaDetalleComponent {

  /** El arcano a mostrar (obligatorio) */
  readonly arcano = input.required<Arcano>();

  /** Eventos hacia el componente padre */
  readonly volver = output<void>();
  readonly reiniciar = output<void>();

  protected readonly anio = ANIO;

  /** Las tres tarjetas de "Predicciones por área": se recalculan si cambia el arcano */
  protected readonly areas = computed(() => {
    const { amor, trabajo, bienestar } = this.arcano().predicciones;

    return [
      { icono: 'favorite', titulo: 'Amor y vínculos', texto: amor },
      { icono: 'work', titulo: 'Trabajo y proyectos', texto: trabajo },
      { icono: 'self_improvement', titulo: 'Bienestar y energía', texto: bienestar }
    ];
  });
}
