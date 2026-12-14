import { Component } from '@angular/core';
import { ANIO } from '../../config';

@Component({
  selector: 'app-carta-espera',
  imports: [],
  templateUrl: './carta-espera.component.html',
})
export class CartaEsperaComponent {
  protected readonly anio = ANIO;
}
