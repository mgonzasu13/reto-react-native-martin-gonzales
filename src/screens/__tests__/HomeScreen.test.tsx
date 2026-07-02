import { fireEvent, render } from '@testing-library/react-native';

import { HomeScreen } from '../HomeScreen';

describe('HomeScreen', () => {
  it('navega a la pantalla de tareas', async () => {
    const navigate = jest.fn();
    const screen = await render(
      <HomeScreen
        navigation={{ navigate } as never}
        route={{ key: 'Home-test', name: 'Home' }}
      />,
    );

    await fireEvent.press(
      screen.getByRole('button', { name: /mis tareas/i }),
    );

    expect(navigate).toHaveBeenCalledWith('Tasks');
  });

  it('navega a la pantalla del directorio', async () => {
    const navigate = jest.fn();
    const screen = await render(
      <HomeScreen
        navigation={{ navigate } as never}
        route={{ key: 'Home-test', name: 'Home' }}
      />,
    );

    await fireEvent.press(
      screen.getByRole('button', { name: /directorio/i }),
    );

    expect(navigate).toHaveBeenCalledWith('List');
  });
});
