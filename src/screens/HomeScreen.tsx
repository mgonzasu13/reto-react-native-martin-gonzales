import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type MenuCardProps = {
  title: string;
  description: string;
  symbol: string;
  onPress: () => void;
};

function MenuCard({ title, description, symbol, onPress }: MenuCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.symbolContainer}>
        <Text style={styles.symbol}>{symbol}</Text>
      </View>
      <View style={styles.cardCopy}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

export function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>RETO REACT NATIVE</Text>
        </View>
        <Text style={styles.title}>Organiza y explora</Text>
        <Text style={styles.subtitle}>
          Administra tus tareas o consulta el directorio remoto.
        </Text>

        <View style={styles.menu}>
          <MenuCard
            title="Mis tareas"
            description="Crea tu tarea."
            symbol="✓"
            onPress={() => navigation.navigate('Tasks')}
          />
          <MenuCard
            title="Directorio"
            description="Consulta tus contactos."
            symbol="◎"
            onPress={() => navigation.navigate('List')}
          />
        </View>

        <Text style={styles.footer}>Desarrollado con Expo + TypeScript</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 56,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: {
    color: colors.primaryDark,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1.2,
    lineHeight: 42,
    marginTop: spacing.md,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 17,
    lineHeight: 25,
    marginTop: spacing.sm,
    maxWidth: 340,
  },
  menu: {
    gap: 14,
    marginTop: 44,
  },
  card: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 116,
    padding: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  symbolContainer: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  symbol: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: '700',
  },
  cardCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  cardDescription: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  arrow: {
    color: colors.primary,
    fontSize: 32,
    fontWeight: '300',
    marginLeft: spacing.sm,
  },
  footer: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 'auto',
    paddingBottom: spacing.lg,
    textAlign: 'center',
  },
});
