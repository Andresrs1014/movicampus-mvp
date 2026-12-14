import type { Route, RouteFilters, Shift } from '../types/route';

export const SHIFT_LABELS: Record<Shift, string> = {
  manana: 'Mañana',
  tarde: 'Tarde',
  noche: 'Noche',
};

/** Rango horario de cada jornada (texto para mostrar en la interfaz). */
export const SHIFT_RANGES: Record<Shift, string> = {
  manana: 'antes de las 12:00',
  tarde: '12:00 a 18:00',
  noche: '18:00 en adelante',
};

export const SHIFTS: Shift[] = ['manana', 'tarde', 'noche'];

export const DEFAULT_FILTERS: RouteFilters = { neighborhood: '', direction: 'hacia', shift: '' };

/** Minúsculas y sin tildes, para comparar texto escrito por personas. */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

/** Jornada de una hora HH:MM: mañana antes de las 12:00, tarde antes de las 18:00, noche el resto. */
export function shiftOf(time: string): Shift {
  const hour = Number(time.slice(0, 2));
  if (hour < 12) return 'manana';
  if (hour < 18) return 'tarde';
  return 'noche';
}

export function listActiveRoutes(routes: Route[]): Route[] {
  return routes.filter((route) => route.active);
}

/** Todos los paraderos distintos de las rutas activas, ordenados (para sugerir barrios). */
export function listNeighborhoods(routes: Route[]): string[] {
  const names = new Set(listActiveRoutes(routes).flatMap((route) => route.stops.map((stop) => stop.name)));
  return [...names].sort((a, b) => a.localeCompare(b, 'es'));
}

/** Rutas activas que cumplen sentido, jornada y paso por el barrio escrito (RF-03, RF-04, RF-07, RF-09). */
export function filterRoutes(routes: Route[], filters: RouteFilters): Route[] {
  const query = normalize(filters.neighborhood);
  return listActiveRoutes(routes).filter(
    (route) =>
      route.direction === filters.direction &&
      (query === '' || route.stops.some((stop) => normalize(stop.name).includes(query))) &&
      (filters.shift === '' || departuresInShift(route, filters.shift).length > 0),
  );
}

/** Salidas (sin repetir y ordenadas) de todos los días que caen en una jornada. */
export function departuresInShift(route: Route, shift: Shift): string[] {
  const times = route.schedules.flatMap((schedule) => schedule.times.filter((time) => shiftOf(time) === shift));
  return [...new Set(times)].sort();
}

/**
 * Grupo de días que resume la tarjeta: el primero o, con jornada elegida, el primero que tenga
 * salidas en ella. Nunca mezcla horas de días distintos.
 */
export function previewSchedule(route: Route, shift: Shift | ''): { days: string; times: string[] } | undefined {
  for (const { days, times } of route.schedules) {
    const matching = times.filter((time) => shift === '' || shiftOf(time) === shift).sort();
    if (matching.length > 0) return { days, times: matching };
  }
  return undefined;
}

export function previewDepartures(route: Route, shift: Shift | ''): string[] {
  return previewSchedule(route, shift)?.times ?? [];
}

/** Salidas de un grupo de días agrupadas por jornada. */
export function groupByShift(times: string[]): Record<Shift, string[]> {
  return {
    manana: times.filter((time) => shiftOf(time) === 'manana'),
    tarde: times.filter((time) => shiftOf(time) === 'tarde'),
    noche: times.filter((time) => shiftOf(time) === 'noche'),
  };
}

export function findRouteById(routes: Route[], id: string): Route | undefined {
  return routes.find((route) => route.id === id);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
