import { SymbolView } from 'expo-symbols';
import { Link } from 'expo-router';
import { View } from 'react-native';

import { LinkPressable } from '@/components/link-pressable';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import type { RegionId } from '@/data/anatomy/regions';
import type { Exercise } from '@/types/content';
import { difficultyLabels, formatExerciseDose } from '@/utils/exercise-dose';

export function ExerciseCard({ exercise, regionId, fromHome }: { exercise: Exercise; regionId?: RegionId; fromHome?: boolean }) {
  return (
    <Link href={{ pathname: '/exercise/[id]', params: { id: exercise.id, ...(regionId && { region: regionId }), ...(fromHome && { from: 'home' }) } }} asChild>
      <LinkPressable style={{
        backgroundColor: colors.card,
        borderColor: colors.separator,
        borderCurve: 'continuous',
        borderRadius: radius.lg,
        borderWidth: 1,
        padding: spacing.md,
      }}>
        <View style={{ alignItems: 'center', flexDirection: 'row', gap: spacing.md }}>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <ThemedText variant="headline">{exercise.name}</ThemedText>
            <ThemedText variant="subhead">
              {difficultyLabels[exercise.difficulty]} · {formatExerciseDose(exercise)}{regionId && exercise.anatomy.emphasis.includes(regionId) ? ' · 重点练习' : ''}
            </ThemedText>
          </View>
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={20}
            tintColor={colors.secondaryLabel as string}
          />
        </View>
      </LinkPressable>
    </Link>
  );
}
