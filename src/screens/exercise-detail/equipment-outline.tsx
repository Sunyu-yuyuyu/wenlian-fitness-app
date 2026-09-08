import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function EquipmentOutline() {
  return (
    <View
      accessibilityLabel="坐姿推胸机结构示意：带靠背座椅、胸部高度握把和插销配重"
      style={{ alignItems: 'center', gap: spacing.sm }}
    >
      <View style={{ height: 190, width: 290 }}>
        <View
          style={{
            backgroundColor: colors.separator,
            height: 4,
            left: 28,
            position: 'absolute',
            right: 28,
            top: 18,
          }}
        />
        <View
          style={{
            backgroundColor: colors.separator,
            bottom: 18,
            height: 4,
            left: 28,
            position: 'absolute',
            right: 28,
          }}
        />

        <View
          style={{
            backgroundColor: colors.accentSurface,
            borderColor: colors.accent,
            borderCurve: 'continuous',
            borderRadius: radius.md,
            borderWidth: 1,
            height: 94,
            left: 66,
            position: 'absolute',
            top: 48,
            width: 62,
          }}
        />
        <View
          style={{
            backgroundColor: colors.accentSurface,
            borderColor: colors.accent,
            borderCurve: 'continuous',
            borderRadius: radius.sm,
            borderWidth: 1,
            height: 22,
            left: 58,
            position: 'absolute',
            top: 140,
            width: 78,
          }}
        />

        <Handle left={30} />
        <Handle left={130} />

        <View
          style={{
            borderColor: colors.separator,
            borderCurve: 'continuous',
            borderRadius: radius.sm,
            borderWidth: 1,
            gap: spacing.xs,
            padding: spacing.xs,
            position: 'absolute',
            right: 30,
            top: 54,
            width: 62,
          }}
        >
          {[0, 1, 2, 3, 4].map((item) => (
            <View
              key={item}
              style={{
                backgroundColor: item === 2 ? colors.accent : colors.separator,
                borderRadius: radius.sm,
                height: 8,
              }}
            />
          ))}
        </View>

        <ThemedText
          variant="caption"
          style={{ left: 48, position: 'absolute', textAlign: 'center', top: 166, width: 98 }}
        >
          靠背和座椅
        </ThemedText>
        <ThemedText
          variant="caption"
          style={{ position: 'absolute', right: 16, textAlign: 'center', top: 132, width: 90 }}
        >
          插销配重
        </ThemedText>
      </View>
      <ThemedText variant="caption">结构示意，不同健身房的外形会有差异。</ThemedText>
    </View>
  );
}

function Handle({ left }: { left: number }) {
  return (
    <View
      style={{
        backgroundColor: colors.accent,
        borderRadius: radius.full,
        height: 8,
        left,
        position: 'absolute',
        top: 76,
        width: 38,
      }}
    />
  );
}
