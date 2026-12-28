# <img src="public/favicon.svg" alt="BellatrixTarot" width="32" align="center" /> BellatrixTarot — Arcano 2027

Aplicación web desarrollada con **Angular 21**, **SSR/Prerendering** y **Tailwind CSS 4** que calcula el **Arcano Mayor** que guía tu año **2027** a partir de tu día y mes de nacimiento. Ofrece una experiencia visual cuidada, lectura rápida del resultado y una vista detallada con significado, luz y sombra, predicciones por área (amor, trabajo y bienestar) y consejo anual.

[![Angular](https://img.shields.io/badge/Angular-21.2.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![Angular SSR](https://img.shields.io/badge/Angular%20SSR-21.2.33-C3002F?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/guide/ssr)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.12-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8.0-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4.0.8-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Prettier](https://img.shields.io/badge/Prettier-3.8.1-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](https://prettier.io/)

---

## Tabla de contenidos

- [Capturas de pantalla](#capturas-de-pantalla)
- [Características principales](#características-principales)
- [Arquitectura y estructura del proyecto](#arquitectura-y-estructura-del-proyecto)
- [Requisitos previos e instalación](#requisitos-previos-e-instalación)
- [Scripts disponibles](#scripts-disponibles)
- [Despliegue](#despliegue)
- [Pruebas unitarias](#pruebas-unitarias)

---

## Capturas de pantalla

| Vista | Descripción |
| :--- | :--- |
| **Inicio** | Formulario de fecha de nacimiento (día y mes) y tarjeta de espera antes de revelar la carta. |
| **Resultado** | Presentación del arcano calculado para el 2027 junto con la fecha consultada y opción para volver a consultar. |
| **Lectura detallada** | Ficha completa con palabras clave, elemento, regencia, clave del año, significado, luz y sombra, predicciones y consejo. |

### Pantalla de inicio
![Pantalla de inicio de BellatrixTarot - Arcano 2027](docs/images/img1.JPG)

### Pantalla de resultado
![Pantalla de resultado mostrando el arcano El Carro para el 2027](docs/images/img2.JPG)

### Pantalla de lectura detallada
![Pantalla de lectura detallada de El Carro con ficha astrológica, significado, luz y sombra](docs/images/img3.JPG)

### Muestra de cartas del proyecto (`public/assets/cartas/`)

El proyecto incluye las 22 ilustraciones de los Arcanos Mayores en formato `.webp` junto con el reverso oficial.

| Reverso | 0 · El Loco | I · El Mago | VII · El Carro | XVII · La Estrella | XXI · El Mundo |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="public/assets/cartas/reverso.webp" alt="Reverso" width="110" /> | <img src="public/assets/cartas/00-el-loco.webp" alt="El Loco" width="110" /> | <img src="public/assets/cartas/01-el-mago.webp" alt="El Mago" width="110" /> | <img src="public/assets/cartas/07-el-carro.webp" alt="El Carro" width="110" /> | <img src="public/assets/cartas/17-la-estrella.webp" alt="La Estrella" width="110" /> | <img src="public/assets/cartas/21-el-mundo.webp" alt="El Mundo" width="110" /> |

---

## Características principales

- **Cálculo numerológico del arcano anual**: suma los dígitos del día, mes y año configurado (`ANIO = 2027` en `src/app/config.ts`) y los reduce a un Arcano Mayor entre `0` y `21` (si la suma da `22`, retorna `0`, *El Loco*).
- **Validación real de fechas**: verifica fechas válidas en calendario incluyendo años bisiestos (por ejemplo, `29 de febrero`).
- **Enrutamiento con lazy loading y guard de validación**: las vistas `/resultado/:numeroArcano` y `/detalle/:numeroArcano` se cargan bajo demanda y están protegidas por el guard funcional `arcanoValido` (solo admite enteros de `0` a `21`; cualquier otra ruta redirige al inicio).
- **Prerenderizado estático (SSG) e hidratación**: genera las 45 rutas definidas en `prerender-routes.txt` (`/`, `/resultado/0`–`21` y `/detalle/0`–`21`) con `provideClientHydration(withEventReplay())` para mejorar el rendimiento y el SEO.
- **SEO dinámico**: el servicio `SeoService` actualiza automáticamente el `<title>`, `meta description`, etiquetas Open Graph y Twitter Cards según el arcano consultado.
- **Lectura completa de los 22 Arcanos Mayores**: incluye subtítulo, palabras clave, elemento, regencia, clave del año, significado, luz y sombra, predicciones (amor, trabajo y bienestar) y consejo para el 2027.
- **Pipe personalizado de números romanos**: `RomanoPipe` formatea el número del arcano a notación romana (conservando `0` para *El Loco*).
- **Interfaz moderna y accesible**: construida con Tailwind CSS 4 (`@tailwindcss/forms`), diseño responsivo, soporte para modo claro/oscuro, navegación por teclado y atributos ARIA.
- **Configuración de año centralizada**: no requiere backend ni variables de entorno; cambiar `ANIO` en `src/app/config.ts` actualiza el cálculo y los textos dinámicos.

---

## Arquitectura y estructura del proyecto

### Flujo de navegación y datos

```mermaid
flowchart LR
    A["/ (PantallaInicioComponent)"] -->|"Ingresa día y mes"| B["arcano-calculo.ts\ncalcularNumeroArcano()"]
    B -->|"Navega con :numeroArcano (0..21)"| C{"Guard arcanoValido"}
    C -->|"Válido"| D["/resultado/:numeroArcano\n(Lazy Loading)"]
    C -->|"Inválido"| A
    D -->|"Ver lectura completa"| E["/detalle/:numeroArcano\n(Lazy Loading)"]
    D --> F["ArcanoService\n(Map en memoria)"]
    E --> F
    F --> G["arcanos-mayores.ts\n(22 Arcanos)"]
    D --> H["SeoService\n(Title / OG / Twitter)"]
    E --> H
```

### Árbol de carpetas (`src/app`)

```text
src/app/
├── components/
│   ├── carta-espera/         # Tarjeta ilustrativa de espera en el inicio
│   ├── formulario-fecha/     # Formulario de día y mes con validación
│   ├── header-bar/           # Barra superior de navegación y marca
│   ├── hero/                 # Encabezado principal de la landing
│   ├── pantalla-inicio/      # Vista "/" (Hero + Formulario + Carta de espera)
│   ├── pantalla-resultado/   # Vista "/resultado/:numeroArcano" (lazy)
│   └── pantalla-detalle/     # Vista "/detalle/:numeroArcano" (lazy)
├── data/
│   └── arcanos-mayores.ts    # Catálogo completo de los 22 Arcanos Mayores
├── models/
│   └── arcano.model.ts       # Interfaces TypeScript (Arcano, Predicciones, Consejo, etc.)
├── pipes/
│   ├── romano-pipe.ts        # Conversión de número de arcano a romano
│   └── romano-pipe.spec.ts
├── services/
│   ├── arcano-service.ts     # Acceso indexado (Map) a los arcanos por número
│   ├── arcano-service.spec.ts
│   ├── seo-service.ts        # Actualización dinámica de metadatos SEO / Open Graph
│   └── seo-service.spec.ts
├── utils/
│   ├── arcano-calculo.ts     # Validación, formateo de fechas y cálculo del arcano
│   └── arcano-calculo.spec.ts
├── app.config.server.ts      # Configuración de renderizado en servidor (SSR)
├── app.config.ts             # Providers globales (Router, Hydration, Event Replay)
├── app.html                  # Plantilla raíz
├── app.routes.ts             # Rutas, lazy loading y guard arcanoValido
├── app.routes.spec.ts
├── app.spec.ts
├── app.ts                    # Componente raíz
└── config.ts                 # Constante global ANIO = 2027
```

---

## Requisitos previos e instalación

### Requisitos previos

- **Node.js**: versión `22` (la misma configurada en `netlify.toml`) o superior compatible con Angular 21.
- **npm**: versión `11.6.2` o compatible.
- **Angular CLI** (opcional, se puede ejecutar mediante `npm run ng`).

### Paso a paso

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/MatiasChino94/arcanos-2027.git
   cd arcanos-2027
   ```

2. **Instalar las dependencias**

   ```bash
   npm install
   ```

3. **Configuración (sin `environment.ts`)**

   Este proyecto es 100 % frontend y **no requiere archivos `environment.ts` ni variables de entorno** para ejecutarse. Si deseas cambiar el año objetivo del cálculo, edita la constante en `src/app/config.ts`:

   ```ts
   export const ANIO = 2027;
   ```

4. **Iniciar el servidor de desarrollo**

   ```bash
   npm start
   ```

   También puedes ejecutar `npx ng serve`. La aplicación estará disponible en [http://localhost:4200/](http://localhost:4200/) y se recargará automáticamente al detectar cambios.

---

## Scripts disponibles

| Script | Comando | Descripción |
| :--- | :--- | :--- |
| `start` | `npm start` (`ng serve`) | Inicia el servidor de desarrollo en `http://localhost:4200/` con recarga en vivo. |
| `build` | `npm run build` (`ng build`) | Compila la aplicación para producción en `dist/arcano/` y prerenderiza las 45 rutas de `prerender-routes.txt`. |
| `watch` | `npm run watch` (`ng build --watch --configuration development`) | Compila en modo desarrollo y observa cambios en los archivos continuamente. |
| `test` | `npm test` (`ng test`) | Ejecuta los tests unitarios con **Vitest** y `jsdom` mediante `@angular/build:unit-test`. |
| `ng` | `npm run ng` (`ng`) | Expone el CLI de Angular local para ejecutar comandos y schematics (ej. `npm run ng -- generate component`). |

---

## Despliegue

El repositorio incluye configuración lista para **Netlify** en `netlify.toml`:

- **Build command**: `npm run build`
- **Publish directory**: `dist/arcano/browser`
- **Node version**: `22`
- **Redirects**: fallback SPA (`/*` → `/index.html`, status `200`) sin `force` para priorizar los HTML estáticos prerenderizados (`/`, `/resultado/:n`, `/detalle/:n`).

---

## Pruebas unitarias

Las pruebas cubren el cálculo y validación de fechas, el pipe de números romanos, los servicios (`ArcanoService` y `SeoService`), la configuración de rutas/guards y el componente raíz. Para correrlas:

```bash
npm test
```
