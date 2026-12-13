import { PlaceholderView } from '../shared/PlaceholderView';

export function ManagementView() {
  return (
    <PlaceholderView
      title="Gestión de información"
      features={[
        'Crear, editar y desactivar rutas y sus horarios (datos en memoria).',
        'Validación de formularios y reflejo del cambio en el listado público.',
      ]}
    />
  );
}
