import type { useRouteFilters } from '../../hooks/useRouteFilters';
import { FilterPanel } from './FilterPanel';
import { RouteList } from './RouteList';

interface HomeViewProps {
  /** Estado de filtros elevado a App para conservarlo al ir al detalle y volver. */
  filters: ReturnType<typeof useRouteFilters>;
  sampleNotice: string;
  onSelectRoute: (routeId: string) => void;
}

/** Panel principal: filtros → rutas sugeridas. */
export function HomeView({ filters, sampleNotice, onSelectRoute }: HomeViewProps) {
  return (
    <>
      <h1 className="page__title">Tu campus, a un viaje de distancia</h1>
      <p className="page__lead">Consulta rutas y horarios hacia y desde el campus.</p>
      <p className="notice">{sampleNotice}</p>
      <FilterPanel
        filters={filters.draft}
        neighborhoods={filters.neighborhoods}
        onChange={filters.update}
        onSubmit={filters.submit}
        onReset={filters.reset}
      />
      <RouteList title="Rutas para ti" routes={filters.results} shift={filters.applied.shift} onSelect={onSelectRoute} />
    </>
  );
}
