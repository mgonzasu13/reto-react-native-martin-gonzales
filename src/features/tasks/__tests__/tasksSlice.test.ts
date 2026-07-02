import tasksReducer, { addTask } from '../tasksSlice';

describe('tasksSlice', () => {
  it('agrega una tarea y normaliza los espacios', () => {
    const state = tasksReducer(undefined, addTask('  Preparar entrevista  '));

    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      description: 'Preparar entrevista',
    });
    expect(state.items[0].id).toBeTruthy();
  });

  it('ignora una descripción vacía', () => {
    const state = tasksReducer(undefined, addTask('   '));

    expect(state.items).toEqual([]);
  });
});
