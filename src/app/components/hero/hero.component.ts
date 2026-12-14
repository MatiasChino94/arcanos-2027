import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ANIO } from '../../config';

@Component({
  selector: 'app-hero',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
})
export class HeroComponent {

  readonly badge = input(`Tarot Anual · ${ANIO}`);
  readonly titulo = input(`Descubre tu carta para el ${ANIO}`);
  readonly subtitulo = input(
    `Tu fecha de nacimiento guarda la clave numerológica de tu próximo ciclo. Ingresa tu día y mes para revelar el arcano que guiará tu ${ANIO}.`
  );
}
