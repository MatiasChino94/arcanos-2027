import { CanActivateFn, Router, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { PantallaInicioComponent } from './components/pantalla-inicio/pantalla-inicio.component';

/** Deja pasar solo números de arcano válidos (0 a 21); si no, vuelve al inicio. */
const arcanoValido: CanActivateFn = (route) => {
  const numero = Number(route.paramMap.get('numeroArcano'));
  return Number.isInteger(numero) && numero >= 0 && numero <= 21
    ? true
    : inject(Router).createUrlTree(['/']);
};

export const routes: Routes = [
  { path: '', component: PantallaInicioComponent },
  {
    path: 'resultado/:numeroArcano',
    loadComponent: () =>
      import('./components/pantalla-resultado/pantalla-resultado.component').then(
        (m) => m.PantallaResultadoComponent
      ),
    canActivate: [arcanoValido],
  },
  {
    path: 'detalle/:numeroArcano',
    loadComponent: () =>
      import('./components/pantalla-detalle/pantalla-detalle.component').then(
        (m) => m.PantallaDetalleComponent
      ),
    canActivate: [arcanoValido],
  },
  { path: '**', redirectTo: '' },
];
