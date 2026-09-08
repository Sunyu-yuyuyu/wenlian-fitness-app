import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, spacing } from '@/theme';

export function BulletList({ items }: { items: string[] }) {
  return (
    <View style={{ gap: spacing.sm }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: spacing.sm }}>
          <ThemedText variant="body" style={{ color: colors.accent }}>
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
