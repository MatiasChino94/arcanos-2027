import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANIO } from '../../config';
import { ArcanoService } from '../../services/arcano-service';
import { RomanoPipe } from '../../pipes/romano-pipe';

@Component({
  selector: 'app-pantalla-detalle',
  imports: [RomanoPipe, RouterLink],
  templateUrl: './pantalla-detalle.component.html',
})
export class PantallaDetalleComponent {
  private readonly arcanoService = inject(ArcanoService);

  readonly numeroArcano = input.required<string>();

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );

  /** Las tres tarjetas de "Predicciones por área": se recalculan si cambia el arcano */
  protected readonly areas = computed(() => {
    const { amor, trabajo, bienestar } = this.arcano().predicciones;

    return [
      { icono: 'favorite', titulo: 'Amor y vínculos', texto: amor },
      { icono: 'work', titulo: 'Trabajo y proyectos', texto: trabajo },
      { icono: 'self_improvement', titulo: 'Bienestar y energía', texto: bienestar },
    ];
  });
}
