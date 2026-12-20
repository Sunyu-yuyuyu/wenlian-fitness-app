import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { Switch } from '@/components/dashboard';
import { Screen } from '@/components/screen';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/me';
import { avatars, experienceLevels, goals, saveProfile, useProfile, type Profile } from '@/utils/profile';
import { Avatar } from './graphics';

const titles = { personal: '个人资料', goal: '健身目标', settings: '个性化设置' };
type Section = keyof typeof titles;

function Options<T extends string | number>({ options, value, change }: {
  options: readonly T[]; value: T; change: (value: T) => void;
}) {
  return <View style={ui.wrap}>
    {options.map(option => <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: value === option }}
      onPress={() => change(option)} style={({ pressed }) => [ui.choice, value === option && s.selected, pressed && s.pressed]}>
      <Text style={[s.option, value === option && s.selectedText]}>{option}</Text>
    </Pressable>)}
  </View>;
}

function Editor({ initial, section }: { initial: Profile; section: Section }) {
  const router = useRouter();
  const [draft, setDraft] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { avatar, nickname, experience, bio, goal, weekly, period, order } = draft;
  const update = (patch: Partial<Profile>) => setDraft(current => ({ ...current, ...patch }));
  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/me');
  }
  async function save() {
    setBusy(true);
    try {
      await saveProfile(section === 'personal' ? { avatar, nickname: nickname.trim(), experience, bio: bio.trim() }
        : section === 'goal' ? { goal, weekly } : { period, order });
      close();
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }

  return <>
    {section === 'personal' && <>
      <View style={s.panel}>
        <Text style={s.title}>头像</Text>
        <View style={ui.wrap}>
          {avatars.map(name => <Pressable key={name} accessibilityRole="button" accessibilityLabel={name + '头像'}
            accessibilityState={{ selected: name === avatar }} onPress={() => update({ avatar: name })}>
            <Avatar name={name} active={name === avatar} size={52} />
          </Pressable>)}
        </View>
        <View style={ui.group}>
          <Text style={ui.entry}>昵称</Text>
          <TextInput accessibilityLabel="昵称" placeholder="稳练用户" placeholderTextColor={p.faint} maxLength={16}
            style={ui.input} value={nickname} onChangeText={nickname => update({ nickname })} />
        </View>
        <View style={ui.group}>
          <Text style={ui.entry}>个人简介</Text>
          <TextInput accessibilityLabel="个人简介" placeholder="写一句给自己的话" placeholderTextColor={p.faint} maxLength={60}
            style={ui.input} value={bio} onChangeText={bio => update({ bio })} multiline />
        </View>
      </View>
      <View style={s.panel}>
        <Text style={s.title}>训练经验</Text>
        <Options options={experienceLevels} value={experience}
          change={value => update({ experience: experience === value ? '' : value })} />
      </View>
      <Text style={s.sub}>这些资料仅在本机显示，不会修改社区昵称。</Text>
    </>}
    {section === 'goal' && <>
      <View style={s.panel}>
        <Text style={s.title}>主要目标</Text>
        <Options options={goals} value={goal} change={value => update({ goal: goal === value ? '' : value })} />
      </View>
      <View style={s.panel}>
        <Text style={s.title}>每周训练次数</Text>
        <Options options={[1, 2, 3, 4, 5, 6, 7]} value={weekly}
          change={value => update({ weekly: weekly === value ? 0 : value })} />
        <Text style={s.sub}>每周目标会显示在首页的「本周训练」。再次点击已选项可取消。</Text>
      </View>
    </>}
    {section === 'settings' && <>
      <View style={s.panel}>
        <Text style={s.title}>首页默认周期</Text>
        <View style={s.row}>
          <Switch options={[['week', '本周'], ['month', '本月']]} value={period} change={period => update({ period })} />
        </View>
      </View>
      <View style={s.panel}>
        <Text style={s.title}>收藏动作排序</Text>
        <View style={s.row}>
          <Switch options={[['recent', '最近收藏'], ['level', '从易到难']]} value={order} change={order => update({ order })} />
        </View>
      </View>
    </>}
    {failed && <Text accessibilityLiveRegion="polite" style={ui.warning}>保存失败，请重试。</Text>}
    <Pressable accessibilityRole="button" disabled={busy} onPress={save}
      style={({ pressed }) => [ui.primary, (pressed || busy) && s.pressed]}>
      <Text style={ui.primaryText}>{busy ? '保存中…' : '保存'}</Text>
    </Pressable>
    <Pressable accessibilityRole="button" disabled={busy} onPress={close} style={s.link}>
      <Text style={s.hint}>取消</Text>
    </Pressable>
  </>;
}

export default function ProfileEditor() {
  const params = useLocalSearchParams();
  const section = params.section === 'goal' || params.section === 'settings' ? params.section : 'personal';
  const { profile, error, retry } = useProfile();
  return <Screen style={s.page} contentContainerStyle={s.stack} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
    <Stack.Screen options={{ title: titles[section] }} />
    {profile ? <Editor key={section} initial={profile} section={section} /> : error ?
      <Pressable accessibilityRole="button" onPress={retry} style={s.link}>
        <Text style={ui.warning}>个人资料读取失败，点此重试</Text>
      </Pressable> : <Text style={s.hint}>正在读取资料…</Text>}
  </Screen>;
}
