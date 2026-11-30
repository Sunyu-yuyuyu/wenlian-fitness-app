import { Link } from 'expo-router';
import { View } from 'react-native';

import { LinkPressable } from '@/components/link-pressable';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import type { BodySide } from '@/types/content';

const front = [
  { id: 'shoulders', label: '肩', x: '19%', top: 62 },
  { id: 'chest', label: '胸', x: '50%', top: 94 },
  { id: 'biceps', label: '肱二头', x: '82%', top: 110 },
  { id: 'triceps', label: '肱三头', x: '19%', top: 150 },
  { id: 'core', label: '腹部', x: '50%', top: 149 },
  { id: 'quads', label: '大腿前侧', x: '57%', top: 222 },
] as const;

const back = [
  { id: 'shoulders', label: '肩', x: '19%', top: 62 },
  { id: 'back', label: '背', x: '50%', top: 94 },
  { id: 'triceps', label: '肱三头', x: '82%', top: 150 },
  { id: 'glutes', label: '臀', x: '50%', top: 170 },
  { id: 'hamstrings', label: '大腿后侧', x: '57%', top: 224 },
  { id: 'calves', label: '小腿', x: '43%', top: 280 },
] as const;

export function BodyMap({ side }: { side: BodySide }) {
  const regions = side === 'front' ? front : back;

  return (
    <View style={{ alignSelf: 'center', width: '100%', maxWidth: 270, height: 336 }}>
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{ position: 'absolute', alignItems: 'center', left: 0, right: 0 }}
      >
        <BodyShape width={44} height={49} />
        <BodyShape width={18} height={13} />
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <BodyShape width={27} height={133} />
          <BodyShape width={106} height={138} />
          <BodyShape width={27} height={133} />
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <BodyShape width={44} height={129} />
          <BodyShape width={44} height={129} />
        </View>
      </View>
      {regions.map(({ id, label, x, top }) => (
        <Link key={id} href={{ pathname: '/muscle/[id]', params: { id } }} asChild>
          <LinkPressable style={{
            position: 'absolute', left: x, top, transform: [{ translateX: -36 }],
            width: 72, minHeight: 44, justifyContent: 'center', alignItems: 'center',
            backgroundColor: colors.accentSurface, borderColor: colors.accent,
            borderWidth: 1, borderRadius: radius.full,
          }}>
            <ThemedText variant="subhead" style={{ color: colors.label }}>{label}</ThemedText>
          </LinkPressable>
        </Link>
      ))}
    </View>
  );
}

function BodyShape({ width, height }: { width: number; height: number }) {
  return (
    <View style={{
      width, height, borderRadius: radius.full, borderWidth: 1,
      backgroundColor: colors.mutedSurface, borderColor: colors.separator,
    }} />
  );
}
