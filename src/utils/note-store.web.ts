import type { Note, NoteStore } from '@/types/note';
import { localNotes, today } from './notes';

type CloudTable<Row> = { Row: Row; Insert: Partial<Row>; Update: Partial<Row>; Relationships: [] };
type Database = { public: {
  Tables: {
    notes: CloudTable<{
      id: string; owner_id: string; owner_name: string; author: string; photo: string;
      title: string; content: string; tags: string[]; base_likes: number;
      note_date: string; created_at: string; is_public: boolean;
    }>;
    note_likes: CloudTable<{ note_id: string; owner_id: string }>;
  };
  Views: Record<never, never>;
  Functions: Record<never, never>;
} };

const endpoint = process.env.EXPO_PUBLIC_WORKBUDDY_ENDPOINT;
const publishableKey = process.env.EXPO_PUBLIC_WORKBUDDY_PUBLISHABLE_KEY;

// 仅已配置的浏览器连接组员版云表。静态导出不创建会话，本机笔记不自动上传。
function cloudStore(url: string, key: string): NoteStore {
  const { createWorkBuddyCloud }: typeof import('@tencent-ai/workbuddy-cloud-sdk') =
    require('@tencent-ai/workbuddy-cloud-sdk');
  const { auth, database } = createWorkBuddyCloud<Database>({ endpoint: url, publishableKey: key });
  async function userId() {
    const session = await auth.getSession();
    if (session.error) throw session.error;
    return session.data?.user.id;
  }
  async function requireUser() {
    const id = await userId();
    if (!id) throw new Error('请重新登录');
    return id;
  }
  return {
    subscribe: reset => auth.onAuthStateChange(event => {
      if (event === 'SIGNED_OUT' || event === 'SIGNED_IN') reset();
    }),
    async login(email, password) {
      const result = await auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
    },
    async logout() {
      const result = await auth.signOut();
      if (result.error) throw result.error;
    },
    async load() {
      const uid = await userId();
      const feed = database.from('notes').select('*').eq('is_public', true);
      const [publicRows, privateRows] = await Promise.all([
        feed.order('created_at', { ascending: false }),
        uid ? database.from('notes').select('*').eq('owner_id', uid).eq('is_public', false)
          .order('created_at', { ascending: false }) : null,
      ]);
      if (publicRows.error || privateRows?.error) throw new Error('读取笔记失败');
      const rows = [...publicRows.data, ...(privateRows?.data ?? [])]
        .filter(row => row.is_public === true || (uid && row.owner_id === uid))
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      const likes = rows.length ? await database.from('note_likes').select('note_id,owner_id')
        .in('note_id', rows.map(row => row.id)) : null;
      if (likes?.error) throw likes.error;
      const notes = rows.map((row): Note => {
        const mine = !!uid && row.owner_id === uid;
        const reactions = likes?.data.filter(r => r.note_id === row.id) ?? [];
        return {
          id: String(row.id), mine, author: mine ? '我' : String(row.owner_name || '训练者'),
          title: String(row.title ?? ''), content: String(row.content ?? ''), photo: String(row.photo ?? ''),
          date: String(row.note_date || row.created_at?.slice(0, 10) || ''),
          tags: Array.isArray(row.tags) ? row.tags.map((tag: string) => String(tag).replace(/^#/, '')) : [],
          isPublic: row.is_public === true, liked: !!uid && reactions.some(r => r.owner_id === uid),
          likes: Number(row.base_likes || 0) + reactions.length, comments: [],
        };
      });
      return { notes, signedIn: !!uid };
    },
    async save(draft, id) {
      const uid = await requireUser();
      const values = { title: draft.title, content: draft.content, photo: draft.photo,
        tags: draft.tags.map(tag => '#' + tag), is_public: draft.isPublic };
      const table = database.from('notes');
      const result = id
        ? await table.update(values).eq('owner_id', uid).eq('id', id).select('id').single()
        : await table.insert({ ...values, owner_name: '训练者', author: '@我 · 训练心得',
          note_date: today(), base_likes: 0 }).select('id').single();
      if (result.error) throw result.error;
    },
    async remove(id) {
      const uid = await requireUser();
      const result = await database.from('notes').delete().eq('id', id).eq('owner_id', uid).select('id').single();
      if (result.error) throw result.error;
    },
    async like(note) {
      const uid = await requireUser();
      const table = database.from('note_likes');
      const result = note.liked ? await table.delete().eq('note_id', note.id).eq('owner_id', uid)
        : await table.insert({ note_id: note.id });
      if (result.error) throw result.error;
    },
  };
}

function selectStore(): NoteStore {
  if (typeof window === 'undefined' || (!endpoint && !publishableKey)) return localNotes;
  try {
    if (endpoint && publishableKey) return cloudStore(endpoint, publishableKey);
  } catch {
    // 配置不完整时禁止写入，避免把用户以为已同步的笔记存入本机。
  }
  return { ...localNotes, load: async () => { throw new Error('云端配置无效'); } };
}

export const notes = selectStore();
