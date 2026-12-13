import { PlaceholderView } from '../shared/PlaceholderView';

// TODO(integrante 2): implementar el Login (RF-12) en este archivo, en la rama dev/<tu-nombre>.
//  - Formulario con labels, validaciones y mensajes de error accesibles (RF-15).
//  - Sesión simulada (sin backend); al ingresar, navegar con onNavigate('inicio').
//  - Enlace "Regístrate" que navegue a 'registro'.
interface LoginViewProps {
  onNavigate: (view: 'inicio' | 'registro') => void;
}

export function LoginView({ onNavigate }: LoginViewProps) {
  return (
    <>
      <PlaceholderView
        title="Iniciar sesión"
        owner="integrante 2"
        todo={[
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
