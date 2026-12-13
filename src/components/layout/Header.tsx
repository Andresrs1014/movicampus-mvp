import { NAV_ITEMS, type View } from '../../types/navigation';

interface HeaderProps {
  current: View;
  onNavigate: (view: View) => void;
}

/** Barra superior común a todas las vistas. */
export function Header({ current, onNavigate }: HeaderProps) {
  // El detalle de ruta pertenece a la sección "Rutas y horarios".
  const section: View = current === 'detalle' ? 'rutas' : current;

  return (
    <header className="header">
      <div className="header__inner">
        <button type="button" className="header__brand" onClick={() => onNavigate('inicio')}>
          <span className="header__logo" aria-hidden="true">M</span>
          MoviCampus
        </button>
        <nav className="header__nav" aria-label="Principal">
          <ul className="header__list">
            {NAV_ITEMS.map(({ view, label }) => (
              <li key={view}>
                <button
                  type="button"
                  className="header__link"
                  aria-current={section === view ? 'page' : undefined}
                  onClick={() => onNavigate(view)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="btn btn--outline header__session"
          aria-current={section === 'login' || section === 'registro' ? 'page' : undefined}
          onClick={() => onNavigate('login')}
        >
          Iniciar sesión
        </button>
      </div>
    </header>
  );
}
