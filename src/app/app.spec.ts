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
});
