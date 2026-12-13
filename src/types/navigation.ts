/** Vistas navegables de la app. Cada integrante implementa la(s) suya(s). */
export type View =
  | 'inicio'
  | 'rutas'
  | 'detalle'
  | 'login'
  | 'registro'
  | 'gestion'
  | 'reportes';

/** Vistas que aparecen en la barra superior (registro se alcanza desde login). */
export interface NavItem {
  view: View;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { view: 'inicio', label: 'Inicio' },
  { view: 'rutas', label: 'Rutas y horarios' },
  { view: 'gestion', label: 'Gestión' },
  { view: 'reportes', label: 'Reportes' },
];
