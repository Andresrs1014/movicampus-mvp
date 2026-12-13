import { SHIFT_LABELS, SHIFTS, formatDate, groupByShift } from '../../services/routeService';
import type { Route } from '../../types/route';

interface RouteDetailProps {
  route: Route;
  onBack: () => void;
}

/** Detalle de una ruta: recorrido con paraderos en orden, salidas por día y jornada, observaciones (RF-06, RF-07, RF-11). */
export function RouteDetail({ route, onBack }: RouteDetailProps) {
  const toward = route.direction === 'hacia';
  const lastIndex = route.stops.length - 1;

  return (
    <article className="detail" aria-labelledby="detail-title">
      <button type="button" className="btn btn--outline detail__back" onClick={onBack}>
        ← Volver
      </button>
      <p className="detail__code">{route.code}</p>
      <h1 id="detail-title" className="page__title">{route.name}</h1>
      <p className="detail__meta">
        <span className={`badge ${toward ? '' : 'badge--dark'}`}>{toward ? 'Hacia la U' : 'Desde la U'}</span>
        <span>{route.transport}</span>
        <span>Última actualización: {formatDate(route.updatedAt)}</span>
      </p>

      <div className="detail__grid">
        <section className="detail__panel" aria-labelledby="detail-stops">
          <h2 id="detail-stops" className="detail__heading">Paraderos</h2>
          <ol className="stops" aria-label="Paraderos en orden">
            {route.stops.map((stop, index) => (
              <li
                key={`${stop.name}-${index}`}
                className={`stops__item ${index === 0 || index === lastIndex ? 'stops__item--end' : ''}`}
              >
                <span className="stops__name">{stop.name}</span>
                {stop.note && <span className="stops__note">{stop.note}</span>}
              </li>
            ))}
          </ol>
          <p className="detail__observations"><strong>Observaciones:</strong> {route.observations}</p>
        </section>

        <section className="detail__panel" aria-labelledby="detail-times">
          <h2 id="detail-times" className="detail__heading">Salidas</h2>
          <div className="schedule__wrap">
            <table className="schedule">
              <thead>
                <tr>
                  <th scope="col" className="schedule__cell">Días</th>
                  {SHIFTS.map((shift) => (
                    <th key={shift} scope="col" className="schedule__cell">{SHIFT_LABELS[shift]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {route.schedules.map((schedule) => {
                  const grouped = groupByShift(schedule.times);
                  return (
                    <tr key={schedule.days}>
                      <th scope="row" className="schedule__cell">{schedule.days}</th>
                      {SHIFTS.map((shift) => (
                        <td key={shift} className="schedule__cell">
                          {grouped[shift].length > 0 ? grouped[shift].join(' · ') : <span className="schedule__none">Sin salidas</span>}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </article>
  );
}
