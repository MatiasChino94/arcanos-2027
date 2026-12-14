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

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );

  ngOnInit(): void {
    const arcano = this.arcano();
    this.seo.actualizar(
      `Tu arcano para ${this.anio}: ${arcano.nombre} | Arcano ${this.anio}`,
      arcano.mensajeCentral
    );
  }
}
