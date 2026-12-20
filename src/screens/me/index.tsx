import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Glass } from '@/components/glass';
import { Logo } from '@/components/dashboard';
import { exerciseStopNote } from '@/components/exercise-cautions';
import { Screen } from '@/components/screen';
import { spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/me';
import { useProfile } from '@/utils/profile';
import { useFavorites, useTrainingPlan } from '@/utils/training-plan';
import { CheckInCard } from './check-in';
import { Avatar, Icon, Waves } from './graphics';

function TrainingRow({ icon, title, count, error, onPress }: {
  icon: 'bookmark' | 'plan' | 'note'; title: string; count?: number; error?: string; onPress: () => void;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({ pressed }) => [s.row, ui.line, icon === 'bookmark' ? ui.first : ui.separator, pressed && s.pressed]}>
    <View style={ui.icon}><Icon name={icon} /></View>
    <Text style={[ui.entry, s.column]}>{title}</Text>
    {error ? <Text style={s.sub}>读取失败</Text> : count !== undefined &&
      <Text style={ui.count}>{count} <Text style={s.unit}>个</Text></Text>}
    <Icon name="next" color={p.faint} size={16} />
  </Pressable>;
}

export default function MeScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [wide, setWide] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { profile, error, retry } = useProfile();
  const plan = useTrainingPlan();
  const favorites = useFavorites();
  const edit = () => router.push('/profile');
  const goal = [profile?.goal, profile?.weekly ? '每周 ' + profile.weekly + ' 次' : ''].filter(Boolean).join(' · ');

  return <Screen tabs style={s.page} contentInsetAdjustmentBehavior="never"
    contentContainerStyle={[s.content, { paddingTop: top + spacing.sm }, wide && { paddingHorizontal: spacing.xl }]}
    onLayout={event => setWide(event.nativeEvent.layout.width >= 840)}>
    <View style={s.split}>
      <View style={s.row}><Logo /><Text style={s.brand}>稳练</Text></View>
      <Pressable accessibilityRole="button" accessibilityLabel="个性化设置" onPress={() => router.push('/profile?section=settings')}
        style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass /><Icon name="settings" color={p.light} />
      </Pressable>
    </View>
    <View style={s.split}>
      <View>
        <Text accessibilityRole="header" style={s.heading}>我的</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={edit} style={({ pressed }) => [s.row, s.link, pressed && s.pressed]}>
        <Icon name="edit" size={16} /><Text style={[s.option, s.accent]}>编辑资料</Text>
      </Pressable>
    </View>
    <View style={wide ? s.pair : s.stack}>
      <View style={[s.stack, wide && s.column]}>
        <View style={s.hero}>
          <View pointerEvents="none" style={ui.art}><Waves /></View>
          {error ? <Pressable accessibilityRole="button" onPress={retry} style={s.link}>
            <Text style={ui.warning}>个人资料读取失败，点此重试</Text>
          </Pressable> : <>
            <Pressable accessibilityRole="button" onPress={edit}
              style={({ pressed }) => [ui.identity, pressed && s.pressed]}>
              <Avatar name={profile?.avatar ?? '个人'} />
              <View style={[s.column, ui.group]}>
                <Text style={ui.name}>{profile?.nickname || '稳练用户'}</Text>
                <Text style={s.label}>{profile?.experience ? '训练经验 · ' + profile.experience : '不登录也能开始'}</Text>
                {!!profile?.bio && <Text style={s.sub}>{profile.bio}</Text>}
              </View>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => router.push('/profile?section=goal')}
              style={({ pressed }) => [s.row, ui.goal, pressed && s.pressed]}>
              <Icon name="target" size={24} />
              <View style={[s.column, ui.group]}>
                <Text style={ui.entry}>健身目标</Text>
                <Text style={goal ? [s.label, s.accent] : s.sub}>{goal || '设置目标和每周训练次数'}</Text>
              </View>
              <Icon name="next" size={16} />
            </Pressable>
          </>}
        </View>
        <CheckInCard />
      </View>
      <View style={[s.stack, wide && s.column]}>
        <View style={[s.panel, ui.list]}>
          <TrainingRow title="收藏的动作" icon="bookmark" count={favorites.ids?.length} error={favorites.error}
            onPress={() => router.push('/favorites')} />
          <TrainingRow title="我的训练计划" icon="plan" count={plan.items?.length} error={plan.error}
            onPress={() => router.push('/workout')} />
          <TrainingRow title="我的笔记" icon="note" onPress={() => router.navigate('/community?view=mine')} />
        </View>
        <View style={[s.panel, ui.list]}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={() => setExpanded(!expanded)}
            style={({ pressed }) => [s.row, s.link, pressed && s.pressed]}>
            <Icon name="shield" size={18} color={p.muted} />
            <Text style={[s.label, s.column]}>第一次训练前</Text>
            <Icon name={expanded ? 'down' : 'next'} size={16} color={p.muted} />
          </Pressable>
          {expanded && <View style={[ui.group, ui.separator]}>
            <Text style={s.label}>难度标签只说明学习门槛。先看完动作，确认器械适合自己的身高和活动范围。训练组次仅供参考。</Text>
            <Text style={s.label}>如果正在康复、有伤病或不确定自己能否进行训练，先向医生或康复专业人员咨询。</Text>
            <Text style={ui.warning}>{exerciseStopNote}</Text>
          </View>}
        </View>
      </View>
    </View>
    <Text style={ui.footer}>资料、目标、收藏、计划、打卡和设置仅保存在本机。清除本地数据后无法恢复。</Text>
  </Screen>;
}
