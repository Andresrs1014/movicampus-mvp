import { SHIFT_LABELS, previewSchedule } from '../../services/routeService';
import type { Route, Shift } from '../../types/route';

interface RouteCardProps {
  route: Route;
  /** Jornada filtrada, si la hay: define qué salidas se resumen. */
  shift?: Shift | '';
  onSelect: (routeId: string) => void;
}

/** Tarjeta de una ruta en el listado: código, nombre, sentido, salidas y acceso al detalle. */
export function RouteCard({ route, shift = '', onSelect }: RouteCardProps) {
  const preview = previewSchedule(route, shift);
  const departures = preview?.times ?? [];
  const departuresLabel = [preview?.days, shift && SHIFT_LABELS[shift]].filter(Boolean).join(' · ');
  const toward = route.direction === 'hacia';

  return (
    <article className={`route-card route-card--${route.direction}`}>
      <div className="route-card__head">
        <p className="route-card__code">{route.code}</p>
        <h3 className="route-card__name">{route.name}</h3>
        <p className="route-card__badges">
          <span className={`badge ${toward ? '' : 'badge--dark'}`}>
            {toward ? 'Hacia la U' : 'Desde la U'}
          </span>
          <span className="route-card__transport">{route.transport}</span>
        </p>
      </div>
      <div className="route-card__times">
        <p className="route-card__label">Salidas · {departuresLabel}</p>
        <p className="route-card__departures">
          {departures.length > 0 ? departures.join(' · ') : 'Sin salidas en esta jornada'}
        </p>
      </div>
      <p className="route-card__stops">{route.stops.length} paraderos</p>
      <button
        type="button"
        className="btn btn--outline route-card__action"
        aria-label={`Ver detalle de ${route.name}`}
        onClick={() => onSelect(route.id)}
      >
        Ver detalle
      </button>
    </article>
  );
}
