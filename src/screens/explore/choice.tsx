import { Pressable, Text } from 'react-native';

export function Choice({ label, selected = false, onPress, stretch = false }: {
  label: string; selected?: boolean; onPress: () => void; stretch?: boolean;
}) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
    style={({ pressed }) => ({
      flexGrow: stretch ? 1 : 0, minHeight: 44, justifyContent: 'center', alignItems: 'center',
      paddingHorizontal: 12, borderRadius: 12, borderWidth: 1,
      borderColor: selected ? '#426c55' : '#d7ded3',
      backgroundColor: selected ? '#355d49' : pressed ? '#dee8dc' : '#fafbf7',
    })}>
    <Text style={{ fontSize: 14, color: selected ? 'white' : '#374d3e', fontWeight: selected ? '600' : '400' }}>{label}</Text>
  </Pressable>;
}
