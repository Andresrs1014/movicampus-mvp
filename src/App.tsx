import { useEffect, useRef } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { LoginView } from './components/auth/LoginView';
import { RegisterView } from './components/auth/RegisterView';
import { ManagementView } from './components/admin/ManagementView';
import { ReportsView } from './components/reports/ReportsView';
import { HomeView } from './components/routes/HomeView';
import { RouteDetail } from './components/routes/RouteDetail';
import { RoutesView } from './components/routes/RoutesView';
import { routes, SAMPLE_DATA_NOTICE } from './data/routes';
import { useRouteFilters } from './hooks/useRouteFilters';
import { useNavigation } from './hooks/useNavigation';
import { findRouteById } from './services/routeService';

export default function App() {
  const nav = useNavigation();
  const filters = useRouteFilters(routes);
  const selected = nav.routeId ? findRouteById(routes, nav.routeId) : undefined;
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Al cambiar de vista, el foco pasa al contenido principal (accesibilidad con teclado/lector).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus();
  }, [nav.view, nav.routeId]);

  return (
    <div className="app">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header current={nav.view} onNavigate={nav.go} />
      <main id="contenido" className="app__main" tabIndex={-1} ref={mainRef}>
        {nav.view === 'login' && <LoginView onNavigate={nav.go} />}
        {nav.view === 'registro' && <RegisterView />}
        {nav.view === 'gestion' && <ManagementView />}
        {nav.view === 'reportes' && <ReportsView />}
        {nav.view === 'inicio' && (
          <HomeView filters={filters} sampleNotice={SAMPLE_DATA_NOTICE} onSelectRoute={nav.openRoute} />
        )}
        {nav.view === 'rutas' && (
          <RoutesView routes={routes} sampleNotice={SAMPLE_DATA_NOTICE} onSelectRoute={nav.openRoute} />
        )}
        {nav.view === 'detalle' &&
          (selected ? (
            <RouteDetail route={selected} onBack={nav.back} />
          ) : (
            <p className="route-list__empty">No encontramos esa ruta.</p>
          ))}
      </main>
      <Footer />
    </div>
  );
}
