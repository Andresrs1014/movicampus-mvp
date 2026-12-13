import { useCallback, useState } from 'react';
import type { View } from '../types/navigation';

interface NavState {
  view: View;
  routeId: string | null;
  /** Vista desde la que se abrió el detalle, para el botón "Volver". */
  from: View;
}

/** Navegación por estado interno (sin react-router: ver decisiones en el README). */
export function useNavigation() {
  const [state, setState] = useState<NavState>({ view: 'inicio', routeId: null, from: 'inicio' });

  const go = useCallback((view: View) => {
    setState((s) => ({ ...s, view, routeId: null, from: view }));
  }, []);

  const openRoute = useCallback((routeId: string) => {
    setState((s) => ({ view: 'detalle', routeId, from: s.view === 'detalle' ? s.from : s.view }));
  }, []);

  const back = useCallback(() => {
    setState((s) => ({ view: s.from, routeId: null, from: s.from }));
  }, []);

  return { ...state, go, openRoute, back };
}
