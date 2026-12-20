import { useState } from 'react';
import { Image, Platform, Pressable, Share, Text, TextInput, View } from 'react-native';

import { covers } from '@/data/community';
import { ui } from '@/theme/community';
import { palette as p, styles as s } from '@/theme/dashboard';
import type { Note } from '@/types/note';
import { notes } from '@/utils/note-store';
import { Mark } from './graphics';

export function NoteCard({ note, busy, edit, act }: {
  note: Note; busy: boolean; edit: () => void; act: (run: () => Promise<void>) => Promise<boolean>;
}) {
  const [confirm, setConfirm] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState('');
  const cover = covers.find(c => c.photo === note.photo);
  const long = note.content.length > 140 || note.content.split('\n').length > 4;
  async function share() {
    const message = note.title + '\n\n' + note.content;
    setFeedback('');
    try {
      if (Platform.OS !== 'web') await Share.share({ message });
      else if (navigator.share) await navigator.share({ text: message });
      else {
        await navigator.clipboard.writeText(message);
        setFeedback('已复制笔记内容');
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setFeedback('分享失败，请长按正文复制。');
    }
  }

  return <View style={[s.panel, ui.card]}>
    <View style={s.row}>
      <View style={ui.avatar}><Text style={ui.author}>{Array.from(note.author)[0]}</Text></View>
      <View style={[s.column, { gap: 2 }]}>
        <Text style={ui.author} numberOfLines={1}>{note.author}</Text>
        <Text style={s.sub}>{note.date || '示例笔记'}</Text>
      </View>
      {note.mine && <View style={s.row}>
        {!note.isPublic && <Mark name="lock" />}
        <Text style={s.sub}>{note.isPublic ? '公开' : '私密'}</Text>
      </View>}
    </View>
    <View style={s.pair}>
      <View style={[s.column, ui.field]}>
        <Text selectable accessibilityRole="header" style={s.title}>{note.title}</Text>
        {!expanded && <Text selectable style={ui.body}>{long ? note.content.split('\n').slice(0, 4).join('\n').slice(0, 140) + '…' : note.content}</Text>}
      </View>
      {cover ? <Image source={cover.image} style={ui.cover} /> : <Text style={s.heading}>{note.photo}</Text>}
    </View>
    {expanded && <Text selectable style={ui.body}>{note.content}</Text>}
    {long && <Pressable accessibilityRole="button" onPress={() => setExpanded(!expanded)} style={s.link}>
      <Text style={s.accent}>{expanded ? '收起' : '展开全文'}</Text>
    </Pressable>}
    {!!note.tags.length && <View style={ui.tags}>
      {note.tags.map((tag, i) => <Text key={i} style={[s.sub, s.accent, { flexShrink: 1 }]}>#{tag}</Text>)}
    </View>}
    <View style={[s.split, ui.actions]}>
      {note.isPublic && <>
        <Pressable accessibilityRole="button" accessibilityLabel={note.liked ? '取消共鸣' : '共鸣'}
          accessibilityState={{ selected: note.liked }} disabled={busy} onPress={() => act(() => notes.like(note))}
          style={[s.row, s.link]}>
          <Mark name="heart" filled={note.liked} color={note.liked ? p.mint : p.muted} />
          <Text style={[s.sub, note.liked && s.accent]}>{note.liked ? '已共鸣' : '共鸣'}{note.likes ? ' ' + note.likes : ''}</Text>
        </Pressable>
        {notes.comment && <Pressable accessibilityRole="button" accessibilityState={{ expanded: showComments }}
          onPress={() => setShowComments(!showComments)} style={[s.row, s.link]}>
          <Mark name="comment" /><Text style={s.sub}>评论{note.comments.length ? ' ' + note.comments.length : ''}</Text>
        </Pressable>}
        <Pressable accessibilityRole="button" onPress={share} style={[s.row, s.link]}>
          <Mark name="share" /><Text style={s.sub}>分享</Text>
        </Pressable>
      </>}
      {note.mine && <>
        <Pressable accessibilityRole="button" disabled={busy} onPress={edit} style={s.link}><Text style={s.sub}>编辑</Text></Pressable>
        <Pressable accessibilityRole="button" disabled={busy} onPress={() => setConfirm(!confirm)} style={s.link}>
          <Text style={s.sub}>{confirm ? '取消' : '删除'}</Text>
        </Pressable>
      </>}
    </View>
    {confirm && <View style={[s.split, ui.actions]}>
      <Text style={s.sub}>删除后无法恢复</Text>
      <Pressable accessibilityRole="button" disabled={busy} onPress={() => act(() => notes.remove(note.id))} style={s.link}>
        <Text style={ui.danger}>确认删除</Text>
      </Pressable>
    </View>}
    {!!feedback && <Text style={s.hint}>{feedback}</Text>}
    {showComments && note.isPublic && <View style={[ui.field, { paddingBottom: 12 }]}>
      {note.comments.map((text, i) => <Text key={i} selectable style={ui.body}>我 · {text}</Text>)}
      <View style={s.row}>
        <TextInput accessibilityLabel="写评论" placeholder="写下共鸣（仅本机）" placeholderTextColor={p.faint}
          style={[ui.input, s.column]} value={comment} onChangeText={setComment} maxLength={300} />
        <Pressable accessibilityRole="button" disabled={busy || !comment.trim()} style={s.link}
          onPress={async () => {
            if (await act(() => notes.comment!(note.id, comment.trim()))) setComment('');
          }}><Text style={s.accent}>保存</Text></Pressable>
      </View>
    </View>}
  </View>;
}
