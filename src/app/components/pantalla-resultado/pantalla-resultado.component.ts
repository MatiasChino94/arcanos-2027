import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANIO } from '../../config';
import { ArcanoService } from '../../services/arcano-service';
import { SeoService } from '../../services/seo-service';
import {
  calcularNumeroArcano,
  esFechaNacimientoValida,
  formatearFechaNacimiento,
} from '../../utils/arcano-calculo';
import { HeroComponent } from '../hero/hero.component';
import { RomanoPipe } from '../../pipes/romano-pipe';

@Component({
  selector: 'app-pantalla-resultado',
  imports: [HeroComponent, RouterLink, RomanoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pantalla-resultado.component.html',
})
export class PantallaResultadoComponent implements OnInit {
  private readonly arcanoService = inject(ArcanoService);
  private readonly seo = inject(SeoService);

  readonly numeroArcano = input.required<string>();
  readonly dia = input<string>();
  readonly mes = input<string>();

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );

  private readonly hidratado = signal(false);

  /**
   * Fecha consultada desde los query params (?dia=…&mes=…).
   * Solo se muestra si la fecha es real y su cálculo coincide con el arcano
   * de la URL. Se renderiza tras la hidratación para no diferir del HTML
   * prerenderizado (que se genera sin query params).
   */
  protected readonly fechaConsultada = computed<string | null>(() => {
    if (!this.hidratado()) {
      return null;
    }

    const dia = Number(this.dia());
    const mes = Number(this.mes());

    if (!esFechaNacimientoValida(dia, mes)) {
      return null;
    }
    if (calcularNumeroArcano(dia, mes) !== Number(this.numeroArcano())) {
      return null;
    }

    return formatearFechaNacimiento(dia, mes);
  });

  constructor() {
    afterNextRender(() => this.hidratado.set(true));
  }

  ngOnInit(): void {
    const arcano = this.arcano();
    this.seo.actualizar(
      `Tu arcano para ${this.anio}: ${arcano.nombre} | BellatrixTarot`,
      arcano.mensajeCentral
    );
  }
}
