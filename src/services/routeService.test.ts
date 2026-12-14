import { describe, expect, it } from 'vitest';
import { routes } from '../data/routes';
import {
  DEFAULT_FILTERS,
  departuresInShift,
  filterRoutes,
  findRouteById,
  formatDate,
  groupByShift,
  listActiveRoutes,
  listNeighborhoods,
  normalize,
  previewDepartures,
  shiftOf,
} from './routeService';

describe('normalize', () => {
  it('quita tildes, mayúsculas y espacios de los bordes', () => {
    expect(normalize('  Belén ')).toBe('belen');
  });
});

describe('shiftOf', () => {
  it.each([
    ['06:15', 'manana'],
    ['11:59', 'manana'],
    ['12:00', 'tarde'],
    ['17:59', 'tarde'],
    ['18:00', 'noche'],
    ['22:10', 'noche'],
  ])('%s es %s', (time, shift) => {
    expect(shiftOf(time)).toBe(shift);
  });
});

describe('listActiveRoutes', () => {
  it('excluye las rutas desactivadas (HU-01)', () => {
    const active = listActiveRoutes(routes);
    expect(active.length).toBe(routes.length - 1);
    expect(active.every((route) => route.active)).toBe(true);
    expect(active.find((route) => route.id === 'r-20')).toBeUndefined();
  });
});

describe('filterRoutes', () => {
  it('con los filtros por defecto devuelve las rutas activas hacia la universidad', () => {
    const result = filterRoutes(routes, DEFAULT_FILTERS);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((route) => route.direction === 'hacia')).toBe(true);
  });

  it('filtra por barrio sin importar tildes ni mayúsculas', () => {
    const result = filterRoutes(routes, { ...DEFAULT_FILTERS, neighborhood: 'BELEN' });
    expect(result.map((route) => route.id)).toEqual(['r-07']);
  });

  it('filtra por sentido', () => {
    const result = filterRoutes(routes, { ...DEFAULT_FILTERS, direction: 'desde' });
    expect(result.map((route) => route.id).sort()).toEqual(['r-09', 'r-11', 'r-12']);
  });

  it('filtra por jornada: solo rutas con salidas en esa jornada', () => {
    const result = filterRoutes(routes, { neighborhood: '', direction: 'desde', shift: 'noche' });
    expect(result.map((route) => route.id).sort()).toEqual(['r-09', 'r-11', 'r-12']);
    const morning = filterRoutes(routes, { neighborhood: '', direction: 'desde', shift: 'manana' });
    expect(morning.map((route) => route.id)).toEqual(['r-12']);
  });

  it('combina barrio, sentido y jornada', () => {
    const result = filterRoutes(routes, { neighborhood: 'laureles', direction: 'hacia', shift: 'manana' });
    expect(result.map((route) => route.id)).toEqual(['r-04']);
  });

  it('devuelve lista vacía si ninguna ruta coincide (RF-10)', () => {
    expect(filterRoutes(routes, { ...DEFAULT_FILTERS, neighborhood: 'Barrio Inexistente' })).toEqual([]);
  });

  it('no devuelve rutas desactivadas aunque coincidan', () => {
    expect(filterRoutes(routes, { ...DEFAULT_FILTERS, neighborhood: 'Robledo' })).toEqual([]);
  });
});

describe('salidas', () => {
  const route = routes[0];

  it('departuresInShift devuelve las salidas de la jornada sin repetir y ordenadas', () => {
    expect(departuresInShift(route, 'manana')).toEqual(['06:15', '06:45', '07:00', '07:15']);
  });

  it('previewDepartures sin jornada usa el primer grupo de días', () => {
    expect(previewDepartures(route, '')).toEqual(['06:15', '06:45', '07:15', '12:30']);
  });

  it('previewDepartures con jornada usa solo esa jornada', () => {
    expect(previewDepartures(route, 'tarde')).toEqual(['12:30']);
  });

  it('previewDepartures no mezcla horas de días distintos', () => {
    const twoDays = {
      ...route,
      schedules: [
        { days: 'Lunes a viernes', times: ['06:15'] },
        { days: 'Sábado', times: ['07:00'] },
      ],
    };
    expect(previewDepartures(twoDays, 'manana')).toEqual(['06:15']);
  });

  it('previewDepartures devuelve vacío si la ruta no tiene horarios', () => {
    expect(previewDepartures({ ...route, schedules: [] }, '')).toEqual([]);
  });

  it('groupByShift reparte las horas por jornada', () => {
    expect(groupByShift(['06:00', '12:30', '19:00', '20:00'])).toEqual({
      manana: ['06:00'],
      tarde: ['12:30'],
      noche: ['19:00', '20:00'],
    });
  });
});

describe('consultas auxiliares', () => {
  it('findRouteById encuentra la ruta o devuelve undefined', () => {
    expect(findRouteById(routes, 'r-07')?.name).toBe('Belén → Campus');
    expect(findRouteById(routes, 'no-existe')).toBeUndefined();
  });

  it('listNeighborhoods devuelve paraderos únicos y ordenados, sin los de rutas inactivas', () => {
    const names = listNeighborhoods(routes);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toContain('Laureles');
    expect(names).not.toContain('Robledo');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'es')));
  });

  it('formatDate da una fecha legible en español (RF-11)', () => {
    expect(formatDate('2026-11-02')).toMatch(/2 de noviembre de 2026/);
  });
});
