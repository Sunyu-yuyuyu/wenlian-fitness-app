import { Image } from 'expo-image';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useQueryReady } from '@/utils/use-query-ready';
import { Logo, Switch } from '@/components/dashboard';
import { Screen } from '@/components/screen';
import { spacing } from '@/theme';
import { ui } from '@/theme/community';
import { palette as p, styles as s } from '@/theme/dashboard';
import type { Draft, Journal, Note } from '@/types/note';
import { notes } from '@/utils/note-store';
import { Editor, Login } from './editor';
import { Mark } from './graphics';
import { NoteCard } from './note-card';

export default function Community() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const ready = useQueryReady();
  const view = ready && params.view === 'mine' ? 'mine' : 'square';
  const { top } = useSafeAreaInsets();
  const [wide, setWide] = useState(false);
  const [journal, setJournal] = useState<Journal>();
  const [mode, setMode] = useState<'feed' | 'login' | 'editor'>('feed');
  const [original, setOriginal] = useState<Note>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [limit, setLimit] = useState(10);
  const generation = useRef(0);
  const load = useCallback(async () => {
    const request = ++generation.current;
    try {
      const data = await notes.load();
      if (request === generation.current) {
        setJournal(data);
        setError('');
      }
    } catch {
      if (request === generation.current) {
        setJournal(undefined);
        setError('笔记读取失败，请重试。');
      }
    }
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));
  useEffect(() => notes.subscribe?.(() => {
    setJournal(undefined);
    setOriginal(undefined);
    setMode('feed');
    void load();
  }), [load]);

  const list = journal?.notes.filter(note => view === 'mine' ? note.mine : note.isPublic) ?? [];
  const guest = journal && !journal.signedIn;
  function change(view: string) {
    router.setParams({ view });
    setLimit(10);
  }
  function open(note?: Note) {
    setOriginal(note);
    setError('');
    setMode(guest ? 'login' : 'editor');
  }
  function cancel() {
    setMode('feed');
    setOriginal(undefined);
    setError('');
  }
  async function act(run: () => Promise<void>, done?: () => void) {
    if (busy) return false;
    if (guest && mode !== 'login') {
      setMode('login');
      return false;
    }
    setBusy(true);
    setError('');
    try {
      const previous = generation.current;
      await run();
      done?.();
      // 登录和退出会触发订阅刷新。
      if (previous === generation.current) await load();
      return true;
    } catch {
      setError(mode === 'login' ? '登录失败，请检查邮箱、密码和网络。' : '操作失败，数据未更新，请重试。');
      return false;
    } finally {
      setBusy(false);
    }
  }
  function save(draft: Draft) {
    void act(() => notes.save(draft, original?.id), () => {
      cancel();
      change(draft.isPublic ? 'square' : 'mine');
    });
  }

  const hero = <View style={[s.hero, ui.hero]}>
    <Image accessible={false} style={s.photo} source={require('../../../assets/images/mint-rope.jpg')} />
    <Text style={ui.intro}>今天练得如何？</Text>
    <Pressable accessibilityRole="button" disabled={busy || !journal} onPress={() => open()}
      style={({ pressed }) => [ui.primary, (pressed || !journal) && s.pressed]}>
      <Mark name="write" color={p.ink} /><Text style={ui.primaryText}>写笔记</Text>
    </Pressable>
  </View>;

  return <Screen tabs key={mode} style={s.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets
    contentInsetAdjustmentBehavior="never" onLayout={event => setWide(event.nativeEvent.layout.width >= 840)}
    contentContainerStyle={[s.content, { paddingTop: top + spacing.sm }, wide && { paddingHorizontal: spacing.xl },
      mode !== 'feed' && { maxWidth: 720 }]}>
    <View style={[s.split, ui.header]}>
      <View style={s.row}><Logo /><Text style={s.brand}>稳练</Text></View>
      {!journal ? null : !notes.login ? <View style={s.row}><Mark name="device" /><Text style={s.sub}>仅本机保存</Text></View>
        : mode === 'feed' && <Pressable accessibilityRole="button" disabled={busy} style={s.link}
          onPress={() => guest ? setMode('login') : act(notes.logout!)}>
          <Text style={s.accent}>{guest ? '登录' : '退出登录'}</Text>
        </Pressable>}
    </View>
    {mode === 'login' ? <Login cancel={cancel} error={error} busy={busy}
      submit={(email, password) => act(() => notes.login!(email, password), cancel)} />
      : mode === 'editor' ? <Editor original={original} cancel={cancel} save={save} busy={busy} error={error} />
      : <>
        <View style={wide ? s.split : s.stack}>
          <Text accessibilityRole="header" style={s.heading}>训练笔记</Text>
          <Switch stretch={!wide} value={view} change={change} options={[['square', '共鸣广场'], ['mine', '我的笔记']]} />
        </View>
        <View style={wide ? s.pair : s.stack}>
          {wide ? <View style={{ width: '36%' }}>{hero}</View> : hero}
          <View style={[s.stack, wide && s.column]}>
            {!!error && <Pressable accessibilityRole="button" onPress={load} style={s.panel}>
              <Text style={ui.danger}>{error}</Text>
            </Pressable>}
            {!journal && !error && <Text style={s.hint}>正在读取笔记…</Text>}
            {journal && !list.length && <View style={[s.panel, s.empty]}>
              <Text style={s.title}>{view === 'mine' ? guest ? '登录后查看我的笔记' : '还没有写过笔记' : '暂无公开笔记'}</Text>
              <Text style={s.hint}>{view === 'mine' && guest ? '用原来的笔记账号登录。' : '从今天练的第一个动作写起吧。'}</Text>
            </View>}
            {list.slice(0, limit).map(note => <NoteCard key={note.id} note={note} edit={() => open(note)} act={act} busy={busy} />)}
            {list.length > limit && <Pressable accessibilityRole="button" onPress={() => setLimit(limit + 10)} style={s.link}>
              <Text style={[s.hint, s.accent]}>查看更多</Text>
            </Pressable>}
          </View>
        </View>
      </>}
  </Screen>;
}
