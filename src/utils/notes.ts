import AsyncStorage from '@react-native-async-storage/async-storage';
import { examples } from '@/data/community';
import type { Note, NoteStore } from '@/types/note';

const key = 'wenlian.community.v1';

export function today() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('.');
}

async function read(): Promise<Note[]> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return examples;
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data) || !data.every(n => n && typeof n.id === 'string' &&
    typeof n.title === 'string' && typeof n.content === 'string' && typeof n.isPublic === 'boolean' &&
    typeof n.photo === 'string' && typeof n.liked === 'boolean' && Number.isSafeInteger(n.likes) &&
    typeof n.mine === 'boolean' && typeof n.author === 'string' && typeof n.date === 'string' &&
    Array.isArray(n.tags) && n.tags.every((t: unknown) => typeof t === 'string') &&
    Array.isArray(n.comments) && n.comments.every((c: unknown) => typeof c === 'string'))) {
    throw new Error('笔记格式异常');
  }
  return data;
}

async function update(change: (notes: Note[]) => Note[]) {
  const notes = await read();
  await AsyncStorage.setItem(key, JSON.stringify(change(notes)));
}

export const localNotes: NoteStore = {
  load: async () => ({ notes: await read(), signedIn: true }),
  save: (draft, id) => update(notes => {
    if (id) return notes.map(n => n.mine && n.id === id ? { ...n, ...draft } : n);
    return [{ ...draft, id: String(Date.now()), date: today(), author: '我', mine: true,
      liked: false, likes: 0, comments: [] }, ...notes];
  }),
  remove: id => update(notes => notes.filter(n => !n.mine || n.id !== id)),
  like: note => update(notes => notes.map(n => n.id === note.id
    ? { ...n, liked: !n.liked, likes: n.liked ? 0 : 1 } : n)),
  comment: (id, text) => update(notes => notes.map(n => n.id === id
    ? { ...n, comments: [...n.comments, text] } : n)),
};
