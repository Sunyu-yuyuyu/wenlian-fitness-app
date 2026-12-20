import { useIsFocused } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { Glass } from '@/components/glass';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function FeatureEntryCard({ title, description, source, onPress }: {
  title: string;
  description: string;
  source: number;
  onPress: () => void;
}) {
  const focused = useIsFocused();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title + '，' + description}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1, borderWidth: 1, borderColor: pressed ? colors.accent : colors.glassEdge,
        backgroundColor: '#050706', borderRadius: radius.lg, overflow: 'hidden',
        opacity: pressed ? 0.8 : 1,
      })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12 }}>
        <ThemedText variant="headline" style={{ flex: 1, fontSize: 19, lineHeight: 26, fontWeight: '800' }}>
          {title}
        </ThemedText>
        <ThemedText style={{ color: colors.accent }}>↗</ThemedText>
      </View>
      <View style={{ width: '100%', aspectRatio: 1.24 }}>
        {focused && <Image source={source} contentFit="contain" style={{ flex: 1 }} />}
      </View>
      <Glass />
    </Pressable>
  );
}
