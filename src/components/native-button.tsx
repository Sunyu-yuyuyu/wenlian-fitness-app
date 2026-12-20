import { Pressable } from 'react-native';

import { Glass } from '@/components/glass';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function NativeButton({
  label,
  onPress,
  variant = 'filled',
}: {
  label: string;
  onPress: () => void;
  variant?: 'filled' | 'outlined' | 'text';
}) {
  const filled = variant === 'filled';
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => ({
        overflow: 'hidden', minHeight: 52, padding: spacing.sm, justifyContent: 'center',
        backgroundColor: filled ? colors.accent : 'transparent',
        borderRadius: radius.full, borderColor: colors.separator,
        borderWidth: variant === 'outlined' ? 1 : 0,
        opacity: pressed ? 0.7 : 1,
      })}>
      {filled && <Glass bright />}
      <ThemedText variant="headline" selectable={false}
        style={{ textAlign: 'center', color: filled ? colors.onAccent : colors.label }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}
