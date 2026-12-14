import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('debería mostrar el título del home', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigate(['/']);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Descubre tu carta para el 2027'
    );
    expect(compiled.querySelector('header')?.textContent).toContain('BellatrixTarot');
  });

  it('debería enfocar el título al navegar a otra pantalla', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigate(['/']);
    fixture.detectChanges();

    await router.navigate(['/detalle', 6]);
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(document.activeElement).toBe(compiled.querySelector('h1'));
  });

  it('debería mostrar la fecha consultada en el resultado', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigate(['/resultado', 0], { queryParams: { dia: 17, mes: 12 } });
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Fecha consultada');
    expect(compiled.textContent).toContain('17 de Diciembre');
  });

  it('no debería mostrar la fecha si falta o no coincide con el arcano', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigate(['/resultado', 0]);
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    fixture.detectChanges();

    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).not.toContain('Fecha consultada');

    await router.navigate(['/resultado', 6], { queryParams: { dia: 17, mes: 12 } });
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();
    fixture.detectChanges();

    compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).not.toContain('Fecha consultada');
  });
});
