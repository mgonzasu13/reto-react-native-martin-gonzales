import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { colors, radius, spacing } from '../theme';

export const ELEMENTS_ENDPOINT =
  'https://6172cfe5110a740017222e2b.mockapi.io/elements';

export type RemoteElement = {
  id: string;
  name: string;
  avatar?: string;
  image?: string;
};

function ElementRow({ item }: { item: RemoteElement }) {
  const imageUri = item.avatar ?? item.image;
  const initial = item.name?.trim().charAt(0).toUpperCase() || '?';

  return (
    <View style={styles.elementRow}>
      {imageUri ? (
        <Image
          accessibilityLabel={`Imagen de ${item.name}`}
          source={{ uri: imageUri }}
          style={styles.avatar}
        />
      ) : (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarInitial}>{initial}</Text>
        </View>
      )}
      <View style={styles.elementCopy}>
        <Text style={styles.elementName}>{item.name || 'Sin nombre'}</Text>
        <Text style={styles.elementId}>Elemento #{item.id}</Text>
      </View>
      <View style={styles.onlineDot} />
    </View>
  );
}

export function ListScreen() {
  const [elements, setElements] = useState<RemoteElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadElements = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(ELEMENTS_ENDPOINT);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = (await response.json()) as RemoteElement[];
      setElements(data);
    } catch {
      setError('No pudimos cargar el directorio. Revisa tu conexión.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadElements();
  }, [loadElements]);

  if (loading) {
    return (
      <View style={styles.centerState}>
        <View style={styles.loadingIcon}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
        <Text style={styles.stateTitle}>Cargando directorio</Text>
        <Text style={styles.stateDescription}>
          Estamos consultando los datos remotos.
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerState}>
        <View style={[styles.loadingIcon, styles.errorIcon]}>
          <Text style={styles.errorIconText}>!</Text>
        </View>
        <Text style={styles.stateTitle}>Algo salió mal</Text>
        <Text style={styles.stateDescription}>{error}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => void loadElements()}
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.retryButtonText}>Intentar de nuevo</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.listHeading}>
        <Text style={styles.eyebrow}>RESULTADOS</Text>
        <Text style={styles.headingTitle}>
          {elements.length} {elements.length === 1 ? 'contacto' : 'contactos'}
        </Text>
      </View>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={elements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ElementRow item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.stateTitle}>No hay resultados</Text>
            <Text style={styles.stateDescription}>
              El servicio respondió con una lista vacía.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  centerState: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  loadingIcon: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 40,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  stateTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: spacing.md,
    textAlign: 'center',
  },
  stateDescription: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: spacing.xs,
    maxWidth: 300,
    textAlign: 'center',
  },
  errorIcon: {
    backgroundColor: colors.dangerSoft,
  },
  errorIconText: {
    color: colors.danger,
    fontSize: 32,
    fontWeight: '800',
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
  },
  retryButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.72,
  },
  listHeading: {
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
  listContent: {
    flexGrow: 1,
    padding: spacing.lg,
    paddingTop: spacing.sm,
  },
  elementRow: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 86,
    padding: 14,
  },
  avatar: {
    backgroundColor: colors.primarySoft,
    borderRadius: 27,
    height: 54,
    width: 54,
  },
  avatarFallback: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 27,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  avatarInitial: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  elementCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },
  elementName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  elementId: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 4,
  },
  onlineDot: {
    backgroundColor: colors.success,
    borderRadius: 5,
    height: 10,
    marginHorizontal: spacing.sm,
    width: 10,
  },
  separator: {
    height: spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 80,
  },
});
