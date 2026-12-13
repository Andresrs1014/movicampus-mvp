import type { FormEvent } from 'react';
import { SHIFT_LABELS, SHIFT_RANGES, SHIFTS } from '../../services/routeService';
import type { Direction, RouteFilters, Shift } from '../../types/route';

interface FilterPanelProps {
  filters: RouteFilters;
  neighborhoods: string[];
  onChange: (changes: Partial<RouteFilters>) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'hacia', label: 'Hacia la U' },
  { value: 'desde', label: 'Desde la U' },
];

/** Panel de consulta rápida: barrio de origen, sentido y jornada (RF-03, RF-04, RF-07, RF-09). */
export function FilterPanel({ filters, neighborhoods, onChange, onSubmit, onReset }: FilterPanelProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="filters" onSubmit={handleSubmit} aria-label="Filtros de rutas">
      <div className="filters__field">
        <label className="filters__label" htmlFor="filter-neighborhood">Barrio de origen</label>
        <input
          id="filter-neighborhood"
          className="filters__input"
          type="text"
          list="neighborhood-options"
          placeholder="Ej. Laureles"
          autoComplete="off"
          value={filters.neighborhood}
          onChange={(event) => onChange({ neighborhood: event.target.value })}
        />
        <datalist id="neighborhood-options">
          {neighborhoods.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </div>

      <fieldset className="filters__field filters__group">
        <legend className="filters__label">Sentido</legend>
        <div className="filters__segments">
          {DIRECTIONS.map(({ value, label }) => (
            <label key={value} className="filters__segment">
              <input
                className="filters__radio"
                type="radio"
                name="direction"
                value={value}
                checked={filters.direction === value}
                onChange={() => onChange({ direction: value })}
              />
              <span className="filters__segment-text">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="filters__field">
        <label className="filters__label" htmlFor="filter-shift">Jornada</label>
        <select
          id="filter-shift"
          className="filters__input"
          value={filters.shift}
          onChange={(event) => onChange({ shift: event.target.value as Shift | '' })}
        >
          <option value="">Todas las jornadas</option>
          {SHIFTS.map((shift) => (
            <option key={shift} value={shift}>
              {SHIFT_LABELS[shift]} · {SHIFT_RANGES[shift]}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__actions">
        <button type="submit" className="btn">Consultar rutas</button>
        <button type="button" className="btn btn--outline" onClick={onReset}>Limpiar</button>
      </div>
    </form>
  );
}
