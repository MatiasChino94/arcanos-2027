import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANIO } from '../../config';
import { ArcanoService } from '../../services/arcano-service';
import { SeoService } from '../../services/seo-service';
import { RomanoPipe } from '../../pipes/romano-pipe';

@Component({
  selector: 'app-pantalla-detalle',
  imports: [RomanoPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pantalla-detalle.component.html',
})
export class PantallaDetalleComponent implements OnInit {
  private readonly arcanoService = inject(ArcanoService);
  private readonly seo = inject(SeoService);

  readonly numeroArcano = input.required<string>();

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );

  ngOnInit(): void {
    const arcano = this.arcano();
    this.seo.actualizar(
      `${arcano.nombre} - Arcano ${arcano.numero} | Arcano ${this.anio}`,
      `${arcano.subtitulo}. ${arcano.significado}`
    );
  }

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
