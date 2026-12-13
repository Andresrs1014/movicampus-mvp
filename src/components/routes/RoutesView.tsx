import { listActiveRoutes } from '../../services/routeService';
import type { Route } from '../../types/route';
import { RouteList } from './RouteList';

interface RoutesViewProps {
  routes: Route[];
  sampleNotice: string;
  onSelectRoute: (routeId: string) => void;
}

/** Listado completo de rutas activas con sus horarios (HU-01, HU-04). */
export function RoutesView({ routes, sampleNotice, onSelectRoute }: RoutesViewProps) {
  return (
    <>
      <h1 className="page__title">Rutas y horarios</h1>
      <p className="page__lead">Todas las rutas activas, hacia y desde el campus.</p>
      <p className="notice">{sampleNotice}</p>
      <RouteList title="Todas las rutas" routes={listActiveRoutes(routes)} onSelect={onSelectRoute} />
    </>
  );
}
