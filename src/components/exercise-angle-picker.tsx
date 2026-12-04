import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { ExerciseAngle, ExerciseIllustrationSet } from '@/data/exercise-illustrations';
import { colors, radius, spacing } from '@/theme';

const angles = ['side', 'rear'] as const;

export function ExerciseAnglePicker({
  value,
  onChange,
  gallery,
}: {
  value: ExerciseAngle;
  gallery: ExerciseIllustrationSet;
  onChange: (angle: ExerciseAngle) => void;
}) {
  if (!gallery.rear) return null;
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="示意图视角" style={{ flexDirection: 'row', gap: spacing.sm }}>
      {angles.map((id) => {
        const selected = id === value;
        return (
          <Pressable
            key={id}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            aria-checked={selected}
            onPress={() => onChange(id)}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: 44,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.md,
              borderCurve: 'continuous',
              borderWidth: 1,
              borderColor: selected ? colors.accent : colors.separator,
              backgroundColor: selected ? colors.accentSurface : colors.card,
              opacity: pressed ? 0.72 : 1,
            })}
          >
            <ThemedText variant={selected ? 'headline' : 'body'}>{gallery[id]?.view}</ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}
