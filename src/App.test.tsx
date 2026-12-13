import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Flujo principal: filtrar → ver ruta → abrir detalle', () => {
  it('filtra por barrio y sentido, ve la ruta sugerida y abre su detalle', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tu campus, a un viaje de distancia');
    expect(screen.getByText(/Datos de ejemplo ficticios/)).toBeInTheDocument();

    // Filtrar: barrio Belén, jornada mañana
    await user.type(screen.getByLabelText('Barrio de origen'), 'belen');
    await user.selectOptions(screen.getByLabelText('Jornada'), 'manana');
    await user.click(screen.getByRole('button', { name: 'Consultar rutas' }));

    // Ver ruta sugerida
    expect(screen.getByText('1 ruta encontrada')).toBeInTheDocument();
    const card = screen.getByRole('heading', { name: 'Belén → Campus' }).closest('article')!;
    expect(within(card).getByText('06:30 · 07:00 · 07:30')).toBeInTheDocument();

    // Abrir detalle
    await user.click(within(card).getByRole('button', { name: /Ver detalle/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Belén → Campus' })).toBeInTheDocument();
    expect(screen.getByText(/Última actualización: 18 de septiembre de 2026/)).toBeInTheDocument();
    const stops = within(screen.getByRole('list', { name: 'Paraderos en orden' })).getAllByRole('listitem');
    expect(stops.map((li) => li.textContent)).toEqual([
      'BelénPunto de salida',
      'Rosales',
      'Las Playas',
      'CampusPunto de llegada',
    ]);
    expect(screen.getByRole('table')).toBeInTheDocument();

    // Volver conserva los filtros aplicados
    await user.click(screen.getByRole('button', { name: '← Volver' }));
    expect(screen.getByLabelText('Barrio de origen')).toHaveValue('belen');
    expect(screen.getByText('1 ruta encontrada')).toBeInTheDocument();
  });

  it('muestra el mensaje de sin resultados y se recupera al limpiar', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Barrio de origen'), 'Atlantis');
    await user.click(screen.getByRole('button', { name: 'Consultar rutas' }));
    expect(screen.getByText(/No encontramos rutas para tu búsqueda/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(screen.queryByText(/No encontramos rutas/)).not.toBeInTheDocument();
  });

  it('el listado de Rutas y horarios omite rutas desactivadas y permite abrir detalle', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Rutas y horarios' }));
    expect(screen.getByText('7 rutas encontradas')).toBeInTheDocument();
    expect(screen.queryByText('Robledo → Campus')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver detalle de Campus → Envigado' }));
    await user.click(screen.getByRole('button', { name: '← Volver' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Rutas y horarios' })).toBeInTheDocument();
  });
});

describe('Vistas de extensión', () => {
  it.each([
    ['Gestión', 'Gestión de información', 'integrante 3'],
    ['Reportes', 'Reportes', 'integrante 4'],
    ['Iniciar sesión', 'Iniciar sesión', 'integrante 2'],
  ])('%s es navegable y está marcada como pendiente', async (button, title, owner) => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: button }));
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`Pendiente · ${owner}`))).toBeInTheDocument();
  });

  it('desde Login se llega a Registro', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
    await user.click(screen.getByRole('button', { name: 'Ir a Registro' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Crear cuenta' })).toBeInTheDocument();
  });
});
