import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { LinkPressable } from '@/components/link-pressable';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { muscles } from '@/data';
import { colors, radius, spacing } from '@/theme';
import type { BodySide } from '@/types/content';

import { BodyMap } from './body-map';

const sides = [{ id: 'front', label: '正面' }, { id: 'back', label: '背面' }] as const;

export function ExploreScreen() {
  const [side, setSide] = useState<BodySide>('front');
  const visibleMuscles = muscles.filter((muscle) =>
    muscle.bodySide === side || muscle.id === 'shoulders' || muscle.id === 'triceps',
  );

  return (
    <Screen>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title">你想练哪里？</ThemedText>
        <ThemedText variant="subhead">点人体图上的部位，或从下面的列表选。</ThemedText>
      </View>

      <SectionCard>
        <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: spacing.sm }}>
          {sides.map(({ id, label }) => (
            <Pressable
              key={id}
              accessibilityRole="tab"
              accessibilityState={{ selected: side === id }}
              aria-selected={side === id}
              onPress={() => setSide(id)}
              style={({ pressed }) => ({
                flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center',
                borderRadius: radius.md, borderWidth: 1,
                borderColor: side === id ? colors.accent : colors.separator,
                backgroundColor: side === id ? colors.accentSurface : colors.card,
                opacity: pressed ? 0.72 : 1,
              })}
            >
              <ThemedText variant="headline">{label}</ThemedText>
            </Pressable>
          ))}
        </View>
        <BodyMap side={side} />
      </SectionCard>

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="headline">{side === 'front' ? '正面部位' : '背面部位'}</ThemedText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {visibleMuscles.map((muscle) => (
            <Link key={muscle.id} href={{ pathname: '/muscle/[id]', params: { id: muscle.id } }} asChild>
              <LinkPressable style={{
                borderWidth: 1, borderColor: colors.separator, borderRadius: radius.full,
                minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.md,
                backgroundColor: colors.card,
              }}>
                <ThemedText>{muscle.name}</ThemedText>
              </LinkPressable>
            </Link>
          ))}
        </View>
      </View>
    </Screen>
  );
}
