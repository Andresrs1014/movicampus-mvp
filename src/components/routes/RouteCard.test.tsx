import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../../data/routes';
import { RouteCard } from './RouteCard';

const toward = routes.find((r) => r.id === 'r-04')!;
const away = routes.find((r) => r.id === 'r-11')!;

describe('RouteCard', () => {
  it('muestra código, nombre, sentido, transporte, salidas y número de paraderos', () => {
    render(<RouteCard route={toward} onSelect={() => {}} />);
    expect(screen.getByText('R-04')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Laureles → Campus' })).toBeInTheDocument();
    expect(screen.getByText('Hacia la U')).toBeInTheDocument();
    expect(screen.getByText('Transporte institucional')).toBeInTheDocument();
    expect(screen.getByText('06:15 · 06:45 · 07:15 · 12:30')).toBeInTheDocument();
    expect(screen.getByText('5 paraderos')).toBeInTheDocument();
  });

  it('indica "Desde la U" para rutas de salida del campus', () => {
    render(<RouteCard route={away} onSelect={() => {}} />);
    expect(screen.getByText('Desde la U')).toBeInTheDocument();
  });

  it('resume solo las salidas de la jornada elegida', () => {
    render(<RouteCard route={toward} shift="tarde" onSelect={() => {}} />);
    expect(screen.getByText('Salidas · Lunes a viernes · Tarde')).toBeInTheDocument();
    expect(screen.getByText('12:30')).toBeInTheDocument();
  });

  it('avisa cuando no hay salidas en la jornada', () => {
    render(<RouteCard route={toward} shift="noche" onSelect={() => {}} />);
    expect(screen.getByText('Sin salidas en esta jornada')).toBeInTheDocument();
  });

  it('llama a onSelect con el id al pulsar "Ver detalle"', async () => {
    const onSelect = vi.fn();
    render(<RouteCard route={toward} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ver detalle de Laureles → Campus' }));
    expect(onSelect).toHaveBeenCalledWith('r-04');
  });
});
