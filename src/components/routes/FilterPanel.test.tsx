import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_FILTERS } from '../../services/routeService';
import { FilterPanel } from './FilterPanel';

function setup(overrides = {}) {
  const props = {
    filters: DEFAULT_FILTERS,
    neighborhoods: ['Belén', 'Laureles'],
    onChange: vi.fn(),
    onSubmit: vi.fn(),
    onReset: vi.fn(),
    ...overrides,
  };
  render(<FilterPanel {...props} />);
  return props;
}

describe('FilterPanel', () => {
  it('expone los tres controles con etiqueta accesible', () => {
    setup();
    expect(screen.getByLabelText('Barrio de origen')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Sentido' })).toBeInTheDocument();
    expect(screen.getByLabelText('Hacia la U')).toBeChecked();
    expect(screen.getByLabelText('Jornada')).toHaveValue('');
  });

  it('reporta cambios de barrio, sentido y jornada', async () => {
    const props = setup();
    await userEvent.type(screen.getByLabelText('Barrio de origen'), 'L');
    expect(props.onChange).toHaveBeenCalledWith({ neighborhood: 'L' });
    await userEvent.click(screen.getByLabelText('Desde la U'));
    expect(props.onChange).toHaveBeenCalledWith({ direction: 'desde' });
    await userEvent.selectOptions(screen.getByLabelText('Jornada'), 'noche');
    expect(props.onChange).toHaveBeenCalledWith({ shift: 'noche' });
  });

  it('ofrece los barrios como sugerencias', () => {
    setup();
    expect(document.querySelectorAll('#neighborhood-options option')).toHaveLength(2);
  });

  it('envía la consulta y permite limpiar', async () => {
    const props = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Consultar rutas' }));
    expect(props.onSubmit).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(props.onReset).toHaveBeenCalledTimes(1);
  });
});
