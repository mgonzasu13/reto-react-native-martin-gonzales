import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { addTask, type Task } from '../features/tasks/tasksSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { colors, radius, spacing } from '../theme';

function TaskRow({ item, index }: { item: Task; index: number }) {
  return (
    <View style={styles.taskRow}>
      <View style={styles.taskNumber}>
        <Text style={styles.taskNumberText}>{index + 1}</Text>
      </View>
      <Text style={styles.taskDescription}>{item.description}</Text>
    </View>
  );
}

export function TasksScreen() {
  const tasks = useAppSelector((state) => state.tasks.items);
  const dispatch = useAppDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const closeModal = () => {
    setModalVisible(false);
    setDescription('');
    setError('');
  };

  const handleAddTask = () => {
    const normalizedDescription = description.trim();

    if (!normalizedDescription) {
      setError('Escribe una descripción antes de continuar.');
      return;
    }

    dispatch(addTask(normalizedDescription));
    closeModal();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.heading}>
        <View>
          <Text style={styles.eyebrow}>TU LISTA</Text>
          <Text style={styles.headingTitle}>
            {tasks.length} {tasks.length === 1 ? 'tarea' : 'tareas'}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => setModalVisible(true)}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.addButtonText}>＋ Nueva tarea</Text>
        </Pressable>
      </View>

      <FlatList
        contentContainerStyle={[
          styles.listContent,
          tasks.length === 0 && styles.emptyListContent,
        ]}
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TaskRow item={item} index={index} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>✓</Text>
            </View>
            <Text style={styles.emptyTitle}>Todo está en orden</Text>
            <Text style={styles.emptyDescription}>
              Agrega tu primera tarea para comenzar.
            </Text>
          </View>
        }
      />

      <Modal
        onRequestClose={closeModal}
        statusBarTranslucent
        transparent
        visible={modalVisible}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Nueva tarea</Text>
            <Text style={styles.modalDescription}>
              Escribe una descripción breve y clara.
            </Text>
            <TextInput
              accessibilityLabel="Descripción de la tarea"
              maxLength={120}
              multiline
              onChangeText={(value) => {
                setDescription(value);
                if (error) setError('');
              }}
              placeholder="Ej. Preparar la presentación"
              placeholderTextColor="#98A2B3"
              style={[styles.input, Boolean(error) && styles.inputError]}
              value={description}
            />
            <View style={styles.inputFooter}>
              <Text style={styles.errorText}>{error}</Text>
              <Text style={styles.characterCount}>{description.length}/120</Text>
            </View>
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                onPress={closeModal}
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={handleAddTask}
                style={({ pressed }) => [
                  styles.saveButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.saveButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  headingTitle: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 3,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  addButtonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.72,
  },
  listContent: {
    padding: spacing.lg,
    paddingTop: spacing.sm,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  taskRow: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 76,
    padding: spacing.md,
  },
  taskNumber: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  taskNumberText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  taskDescription: {
    color: colors.text,
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    marginLeft: spacing.md,
  },
  separator: {
    height: spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 90,
  },
  emptyIcon: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 40,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  emptyIconText: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: '700',
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: spacing.md,
  },
  emptyDescription: {
    color: colors.muted,
    fontSize: 15,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    maxWidth: 460,
    padding: spacing.lg,
    width: '100%',
  },
  modalTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  modalDescription: {
    color: colors.muted,
    fontSize: 14,
    marginTop: spacing.xs,
  },
  input: {
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1.5,
    color: colors.text,
    fontSize: 16,
    marginTop: spacing.lg,
    minHeight: 108,
    padding: spacing.md,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: colors.danger,
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 32,
    paddingTop: spacing.xs,
  },
  errorText: {
    color: colors.danger,
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },
  characterCount: {
    color: colors.muted,
    fontSize: 12,
    marginLeft: spacing.sm,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'flex-end',
    marginTop: spacing.md,
  },
  cancelButton: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 14,
  },
  cancelButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  saveButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    flex: 1,
    paddingVertical: 14,
  },
  saveButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
});
