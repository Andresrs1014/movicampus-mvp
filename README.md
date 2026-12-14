# MoviCampus · MVP (Actividad 3)

MVP solo front-end de **MoviCampus**, la plataforma de consulta de rutas y horarios hacia y desde el campus. Lema: "Tu campus, a un viaje de distancia". Alcance: solo consulta; sin GPS, pagos ni reservas.

**Autor:** Andrés Felipe Quintero Arcila · Análisis y diseño de sistemas · Corporación Universitaria Iberoamericana.

Funcionalidad principal: **consulta de rutas y horarios** (filtros por barrio de origen, sentido y jornada, rutas sugeridas, listado y detalle de ruta con paraderos y salidas). Login, Registro, Gestión y Reportes son navegables y quedan planteados para una próxima versión.

> Todos los datos de `src/data/routes.ts` son **de ejemplo y ficticios**; la interfaz lo indica. No hay backend ni base de datos.

Referencia de diseño: prototipo de alta fidelidad de la Act. 2 (Figma, UI Kit: azul `#2563C7`, azul oscuro `#17365D`, azul claro `#EAF2FC`, gris `#F5F7FA` / `#64748B`, Inter).

**Aplicación desplegada:** https://andresrs1014.github.io/movicampus-mvp/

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
    shared/              PlaceholderView (próxima versión)
    auth/, admin/, reports/   vistas de la próxima versión
  styles/tokens.css      tokens del UI Kit como variables CSS en :root
  styles/app.css         estilos: solo var(--...), clases BEM, mobile-first
  test/setup.ts          configuración de Testing Library
```
Las pruebas viven junto al código que prueban (`*.test.ts(x)`).

## Decisiones
- **Navegación por estado interno, sin react-router.** Son 7 vistas, sin deep links ni URLs compartibles requeridas, y evita una dependencia más (YAGNI) y problemas de rutas al desplegar en GitHub Pages. Si se necesitan URLs por vista, `useNavigation` es el único punto a reemplazar.
- **Separación types / data / services / hooks / components.** La lógica de filtrado es una función pura (`filterRoutes`) fácil de probar y de reutilizar (Reportes, Gestión). Los componentes solo pintan; los hooks guardan el estado.
- **Filtros elevados a `App`.** `useRouteFilters` se usa en `App` para que los filtros aplicados se conserven al abrir un detalle y volver.
- **Sin librerías de UI ni de estado.** React + CSS propio con tokens. Inter se carga desde Google Fonts (`index.html`) con fuentes del sistema como respaldo.
- **Estilos:** `tokens.css` define colores, tipografía en rem, espaciados, bordes, sombras y tamaños; `app.css` solo usa `var(--...)`. El único valor suelto es el punto de quiebre `48rem` en el `@media` (CSS no admite `var()` ahí). Mobile-first con flexbox/grid.
- **Accesibilidad básica:** `label` en todos los campos, `fieldset/legend` para el sentido, `aria-current` en la navegación, `role="status"` en el contador de resultados, foco visible, enlace "Saltar al contenido" y foco al contenido al cambiar de vista.
- **Jornadas:** mañana antes de las 12:00, tarde de 12:00 a 17:59 y noche desde las 18:00 (definición del MVP; se deduce de la hora de cada salida).
- **Fuera del panel por ahora:** el filtro por tipo de transporte (RF-05) y la comparación de alternativas (RF-08) no se construyeron en esta primera entrega; el tipo de transporte sí se muestra en cada ruta.

## Despliegue
El resultado de `npm run build` es la carpeta estática `dist/`. `base` se controla con la variable `VITE_BASE` (por defecto `/`).

**Netlify**: Add new site > Import from Git, comando `npm run build`, carpeta `dist`. O por arrastre: ejecutar `npm run build` y arrastrar `dist/` a Netlify Drop.

**Vercel**: Add New > Project > importar el repositorio; framework Vite, comando `npm run build`, salida `dist`.

**GitHub Pages**: construir con la subruta del repositorio, `VITE_BASE=/<nombre-repo>/ npm run build` (en PowerShell: `$env:VITE_BASE='/<nombre-repo>/'; npm run build`), y publicar `dist/` en la rama `gh-pages` o con una GitHub Action de Pages; luego activar Pages en Settings.
