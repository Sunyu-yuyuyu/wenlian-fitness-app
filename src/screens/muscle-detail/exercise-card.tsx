import { SymbolView } from 'expo-symbols';
import { Link } from 'expo-router';
import { View } from 'react-native';

import { ExerciseThumb } from '@/components/exercise-thumb';
import { LinkPressable } from '@/components/link-pressable';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import type { RegionId } from '@/data/anatomy/regions';
import type { Exercise } from '@/types/content';
import { difficultyLabels, formatExerciseDose } from '@/utils/exercise-dose';

export function ExerciseCard({ exercise, regionId, fromHome, variant = 'card' }: {
  exercise: Exercise; regionId?: RegionId; fromHome?: boolean; variant?: 'card' | 'row';
}) {
  const row = variant === 'row';
  return (
    <Link href={{ pathname: '/exercise/[id]', params: { id: exercise.id, ...(regionId && { region: regionId }), ...(fromHome && { from: 'home' }) } }} asChild>
      <LinkPressable style={row ? s.item : {
        backgroundColor: colors.card,
        borderColor: colors.separator,
        borderCurve: 'continuous',
        borderRadius: radius.lg,
        borderWidth: 1,
        padding: spacing.md,
      }}>
        <View style={{ alignItems: 'center', flexDirection: 'row', gap: spacing.sm }}>
          <ExerciseThumb exercise={exercise} size={row ? 46 : 58} />
          <View style={{ flex: 1, gap: spacing.xs }}>
            <ThemedText variant="headline">{exercise.name}</ThemedText>
            <ThemedText variant="subhead" style={row && s.sub}>
              {difficultyLabels[exercise.difficulty]} · {formatExerciseDose(exercise)}{regionId && exercise.anatomy.emphasis.includes(regionId) ? ' · 重点练习' : ''}
            </ThemedText>
          </View>
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={20}
            tintColor={row ? p.mint : colors.secondaryLabel}
          />
        </View>
      </LinkPressable>
    </Link>
  );
}
