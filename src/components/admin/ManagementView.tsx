import { PlaceholderView } from '../shared/PlaceholderView';

// TODO(integrante 3): implementar la Gestión de información (RF-13, RF-14) en este archivo.
//  - Solo administrador. Crear, editar y desactivar rutas sobre datos en memoria
//    (parte de src/data/routes.ts; mueve el estado a un hook en src/hooks/).
//  - Validación de datos (RF-15). Los cambios deben verse en el listado de rutas.
export function ManagementView() {
  return (
    <PlaceholderView
      title="Gestión de información"
      owner="integrante 3"
      todo={[
        'Crear, editar y desactivar rutas y sus horarios (datos en memoria).',
        'Validación de formularios y reflejo del cambio en el listado público.',
      ]}
    />
  );
}
