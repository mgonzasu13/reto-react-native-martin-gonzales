import { render } from '@testing-library/react-native';

import { ELEMENTS_ENDPOINT, ListScreen } from '../ListScreen';

describe('ListScreen', () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    globalThis.fetch = fetchMock;
  });

  it('muestra el estado de carga mientras espera al servicio', async () => {
    fetchMock.mockReturnValue(new Promise(() => undefined));

    const screen = await render(<ListScreen />);

    expect(screen.getByText('Cargando directorio')).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith(ELEMENTS_ENDPOINT);
  });

  it('renderiza los nombres devueltos por el endpoint', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [
        { id: '1', name: 'Ana Torres' },
        { id: '2', name: 'Luis Pérez' },
      ],
    });

    const screen = await render(<ListScreen />);

    expect(await screen.findByText('Ana Torres')).toBeTruthy();
    expect(screen.getByText('Luis Pérez')).toBeTruthy();
    expect(screen.getByText('2 contactos')).toBeTruthy();
  });

  it('muestra una opción de reintento cuando la petición falla', async () => {
    fetchMock.mockRejectedValue(new Error('network error'));

    const screen = await render(<ListScreen />);

    expect(await screen.findByText('Algo salió mal')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /intentar de nuevo/i }),
    ).toBeTruthy();
  });
});
