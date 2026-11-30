import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, spacing } from '@/theme';

export const exerciseStopNote = '遇到锐痛、头晕或器械异响、松动等异常，先停止。能安全回位时再回位；器械卡住或不稳时，请工作人员帮忙。';

export function ExerciseCautions({ items }: { items: string[] }) {
  return (
    <View style={{ gap: spacing.sm }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: spacing.sm }}>
          <ThemedText
            variant="headline"
            accessibilityLabel="注意"
            style={{ color: colors.warning }}
          >
            ！
          </ThemedText>
          <ThemedText selectable style={{ flex: 1 }}>{item}</ThemedText>
        </View>
      ))}
    </View>
  );
}
