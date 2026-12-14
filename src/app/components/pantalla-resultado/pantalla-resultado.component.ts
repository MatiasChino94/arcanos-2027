import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANIO } from '../../config';
import { ArcanoService } from '../../services/arcano-service';
import { HeroComponent } from '../hero/hero.component';
import { RomanoPipe } from '../../pipes/romano-pipe';

@Component({
  selector: 'app-pantalla-resultado',
  imports: [HeroComponent, RouterLink, RomanoPipe],
  templateUrl: './pantalla-resultado.component.html',
})
export class PantallaResultadoComponent {
  private readonly arcanoService = inject(ArcanoService);

  readonly numeroArcano = input.required<string>();

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );
}
