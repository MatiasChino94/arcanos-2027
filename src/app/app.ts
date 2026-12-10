import { Component} from '@angular/core';
import { HeaderBar } from './components/header-bar/header-bar';
import { HeroComponent } from './components/hero/hero.component';
import { FormularioFechaComponent } from './components/formulario-fecha/formulario-fecha.component';
import { FechaNacimientoInput } from './models/arcano.model';
import { CartaEsperaComponent } from './components/carta-espera/carta-espera.component';

@Component({
  selector: 'app-root',
  imports: [ HeaderBar, HeroComponent, FormularioFechaComponent, CartaEsperaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected onConsultar(fecha: FechaNacimientoInput) : void {
    console.log('fecha recibida:', fecha)
  }
}
