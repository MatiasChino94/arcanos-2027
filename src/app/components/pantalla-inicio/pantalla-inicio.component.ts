import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ArcanoService } from '../../services/arcano-service';
import { FechaNacimientoInput } from '../../models/arcano.model';
import { HeroComponent } from '../hero/hero.component';
import { FormularioFechaComponent } from '../formulario-fecha/formulario-fecha.component';
import { CartaEsperaComponent } from '../carta-espera/carta-espera.component';

@Component({
  selector: 'app-pantalla-inicio',
  imports: [HeroComponent, FormularioFechaComponent, CartaEsperaComponent],
  templateUrl: './pantalla-inicio.component.html',
})
export class PantallaInicioComponent {
  private readonly arcanoService = inject(ArcanoService);
  private readonly router = inject(Router);

  protected onConsultar({ dia, mes }: FechaNacimientoInput): void {
    const arcano = this.arcanoService.calcularArcano(dia, mes);
    this.router.navigate(['/resultado', arcano.numero]);
  }
}
