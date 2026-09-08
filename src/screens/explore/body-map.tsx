import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function BodyMap() {
  const router = useRouter();

  return (
    <View
      accessibilityLabel="正面人体图，当前可选择胸部"
      style={{ alignItems: 'center', gap: spacing.md }}
    >
      <ThemedText variant="caption">正面</ThemedText>

      <View style={{ alignItems: 'center', minHeight: 360, width: 260 }}>
        <View
          style={{
            backgroundColor: colors.mutedSurface,
            borderColor: colors.separator,
            borderRadius: radius.full,
            borderWidth: 1,
            height: 48,
            width: 48,
          }}
        />
        <View style={{ backgroundColor: colors.mutedSurface, height: 18, width: 18 }} />

        <View style={{ alignItems: 'flex-start', flexDirection: 'row', gap: spacing.sm }}>
          <Limb height={168} width={30} />

          <View
            style={{
              backgroundColor: colors.mutedSurface,
              borderColor: colors.separator,
              borderCurve: 'continuous',
              borderRadius: radius.lg,
              borderWidth: 1,
              height: 184,
              width: 122,
            }}
          >
            <Pressable
              accessibilityHint="查看胸部的新手推荐动作"
              accessibilityLabel="胸部"
              accessibilityRole="button"
              onPress={() => router.push('/muscle/chest')}
              style={({ pressed }) => ({
                alignItems: 'center',
                backgroundColor: colors.accentSurface,
                borderColor: colors.accent,
                borderCurve: 'continuous',
                borderRadius: radius.md,
                borderWidth: 2,
                height: 58,
                justifyContent: 'center',
                left: spacing.sm,
                opacity: pressed ? 0.7 : 1,
                position: 'absolute',
                right: spacing.sm,
                top: spacing.md,
              })}
            >
              <ThemedText variant="headline" style={{ color: colors.accent }}>
                胸
              </ThemedText>
            </Pressable>
          </View>

          <Limb height={168} width={30} />
        </View>

        <View
          style={{
            backgroundColor: colors.mutedSurface,
            borderColor: colors.separator,
            borderCurve: 'continuous',
            borderRadius: radius.md,
            borderWidth: 1,
            height: 34,
            width: 88,
          }}
        />
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Limb height={112} width={38} />
          <Limb height={112} width={38} />
        </View>
      </View>
    </View>
  );
}

function Limb({ height, width }: { height: number; width: number }) {
  return (
    <View
      style={{
        backgroundColor: colors.mutedSurface,
        borderColor: colors.separator,
        borderRadius: radius.full,
        borderWidth: 1,
        height,
        width,
      }}
    />
  );
}
