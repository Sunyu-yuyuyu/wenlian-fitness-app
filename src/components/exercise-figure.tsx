import { Image } from 'expo-image';
import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { ExerciseIllustration } from '@/data/exercise-illustrations';
import { colors, radius, spacing } from '@/theme';

export function ExerciseFigure({
  illustration,
  compact = false,
  description,
}: {
  illustration: ExerciseIllustration;
  compact?: boolean;
  description: string;
}) {
  return (
    <View style={{ gap: spacing.sm }}>
      <View style={{
        width: '100%',
        aspectRatio: illustration.aspectRatio,
        borderRadius: radius.md,
        borderCurve: 'continuous',
        overflow: 'hidden',
      }}>
        <Image
          key={illustration.source}
          source={illustration.source}
          accessibilityLabel={description + '。' + illustration.label}
          accessible
          contentFit="contain"
          loading="eager"
          style={{ width: '100%', height: '100%' }}
        />
      </View>
      <ThemedText
        accessibilityLabel={compact ? illustration.label : undefined}
        variant={compact ? 'caption' : 'subhead'}
        style={{ color: colors.label, ...(compact ? { textAlign: 'center' } : {}) }}
      >
        {compact ? illustration.label.replace('，', '，\n') : illustration.label}
      </ThemedText>
    </View>
  );
}
