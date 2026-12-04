import type { Exercise } from '../../types/content';

// EQ-048 的短直杆下压沿用 EX-029。只有从该附件进入时才替换握法教学。
export function exerciseForStation(exercise: Exercise | undefined, station: unknown) {
  if (exercise?.id !== 'rope-pushdown' || station !== 'eq-048') return exercise;
  const start = '双手掌心向下，对称握住短直杆。屈肘，上臂贴在身侧。';
  return {
    ...exercise,
    recognition: '找中央带扣眼的短直杆。让高滑轮配重落稳，将杆扣好，检查扣环闭合。',
    steps: [
      { illustration: 'setup', instruction: '连接短直杆，面对高滑轮站稳。', caution: '先检查扣环和杆端，确认握把没有松动。' },
      { illustration: 'start', instruction: start, caution: '手腕与前臂保持在一条线上。' },
      { illustration: 'move', instruction: '上臂保持原位，把短杆压向大腿前方，再缓慢屈肘回到起点。', caution: '需要俯身压杆时，先降低配重。' },
    ],
    correction: '让肘留在身侧，伸肘把直杆压低，控制直杆返回。',
    commonMistakes: ['用肩膀带动短杆。', '手腕后折，或回程时让配重撞响。'],
    review: exercise.review && { ...exercise.review, start },
  } satisfies Exercise;
}
