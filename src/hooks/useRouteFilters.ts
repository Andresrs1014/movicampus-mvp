import { useCallback, useMemo, useState } from 'react';
import { DEFAULT_FILTERS, filterRoutes, listNeighborhoods } from '../services/routeService';
import type { Route, RouteFilters } from '../types/route';

/**
 * Estado del panel de filtros. `draft` es lo que la persona está editando;
 * `applied` es lo que se aplicó al pulsar "Consultar rutas" y define los resultados.
 */
export function useRouteFilters(routes: Route[]) {
  const [draft, setDraft] = useState<RouteFilters>(DEFAULT_FILTERS);
  const [applied, setApplied] = useState<RouteFilters>(DEFAULT_FILTERS);

  const results = useMemo(() => filterRoutes(routes, applied), [routes, applied]);
  const neighborhoods = useMemo(() => listNeighborhoods(routes), [routes]);

  const update = useCallback((changes: Partial<RouteFilters>) => {
    setDraft((current) => ({ ...current, ...changes }));
  }, []);

  const submit = useCallback(() => setApplied(draft), [draft]);

  const reset = useCallback(() => {
    setDraft(DEFAULT_FILTERS);
    setApplied(DEFAULT_FILTERS);
  }, []);

  return { draft, applied, results, neighborhoods, update, submit, reset };
}
