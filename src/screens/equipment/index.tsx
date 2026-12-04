import { Image } from 'expo-image';
import { Link, Stack } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import { ScrollView, TextInput, View, useWindowDimensions } from 'react-native';

import { LinkPressable } from '@/components/link-pressable';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { exercises } from '@/data/exercises';
import { bodyParts, equipment, equipmentTypes, matchesEquipment } from '@/data/equipment';
import { Choice } from '@/screens/explore/choice';
import { colors, radius, spacing } from '@/theme';

const wrap = { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm } as const;

function FilterOptions({ wide, children }: { wide: boolean; children: ReactNode }) {
  if (wide) return <View style={wrap}>{children}</View>;
  return <ScrollView horizontal showsHorizontalScrollIndicator
    keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.xs }}>
    {children}
  </ScrollView>;
}

export default function EquipmentLibrary() {
  const [query, setQuery] = useState('');
  const [part, setPart] = useState('');
  const [type, setType] = useState('');
  const { width } = useWindowDimensions();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Keep the first client tree identical to the static export.
  const wide = mounted && width >= 600;
  const items = equipment.filter(item => matchesEquipment(item, query, part, type));
  return <Screen keyboardShouldPersistTaps="handled">
    <Stack.Screen options={{ title: '器械知识库' }} />
    <ThemedText variant="title">找器械</ThemedText>
    <TextInput accessibilityLabel="搜索器械或动作" placeholder="搜索名称、别名或动作，如「下拉」"
      placeholderTextColor={colors.secondaryLabel} value={query} onChangeText={setQuery} returnKeyType="search"
      style={{ padding: 14, fontSize: 16, borderRadius: radius.md, backgroundColor: colors.card, borderColor: colors.separator, borderWidth: 1, color: colors.label }} />
    <SectionCard>
      <ThemedText variant="headline">训练部位</ThemedText>
      <FilterOptions wide={wide}>
        <Choice label="全部部位" selected={!part} onPress={() => setPart('')} />
        {bodyParts.map(value => <Choice key={value} label={value + ' ' + equipment.filter(item => matchesEquipment(item, query, value, type)).length}
          selected={part === value} onPress={() => setPart(part === value ? '' : value)} />)}
      </FilterOptions>
      <ThemedText variant="headline">器械类型</ThemedText>
      <FilterOptions wide={wide}>
        <Choice label="全部类型" selected={!type} onPress={() => setType('')} />
        {Object.entries(equipmentTypes).filter(([key]) => equipment.some(item => item.category === key)).map(([key, name]) => <Choice key={key} label={name + ' ' + equipment.filter(item => matchesEquipment(item, query, part, key)).length}
          selected={type === key} onPress={() => setType(type === key ? '' : key)} />)}
      </FilterOptions>
    </SectionCard>
    <ThemedText variant="headline" accessibilityLiveRegion="polite">{items.length} 项器械与用品</ThemedText>
    {items.length === 0 && <SectionCard>
      <ThemedText>没有符合条件的器械。可以换个名称，或清除筛选再看。</ThemedText>
      <Choice label="清除搜索和筛选" onPress={() => { setQuery(''); setPart(''); setType(''); }} />
    </SectionCard>}
    <View style={wrap}>{items.map(item => <Link key={item.id} href={{ pathname: '/equipment/[id]', params: { id: item.id } }} asChild>
      <LinkPressable accessibilityLabel={item.name} style={{ width: wide ? '49%' : '100%' }}>
        <SectionCard style={{ flex: 1 }}>
          <Image accessible accessibilityLabel={item.name + '外观示意'} source={item.imageSource} contentFit="contain"
            style={{ width: '100%', height: wide ? 160 : 184, borderRadius: radius.md, backgroundColor: '#faf8f4' }} />
          <ThemedText variant="caption">{item.review?.reviewedCategory ?? equipmentTypes[item.category]} · {item.bodyParts.join('、')}</ThemedText>
          <ThemedText variant="headline">{item.name}</ThemedText>
          <ThemedText variant="subhead">{item.description}</ThemedText>
          {!!query.trim() && exercises.filter(exercise => item.exerciseIds.includes(exercise.id) &&
            [exercise.name, ...exercise.aliases].some(name => name.includes(query.trim()))).map(exercise =>
              <ThemedText key={exercise.id} variant="caption">相关动作 · {exercise.name}</ThemedText>)}
        </SectionCard>
      </LinkPressable>
    </Link>)}</View>
  </Screen>;
}
