import { CanActivateFn, Router, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { ArcanoService } from './services/arcano-service';
import { PantallaInicioComponent } from './components/pantalla-inicio/pantalla-inicio.component';
import { PantallaResultadoComponent } from './components/pantalla-resultado/pantalla-resultado.component';
import { PantallaDetalleComponent } from './components/pantalla-detalle/pantalla-detalle.component';

/** Deja pasar solo si el número de arcano existe; si no, vuelve al inicio. */
const arcanoValido: CanActivateFn = (route) => {
  const numero = Number(route.paramMap.get('numeroArcano'));
  const existe = inject(ArcanoService).obtenerArcano(numero) !== undefined;
  return existe ? true : inject(Router).createUrlTree(['/']);
};

export const routes: Routes = [
  { path: '', component: PantallaInicioComponent },
  {
    path: 'resultado/:numeroArcano',
    component: PantallaResultadoComponent,
    canActivate: [arcanoValido],
  },
  {
    path: 'detalle/:numeroArcano',
    component: PantallaDetalleComponent,
    canActivate: [arcanoValido],
  },
  { path: '**', redirectTo: '' },
];
