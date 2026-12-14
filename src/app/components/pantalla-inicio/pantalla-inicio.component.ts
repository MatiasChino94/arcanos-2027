import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { calcularNumeroArcano } from '../../utils/arcano-calculo';
import { SEO_POR_DEFECTO, SeoService } from '../../services/seo-service';
import { FechaNacimientoInput } from '../../models/arcano.model';
import { HeroComponent } from '../hero/hero.component';
import { FormularioFechaComponent } from '../formulario-fecha/formulario-fecha.component';
import { CartaEsperaComponent } from '../carta-espera/carta-espera.component';

@Component({
  selector: 'app-pantalla-inicio',
  imports: [HeroComponent, FormularioFechaComponent, CartaEsperaComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pantalla-inicio.component.html',
})
export class PantallaInicioComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.actualizar(SEO_POR_DEFECTO.titulo, SEO_POR_DEFECTO.descripcion);
  }

  protected onConsultar({ dia, mes }: FechaNacimientoInput): void {
    const numero = calcularNumeroArcano(dia, mes);
    this.router.navigate(['/resultado', numero], { queryParams: { dia, mes } });
  }
}
