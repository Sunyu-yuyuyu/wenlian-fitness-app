import { barbellCurl } from './station-lessons';
import { reverseFly } from './map-lessons';
import { defineGroup, lightLoad, source } from './define-group';

const axiom = 'https://www.lftechsupport.com/c/document_library/get_file?folderId=11253354&name=DLFE-121420.pdf';

export const shoulders = defineGroup({
  id: 'shoulders', name: '肩', bodySide: 'front', briefDescription: '从有靠背的上推，或轻重量的侧抬开始。',
}, [
  {
    id: 'machine-shoulder-press', name: '器械肩推', aliases: ['坐姿肩推机'],
    equipmentIds: ['shoulder-press-machine'], secondaryMuscles: ['triceps'],
    recognition: '找有靠背、两侧握把向头顶上方推的机器。',
    steps: [
      { illustration: 'setup', instruction: '调座椅，让起始握把约在肩高，确认座椅锁定。', caution: '握把过低时，手臂要从很深的位置推起。按机身指示调整到能轻松握住的位置。' },
      { illustration: 'start', instruction: '背靠稳，两脚踩地，握住两侧把手。', caution: '手腕若向后折，减重并重新握把，使手背和前臂大致一线。' },
      { illustration: 'move', instruction: '沿轨迹向上推，肘接近伸直后缓慢回落。', caution: '腰明显拱起或臀部抬起时，减轻重量，保持背和臀有支撑。' },
    ],
    commonMistakes: ['手肘还没准备好就冲起配重。', '回落时让配重撞响。'],
    weightGuide: lightLoad, why: '靠背能减轻平衡需求，先熟悉上推和回落的路线。',
    sources: [source('Life Fitness Axiom 肩推器械手册', axiom)],
  },
  {
    id: 'seated-dumbbell-shoulder-press', name: '坐姿哑铃肩推', aliases: ['哑铃推肩'],
    equipmentIds: ['dumbbells', 'adjustable-bench'], secondaryMuscles: ['triceps'], difficulty: 'beginner',
    recognition: '找一对相同重量的轻哑铃，以及能锁定在较直角度的靠背凳。',
    steps: [
      { illustration: 'setup', instruction: '锁好靠背，双脚踩稳，把哑铃带到肩两侧。', caution: '如果带不到肩高就需要甩动，换轻哑铃或先用器械肩推。' },
      { illustration: 'start', instruction: '让手腕位于肘上方，保持上背有支撑。', caution: '手腕往外歪时，重新握紧手柄，让手背与前臂大致一线。' },
      { illustration: 'move', instruction: '稳稳推向头顶上方，再慢慢降回肩两侧。', caution: '推高时如果靠往后仰才做得到，减重或缩短幅度。' },
      { illustration: 'start', instruction: '结束时让哑铃回到肩高，再在控制下放回大腿。' },
    ],
    commonMistakes: ['哑铃在头顶上方相撞。', '下放速度太快。'],
    weightGuide: lightLoad, why: '两侧独立移动，左右都能走稳时再增加重量。',
    sources: [source('ACE 坐姿哑铃肩推', 'https://www.acefitness.org/resources/everyone/exercise-library/45/seated-overhead-press/')],
  },
  {
    id: 'machine-lateral-raise', name: '器械侧平举', aliases: ['侧平举机'],
    equipmentIds: ['lateral-raise-machine'], secondaryMuscles: [],
    recognition: '找座位两侧有向外、向上抬起的短摆臂和手臂软垫的机型。',
    steps: [
      { illustration: 'setup', instruction: '按机身图调座椅，把上臂放在两侧软垫的指定位置。', caution: '垫子顶在肘尖或前臂位置不合适时，按图调整坐高再试。' },
      { illustration: 'start', instruction: '坐直，轻握把手，用手肘带着摆臂向两侧抬。', caution: '如果肩膀先耸起来，减重，让肘带动摆臂。' },
      { illustration: 'move', instruction: '抬到肩高附近或能控制的高度，慢慢放回。', caution: '接近肩高已不舒服时，提早停住，保持回程平稳。' },
    ],
    commonMistakes: ['用身体往上弹。', '放回时任由摆臂掉下。'],
    weightGuide: lightLoad, why: '软垫让你更容易专注于把上臂向侧面抬。',
    sources: [source('Matrix Aura 侧平举机设置与示范', 'https://www.youtube.com/watch?v=sEhjeYuf--Q')],
  },
  {
    id: 'cable-lateral-raise', name: '绳索侧平举', aliases: ['龙门架侧平举'],
    equipmentIds: ['cable-station'], secondaryMuscles: [], doseUnit: 'reps-per-side',
    recognition: '找高度可调的龙门架，准备一个单手握把。',
    steps: [
      { illustration: 'setup', instruction: '让配重落底，将滑轮调低，扣牢单手握把。', caution: '确认滑轮定位卡住。绳索应能顺畅移动，别让它绕住脚。' },
      { illustration: 'start', instruction: '侧身站稳，用离机器较远的手握把，手肘略弯。', caution: '钢索把人拉歪时，靠近一点或减轻配重，让双脚都能站稳。' },
      { illustration: 'move', instruction: '把手臂向侧面稍前方抬起，再缓慢放回。', caution: '要靠耸肩或侧弯才能抬高时，缩短距离或减重。' },
      { illustration: 'start', instruction: '先让配重落稳，再转身换另一侧。' },
    ],
    commonMistakes: ['用腰侧甩把手。', '转身换侧时让绳带着手走。'],
    weightGuide: lightLoad, why: '单侧练习容易比较左右能否用同样节奏完成。',
    sources: [source('PureGym 教练示范，绳索侧平举', 'https://www.puregym.com/exercises/arms-and-shoulders/lateral-raises/cable-lateral-raise/')],
  },
  reverseFly,
]);

