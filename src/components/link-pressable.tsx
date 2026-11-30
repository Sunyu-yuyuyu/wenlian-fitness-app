import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

type Props = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> };

// Link's asChild slot merges style objects before Pressable receives them.
export function LinkPressable({ style, ...props }: Props) {
  return <Pressable {...props} style={({ pressed }) => [style, pressed && { opacity: 0.72 }]} />;
}
