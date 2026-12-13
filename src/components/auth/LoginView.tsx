import { PlaceholderView } from '../shared/PlaceholderView';

interface LoginViewProps {
  onNavigate: (view: 'inicio' | 'registro') => void;
}

export function LoginView({ onNavigate }: LoginViewProps) {
  return (
    <>
      <PlaceholderView
        title="Iniciar sesión"
        features={[
          'Formulario de login con validaciones y sesión simulada.',
          'Navegación a Registro y de vuelta al Inicio.',
        ]}
      />
      <p>
        <button type="button" className="btn btn--outline" onClick={() => onNavigate('registro')}>
          Ir a Registro
        </button>
      </p>
    </>
  );
}