export const biceps = defineGroup({
  id: 'biceps', name: '肱二头', bodySide: 'front', briefDescription: '上臂前侧，主要通过弯曲手肘来练。',
}, [
  {
    id: 'dumbbell-curl', name: '哑铃弯举', aliases: ['二头弯举'],
    equipmentIds: ['dumbbells', 'adjustable-bench'], secondaryMuscles: [],
    recognition: '找一对轻哑铃和有靠背的稳固训练凳。本教程使用坐姿。',
    steps: [
      { illustration: 'setup', instruction: '坐稳，手臂垂在身体两侧，掌心朝前。', caution: '脚踩不到地或坐姿不稳时，先调整座位，双脚找到支撑。' },
      { illustration: 'move', instruction: '把手肘弯起来，哑铃向肩部靠近。', caution: '上臂如果一直往前抬，先减重，把肘留在身体两侧。' },
      { illustration: 'start', instruction: '缓慢放下哑铃，让手臂回到起始位置。', caution: '哑铃若把手腕拉向后方，重新握紧手柄，让手背与前臂基本成一线。' },
    ],
    commonMistakes: ['靠后仰把哑铃摆起来。', '放下时突然松掉力量。'],
    weightGuide: lightLoad, why: '坐着练能减少借助腿和躯干摆动的机会。',
    sources: [source('ACE 坐姿哑铃弯举', 'https://www.acefitness.org/resources/everyone/exercise-library/44/seated-biceps-curl/')],
  },
  {
    id: 'cable-curl', name: '绳索弯举', aliases: ['龙门架弯举', '低位绳索弯举'],
    equipmentIds: ['cable-station'], secondaryMuscles: [],
    recognition: '找可调到低位的滑轮和可双手反握的短直杆。',
    steps: [
      { illustration: 'setup', instruction: '调低滑轮，装好短杆，面向设备站稳。', caution: '握把扣没闭合或滑轮没卡住时，先重新锁好再拉。' },
      { illustration: 'move', instruction: '掌心朝上握杆，把肘留在身体两侧，再缓慢弯肘。', caution: '被绳索拽得身体前后摇时，先减重，站稳再练。' },
      { illustration: 'start', instruction: '缓慢伸肘回到起始位置。', caution: '手腕如果跟着卷起来，减轻配重，保持手背和前臂大致一线。' },
    ],
    commonMistakes: ['弯肘时顺势抬起肩膀。', '手臂伸回时被绳索拉着走。'],
    weightGuide: lightLoad, why: '低位滑轮会持续拉着握把，回程同样需要控制。',
    sources: [source('ACE 弯举与绳索变化动作', 'https://www.acefitness.org/resources/pros/expert-articles/9033/building-better-biceps-evidence-based-exercises-for-strength-and-function/')],
  },
  {
    id: 'preacher-curl', name: '牧师凳弯举', aliases: ['斜托弯举'],
    equipmentIds: ['preacher-bench', 'dumbbells'], secondaryMuscles: [], doseUnit: 'reps-per-side',
    recognition: '找有向前倾斜的上臂托垫和座椅的牧师凳，准备一只轻哑铃。',
    steps: [
      { illustration: 'setup', instruction: '调座椅，让一侧上臂舒服地贴在斜垫上。', caution: '托垫顶到腋窝或肘悬在外面时，先调整坐高。' },
      { illustration: 'move', instruction: '掌心朝上握哑铃，慢慢弯肘。', caution: '上臂离开垫子时，重量可能过大。减轻后保持贴垫。' },
      { illustration: 'start', instruction: '慢慢放下，到手肘仍能控制的位置就停。', caution: '不要借重量把手肘突然拉直。底部不舒服时缩小幅度。' },
      { illustration: 'setup', instruction: '把哑铃稳稳收回再换边。' },
    ],
    commonMistakes: ['肩膀离开垫子去追重量。', '哑铃在最低点弹起来。'],
    weightGuide: lightLoad, why: '斜垫帮你固定上臂，底部更需要用轻重量练习控制。',
    sources: [source('Catalyst Athletics 教练示范，单手哑铃牧师凳弯举', 'https://www.catalystathletics.com/exercise/889/Single-Arm-Dumbbell-Preacher-Curl/')],
  },
  barbellCurl,
]);

