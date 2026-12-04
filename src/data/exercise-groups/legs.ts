import { cycling } from './station-lessons';
import { toeRaise } from './map-lessons';
import { defineGroup, lightLoad, source } from './define-group';

export const quads = defineGroup({
  id: 'quads', name: '大腿前侧', bodySide: 'front', briefDescription: '从坐着推脚板或伸直膝盖的动作开始。',
}, [
  {
    id: 'seated-leg-press', name: '腿举', aliases: ['坐姿腿举', '腿推'],
    equipmentIds: ['seated-leg-press-machine'], secondaryMuscles: ['glutes'],
    recognition: '本教程用插销式坐姿腿举。找有靠背、整块大脚板，旁边有配重列的型号。',
    steps: [
      { illustration: 'setup', instruction: '按照机身图调好坐距，脚掌全踩上踏板，膝盖舒适弯曲。', caution: '如果起点已经把膝盖挤向胸口，先把座位调远一些，确认座椅锁好。' },
      { illustration: 'move', instruction: '上背和臀靠垫，把脚板平稳推开。', caution: '膝盖往内夹时，先减重，让膝盖大致朝脚尖方向走。' },
      { illustration: 'start', instruction: '膝盖接近伸直时减速，再慢慢回来。', caution: '臀部一开始离开靠垫或下背卷起来，就在更浅的位置停住。' },
    ],
    commonMistakes: ['用双手推膝盖帮忙。', '顶端突然把膝锁死。'],
    weightGuide: lightLoad, why: '有靠背和踏板支撑，容易比较每次下放是否到了相同的位置。',
    sources: [source('ACE 坐姿腿举', 'https://www.acefitness.org/resources/everyone/exercise-library/154/seated-leg-press/')],
  },
  {
    id: 'leg-extension', name: '腿屈伸', aliases: ['坐姿伸腿', '腿伸展机'],
    equipmentIds: ['leg-extension-machine'], secondaryMuscles: [],
    recognition: '找有座椅和小腿前方滚垫的器械。侧边可看到摆臂转轴。',
    steps: [
      { illustration: 'setup', instruction: '调靠背和滚垫，让膝约对齐转轴，滚垫放在脚踝上方。', caution: '滚垫压在脚背或膝盖没对到转轴时，先停下来重新调。' },
      { illustration: 'move', instruction: '臀留在座椅上，握住侧边，把小腿缓缓抬起。', caution: '起步像踢腿、身体也跟着动时，减轻配重再试。' },
      { illustration: 'start', instruction: '接近伸直时减速，再缓缓放回舒适起点。', caution: '感觉膝部刺痛时停止。不要用惯性把膝一下顶到头。' },
    ],
    commonMistakes: ['抬臀借力。', '回程让滚垫迅速落下。'],
    weightGuide: lightLoad, why: '保持大腿有支撑后，主要练习膝盖伸直这一段。',
    sources: [source('香港大学运动中心 Technogym 腿屈伸器械指引', 'https://www.cse.hku.hk/document/exercises-FHSC-GlutesQuadsHip.pdf')],
  },
  {
    id: 'hack-squat', name: '哈克深蹲', aliases: ['哈克蹲', '斜轨深蹲'],
    equipmentIds: ['hack-squat-machine'], secondaryMuscles: ['glutes'], difficulty: 'beginner',
    recognition: '找有斜轨、背垫、肩垫和固定大踏板的深蹲机。',
    steps: [
      { illustration: 'setup', instruction: '看机身图，先确认安全挡位以及起始解锁、结束复位的方法。', caution: '不熟悉锁止或空机也太重时，先请工作人员示范，或选高脚杯深蹲。' },
      { illustration: 'start', instruction: '背靠垫、肩在垫下，双脚全踩在踏板上，按图解锁。', caution: '脚跟会抬起或脚底会滑时，先调整站位。' },
      { illustration: 'move', instruction: '屈膝缓慢下降，再把踏板踩稳站起来。', caution: '在脚跟离板、背部失去支撑或膝内夹前停住，第一次可以只蹲一小段。' },
      { illustration: 'start', instruction: '回到指定高度，按本机图示复位锁止。', caution: '确认滑架已停在支撑上，才从肩垫下退出。' },
    ],
    commonMistakes: ['追求最低位置而忽略支撑。', '未确认卡钩挂好就离机。'],
    weightGuide: ['先确认空机本身的阻力。用最低可控阻力试做，能稳做 10 次再考虑最小增量；空机仍吃力就换一个动作。'],
    why: '斜轨会固定移动方向，安全挡位和能控制的深度仍要自己确认。',
    sources: [
      source('Hammer Strength 哈克深蹲设备说明', 'https://www.lifefitness.com/en-us/catalog/strength-training/plate-loaded/hack-squat'),
      source('Life Fitness 哈克深蹲等设备的锁钩说明', 'https://support.lifefitness.com/hc/en-us/articles/44439937512343-Cybex-Hammer-Strength-Life-Fitness-Locking-Hook-Engagement'),
    ],
  },
  {
    id: 'goblet-squat', name: '高脚杯深蹲', aliases: ['抱铃深蹲', '哑铃深蹲'],
    equipmentIds: ['kettlebell'], secondaryMuscles: ['glutes', 'core'], difficulty: 'beginner',
    recognition: '可用轻壶铃或固定头哑铃。选壶铃时握住把手两侧；选哑铃时双手托稳上端。',
    steps: [
      { illustration: 'setup', instruction: '双脚约肩宽站稳，双手把重量贴近胸前。', caution: '壶铃离胸太远容易把你向前拉。先抱近一点或空手练。' },
      { illustration: 'move', instruction: '膝与髋一起弯曲，像坐下那样慢慢蹲。', caution: '膝盖往内夹时，缩小幅度，让膝盖大致沿脚尖方向。' },
      { illustration: 'start', instruction: '到脚掌仍踩稳的深度后站起。', caution: '脚跟要离地或下背明显卷起之前就停，不必蹲到固定深度。' },
    ],
    commonMistakes: ['弯腰把壶铃先放低。', '从底部反弹起身。'],
    weightGuide: ['先空手试出能控制的深度，再用轻壶铃。', ...lightLoad],
    why: '重量抱在身前，比较容易察觉自己是否在前后摇晃。',
    sources: [source('NASM 高脚杯深蹲', 'https://www.nasm.org/resource-center/exercise-library/goblet-squat')],
  },
  cycling,
]);

