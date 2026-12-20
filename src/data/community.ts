import type { Note } from '@/types/note';

export const covers = [
  { photo: '🏋️', name: '哑铃', image: require('../../assets/images/home-hero.jpg') },
  { photo: '💪', name: '器械', image: require('../../assets/images/home-machine.jpg') },
  { photo: '🦵', name: '肌肉', image: require('../../assets/images/home-fibers.jpg') },
];

// 本机体验用的示例，不计入个人笔记，也不会写入云表。
export const examples: Note[] = [
  {
    id: 'example-first', author: '小满', photo: '💪', tags: ['第一次训练', '器械'],
    title: '第一次进力量区，我只学了一台器械',
    content: '在推胸机旁边站了好久，终于开口请教练帮我看座椅怎么调。今天最想记住的，是下次再来，我知道从哪里开始了。',
  },
  {
    id: 'example-progress', author: '阿远', photo: '🏋️', tags: ['练背', '训练心得'],
    title: '这周没加重量，也有进步',
    content: '翻到上周写的「划船时总在耸肩」。今天练完回看视频，肩膀终于没那么紧了。给下周的自己留个提醒，记得再拍一段对比。',
  },
  {
    id: 'example-partner', author: '七月', photo: '🦵', tags: ['练腿', '搭子'],
    title: '和朋友约好了下一个周三',
    content: '下班前还在犹豫要不要去，朋友发来一句「我在门口等你」。一起练完腿，慢慢走到地铁站，路上把下周的时间也约好了。',
  },
].map(note => ({ ...note, date: '', mine: false, isPublic: true, liked: false, likes: 0, comments: [] }));
