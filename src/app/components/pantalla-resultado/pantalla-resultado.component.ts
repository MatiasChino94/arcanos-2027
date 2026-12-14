import { Component, input, output } from '@angular/core';
import { ANIO } from '../../config';
import { HeroComponent } from '../hero/hero.component';
import { RomanoPipe } from '../../pipes/romano-pipe';
import { Arcano } from '../../models/arcano.model';

@Component({
  selector: 'app-pantalla-resultado',
  imports: [HeroComponent, RomanoPipe],
  templateUrl: './pantalla-resultado.component.html',
})
export class PantallaResultadoComponent {
  readonly arcano = input.required<Arcano>();

  protected readonly anio = ANIO;

  /** Eventos hacia el componente padre */
  readonly reiniciar = output<void>();
  readonly verDetalle = output<void>();

}
