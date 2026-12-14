# BellatrixTarot · Arcano 2027

Aplicación web que calcula tu **arcano mayor del año** a partir de tu día y mes de nacimiento.

El resultado muestra la carta que te acompaña durante 2027, un mensaje central y un acceso a la lectura detallada con significado, luz, sombra, predicciones por área y un consejo. Cuando se consulta desde el formulario, la pantalla de resultado también muestra la fecha consultada.

## Stack

- Angular 21 standalone, signals y detección zoneless.
- Tailwind CSS v4 con tokens de diseño propios.
- Vitest para tests unitarios.
- Prerender (SSG) de las pantallas públicas durante el build.
- Despliegue estático en Netlify, sin servidor en runtime.

## Desarrollo

```bash
npm install
npm start
```

La app queda disponible en `http://localhost:4200/`.

## Comandos

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo con recarga automática |
| `npm run build` | Build de producción con prerender |
| `npx ng test --watch=false` | Tests unitarios, una sola corrida |

## Regla de cálculo

1. Se suman los dígitos del día, del mes y del año de la campaña (`2027` → `2 + 0 + 2 + 7 = 11`).
2. Si el total supera 21, se vuelve a sumar sus dígitos.
3. Si el total es exactamente 22, se interpreta como **El Loco (0)**.

Ejemplos:

| Fecha | Cálculo | Arcano |
|---|---|---|
| 17/12 | `8 + 3 + 11 = 22` | 0 · El Loco |
| 1/1 | `1 + 1 + 11 = 13` | 13 · La Muerte |
| 29/8 | `11 + 8 + 11 = 30 → 3` | 3 · La Emperatriz |
| 31/12 | `4 + 3 + 11 = 18` | 18 · La Luna |

Con la regla actual y el año 2027, los arcanos **1 (El Mago)**, **2 (La Sacerdotisa)** y **12 (El Colgado)** no son alcanzables. Es una consecuencia matemática de la regla, no un error de la app.

## Rutas

| Ruta | Pantalla |
|---|---|
| `/` | Inicio: hero, formulario y carta en espera |
| `/resultado/:numeroArcano` | Resultado del cálculo |
| `/detalle/:numeroArcano` | Lectura detallada del arcano |
| `**` | Redirección al inicio |

El guard de rutas solo acepta números enteros entre 0 y 21; cualquier otro valor redirige a `/`.

Al enviar el formulario, la app navega a `/resultado/:numeroArcano?dia=17&mes=12`. Los query params `dia` y `mes` son opcionales: la fecha consultada solo se muestra si la fecha es real y su cálculo coincide con el arcano de la URL; sin parámetros (por ejemplo, en un link compartido viejo o en el HTML prerenderizado) el resultado se muestra sin fecha. La ruta `/detalle/:numeroArcano` no lleva fecha.

## Estructura

```text
src/app/
├── components/        # Pantallas y componentes de UI
├── data/              # Los 22 arcanos mayores con su contenido
├── models/            # Tipos de la aplicación
├── pipes/             # Pipe para números romanos
├── services/          # Búsqueda de arcanos y metadatos SEO
├── utils/             # Cálculo y validación de fechas
├── app.routes.ts      # Rutas y guard de parámetros
└── config.ts          # Año de la campaña (ANIO)
```

- `utils/arcano-calculo.ts` concentra la lógica pura de meses, validación y número de arcano.
- `ArcanoService` solo se ocupa de buscar un arcano por número, así el inicio no descarga la data.
- `SeoService` actualiza título, descripción y metadatos sociales en cada pantalla.

## Prerender y despliegue en Netlify

`npm run build` genera `dist/arcano/browser/` con **45 páginas estáticas**: el inicio, los 22 detalles y los 22 resultados. El renderizado ocurre en tiempo de build (SSG con `@angular/platform-server`); en producción no hay servidor: Netlify sirve los archivos estáticos y el navegador los hidrata.

- Las rutas parametrizadas se listan en `prerender-routes.txt`. Si se agregan o cambian rutas, hay que actualizar ese archivo.
- El HTML no prerenderizado se genera como `index.csr.html`.
- El sitio está publicado en [bellatrixtarot-arcano2027.netlify.app](https://bellatrixtarot-arcano2027.netlify.app) y se despliega desde GitHub. La configuración vive en `netlify.toml` en la raíz del repo: comando `npm run build`, publish `dist/arcano/browser` y `NODE_VERSION=22`. Al conectar el repositorio en Netlify, el **base directory se deja vacío** y Netlify lee esos valores del `netlify.toml`.
- El fallback SPA (`/* → /index.html 200`, sin `force`) deja que las rutas no prerenderizadas carguen la app para que el guard redirija al inicio, sin tapar los HTML prerenderizados.
- El badge *Powered by Netlify* (Netlify HUD) está desactivado en Project configuration → *Powered by Netlify badge*; Netlify lo inyecta solo en el dominio `*.netlify.app`, no forma parte del código de la app.

## Tests

Los tests cubren:

- Cálculo del arcano, validación de fechas (incluido el 29/2) y formateo de la fecha consultada.
- Fecha consultada en el resultado: se muestra con `?dia=&mes=` válidos que coinciden con el arcano, y se oculta sin parámetros o ante un mismatch.
- Búsqueda de arcanos por número.
- Metadatos SEO.
- Pipe de números romanos.
- Rutas, guard de parámetros y foco al cambiar de pantalla.

## Año de la campaña

El año visible en la interfaz se centraliza en `src/app/config.ts` (`ANIO`). El contenido de `src/app/data/arcanos-mayores.ts` está escrito para la campaña 2027; para reutilizar la app en otro año hay que actualizar la constante y revisar los textos de la data que mencionan el año.
