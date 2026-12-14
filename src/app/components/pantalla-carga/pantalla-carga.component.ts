import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ANIO } from '../../config';

@Component({
  selector: 'app-pantalla-carga',
  imports: [],
  templateUrl: './pantalla-carga.component.html',
  host: { class: 'flex flex-1 items-center' }
})
export class PantallaCargaComponent {

  protected readonly anio = ANIO;
  protected readonly alineando = signal(false);

  constructor() {
    const temporizador = setTimeout(() => this.alineando.set(true), 900);

    // Si el componente se destruye antes de tiempo, cancelamos el temporizador
    inject(DestroyRef).onDestroy(() => clearTimeout(temporizador));
}
}