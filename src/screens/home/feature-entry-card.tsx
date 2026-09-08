import { SymbolView } from 'expo-symbols';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function FeatureEntryCard({
  title,
  description,
  icon,
  disabled = false,
  onPress,
}: {
  title: string;
  description: string;
  icon: Parameters<typeof SymbolView>[0]['name'];
  disabled?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: colors.card,
        borderColor: colors.separator,
        borderCurve: 'continuous',
        borderRadius: radius.lg,
        borderWidth: 1,
        opacity: disabled ? 0.58 : pressed ? 0.72 : 1,
        padding: spacing.lg,
      })}
    >
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <SymbolView name={icon} size={28} tintColor={colors.accent as string} />
        <View style={{ flex: 1, gap: spacing.xs }}>
          <ThemedText variant="headline">{title}</ThemedText>
          <ThemedText variant="subhead">{description}</ThemedText>
          {disabled ? (
            <ThemedText variant="caption" style={{ paddingTop: spacing.xs }}>
              后续阶段开放
            </ThemedText>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}
