import { Component, signal } from '@angular/core';
import { HeaderBar } from './components/header-bar/header-bar';
import { HeroComponent } from './components/hero/hero.component';
import { FormularioFechaComponent } from './components/formulario-fecha/formulario-fecha.component';
import { FechaNacimientoInput } from './models/arcano.model';

@Component({
  selector: 'app-root',
  imports: [ HeaderBar, HeroComponent, FormularioFechaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected onConsultar(fecha: FechaNacimientoInput) : void {
    console.log('fecha recibida:', fecha)
  }
}
