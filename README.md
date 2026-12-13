# MoviCampus · MVP (Actividad 3)

MVP solo front-end de **MoviCampus**, la plataforma de consulta de rutas y horarios hacia y desde el campus. Lema: "Tu campus, a un viaje de distancia". Alcance: solo consulta; sin GPS, pagos ni reservas.

Este repositorio contiene la **base del proyecto y la funcionalidad principal (integrante 1)**: filtros por barrio de origen, sentido y jornada, rutas sugeridas, listado de rutas y horarios, y detalle de ruta con paraderos y salidas. Login/Registro, Gestión y Reportes existen como vistas vacías, navegables y marcadas con `TODO(integrante N)` para que los demás las completen.

> Todos los datos de `src/data/routes.ts` son **de ejemplo y ficticios**; la interfaz lo indica. No hay backend ni base de datos.

Referencia de diseño: prototipo de alta fidelidad de la Act. 2 (Figma, UI Kit: azul `#2563C7`, azul oscuro `#17365D`, azul claro `#EAF2FC`, gris `#F5F7FA` / `#64748B`, Inter).

## Requisitos
Node 20 o superior (probado con Node 24) y npm.

## Comandos
```bash
npm install            # instala dependencias
npm run dev            # servidor de desarrollo (http://localhost:5173)
npm test               # pruebas (Vitest + Testing Library)
npm run test:coverage  # pruebas con cobertura (v8); informe en consola y coverage/
npm run build          # tsc -b (tipos) + build de producción en dist/
npm run preview        # sirve dist/ localmente (http://localhost:4173)
```
Los resultados de la última ejecución (pruebas y cobertura medida) están en `docs/resultados_pruebas.txt`. Capturas de escritorio y móvil en `docs/capturas/`.

## Estructura
```
src/
  main.tsx, App.tsx      punto de entrada y composición de vistas
  types/                 tipos (Route, RouteFilters, View...)
  data/routes.ts         datos de ejemplo ficticios (+ aviso visible)
  services/              lógica pura: filtrar, normalizar, jornada, formato de fecha
  hooks/                 useNavigation (vista actual) y useRouteFilters (filtros)
  components/
    layout/              Header (barra superior común) y Footer
    routes/              FilterPanel, RouteCard, RouteList, RouteDetail, HomeView, RoutesView
    shared/              PlaceholderView (vista pendiente)
    auth/                LoginView, RegisterView        -> TODO(integrante 2)
    admin/               ManagementView                 -> TODO(integrante 3)
    reports/             ReportsView                    -> TODO(integrante 4)
  styles/tokens.css      tokens del UI Kit como variables CSS en :root
  styles/app.css         estilos: solo var(--...), clases BEM, mobile-first
  test/setup.ts          configuración de Testing Library
```
Las pruebas viven junto al código que prueban (`*.test.ts(x)`).

## Decisiones
- **Navegación por estado interno, sin react-router.** Son 7 vistas, sin deep links ni URLs compartibles requeridas, y evita una dependencia más (YAGNI) y problemas de rutas al desplegar en GitHub Pages. Si el grupo necesita URLs por vista, `useNavigation` es el único punto a reemplazar.
- **Separación types / data / services / hooks / components.** La lógica de filtrado es una función pura (`filterRoutes`) fácil de probar y de reutilizar (Reportes, Gestión). Los componentes solo pintan; los hooks guardan el estado.
- **Filtros elevados a `App`.** `useRouteFilters` se usa en `App` para que los filtros aplicados se conserven al abrir un detalle y volver.
- **Sin librerías de UI ni de estado.** React + CSS propio con tokens. Inter se carga desde Google Fonts (`index.html`) con fuentes del sistema como respaldo.
- **Estilos:** `tokens.css` define colores, tipografía en rem, espaciados, bordes, sombras y tamaños; `app.css` solo usa `var(--...)`. El único valor suelto es el punto de quiebre `48rem` en el `@media` (CSS no admite `var()` ahí). Mobile-first con flexbox/grid.
- **Accesibilidad básica:** `label` en todos los campos, `fieldset/legend` para el sentido, `aria-current` en la navegación, `role="status"` en el contador de resultados, foco visible, enlace "Saltar al contenido" y foco al contenido al cambiar de vista.
- **Jornadas:** mañana antes de las 12:00, tarde de 12:00 a 17:59 y noche desde las 18:00 (definición del MVP; se deduce de la hora de cada salida).
- **Fuera del panel por ahora:** el filtro por tipo de transporte (RF-05) y la comparación de alternativas (RF-08) no se construyeron en esta primera entrega; el tipo de transporte sí se muestra en cada ruta.

## Cómo sumar tu módulo
Las vistas de tu módulo ya están conectadas en `App.tsx` y en la barra superior; solo reemplaza el contenido del archivo indicado en su `TODO(integrante N)`.

1. Actualiza `main` e inicia tu rama: `git checkout main && git pull` y `git checkout -b dev/<tu-nombre>`.
2. Trabaja en tus archivos (vista en `components/<modulo>/`, lógica en `services/`, estado en `hooks/`, tipos en `types/`, estilos con clases BEM nuevas al final de `app.css` usando solo `var(--...)`). Evita tocar archivos de otros para reducir conflictos.
3. Commits pequeños y frecuentes, con prefijo: `feat:`, `fix:`, `test:`, `style:`, `docs:`.
4. Antes de subir: `npm test` y `npm run build` deben pasar. Agrega pruebas de tu módulo.
5. `git push -u origin dev/<tu-nombre>` y abre un **pull request hacia `main`**.

| Integrante | Módulo | Archivo de partida |
|---|---|---|
| 2 | Login y Registro | `components/auth/` |
| 3 | Gestión de información (crear, editar, desactivar) | `components/admin/ManagementView.tsx` |
| 4 | Reportes y adaptación móvil | `components/reports/ReportsView.tsx` |
| 5 | Usabilidad, backlog, User Flow / Journey Map, video | documentación |

Nota para Gestión y Reportes: los datos hoy son una constante importada (`data/routes.ts`). Para que los cambios se vean en el listado, mueve `routes` a un estado compartido (por ejemplo, un hook en `App` que se pase por props) en lugar de mutar el archivo.

## Despliegue (pasos; no ejecutados)
El resultado de `npm run build` es la carpeta estática `dist/`. `base` se controla con la variable `VITE_BASE` (por defecto `/`).

**Netlify**: Add new site > Import from Git, comando `npm run build`, carpeta `dist`. O por arrastre: ejecutar `npm run build` y arrastrar `dist/` a Netlify Drop.

**Vercel**: Add New > Project > importar el repositorio; framework Vite, comando `npm run build`, salida `dist`.

**GitHub Pages**: construir con la subruta del repositorio, `VITE_BASE=/<nombre-repo>/ npm run build` (en PowerShell: `$env:VITE_BASE='/<nombre-repo>/'; npm run build`), y publicar `dist/` en la rama `gh-pages` o con una GitHub Action de Pages; luego activar Pages en Settings.

El enlace de despliegue y el del repositorio aún no existen: **PENDIENTE** hasta que el grupo los cree.
