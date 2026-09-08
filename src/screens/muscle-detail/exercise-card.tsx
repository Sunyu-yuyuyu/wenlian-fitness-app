import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import type { Exercise } from '@/types/content';

const difficultyLabels = {
  'beginner-friendly': '新手友好',
  beginner: '有一点基础后尝试',
  intermediate: '中级',
  advanced: '进阶',
} as const;

export function ExerciseCard({ exercise, available }: { exercise: Exercise; available: boolean }) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !available }}
      disabled={!available}
      onPress={() => router.push(`/exercise/${exercise.id}`)}
      style={({ pressed }) => ({
        backgroundColor: colors.card,
        borderColor: colors.separator,
        borderCurve: 'continuous',
        borderRadius: radius.lg,
        borderWidth: 1,
        opacity: available ? (pressed ? 0.72 : 1) : 0.6,
        padding: spacing.md,
      })}
    >
      <View style={{ alignItems: 'center', flexDirection: 'row', gap: spacing.md }}>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <ThemedText variant="headline">{exercise.name}</ThemedText>
          <ThemedText variant="subhead">
            {difficultyLabels[exercise.difficulty]} · {exercise.recommendedSets} 组 ·{' '}
            {exercise.recommendedRepRange.min}–{exercise.recommendedRepRange.max} 次
          </ThemedText>
          {!available ? <ThemedText variant="caption">Stage 2 补齐详情</ThemedText> : null}
        </View>
        {available ? (
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={20}
            tintColor={colors.secondaryLabel as string}
          />
        ) : null}
      </View>
    </Pressable>
  );
}
