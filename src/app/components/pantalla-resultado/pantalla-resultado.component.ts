import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANIO } from '../../config';
import { ArcanoService } from '../../services/arcano-service';
import { HeroComponent } from '../hero/hero.component';
import { PantallaCargaComponent } from '../pantalla-carga/pantalla-carga.component';
import { RomanoPipe } from '../../pipes/romano-pipe';

const DURACION_CARGA_MS = 1800;

@Component({
  selector: 'app-pantalla-resultado',
  imports: [HeroComponent, PantallaCargaComponent, RouterLink, RomanoPipe],
  templateUrl: './pantalla-resultado.component.html',
})
export class PantallaResultadoComponent {
  private readonly arcanoService = inject(ArcanoService);

  readonly numeroArcano = input.required<string>();

  protected readonly anio = ANIO;
  protected readonly arcano = computed(
    () => this.arcanoService.obtenerArcano(Number(this.numeroArcano()))!
  );
  protected readonly mostrandoResultado = signal(false);

  constructor() {
    const temporizador = setTimeout(
      () => this.mostrandoResultado.set(true),
      DURACION_CARGA_MS
    );

    // Si el componente se destruye antes de tiempo, cancelamos el temporizador
    inject(DestroyRef).onDestroy(() => clearTimeout(temporizador));
  }
}
