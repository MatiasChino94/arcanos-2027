import { PantallaDetalleComponent } from './components/pantalla-detalle/pantalla-detalle.component';
import { Component, inject, signal} from '@angular/core';
import { HeaderBar } from './components/header-bar/header-bar';
import { HeroComponent } from './components/hero/hero.component';
import { FormularioFechaComponent } from './components/formulario-fecha/formulario-fecha.component';
import { Estado, FechaNacimientoInput, LecturaArcano } from './models/arcano.model';
import { CartaEsperaComponent } from './components/carta-espera/carta-espera.component';
import { ArcanoService } from './services/arcano-service';
import { PantallaCargaComponent } from './components/pantalla-carga/pantalla-carga.component';
import { PantallaResultadoComponent } from './components/pantalla-resultado/pantalla-resultado.component';


const DURACION_CARGA_MS = 1800;

@Component({
  selector: 'app-root',
  imports: [HeaderBar, HeroComponent, FormularioFechaComponent, CartaEsperaComponent, PantallaCargaComponent, PantallaResultadoComponent, PantallaDetalleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private readonly arcanoService = inject(ArcanoService);

  protected readonly estado = signal<Estado>('inicio');
  protected readonly lectura = signal<LecturaArcano | null>(null);

  protected onConsultar({ dia, mes }: FechaNacimientoInput) : void {
    this.irA('cargando');

    setTimeout(() => {
      this.lectura.set(this.arcanoService.calcularLectura(dia, mes));
      this.irA('resultado');
    }, DURACION_CARGA_MS);
  }

  protected reiniciar(): void {
    this.lectura.set(null);
    this.irA('inicio');
  }

  protected verDetalle(): void {
    this.irA('detalle');
  }

  protected volverAlResultado(): void {
    this.irA('resultado');
  }

  /** Cambia de pantalla y vuelve al principio de la página */
  private irA(estado: Estado): void {
    this.estado.set(estado);
    window.scrollTo({ top: 0 });
  }

}
