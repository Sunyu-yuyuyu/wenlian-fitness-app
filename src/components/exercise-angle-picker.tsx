import { Pressable, Text, View } from 'react-native';

import type { ExerciseAngle, ExerciseIllustrationSet } from '@/data/exercise-illustrations';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';

export function ExerciseAnglePicker({ value, onChange, gallery }: {
  value: ExerciseAngle;
  gallery: ExerciseIllustrationSet;
  onChange: (angle: ExerciseAngle) => void;
}) {
  if (!gallery.rear) return null;
  return <View accessibilityRole="radiogroup" accessibilityLabel="示意图视角" style={[s.switch, ui.picker]}>
    {(['side', 'rear'] as const).map(id =>
      <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: id === value }}
        aria-checked={id === value} onPress={() => onChange(id)}
        style={({ pressed }) => [s.switchItem, ui.angle, id === value && s.selected, pressed && s.pressed]}>
        <Text style={[s.option, ui.center, id === value && s.selectedText]}>{gallery[id]?.view}</Text>
      </Pressable>)}
  </View>;
}
