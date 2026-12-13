import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('muestra la marca y los enlaces de navegación', () => {
    render(<Header current="inicio" onNavigate={() => {}} />);
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument();
    for (const name of ['Inicio', 'Rutas y horarios', 'Gestión', 'Reportes', 'Iniciar sesión']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: /MoviCampus/ })).toBeInTheDocument();
  });

  it('marca la vista actual con aria-current', () => {
    render(<Header current="reportes" onNavigate={() => {}} />);
    expect(screen.getByRole('button', { name: 'Reportes' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  });

  it('el detalle de ruta resalta "Rutas y horarios"', () => {
    render(<Header current="detalle" onNavigate={() => {}} />);
    expect(screen.getByRole('button', { name: 'Rutas y horarios' })).toHaveAttribute('aria-current', 'page');
  });

  it('marca "Iniciar sesión" en login y registro', () => {
    render(<Header current="registro" onNavigate={() => {}} />);
    expect(screen.getByRole('button', { name: 'Iniciar sesión' })).toHaveAttribute('aria-current', 'page');
  });

  it('avisa la vista elegida al navegar', async () => {
    const onNavigate = vi.fn();
    render(<Header current="inicio" onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole('button', { name: 'Gestión' }));
    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
    await userEvent.click(screen.getByRole('button', { name: /MoviCampus/ }));
    expect(onNavigate.mock.calls.map(([view]) => view)).toEqual(['gestion', 'login', 'inicio']);
  });
});
