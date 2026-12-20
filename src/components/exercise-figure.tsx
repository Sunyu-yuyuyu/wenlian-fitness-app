import { Image } from 'expo-image';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StudioPreview } from '@/components/studio-preview';
import { ExerciseIcon } from '@/components/exercise-page';
import type { ExerciseIllustration } from '@/data/exercise-illustrations';
import { spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';

export function ExerciseFigure({ illustration, description, compact, selected, hideCaption, studio }: {
  illustration: ExerciseIllustration;
  description: string;
  compact?: boolean;
  studio?: boolean;
  selected?: boolean;
  hideCaption?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const { top, bottom } = useSafeAreaInsets();
  const alt = description + '。' + illustration.label;
  const image = <Image source={illustration.source} key={illustration.source} accessible accessibilityLabel={alt}
    contentFit="contain" loading="eager" style={ui.image} />;

  return <View style={ui.figure}>
    <Pressable accessibilityRole="button" accessibilityLabel={'放大查看' + alt} onPress={() => setOpen(true)}
      style={({ pressed }) => [ui.frame, { aspectRatio: illustration.aspectRatio }, selected && ui.selectedFigure,
        pressed && s.pressed]}>
      {studio ? <StudioPreview source={illustration.source} alt={alt} /> : image}
      <View style={ui.expand}><ExerciseIcon name="enlarge" size={14} color={p.light} /></View>
    </Pressable>
    {!hideCaption && <Text style={compact ? ui.compact : ui.secondary}>{illustration.label}</Text>}
    {open && <Modal transparent animationType="fade" onRequestClose={() => setOpen(false)}>
      <View style={[ui.viewer, { paddingTop: top + spacing.sm, paddingBottom: bottom + spacing.lg }]}>
        <Pressable accessibilityRole="button" onPress={() => setOpen(false)} style={[s.link, ui.close]}>
          <Text style={[s.label, s.accent]}>关闭大图</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="轻触收起图片" style={s.column} onPress={() => setOpen(false)}>
          {image}
        </Pressable>
        <Text style={ui.caption}>{illustration.label}</Text>
      </View>
    </Modal>}
  </View>;
}
