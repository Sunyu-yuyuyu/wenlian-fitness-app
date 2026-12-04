import { defineGroup, source, type Lesson } from './define-group';

const wristSource = source('AAOS 腕屈伸动作示范', 'https://www.orthoinfo.org/bodypart/elbow/epicondylitis-therapeutic-exercise-program/');
function wristLesson(extend: boolean): Lesson {
  const direction = extend ? '手背' : '掌心';
  return {
    id: extend ? 'supported-wrist-extension' : 'supported-wrist-curl',
    name: extend ? '支撑哑铃伸腕' : '支撑哑铃屈腕',
    aliases: [], equipmentIds: ['dumbbells','flat-bench'], secondaryMuscles: [], alternativeExerciseIds: [],
    recognition: '找平稳的训练凳和一只很轻的哑铃。先空手练会手腕的小幅移动。',
    steps: [
      { illustration: 'setup', instruction: '坐在凳上，把前臂放在同侧大腿上，让手腕刚好伸过膝盖。', caution: '前臂悬空时，往前坐一点，让整段前臂有支撑。' },
      { illustration: 'start', instruction: '掌心朝'+(extend ? '下' : '上')+'握紧轻哑铃，手略低于前臂。', caution: '如果要把手向小指一侧歪才能握稳，换更轻的哑铃。' },
      { illustration: 'move', instruction: '前臂留在腿上，让'+direction+'缓缓向上抬，再慢慢放回。换另一手。', caution: '肘跟着抬起或必须甩动时，先放下重量，用空手缩小幅度再试。' },
    ],
    doseUnit: 'reps-per-side', commonMistakes: ['用肘部带起整条前臂。','回落时让哑铃把手腕突然拉到底。'],
    weightGuide: ['先空手做几次，再试最轻的哑铃。每次都能慢慢放回时，再考虑加一点重量。'],
    why: '前臂有支撑时，更容易观察手腕本身的移动方向。', sources: [wristSource],
  };
}
const hammerCurl: Lesson = {
  id: 'hammer-curl', name: '哑铃锤式弯举', aliases: ['中立握弯举'],
  equipmentIds: ['dumbbells'], secondaryMuscles: ['biceps'], alternativeExerciseIds: ['dumbbell-curl'],
  difficulty: 'beginner',
  recognition: '取两只标有相同重量的轻哑铃。站立时，身体前方要留够屈肘抬手的空间。',
  steps: [
    { illustration: 'setup', instruction: '先空手站稳，两掌朝向大腿，再选一对能轻松握住的哑铃。', caution: '若拿起时就需要扭腰或歪身，换更轻的一对。' },
    { illustration: 'start', instruction: '握住哑铃站直，两臂垂在身体两侧，手腕和前臂排成直线。', caution: '让哑铃与大腿留一点距离，手腕保持自然。' },
    { illustration: 'move', instruction: '双肘留在身侧，像提起两把锤子一样屈肘，直到前臂接近上臂，再慢慢放下。', caution: '掌心始终相对。如果肩膀前送或身体开始后仰，减轻重量。' },
  ],
  commonMistakes: ['把掌心转向上方。', '甩动身体把重量荡起来。'],
  weightGuide: ['选能保持腕部平直、回程也能放慢的重量。'],
  why: '掌心相对的握法让你在前臂中立的位置练习屈肘，肱桡肌和上臂屈肌一起发力。',
  sources: [source('ACE 锤式弯举', 'https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/')],
};

export const forearms = defineGroup({ id: 'forearms', name: '前臂', bodySide: 'front', briefDescription: '从有支撑的轻重量腕部动作开始。' }, [wristLesson(false), wristLesson(true), hammerCurl]);

export const adductors = defineGroup({ id: 'inner-thigh', name: '大腿内侧', bodySide: 'front', briefDescription: '从侧躺、小幅抬腿开始。' }, [{
  id: 'side-lying-adduction', name: '侧卧下侧腿内收', aliases: [], equipmentIds: ['exercise-mat'], secondaryMuscles: [], alternativeExerciseIds: [],
  recognition: '找一块铺平的地垫，给下方伸直的腿留出空间。', doseUnit: 'reps-per-side',
  steps: [
    { illustration: 'setup', instruction: '侧躺并支撑头部，让肩膀和骨盆朝同一侧。', caution: '头颈如果悬着，用下侧手臂或折好的毛巾垫住。' },
    { illustration: 'start', instruction: '下侧腿伸直，上侧腿屈膝，把脚踩到下侧腿前方。', caution: '若上侧脚踩不稳，先把脚放近一点再抬腿。' },
    { illustration: 'move', instruction: '抬起伸直的下侧腿一小段，慢慢放回。做完换边。', caution: '骨盆如果向后翻，降低抬腿高度，保持身体侧向。' },
  ], commonMistakes: ['抬起了上面那条腿。','向后倒来增加抬腿高度。'], weightGuide: ['先徒手做，以能缓慢起落的高度为准。'],
  why: '下侧腿向身体中间抬起时，会用到大腿内侧的肌肉。', sources: [source('AAOS 髋内收示范', 'https://www.orthoinfo.org/bodypart/hip-thigh/hip-conditioning-program/')],
}]);

