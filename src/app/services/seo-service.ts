import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ANIO } from '../config';

export const SEO_POR_DEFECTO = {
  titulo: `BellatrixTarot - Arcano ${ANIO} | Tu Carta de Tarot del Año`,
  descripcion:
    `Descubre el arcano mayor que guía tu ${ANIO} según tu fecha de nacimiento: lectura detallada, luz y sombra, y predicciones en amor, trabajo y bienestar.`,
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  actualizar(titulo: string, descripcion: string): void {
    const resumen = this.resumir(descripcion);

    this.title.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: resumen });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: resumen });
    this.meta.updateTag({ name: 'twitter:title', content: titulo });
    this.meta.updateTag({ name: 'twitter:description', content: resumen });
  }

  /** Recorta la descripción en un límite razonable para buscadores. */
  private resumir(texto: string, maximo = 155): string {
    if (texto.length <= maximo) {
      return texto;
    }

    return `${texto.slice(0, maximo).replace(/\s+\S*$/, '')}…`;
  }
}
