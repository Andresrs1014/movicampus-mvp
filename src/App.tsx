import { useEffect, useRef } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { LoginView } from './components/auth/LoginView';
import { RegisterView } from './components/auth/RegisterView';
import { ManagementView } from './components/admin/ManagementView';
import { ReportsView } from './components/reports/ReportsView';
import { PlaceholderView } from './components/shared/PlaceholderView';
import { useNavigation } from './hooks/useNavigation';

export default function App() {
  const nav = useNavigation();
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
        {(nav.view === 'inicio' || nav.view === 'rutas' || nav.view === 'detalle') && (
          <PlaceholderView title="Consulta de rutas" owner="integrante 1" todo={['En construcción.']} />
        )}
      </main>
      <Footer />
    </div>
  );
}
