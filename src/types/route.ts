export type Direction = 'hacia' | 'desde';
export type Shift = 'manana' | 'tarde' | 'noche';
export type TransportType = 'Transporte institucional' | 'Transporte público' | 'Vehículo personal';

export interface Stop {
  name: string;
  /** Nota corta opcional (p. ej. "Frente a la estación"). */
  note?: string;
}

/** Salidas de un grupo de días, en formato HH:MM. La jornada se deduce de la hora. */
export interface Schedule {
  days: string;
  times: string[];
}

export interface Route {
  id: string;
  code: string;
  name: string;
  direction: Direction;
  transport: TransportType;
  /** Paraderos en orden: el primero es la salida y el último la llegada. */
  stops: Stop[];
  schedules: Schedule[];
  observations: string;
  /** Fecha ISO (AAAA-MM-DD) de la última actualización (RF-11). */
  updatedAt: string;
  active: boolean;
}

/** Filtros del panel. Cadena vacía = sin restricción. */
export interface RouteFilters {
  neighborhood: string;
  direction: Direction;
  shift: Shift | '';
}
