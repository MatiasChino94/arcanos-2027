# BellatrixTarot · Arcano 2027

Aplicación web que calcula tu **arcano mayor del año** a partir de tu día y mes de nacimiento.

El resultado muestra la carta que te acompaña durante 2027, un mensaje central y un acceso a la lectura detallada con significado, luz, sombra, predicciones por área y un consejo.

## Stack

- Angular 21 standalone, signals y detección zoneless.
- Tailwind CSS v4 con tokens de diseño propios.
- Vitest para tests unitarios.
- Prerender (SSG) de las pantallas públicas durante el build.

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

## Prerender y despliegue

`npm run build` genera `dist/arcano/browser/` con **45 páginas estáticas**: el inicio, los 22 detalles y los 22 resultados.

- Las rutas parametrizadas se listan en `prerender-routes.txt`. Si se agregan o cambian rutas, hay que actualizar ese archivo.
- El HTML no prerenderizado se genera como `index.csr.html`.
- En un hosting estático, las rutas limpias deben resolverse a su `index.html`, y las rutas desconocidas deben caer al `index.html` raíz para que el guard redirija al inicio.

## Tests

Los tests cubren:

- Cálculo del arcano y validación de fechas (incluido el 29/2).
- Búsqueda de arcanos por número.
- Metadatos SEO.
- Pipe de números romanos.
- Rutas, guard de parámetros y foco al cambiar de pantalla.

## Año de la campaña

El año visible en la interfaz se centraliza en `src/app/config.ts` (`ANIO`). El contenido de `src/app/data/arcanos-mayores.ts` está escrito para la campaña 2027; para reutilizar la app en otro año hay que actualizar la constante y revisar los textos de la data que mencionan el año.
