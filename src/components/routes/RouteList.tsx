import type { Route, Shift } from '../../types/route';
import { RouteCard } from './RouteCard';

interface RouteListProps {
  title: string;
  routes: Route[];
  shift?: Shift | '';
  onSelect: (routeId: string) => void;
}

/** Listado de rutas con contador y mensaje de "sin resultados" (RF-02, RF-10). */
export function RouteList({ title, routes, shift = '', onSelect }: RouteListProps) {
  return (
    <section className="route-list" aria-labelledby="route-list-title">
      <h2 id="route-list-title" className="route-list__title">{title}</h2>
      <p className="route-list__count" role="status">
        {routes.length === 1 ? '1 ruta encontrada' : `${routes.length} rutas encontradas`}
      </p>
      {routes.length === 0 ? (
        <p className="route-list__empty">
          No encontramos rutas para tu búsqueda. Prueba con otro barrio, sentido o jornada.
        </p>
      ) : (
        <ul className="route-list__items">
          {routes.map((route) => (
            <li key={route.id} className="route-list__item">
              <RouteCard route={route} shift={shift} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
