import type { Difficulty, Exercise } from '../types/content';

// Editorial prerequisites for learning alone. Keep imported source ratings intact.
const prerequisites = [
  {
    ids: ['ex-070', 'ex-073', 'eq-072-lesson-1', 'ex-087'],
    note: '杠铃会经过身体上方。先请教练检查保护设置、取杠和回架，并安排可靠保护。没有保护条件就换动作。',
  },
  {
    ids: ['smith-squat', 'rack-squat', 'ex-101', 'eq-096-lesson-1', 'hack-squat', 'ex-122',
      'eq-061-lesson-1', 'eq-062-lesson-1', 'eq-063-lesson-1', 'eq-064-lesson-1', 'eq-101-lesson-1', 'leg-press-calf-raise'],
    note: '不同机型的限位和挂点不同。请教练现场演示怎样承重、复锁和中途退出。不知道如何安全停下就先别上器械。',
  },
  {
    ids: ['ex-114', 'ex-113', 'ex-112', 'ex-116', 'ex-117'],
    note: '涉及快速发力和减速。先请教练检查场地、器材和停下的方法。还不能稳稳控制慢动作时，先学基础动作。',
  },
  {
    ids: ['pullup', 'parallel-dip', 'ex-078', 'ex-092', 'eq-079-lesson-2', 'eq-080-lesson-1', 'ex-125'],
    note: '双手或上肢需要支撑体重。先请人确认支点与上下器械的方法。握不稳、肩部不适或不能控制下放时先跳过。',
  },
  {
    ids: ['ex-100', 'ex-110', 'trap-deadlift', 'ex-075', 'ex-077', 'ex-098', 'eq-078-lesson-2', 'dumbbell-rdl'],
    note: '先学会不负重时让髋向后移，并保持躯干稳定。请教练确认负重起点和放回位置，再尝试加重量。',
  },
  {
    ids: ['ex-106', 'ex-108', 'ex-093', 'eq-068-lesson-1'],
    note: '身体离支点越远，控制回程越难。请教练先演示缩短幅度和退出的方法。无法平稳返回时不要继续。',
  },
  {
    ids: ['ex-089', 'ex-090', 'ex-111'],
    note: '先清空脚边和行走路线，确认能稳稳抓住并放回器材。握力开始下降就结束，别等到脱手。',
  },
  {
    ids: ['ex-102', 'ex-107', 'ex-103', 'ex-104'],
    note: '先确认脚下防滑，旁边有稳固支撑。重心不稳时先在平地练习双脚支撑的坐下和站起。',
  },
];

export const firstVisitIds = ['seated-machine-chest-press', 'chest-supported-machine-row', 'seated-leg-curl'];

export const easierStarts: Record<string, string> = {
  'ex-070': 'seated-machine-chest-press', 'ex-073': 'seated-machine-chest-press',
  'eq-072-lesson-1': 'incline-machine-chest-press', 'ex-071': 'seated-machine-chest-press',
  'pullup': 'lat-pulldown', 'eq-080-lesson-1': 'lat-pulldown', 'parallel-dip': 'rope-pushdown',
  'ex-087': 'rope-pushdown', 'ex-092': 'dead-bug', 'ex-093': 'dead-bug',
  'ex-106': 'seated-leg-curl', 'ex-108': 'side-lying-adduction',
  'ex-110': 'glute-bridge', 'ex-100': 'glute-bridge', 'trap-deadlift': 'glute-bridge',
  'ex-075': 'chest-supported-machine-row', 'ex-077': 'chest-supported-machine-row',
  'ex-113': 'machine-shoulder-press', 'ex-101': 'seated-leg-press', 'ex-112': 'glute-bridge',
  'ex-114': 'seated-leg-press', 'rack-squat': 'seated-leg-press', 'smith-squat': 'seated-leg-press',
  'leg-press-calf-raise': 'ex-109', 'standing-calf-raise': 'ex-109',
};

export const levelOrder: Record<Difficulty, number> = {
  'beginner-friendly': 0, beginner: 1, intermediate: 2, advanced: 3,
};

export function byLearningLevel(a: Exercise, b: Exercise) {
  return levelOrder[a.difficulty] - levelOrder[b.difficulty];
}

export function learningNote(exercise: Exercise) {
  return prerequisites.find(group => group.ids.includes(exercise.id))?.note;
}

export function learningLevel(exercise: Exercise): Difficulty {
  if (!learningNote(exercise) || levelOrder[exercise.difficulty] >= 2) return exercise.difficulty;
  return ['ex-103', 'ex-104', 'ex-107', 'ex-089', 'ex-090', 'ex-111'].includes(exercise.id) ? 'beginner' : 'intermediate';
}

// Observable checks for the first attempt, separate from training volume.
export const firstChecks: Record<string, string> = {
  'seated-machine-chest-press': '推回时背部能一直贴垫、手腕不向后折吗？如果要耸肩才能推，先减重并检查座高。',
  'chest-supported-machine-row': '伸手够握把时胸口还能贴住胸垫吗？够不到就重新调节，别探身去拉。',
  'seated-leg-curl': '膝关节能对准机器转轴、臀部能留在座垫上吗？如果机器调不到合适位置，换一台。',
  'seated-leg-press': '先小幅试推。回程时臀部一离垫就缩短距离。斜轨或需要解锁的机型请另看对应教程。',
  'lat-pulldown': '大腿能被压腿垫稳稳固定吗？如果身体被拉离座位，先让配重落稳，再减重。',
  'ex-071': '平地支撑不稳时可改为面对牢固墙面，双手撑墙，慢慢屈肘靠近，再推回。先确认脚下不滑。',
  'ex-109': '先扶稳固定支撑，双脚同时慢慢抬起脚跟再落地。若脚踝晃动，降低高度。',
  'dead-bug': '手脚伸远时腰会拱起吗？先留一脚踩地，另一只脚只滑出一小段。',
  'glute-bridge': '抬髋时如果腰先拱起来，减小高度，保持双脚踩稳。',
  'forearm-plank': '如果开始憋气、塌腰，先放下膝盖，休息后缩短支撑时间。',
  'assisted-pull-up': '先看清辅助重量的方向。第一次请工作人员示范怎样上下活动踏板，不能把辅助重量当作负重。',
  'eq-087-lesson-1': '这是放松辅助练习，不计入小腿力量训练。先用手脚分担体重，避开关节和疼痛处。',
};
