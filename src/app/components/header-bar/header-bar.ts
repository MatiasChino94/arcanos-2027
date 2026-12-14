import { Component } from '@angular/core';
import { ANIO } from '../../config';

@Component({
  selector: 'app-header-bar',
  imports: [],
  templateUrl: './header-bar.html',
})
export class HeaderBar {
  protected readonly anio = ANIO;
}