export const hamstrings = defineGroup({
  id: 'hamstrings', name: '大腿后侧', bodySide: 'back', briefDescription: '可以从有支撑的屈膝练习开始。',
}, [
  {
    id: 'seated-leg-curl', name: '坐姿腿弯举', aliases: ['坐姿屈腿'],
    equipmentIds: ['seated-leg-curl-machine'], secondaryMuscles: [],
    recognition: '找有靠背、大腿上方固定垫和小腿后方滚垫的坐姿机器。',
    steps: [
      { illustration: 'setup', instruction: '调靠背让膝对准转轴，再把小腿滚垫调在脚踝上方。', caution: '滚垫靠近膝窝或压住脚跟时，按机身图把它移到小腿下段。' },
      { illustration: 'start', instruction: '把大腿固定垫调到贴合，再轻握侧把。', caution: '垫太松臀会抬起，过紧压得不舒服。先调整到坐得稳、腿能活动。' },
      { illustration: 'move', instruction: '弯膝把滚垫往座椅下方带，慢慢放回。', caution: '如果为了弯得更深而抬臀，缩小幅度或减轻配重。' },
    ],
    commonMistakes: ['靠身体往前折来带动滚垫。', '放回时让膝突然被拉直。'],
    weightGuide: lightLoad, why: '大腿有支撑时，比较容易把动作留在膝关节。',
    sources: [source('NASM 坐姿腿弯举', 'https://www.nasm.org/workout-exercise-guidance/default?slug=seated-leg-curl')],
  },
  {
    id: 'prone-leg-curl', name: '俯卧腿弯举', aliases: ['卧姿屈腿', '趴姿腿弯举'],
    equipmentIds: ['prone-leg-curl-machine'], secondaryMuscles: [],
    recognition: '找可趴下的长垫和在脚踝后方升起的滚垫。',
    steps: [
      { illustration: 'setup', instruction: '趴到垫上，让膝约与侧边转轴对齐，滚垫放在脚踝上方。', caution: '若滚垫落在脚跟、或膝远离转轴，先下机重调。' },
      { illustration: 'move', instruction: '握稳把手，髋部贴垫，让脚跟缓慢向臀部靠近。', caution: '腰拱或髋离垫就减少弯曲幅度，必要时减重。' },
      { illustration: 'start', instruction: '慢慢伸膝回到起点，等配重归位再下机。', caution: '回程不要放任滚垫落下。小腿被猛拉时，先用更轻配重。' },
    ],
    commonMistakes: ['用上身抬起带动屈腿。', '单侧先抬、身体跟着扭。'],
    weightGuide: lightLoad, why: '让髋贴垫能减少靠腰部摆动的借力。',
    sources: [
      source('NASM 俯卧腿弯举教学', 'https://www.nasm.org/resource-center/blog/training/squat-alternatives'),
      source('Technogym 俯卧腿弯举机', 'https://www.technogym.com/en-GB/product/selection-900-prone-leg-curl_MNUP.html'),
    ],
  },
  {
    id: 'dumbbell-rdl', name: '哑铃罗马尼亚硬拉', aliases: ['哑铃直腿硬拉', '哑铃 RDL'],
    equipmentIds: ['dumbbells'], secondaryMuscles: ['glutes'], difficulty: 'beginner',
    recognition: '准备一对轻哑铃，选一块脚边和身后都空着的地方。',
    steps: [
      { illustration: 'setup', instruction: '站稳，膝微弯，两只哑铃放在大腿前侧。', caution: '膝若锁住，先松一点；下降时也别把动作变成明显屈膝下蹲。' },
      { illustration: 'move', instruction: '把臀往后送，哑铃贴近腿向下滑。', caution: '哑铃如果离腿越来越远，减重并把它沿着腿附近移动。' },
      { illustration: 'start', instruction: '大腿后侧感到牵拉、背仍能维持原样时，停下并站直。', caution: '不必摸地。背开始变圆前停止下降，站直后也别继续向后仰。' },
    ],
    commonMistakes: ['弯腰去够地板。', '站起时用背往后甩。'],
    weightGuide: ['先空手练臀往后移，再用一对轻哑铃。', ...lightLoad],
    why: '臀部后移带动身体倾斜，让大腿后侧在可控范围内伸长。',
    sources: [source('NASM 哑铃罗马尼亚硬拉', 'https://www.nasm.org/resource-center/exercise-library/dumbbell-romanian-deadlift')],
  },
]);

