import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/explore';
import { Pressable, Text } from 'react-native';

export function Choice({ label, selected = false, onPress }: {
  label: string; selected?: boolean; onPress: () => void;
}) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
    style={({ pressed }) => [ui.choice, selected && s.selected, pressed && s.pressed]}>
    <Text style={[s.option, selected && s.selectedText]}>{label}</Text>
  </Pressable>;
}
