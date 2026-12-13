# Pulso · Seguimiento de entrenamientos

[![Calidad](https://github.com/dcruz-00/fitness-diego-cruz-PFY2202/actions/workflows/calidad.yml/badge.svg)](https://github.com/dcruz-00/fitness-diego-cruz-PFY2202/actions/workflows/calidad.yml)

Aplicación React para registrar y seguir planes de ejercicio. Lista entrenamientos desde una **API REST simulada** y muestra los detalles de cada uno (ejercicios, repeticiones y calorías) desde una **API GraphQL simulada**. Ambas APIs se simulan con **MSW**.

Actividad sumativa de la semana 8 de Desarrollo Frontend II (PFY2202), forma B: *Desarrollando componentes frontend con calidad en el código*.

## Requerimientos cubiertos

| Requerimiento | Dónde está |
| --- | --- |
| HTML, JavaScript, CSS y React | Vite + React 19, estilos con Tailwind CSS |
| API REST mock que lista entrenamientos (título, duración y categoría) | `src/mocks/handlers.js` → `GET /api/entrenamientos` y `GET /api/entrenamientos/:id` |
| API GraphQL mock con ejercicios, repeticiones y calorías | `src/mocks/handlers.js` → consulta `DetalleEntrenamiento` en `/graphql` (Apollo Client) |
| Listar entrenamientos y ver el detalle de cada uno | `src/paginas/ListaEntrenamientos.jsx` y `src/paginas/DetalleEntrenamiento.jsx` |
| Registrar y seguir el plan de ejercicio | `src/paginas/MiPlan.jsx` (agregar, marcar completado, quitar; se guarda en `localStorage`) |
| Linting | ESLint 10 con reglas propias (`eslint.config.js`) |
| Pruebas unitarias con Jest + React Testing Library | 14 archivos `*.test.js(x)` en `src/`, 72 pruebas |
| MSW para todas las integraciones con el backend | Los mismos handlers sirven al navegador (`msw/browser`) y a Jest (`msw/node`) |
| Cobertura ≥ 70 % en Stmts, Funcs y Lines (90 % para CL según la pauta) | 100 % · 100 % · 100 %. Jest falla si baja del **90 %** (`coverageThreshold` en `jest.config.js`); reporte versionado en `docs/cobertura/` |
| Cypress con al menos 4 pruebas E2E | `cypress/e2e/`: 9 pruebas en 4 archivos |

## Cómo ejecutar

Requisitos: Node.js 22 o superior.

```bash
npm install
npm run dev            # http://localhost:5173
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con las APIs simuladas |
| `npm run build` / `npm run preview` | Compila y sirve la versión de producción |
| `npm run lint` / `npm run lint:fix` | Revisa (y corrige lo automático) con ESLint |
| `npm test` | Pruebas unitarias y de integración con Jest |
| `npm run test:coverage` | Pruebas con reporte de cobertura (`coverage/index.html`); falla bajo 90 % |
| `npm run cobertura:guardar` | Actualiza el reporte versionado en `docs/cobertura/` |
| `npm run test:e2e` | Levanta `npm run dev` y ejecuta Cypress sin interfaz |
| `npm run cy:open` | Abre Cypress con interfaz (con `npm run dev` corriendo) |

## Funcionalidades

- **Listado** de entrenamientos con duración y categoría, y filtro por categoría (Cardio, Fuerza, Flexibilidad, Core). El filtro queda en la URL (`?categoria=fuerza`), así que se conserva al volver atrás.
- **Detalle** de cada entrenamiento: resumen desde REST (título, duración y categoría) y, desde GraphQL, las calorías estimadas y los ejercicios con series y repeticiones.
- **Mi plan**: agregar o quitar entrenamientos desde su detalle, marcarlos como completados y ver el avance (`1 de 2 completados` y una barra de progreso). El plan se guarda en el navegador.
- **Estados de carga, error y vacío**: avisos de carga, mensajes de error con botón *Reintentar*, entrenamiento inexistente (404) y página no encontrada.
- Diseño responsivo (móvil y escritorio): [captura del detalle en móvil](docs/capturas/detalle-movil.png).

| Listado | Detalle | Mi plan |
| --- | --- | --- |
| ![Listado](docs/capturas/listado.png) | ![Detalle](docs/capturas/detalle.png) | ![Mi plan](docs/capturas/mi-plan.png) |

## APIs simuladas (MSW)

MSW intercepta las peticiones en el navegador con un *service worker* (`public/mockServiceWorker.js`) y en Jest con `setupServer`. Los datos están en `src/mocks/datos.js`.

**REST**

| Método y ruta | Respuesta |
| --- | --- |
| `GET /api/entrenamientos` | `[{ id, titulo, duracion, categoria }]` |
| `GET /api/entrenamientos/:id` | `{ id, titulo, duracion, categoria }` o `404` |

**GraphQL** (`POST /graphql`)

```graphql
query DetalleEntrenamiento($id: ID!) {
  entrenamiento(id: $id) {
    id
    calorias
    ejercicios {
      nombre
      series
      repeticiones
    }
  }
}
```

Si el entrenamiento no existe, `entrenamiento` es `null`.

## Estructura

```
src/
├── api/          cliente HTTP para la API REST y mensajes de error compartidos con GraphQL
├── componentes/  piezas de interfaz (tarjeta, filtro, ejercicios, errores, carga…)
├── graphql/      cliente de Apollo, consulta y traducción de errores de Apollo
├── hooks/        usePeticion (useState + useEffect, con reintento y cancelación)
├── mocks/        datos, handlers de MSW, arranque, worker (navegador) y servidor (Jest)
├── paginas/      Lista, Detalle, Mi plan y Página no encontrada
├── plan/         reductor, contexto, proveedor y almacenamiento del plan
├── pruebas/      configuración de Jest y función para renderizar la app
└── utilidades/   formato de duración, categorías y cantidades
cypress/e2e/      pruebas E2E
docs/cobertura/   reporte de cobertura versionado
scripts/          guardar-cobertura.js (actualiza ese reporte)
.github/workflows/ revisión automática en GitHub Actions
```

## Linting con ESLint

La configuración está en `eslint.config.js` (formato *flat* de ESLint 10) y se separa por tipo de archivo:

| Archivos | Configuración |
| --- | --- |
| Código de la app (`.js`, `.jsx`) | `@eslint/js` recomendado, reglas de hooks de React y de React Refresh |
| Pruebas de Jest | `eslint-plugin-jest` y `eslint-plugin-testing-library` (React) |
| Pruebas de Cypress | `eslint-plugin-cypress` |

Reglas propias del proyecto:

| Regla | Nivel | Para qué |
| --- | --- | --- |
| `no-unused-vars` | error | Detecta variables e importaciones sin usar |
| `eqeqeq` | error | Obliga a usar `===` y `!==` |
| `curly` (`multi-line`) | error | Llaves obligatorias en bloques de varias líneas |
| `prefer-const` / `no-var` | error | Variables con `const` o `let` |
| `no-console` | warn | Evita `console.log` olvidados (permite `warn` y `error`) |
| `object-shorthand` | warn | Propiedades abreviadas (`{ id }` en vez de `{ id: id }`) |
| `capitalized-comments` | warn | Comentarios que empiezan con mayúscula |
| `jest/consistent-test-it` | error | Las pruebas usan siempre `test` |

`npm run lint` revisa todo el proyecto sin errores ni advertencias. En VS Code, `.vscode/settings.json` activa la corrección automática al guardar (`source.fixAll.eslint`) y `.vscode/extensions.json` recomienda la extensión de ESLint.

## Pruebas unitarias e integración (Jest + RTL + MSW)

Jest 30 corre en modo ESM (`--experimental-vm-modules`) porque MSW, React Router y Apollo se publican como ESM. Babel solo transforma el JSX. El entorno es `jest-fixed-jsdom`, que usa el `fetch` de Node para que MSW lo intercepte.

Las pruebas usan las **mismas** respuestas simuladas que el navegador; para los casos de error se agregan handlers con `servidor.use(...)` dentro de cada prueba. Las peticiones sin handler hacen fallar la prueba (`onUnhandledFrame: 'error'`).

| Archivo | Qué prueba |
| --- | --- |
| `utilidades/formato.test.js` | Formato de duración, nombres de categoría y singular/plural |
| `api/cliente.test.js` | Respuesta correcta, 404, 500, sin conexión y cancelación |
| `api/mensajes.test.js` | Mensajes de error por código HTTP |
| `hooks/usePeticion.test.jsx` | Carga, error, reintento, cambio de ruta y cancelación al desmontar |
| `plan/reductor.test.js` | Agregar (sin duplicar), quitar, marcar completado y acción inválida |
| `plan/almacenamiento.test.js` | Lectura y escritura en `localStorage`, datos dañados y cuota llena |
| `plan/contexto.test.jsx` | Uso de `usePlan` fuera del proveedor |
| `componentes/componentes.test.jsx` | Tarjeta, etiqueta, filtro, lista de ejercicios y mensaje de error |
| `paginas/ListaEntrenamientos.test.jsx` | Carga, filtro por categoría, URL, lista vacía, error y reintento, navegación |
| `paginas/DetalleEntrenamiento.test.jsx` | REST + GraphQL, 404, errores REST y GraphQL (mensaje, HTTP, red), reintentos, sin ejercicios |
| `paginas/MiPlan.test.jsx` | Plan vacío, agregar y quitar, completar, avance, recuperar lo guardado |
| `App.test.jsx` | Navegación principal y ruta desconocida |
| `mocks/handlers.test.js` | Contrato de las APIs simuladas (campos REST, 404, GraphQL y `null`) |
| `mocks/arranque.test.js` | Inicio del worker de MSW, acceso para Cypress solo en desarrollo y montaje aunque MSW falle |

### Cobertura

```
npm run test:coverage
```

| Stmts | Branch | Funcs | Lines |
| --- | --- | --- | --- |
| 100 % | 98,97 % | 100 % | 100 % |

Cómo comprobarla sin depender de este README:

- **Umbral en Jest:** `coverageThreshold` en `jest.config.js` exige 90 % de sentencias, funciones y líneas. Si la cobertura baja de eso, `npm run test:coverage` termina con error.
- **Reporte versionado:** `docs/cobertura/reporte.txt`, con la tabla de Jest por archivo. Se actualiza con `npm run cobertura:guardar` (`scripts/guardar-cobertura.js`), que también falla si la cobertura baja del 90 %.
- **GitHub Actions:** el workflow *Calidad* corre la cobertura en cada push y guarda el reporte HTML completo como artefacto (`reporte-cobertura`).

Se excluyen `src/main.jsx` (solo monta React en el navegador) y `src/mocks/browser.js` (crea el worker de MSW del navegador). El arranque de MSW y el respaldo cuando no logra iniciar están en `src/mocks/arranque.js`, que sí tiene pruebas. La única rama sin cubrir es el mensaje de respaldo de `graphql/errores.js` para un error GraphQL que llega sin mensajes, caso que esta app no produce.

![Reporte de cobertura de Jest](docs/capturas/cobertura-jest.png)

### Dos detalles de la configuración (`src/pruebas/setup.js`)

- **Precalentar `fetch`**: la primera petición de cada proceso de Jest hace que undici (el `fetch` de Node) prepare su parser HTTP. Si eso pasa con MSW activo, el interceptor a veces deja salir la petición a la red real y la prueba falla al azar. Antes de activar MSW se hace una petición a un servidor local de Node.
- **Esperar peticiones pendientes**: Apollo no cancela sus consultas al desmontar un componente. Después de cada prueba se espera a que terminen las peticiones en curso antes de reiniciar los handlers, para que una petición atrasada no use los handlers de la prueba siguiente.

## Pruebas E2E (Cypress)

`cypress.config.js` usa `baseUrl` http://localhost:5173. MSW funciona en el navegador igual que en desarrollo, así que Cypress prueba la app completa con las APIs simuladas. Los selectores usan textos visibles y la estructura de la página, como lo haría un usuario. Cypress limpia `localStorage` entre pruebas, así que cada una parte con el plan vacío.

Para probar los errores sin agregar controles a la interfaz, en desarrollo (`npm run dev`) MSW queda disponible en `window.msw` (ver `src/mocks/arranque.js`; en producción no existe). La prueba hace fallar una API con `worker.use(...)`, comprueba el mensaje y, antes de presionar *Reintentar*, vuelve a los handlers normales con `worker.resetHandlers()`.

| Archivo | Pruebas |
| --- | --- |
| `listado.cy.js` | 1) Ve los 8 entrenamientos con duración y categoría, filtra por Fuerza (2) y vuelve a Todas. 2) La API REST responde 500, aparece el error y *Reintentar* recupera el listado |
| `detalle.cy.js` | 1) Abre *Piernas y glúteos*: duración, categoría, 300 kcal y 4 ejercicios; vuelve atrás con el filtro intacto. 2) Enlace directo a `/entrenamientos/3`. 3) La API GraphQL falla: el resumen REST sigue visible y *Reintentar* carga los ejercicios |
| `mi-plan.cy.js` | 1) Agrega dos entrenamientos, marca uno como completado, recarga la página y el avance sigue; quita otro. 2) Vista móvil (iPhone X, 375 px): una columna, sin desplazamiento horizontal, y el plan se usa igual |
| `rutas.cy.js` | 1) Entrenamiento inexistente (404) con regreso al listado. 2) Ruta desconocida con regreso al listado |

```bash
npm run test:e2e
```

Si npm tiene bloqueados los scripts de instalación, el binario de Cypress no se descarga solo; en ese caso: `npx cypress install`.

![Resultado de las pruebas E2E](docs/capturas/cypress-resultado.png)

## Revisión automática (GitHub Actions)

`.github/workflows/calidad.yml` corre en cada push a `main` y en cada pull request:

| Job | Qué hace |
| --- | --- |
| ESLint y Jest con cobertura | `npm run lint` y `npm run test:coverage` (falla bajo 90 %); guarda el reporte HTML como artefacto |
| Cypress (E2E) | Levanta `npm run dev` y ejecuta las 9 pruebas E2E; si alguna falla, guarda las capturas |

El estado del último push se ve en el distintivo al inicio de este README y en la pestaña *Actions* del repositorio.

## Tecnologías

Vite 8 · React 19 · React Router 8 · Apollo Client 4 · GraphQL 17 · MSW 3 · Tailwind CSS 4 · ESLint 10 · Jest 30 · React Testing Library 16 · Cypress 16
