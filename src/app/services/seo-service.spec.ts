import { TestBed } from '@angular/core/testing';
import { SeoService } from './seo-service';

describe('SeoService', () => {
  let service: SeoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoService);
  });

  it('actualiza el título y la descripción', () => {
    service.actualizar('Título de prueba', 'Descripción de prueba');

    expect(document.title).toBe('Título de prueba');
    expect(
      document.querySelector('meta[name="description"]')?.getAttribute('content')
    ).toBe('Descripción de prueba');
    expect(
      document.querySelector('meta[property="og:title"]')?.getAttribute('content')
    ).toBe('Título de prueba');
  });

  it('recorta las descripciones demasiado largas', () => {
    service.actualizar('Título', 'a'.repeat(200));

    const contenido =
      document.querySelector('meta[name="description"]')?.getAttribute('content') ??
      '';

    expect(contenido.length).toBeLessThanOrEqual(156);
    expect(contenido.endsWith('…')).toBe(true);
  });
});
