import { useFocusEffect, useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExerciseThumb } from '@/components/exercise-thumb';
import { Glass } from '@/components/glass';
import { Logo, Switch } from '@/components/dashboard';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { findRegion } from '@/data/anatomy/regions';
import { spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import { useProfile } from '@/utils/profile';
import { readCheckIns } from '@/utils/check-ins';
import { findExercise } from '@/utils/content';
import { planDose, summarizePlan, useTrainingPlan } from '@/utils/training-plan';

import { Metrics, Muscles, Progress, Recent, Trend } from './analysis-cards';
import { shortDate, type Period } from './dashboard';
import { Dumbbell, Icon, More } from './graphics';
import { Shortcuts } from './shortcuts';
import { useDashboard, type ReadHistory } from './use-dashboard';

function PlanLink({ count, error }: { count?: number; error: string }) {
  const router = useRouter();
  return <Pressable accessibilityRole="button" onPress={() => router.navigate('/workout')}
    style={({ pressed }) => [s.link, s.row, pressed && s.pressed]}>
    <Text style={[s.label, s.accent]}>
      {error ? '计划读取失败，查看计划' : '训练计划' + (count ? ' · ' + count + ' 个动作' : '')}
    </Text>
    <Icon name="arrow" size={16} />
  </Pressable>;
}

export function HomeScreen({ readHistory }: { readHistory?: ReadHistory }) {
  const { region } = useLocalSearchParams();
  const { top } = useSafeAreaInsets();
  const [period, setPeriod] = useState<Period>('week');
  const { profile } = useProfile();
  const defaultPeriod = profile?.period;
  useEffect(() => {
    if (defaultPeriod) setPeriod(defaultPeriod);
  }, [defaultPeriod]);
  const [wide, setWide] = useState(false);
  const [open, setOpen] = useState(false);
  const focused = useIsFocused();
  const plan = useTrainingPlan();
  const summary = summarizePlan(plan.items ?? []);
  const [expanded, setExpanded] = useState(false);
  const { data, now, status, retry } = useDashboard(period, readHistory ?? readCheckIns);
  const message = status === 'loading' ? '正在读取训练记录…' : status === 'error' ? '训练记录读取失败' : undefined;
  const periodName = period === 'week' ? '周' : '月';
  const count = data?.current.count;
  const goal = period === 'week' && profile?.weekly ? profile.weekly : data?.goal;
  const difference = data?.difference;
  const router = useRouter();
  // 旧首页地图书签和教学返回先消费选区，避免再次点击首页时重复跳转。
  useFocusEffect(useCallback(() => {
    const origin = findRegion(region);
    if (origin) {
      router.setParams({ region: undefined });
      router.replace({ pathname: '/explore', params: { region: origin.id } });
    }
  }, [region, router]));

  const metrics = <Metrics data={data} wide={wide} plan={readHistory ? undefined : {
    actions: plan.items?.length, sets: plan.items && summary.sets, muscles: plan.items && summary.groups.length,
    days: status === 'ready' ? data?.current.days ?? 0 : undefined,
  }} />;

  return <Screen tabs style={s.page} contentInsetAdjustmentBehavior="never"
    contentContainerStyle={[s.content, { paddingTop: top + spacing.sm }, wide && { paddingHorizontal: spacing.xl }]}
    onLayout={event => setWide(event.nativeEvent.layout.width >= 840)}>
    <View style={s.split}>
      <View style={s.row}><Logo /><Text style={s.brand}>稳练</Text></View>
      <View style={s.row}>
        {wide && now && <Text style={s.sub}>{now.getFullYear()}年{now.getMonth() + 1}月{now.getDate()}日  周{'日一二三四五六'[now.getDay()]}</Text>}
        <Pressable accessibilityRole="button" accessibilityLabel="快捷入口" accessibilityState={{ expanded: open }}
          onPress={() => setOpen(!open)} style={({ pressed }) => [s.more, pressed && s.pressed]}>
          <Glass /><More />
        </Pressable>
      </View>
    </View>
    {open && <Shortcuts close={() => setOpen(false)} />}
    <View style={s.split}>
      <View>
        <ThemedText accessibilityRole="header" style={s.heading}>训练总览</ThemedText>
      </View>
      <Switch options={[['week', '本周'], ['month', '本月']]} value={period} change={setPeriod} />
    </View>

    <View style={wide ? s.pair : s.stack}>
      <View style={[s.hero, wide && s.column]}>
        <Dumbbell />
        <View style={s.heroTop}>
          <Text style={s.heroTitle}>本{periodName}训练</Text>
          <Text style={s.score}>{count ?? '--'}<Text style={s.goal}>{goal ? ' / ' + goal : ''} 次</Text></Text>
          {!!goal && count !== undefined && <View style={s.summary}><Progress fraction={count / goal} /></View>}
          {status === 'error' ? <Pressable accessibilityRole="button" onPress={retry}
            style={({ pressed }) => [s.link, pressed && s.pressed]}>
            <Text style={[s.sub, s.accent]}>读取失败，重试</Text>
          </Pressable> : !count ? <Text style={[s.sub, s.summary]}>{message ?? '本' + periodName + '暂无训练记录'}</Text>
            : difference !== undefined && <Text style={[s.sub, s.summary]}>较上{periodName}{difference === 0 ? '持平' :
              (difference > 0 ? '多 ' : '少 ') + Math.abs(difference) + ' 次'}</Text>}
          {!!goal && <Text style={[s.sub, s.summary]}>目标 {goal} 次{count !== undefined && ' · 完成 ' + Math.round(count / goal * 100) + '%'}</Text>}
        </View>
      </View>
      {wide && metrics}
    </View>
    <View style={[s.split, s.divider]}>
      <View style={s.row}>
        <Icon name="date" size={17} color={p.muted} />
        <Text style={s.sub}>{data && shortDate(data.current.start) + ' – ' + shortDate(data.end)}</Text>
      </View>
      <PlanLink count={plan.items?.length} error={plan.error} />
    </View>
    {plan.items?.length === 0 && <Pressable accessibilityRole="button" onPress={() => router.navigate('/explore')}
      style={({ pressed }) => [s.panel, s.row, pressed && s.pressed]}>
      <Icon name="muscle" size={32} />
      <View style={s.column}>
        <Text style={s.heroTitle}>从肌肉地图选动作</Text>
        <Text style={s.sub}>点选想练的部位，建立第一份计划</Text>
      </View>
      <Icon name="arrow" size={18} />
    </Pressable>}
    {!!plan.items?.length && <View style={s.panel}>
      <Pressable accessibilityRole="button" onPress={() => router.navigate('/workout')} style={s.split}>
        <View>
          <Text style={s.title}>当前计划</Text>
        </View>
        <View style={s.row}><Text style={[s.option, s.accent]}>查看计划</Text><Icon name="arrow" size={16} /></View>
      </Pressable>
      {plan.items.slice(0, expanded ? undefined : 3).map(item => <Pressable key={item.id} accessibilityRole="button"
        onPress={() => router.navigate('/workout')} style={({ pressed }) => [s.item, s.row, pressed && s.pressed]}>
        {focused && <ExerciseThumb exercise={findExercise(item.id)!} size={44} />}
        <Text style={[s.heroTitle, s.column]}>{findExercise(item.id)?.name}</Text>
        <Text style={[s.sub, { maxWidth: '40%' }]}>{planDose(item)}</Text>
      </Pressable>)}
      {!!summary.missing && <Text style={s.sub}>待设置的动作暂未计入组数和肌群。</Text>}
      {plan.items.length > 3 && <Pressable accessibilityRole="button" onPress={() => setExpanded(!expanded)} style={s.link}>
        <Text style={[s.hint, s.accent]}>{expanded ? '收起' : '展开全部 ' + plan.items.length + ' 个动作'}</Text>
      </Pressable>}
    </View>}
    <View style={wide ? s.pair : s.stack}>
      <Trend data={data} wide={wide} period={period} message={message} />
      <Muscles data={data} wide={wide} planGroups={readHistory ? undefined : summary.groups}
        message={readHistory ? message : plan.error || undefined} />
    </View>
    {!wide && metrics}
    <Recent data={data} message={message} />
  </Screen>;
}