export const triceps = defineGroup({
  id: 'triceps', name: '肱三头', bodySide: 'back', briefDescription: '上臂后侧，可以从把绳索向下压开始。',
}, [
  {
    id: 'rope-pushdown', name: '绳索下压', aliases: ['三头下压', '绳索三头下压'],
    equipmentIds: ['cable-station'], secondaryMuscles: [],
    recognition: '找可调的高位滑轮，装两端带挡头的短绳。',
    steps: [
      { illustration: 'setup', instruction: '将滑轮调高，确认绳把扣好，面对机器站稳。', caution: '挡头松动或绳索磨损时，换完好的握把再做。' },
      { illustration: 'start', instruction: '握住绳子两端，弯肘，把上臂放在身体两侧。', caution: '肘如果不断向前后移，先减重，保持上臂大致在原位。' },
      { illustration: 'move', instruction: '伸肘向下压，接近伸直后缓慢放回。', caution: '如果靠身体扑在绳上才压得下去，减轻重量再试。' },
    ],
    commonMistakes: ['下压时用肩膀甩绳。', '回程时手腕往后折。'],
    weightGuide: lightLoad, why: '把上臂留在身体两侧，更容易感觉到上臂后侧在伸肘。',
    sources: [source('ACE 绳索下压', 'https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/')],
  },
  {
    id: 'cable-overhead-extension', name: '绳索过顶臂屈伸', aliases: ['绳索过顶伸肘'],
    equipmentIds: ['cable-station'], secondaryMuscles: [], difficulty: 'beginner',
    recognition: '找能调节滑轮高度的龙门架，准备两端带挡头的绳把。',
    steps: [
      { illustration: 'setup', instruction: '让配重落底，把滑轮调到约头部高度，再扣紧绳把。', caution: '转身前选最轻可控重量，确认绳路不会擦头或颈。' },
      { illustration: 'start', instruction: '背向机器，双脚一前一后站稳，双手在头后方握绳。', caution: '举手就让肩不舒服或必须拱腰时，改用绳索下压。' },
      { illustration: 'move', instruction: '稳住上臂，伸肘把手向斜上方送，再缓慢弯回。', caution: '肘外散或身体被拉回去时，减轻配重，缩小动作幅度。' },
      { illustration: 'setup', instruction: '做完先在控制下放下手并转回机器，等配重归位。' },
    ],
    commonMistakes: ['被配重拖到失去站姿。', '借腰后仰来完成最后几次。'],
    weightGuide: lightLoad, why: '上臂抬高会改变上臂后侧的受力感，从较小幅度开始更容易控制。',
    sources: [source('PureGym 教练示范，过顶臂屈伸', 'https://www.puregym.com/exercises/arms-and-shoulders/tricep-extension/overhead-tricep-extension/')],
  },
  {
    id: 'seated-dip', name: '器械双杠臂屈伸', aliases: ['坐姿双杠下压', '坐姿三头下压机'],
    equipmentIds: ['seated-dip-machine'], secondaryMuscles: ['chest'],
    recognition: '找两侧握把向下压的坐姿下压机。它有座椅，部分机型还有固定大腿的软垫。',
    steps: [
      { illustration: 'setup', instruction: '按机身指示调座椅和腿部固定件，让起始握把够得着。', caution: '如果必须往后扭肩才能握到把，重新调位置或换绳索下压。' },
      { illustration: 'start', instruction: '让臀留在座面、双脚踩稳，两侧同时握紧。', caution: '身体被手柄带离座面时，先减重并按机身图固定坐姿。' },
      { illustration: 'move', instruction: '把握把向下压，再慢慢收回到肩仍舒服的位置。', caution: '回程若把肩拉得太靠后，缩小回程幅度。' },
    ],
    commonMistakes: ['用身体重量猛压握把。', '肩上抬时仍继续加重。'],
    weightGuide: lightLoad, why: '固定轨迹让你坐着练习向下伸肘。',
    sources: [source('Technogym 坐姿双杠下压机', 'https://www.technogym.com/en-US/product/pure-strength-seated-dip_MG55.html')],
  },
]);