export const toeRaise: Lesson = {
  id: 'seated-toe-raise', name: '坐姿抬前脚掌', aliases: ['坐姿踝背屈'], equipmentIds: ['flat-bench'], secondaryMuscles: [], alternativeExerciseIds: [],
  recognition: '使用一张双脚能稳踩地面的凳子，鞋跟下方留在平地上。',
  steps: [
    { illustration: 'setup', instruction: '坐稳，双脚朝前放在地上。', caution: '鞋底容易滑时，换到平整防滑的位置。' },
    { illustration: 'start', instruction: '让脚跟踩实地面，放松脚趾。', caution: '如果脚悬着，换一张低一些的凳子。' },
    { illustration: 'move', instruction: '脚跟留在地上，把两只前脚掌抬起，再轻轻放下。', caution: '只翘脚趾、鞋底仍贴地时，缩小幅度，从脚踝带起整个前脚掌。' },
  ], commonMistakes: ['把脚跟也一起抬起。','身体后仰帮助抬脚。'], weightGuide: ['从徒手的小幅度开始，不用往鞋面压重量。'],
  why: '抬前脚掌是踝背屈，主要练小腿前侧。', sources: [source('牛津大学医院坐姿抬前脚掌', 'https://www.ouh.nhs.uk/media/i1jharcr/85296exercises.pdf')],
};

export const sidePlank: Lesson = {
  id: 'knee-side-plank', name: '屈膝侧桥', aliases: [], equipmentIds: ['exercise-mat'], secondaryMuscles: ['glutes'], doseUnit: 'seconds', range: [5, 10], alternativeExerciseIds: ['pallof-press'],
  recognition: '在地垫上侧躺，给前臂和弯曲的双膝留出空间。',
  steps: [
    { illustration: 'setup', instruction: '侧躺屈双膝，下侧前臂贴垫，肘放在肩的正下方。', caution: '若肩缩向耳朵，先把肘收回肩下，让前臂稳稳压垫。' },
    { illustration: 'start', instruction: '双膝叠好，上侧手扶髋，先让髋部留在垫上。', caution: '胸口如果朝地面转，把两肩重新上下叠齐。' },
    { illustration: 'move', instruction: '以前臂和下侧膝支撑，抬髋到肩、髋、膝大致成线。自然呼吸，再放下换侧。', caution: '腰开始下沉或需要憋气时，先放下髋，缩短下一次停留时间。' },
  ], commonMistakes: ['只把肩膀抬高，髋还在垫上。','把骨盆向后翻。'], weightGuide: ['每侧从能呼吸自如的几秒开始，放稳再换边。'],
  why: '对抗身体向下侧弯时，两侧腹壁和腰髋稳定肌共同工作。', sources: [source('ACE 屈膝侧桥', 'https://www.acefitness.org/resources/everyone/blog/5131/core-strengthening-exercises-that-help-with-back-injury-rehab/')],
};

export const reverseFly: Lesson = {
  id: 'machine-reverse-fly', name: '器械反向飞鸟', aliases: ['反向蝴蝶机'], equipmentIds: ['pec-deck-machine'], secondaryMuscles: ['back'], alternativeExerciseIds: ['chest-supported-machine-row'],
  recognition: '找标有后肩或 Rear Deltoid 模式的双用蝴蝶机。使用时胸口朝向靠垫。',
  steps: [
    { illustration: 'setup', instruction: '按机身说明切到后肩模式，调座高，使把手约在肩高。', caution: '若机型只有夹胸模式，换有后肩标示的机器。' },
    { illustration: 'start', instruction: '胸贴垫坐稳，双手向前握住把手，肘略弯。', caution: '要耸肩才能够到握把时，重新调整座椅和起点。' },
    { illustration: 'move', instruction: '肘保留同样的弯度，向两侧打开上臂，到身体两侧附近再慢慢收回。', caution: '若要挺胸离垫或把手硬拉到身后，减重并提早停住。' },
  ], commonMistakes: ['把动作做成屈肘划船。','靠后仰带起摆臂。'], weightGuide: ['从最轻可控档位开始，能不离垫地开合后，再考虑加重。'],
  why: '胸部有支撑时，容易观察上臂向外打开的路径。', sources: [source('Life Fitness 双用蝴蝶机与后肩模式', 'https://shop.lifefitness.com/products/axiom-series-pectoral-fly-rear-deltoid')],
};

export const shrug: Lesson = {
  id: 'dumbbell-shrug', name: '哑铃耸肩', aliases: [], equipmentIds: ['dumbbells'], secondaryMuscles: [], alternativeExerciseIds: [],
  recognition: '取一对轻哑铃，在两手能自然垂在身体两侧的位置站稳。',
  steps: [
    { illustration: 'setup', instruction: '先选能轻松拿起和放回的一对哑铃。', caution: '拿起就要歪向一侧时，先换轻一点。' },
    { illustration: 'start', instruction: '双臂自然垂下，目视前方，让肩膀放松。', caution: '下巴朝前伸时，轻轻收回，让头回到躯干上方。' },
    { illustration: 'move', instruction: '双肩一起向上提，稍停后缓缓放回原位。', caution: '肘开始弯或肩膀绕圈时，减重，让手臂垂着随肩升降。' },
  ], commonMistakes: ['用手臂弯举哑铃。','把脖子向前探。'], weightGuide: ['先空手感受肩膀上下移动，再试一对轻哑铃。'],
  why: '抬起肩胛骨能直接练到肩颈交界处的斜方肌上束。', sources: [source('PureGym 哑铃耸肩示范', 'https://www.puregym.com/exercises/back/shrugs/dumbbell-shrug/')],
};
