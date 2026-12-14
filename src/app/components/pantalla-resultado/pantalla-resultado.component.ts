import { Component, computed, input, output } from '@angular/core';
import { ANIO } from '../../config';
import { HeroComponent } from '../hero/hero.component';
import { RomanoPipe } from '../../pipes/romano-pipe';
import { LecturaArcano } from '../../models/arcano.model';

@Component({
  selector: 'app-pantalla-resultado',
  imports: [HeroComponent, RomanoPipe],
  templateUrl: './pantalla-resultado.component.html',
})
export class PantallaResultadoComponent {
  readonly lectura = input.required<LecturaArcano>();

  protected readonly anio = ANIO;

  /** Eventos hacia el componente padre */
  readonly reiniciar = output<void>();
  readonly verDetalle = output<void>();

  /** Atajo para no escribir lectura().arcano en cada lugar del HTML */
  protected readonly arcano = computed(() => this.lectura().arcano);

}
