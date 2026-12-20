import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { palette } from '@/theme/dashboard';
import { colors, spacing } from '@/theme';

export function BulletList({ items, dashboard }: { items: string[]; dashboard?: boolean }) {
  return (
    <View style={{ gap: spacing.sm }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: spacing.sm }}>
          <ThemedText variant="body" style={{ color: dashboard ? palette.mint : colors.accent }}>
            •
          </ThemedText>
          <ThemedText variant="subhead" style={{ flex: 1, color: colors.label }}>
            {item}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}
