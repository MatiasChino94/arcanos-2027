import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';

describe('rutas', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    router = TestBed.inject(Router);
  });

  it('acepta números de arcano del 0 al 21', async () => {
    await router.navigate(['/detalle', 0]);
    expect(router.url).toBe('/detalle/0');

    await router.navigate(['/resultado', 21]);
    expect(router.url).toBe('/resultado/21');
  });

  it('redirige al inicio con números fuera de rango o inválidos', async () => {
    await router.navigate(['/detalle', 22]);
    expect(router.url).toBe('/');

    await router.navigate(['/resultado', -1]);
    expect(router.url).toBe('/');

    await router.navigate(['/detalle', 6.5]);
    expect(router.url).toBe('/');

    await router.navigate(['/detalle', 'abc']);
    expect(router.url).toBe('/');
  });

  it('redirige rutas desconocidas al inicio', async () => {
    await router.navigate(['/no-existe']);
    expect(router.url).toBe('/');
  });
});
