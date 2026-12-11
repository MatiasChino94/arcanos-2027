import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
})
export class HeroComponent {

  readonly badge = input('Tarot Anual · 2027');
  readonly titulo = input('Descubre tu carta para el 2027');
  readonly subtitulo = input(
    'Tu fecha de nacimiento guarda la clave numerológica de tu próximo ciclo. Ingresa tu día y mes para revelar el arcano que guiará tu 2027.'
  );
}
