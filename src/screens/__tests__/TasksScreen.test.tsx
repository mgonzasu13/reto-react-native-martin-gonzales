import { fireEvent, render } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { createAppStore } from '../../store';
import { TasksScreen } from '../TasksScreen';

describe('TasksScreen', () => {
  it('muestra un error cuando se intenta crear una tarea vacía', async () => {
    const store = createAppStore();
    const screen = await render(
      <Provider store={store}>
        <TasksScreen />
      </Provider>,
    );

    await fireEvent.press(
      screen.getByRole('button', { name: /nueva tarea/i }),
    );
    await fireEvent.press(
      screen.getByRole('button', { name: /^agregar$/i }),
    );

    expect(
      screen.getByText('Escribe una descripción antes de continuar.'),
    ).toBeTruthy();
    expect(store.getState().tasks.items).toHaveLength(0);
  });

  it('crea una tarea desde el modal y la conserva en Redux', async () => {
    const store = createAppStore();
    const screen = await render(
      <Provider store={store}>
        <TasksScreen />
      </Provider>,
    );

    await fireEvent.press(
      screen.getByRole('button', { name: /nueva tarea/i }),
    );
    await fireEvent.changeText(
      screen.getByLabelText('Descripción de la tarea'),
      'Estudiar React Native',
    );
    await fireEvent.press(
      screen.getByRole('button', { name: /^agregar$/i }),
    );

    expect(screen.getByText('Estudiar React Native')).toBeTruthy();
    expect(store.getState().tasks.items[0].description).toBe(
      'Estudiar React Native',
    );
  });
});