export const calves = defineGroup({
  id: 'calves', name: '小腿', bodySide: 'back', briefDescription: '从站稳后缓慢抬起脚跟开始。',
}, [
  {
    id: 'standing-calf-raise', name: '站姿提踵机', aliases: ['站姿提踵', '站姿小腿机'],
    equipmentIds: ['standing-calf-machine'], secondaryMuscles: [],
    recognition: '找有肩垫、固定握把和窄踏台的站姿小腿机。',
    steps: [
      { illustration: 'setup', instruction: '按机身图调肩垫高度，让前脚掌稳稳踩在踏台，脚跟能上下移动。', caution: '只有脚尖搭在边缘容易滑。前脚掌站稳后才开始。' },
      { illustration: 'move', instruction: '扶稳握把，膝保持略松，然后抬高脚跟。', caution: '膝反复大幅屈伸时，换轻一点，让移动主要发生在脚踝。' },
      { illustration: 'start', instruction: '慢慢落下脚跟，到能控制的高度再抬。', caution: '脚踝若向外翻或底部要反弹，缩小幅度、放慢再试。' },
    ],
    commonMistakes: ['跳一下带起肩垫。', '任由脚跟快速掉下。'],
    weightGuide: lightLoad, why: '膝保持近伸直时，小腿表层肌肉会参与提踵。',
    sources: [
      source('Cybex 站姿提踵设备说明', 'https://locator.lifefitness.com/vr1-standing-calf-raise.aspx'),
      source('NASM 小腿训练', 'https://www.nasm.org/resource-center/blog/training/calf-training-how-to-program-this-stubborn-muscle-group-for-clients'),
    ],
  },
  {
    id: 'seated-calf-raise', name: '坐姿提踵', aliases: ['坐姿小腿机'],
    equipmentIds: ['seated-calf-machine'], secondaryMuscles: [],
    recognition: '找座椅、压住大腿前段的软垫和让脚跟悬空的小踏板。',
    steps: [
      { illustration: 'setup', instruction: '坐稳调整腿垫，前脚掌踩稳，按机身图解除卡扣。', caution: '腿垫若直接压膝盖骨，按图重新调到大腿下端。' },
      { illustration: 'move', instruction: '抬起脚跟，再慢慢放下。', caution: '脚掌滑动或重量让脚跟突然往下坠时，停止并减重。' },
      { illustration: 'setup', instruction: '按机身图重新挂好卡扣，确认负荷停稳后下机。', caution: '腿垫仍有压力时别往外抽腿，先确认支撑扣已经承重。' },
    ],
    commonMistakes: ['用双手推大腿助力。', '底部快速弹动。'],
    weightGuide: ['从最低可控阻力开始，先认熟安全卡扣。', ...lightLoad],
    why: '坐着弯膝时，能用另一种姿势练习脚踝抬起脚跟。',
    sources: [source('香港大学运动中心 Hammer Strength 坐姿提踵指引', 'https://cse.hku.hk/document/exercises-SHSC-Calf.pdf')],
  },
  {
    id: 'leg-press-calf-raise', name: '腿举机提踵', aliases: ['腿举提踵', '脚板提踵'],
    equipmentIds: ['seated-leg-press-machine'], secondaryMuscles: [], difficulty: 'beginner',
    recognition: '找有靠背和脚板的坐姿腿举机。本教程仅用于机身说明明确允许提踵的机型。',
    steps: [
      { illustration: 'setup', instruction: '先确认设备允许小腿提踵，按图装好安全限位并选最轻可控配重。', caution: '找不到适用标示、支撑不牢或不懂安全限位时，改用坐姿提踵机。' },
      { illustration: 'start', instruction: '依本机图示把前脚掌踏实，保持背部有支撑、膝略松。', caution: '前脚掌必须能稳定承重。若只能用脚趾勾板或脚会滑，立即回位。' },
      { illustration: 'move', instruction: '通过脚踝缓缓推，再用同样慢的速度回位。', caution: '别在动作中移动脚位或反复伸膝。想调整时先让机器回到安全支撑。' },
    ],
    commonMistakes: ['用没有防滑支撑的板边。', '把动作变成用膝盖反复推腿举。'],
    weightGuide: ['用机器允许的最低可控阻力；即使腿举时能推较重的重量，也从轻档重新试。'],
    why: '腿举机支撑躯干，这个变化练的是小幅的脚踝动作。',
    sources: [source('NASM 腿举机提踵', 'https://www.nasm.org/resource-center/exercise-library/leg-press-calf-raise')],
  },
  toeRaise,
]);
