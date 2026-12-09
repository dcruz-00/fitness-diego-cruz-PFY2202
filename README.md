# Pulso · Seguimiento de entrenamientos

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
| Pruebas unitarias con Jest + React Testing Library | 12 archivos `*.test.js(x)` en `src/`, 65 pruebas |
| MSW para todas las integraciones con el backend | Los mismos handlers sirven al navegador (`msw/browser`) y a Jest (`msw/node`) |
| Cobertura ≥ 70 % en Stmts, Funcs y Lines | 100 % · 100 % · 100 % (umbral de 70 % configurado en `jest.config.js`) |
| Cypress con al menos 4 pruebas E2E | `cypress/e2e/` (4 pruebas) |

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
| `npm run test:coverage` | Pruebas con reporte de cobertura (`coverage/index.html`) |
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
├── api/          cliente HTTP para la API REST (ErrorApi con mensaje y código)
├── componentes/  piezas de interfaz (tarjeta, filtro, ejercicios, errores, carga…)
├── graphql/      cliente de Apollo, consulta y traducción de errores
├── hooks/        usePeticion (useState + useEffect, con reintento y cancelación)
├── mocks/        datos, handlers de MSW, worker (navegador) y servidor (Jest)
├── paginas/      Lista, Detalle, Mi plan y Página no encontrada
├── plan/         reductor, contexto, proveedor y almacenamiento del plan
├── pruebas/      configuración de Jest y función para renderizar la app
└── utilidades/   formato de duración, categorías y cantidades
cypress/e2e/      pruebas E2E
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

### Cobertura

```
npm run test:coverage
```

| Stmts | Branch | Funcs | Lines |
| --- | --- | --- | --- |
| 100 % | 98,91 % | 100 % | 100 % |

Se excluyen `src/main.jsx` y `src/mocks/browser.js`, que solo corren en el navegador. La única rama sin cubrir es el mensaje de respaldo de `graphql/errores.js` para un error GraphQL que llega sin mensajes, caso que esta app no produce.

![Reporte de cobertura de Jest](docs/capturas/cobertura-jest.png)

### Dos detalles de la configuración (`src/pruebas/setup.js`)

- **Precalentar `fetch`**: la primera petición de cada proceso de Jest hace que undici (el `fetch` de Node) prepare su parser HTTP. Si eso pasa con MSW activo, el interceptor a veces deja salir la petición a la red real y la prueba falla al azar. Antes de activar MSW se hace una petición a un servidor local de Node.
- **Esperar peticiones pendientes**: Apollo no cancela sus consultas al desmontar un componente. Después de cada prueba se espera a que terminen las peticiones en curso antes de reiniciar los handlers, para que una petición atrasada no use los handlers de la prueba siguiente.

## Pruebas E2E (Cypress)

`cypress.config.js` usa `baseUrl` http://localhost:5173. MSW funciona en el navegador igual que en desarrollo, así que Cypress prueba la app completa con las APIs simuladas. Los selectores usan textos visibles y la estructura de la página, como lo haría un usuario. Cypress limpia `localStorage` entre pruebas, así que cada una parte con el plan vacío.

| Archivo | Flujo del usuario |
| --- | --- |
| `listado.cy.js` | Ve los 8 entrenamientos con duración y categoría, filtra por Fuerza (2) y vuelve a Todas |
| `detalle.cy.js` | Abre *Piernas y glúteos*: duración, categoría, 300 kcal y 4 ejercicios; vuelve atrás con el filtro intacto y con el enlace de regreso |
| `mi-plan.cy.js` | Agrega dos entrenamientos, marca uno como completado (1 de 2), recarga la página y el avance sigue; quita otro |
| `rutas.cy.js` | Entrenamiento inexistente (404) y ruta desconocida, con regreso al listado |

```bash
npm run test:e2e
```

Si npm tiene bloqueados los scripts de instalación, el binario de Cypress no se descarga solo; en ese caso: `npx cypress install`.

![Resultado de las pruebas E2E](docs/capturas/cypress-resultado.png)

## Tecnologías

Vite 8 · React 19 · React Router 8 · Apollo Client 4 · GraphQL 17 · MSW 3 · Tailwind CSS 4 · ESLint 10 · Jest 30 · React Testing Library 16 · Cypress 16
