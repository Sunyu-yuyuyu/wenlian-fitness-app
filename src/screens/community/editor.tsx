import { useState } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';

import { Switch } from '@/components/dashboard';
import { covers } from '@/data/community';
import { ui } from '@/theme/community';
import { palette as p, styles as s } from '@/theme/dashboard';
import type { Draft, Note } from '@/types/note';
import { notes } from '@/utils/note-store';

export function Editor({ original, cancel, save, busy, error }: {
  original?: Note; cancel: () => void; save: (draft: Draft) => void; busy: boolean; error: string;
}) {
  const [title, setTitle] = useState(original?.title ?? '');
  const [content, setContent] = useState(original?.content ?? '');
  const [tags, setTags] = useState(original?.tags.join(' ') ?? '');
  const [photo, setPhoto] = useState(original?.photo ?? covers[0].photo);
  const [visibility, setVisibility] = useState(original?.isPublic ? 'public' : 'private');
  const isPublic = visibility === 'public';
  const [invalid, setInvalid] = useState(false);

  function submit() {
    if (!title.trim() || !content.trim()) return setInvalid(true);
    setInvalid(false);
    save({ title: title.trim(), content: content.trim(), photo, isPublic,
      tags: [...new Set(tags.split(/[，,、#\s]+/).filter(Boolean))] });
  }

  return <>
    <View style={s.split}>
      <Text accessibilityRole="header" style={s.heading}>{original ? '编辑笔记' : '写笔记'}</Text>
      <Pressable accessibilityRole="button" disabled={busy} onPress={cancel} style={s.link}>
        <Text style={s.label}>取消</Text>
      </Pressable>
    </View>
    <View style={s.panel}>
      <TextInput style={[ui.input, s.title]} accessibilityLabel="标题" placeholder="笔记标题"
        placeholderTextColor={p.faint} value={title} onChangeText={setTitle} maxLength={60} />
      <TextInput style={[ui.input, { minHeight: 145 }]} multiline textAlignVertical="top" accessibilityLabel="训练心得"
        placeholder="今天练了什么？有什么想留给下次的自己？" placeholderTextColor={p.faint}
        value={content} onChangeText={setContent} maxLength={3000} />
      <TextInput style={ui.input} accessibilityLabel="标签" placeholder="添加标签，用空格分隔（选填）"
        placeholderTextColor={p.faint} value={tags} onChangeText={setTags} maxLength={60} />
      <View style={ui.field}>
        <Text style={s.label}>笔记插图</Text>
        <View style={s.row}>
          {covers.map(item => <Pressable key={item.photo} accessibilityRole="button"
            accessibilityLabel={item.name} accessibilityState={{ selected: photo === item.photo }}
            style={[s.column, ui.coverChoice, photo === item.photo && { borderColor: p.mint }]}
            onPress={() => setPhoto(item.photo)}>
            <Image source={item.image} style={ui.thumbnail} />
            <Text style={[s.hint, photo === item.photo && s.accent]}>{item.name}</Text>
          </Pressable>)}
        </View>
      </View>
      <View style={ui.field}>
        <View style={s.split}>
          <Text style={s.label}>可见范围</Text>
          <Switch value={visibility} change={setVisibility} options={[['private', '私密'], ['public', '公开']]} />
        </View>
        <Text style={s.sub}>{notes.login
          ? isPublic ? '发布到共鸣广场，所有人可见。' : '保存到当前账号，仅自己可见。'
          : (isPublic ? '显示在本机的共鸣广场。' : '只显示在本机的「我的笔记」。') + '不会上传，共用设备时请注意隐私。'}</Text>
      </View>
      {(invalid || error) && <Text accessibilityRole="alert" style={ui.danger}>{invalid ? '请填写标题和训练心得' : error}</Text>}
      <Pressable accessibilityRole="button" onPress={submit} disabled={busy}
        style={({ pressed }) => [ui.primary, (busy || pressed) && s.pressed]}>
        <Text style={ui.primaryText}>{busy ? '正在保存…' : isPublic ? '发布到广场' : '私密保存'}</Text>
      </Pressable>
    </View>
  </>;
}

export function Login({ submit, busy, error, cancel }: {
  submit: (email: string, password: string) => void; busy: boolean; error: string; cancel: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return <View style={s.panel}>
    <Text style={s.title}>登录原有笔记账号</Text>
    <TextInput accessibilityLabel="邮箱" placeholder="邮箱" placeholderTextColor={p.faint} autoCapitalize="none"
      keyboardType="email-address" value={email} onChangeText={setEmail} style={ui.input} />
    <TextInput accessibilityLabel="密码" placeholder="密码" placeholderTextColor={p.faint} secureTextEntry
      value={password} onChangeText={setPassword} style={ui.input} />
    {!!error && <Text style={ui.danger}>{error}</Text>}
    <Pressable accessibilityRole="button" onPress={() => submit(email.trim(), password)} disabled={busy} style={ui.primary}>
      <Text style={ui.primaryText}>登录</Text>
    </Pressable>
    <Pressable accessibilityRole="button" onPress={cancel} disabled={busy} style={s.link}><Text style={s.hint}>取消</Text></Pressable>
  </View>;
}
