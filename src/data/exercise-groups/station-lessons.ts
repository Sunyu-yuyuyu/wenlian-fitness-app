import { lightLoad, source, type Lesson } from './define-group';

export const neutralPulldown: Lesson = {
  id: 'neutral-lat-pulldown', name: '窄距对握高位下拉', aliases: ['并握下拉', 'V 把下拉'],
  equipmentIds: ['lat-pulldown-machine'], secondaryMuscles: ['biceps'],
  alternativeExerciseIds: ['lat-pulldown'],
  recognition: '找带座椅和压腿垫的高位下拉机。这个变式需要可更换的双手对握把。',
  steps: [
    { illustration: 'setup', instruction: '配重落底后，请工作人员协助装上窄距对握把，确认扣环闭合。', caution: '固定长杆机型不能拆换握把，请选长杆高位下拉。' },
    { illustration: 'start', instruction: '掌心相对握稳，坐下让压垫贴住两侧大腿，脚掌踏实。', caution: '如果伸手够不到，先请人递把，避免跳起抓握。' },
    { illustration: 'move', instruction: '轻轻呼气，把肘拉向两侧肋部，握把靠近上胸时停住。', caution: '下巴保持收回。需要向后甩身体才能拉动时，减轻配重。' },
    { illustration: 'start', instruction: '吸气慢慢伸臂，保持坐稳。结束时随握把起身，让配重轻轻落底再松手。' },
  ],
  weightGuide: lightLoad, commonMistakes: ['弓背把脸凑向握把。', '突然松开握把。'],
  why: '双掌相对时肘更容易贴近身体，两侧上臂向下带动握把，背阔肌是主要目标。',
  sources: [source('StrengthLog 对握下拉动作指引', 'https://www.strengthlog.com/neutral-close-grip-lat-pulldown/')],
};

export const cycling: Lesson = {
  id: 'upright-cycling', name: '坐姿健身车骑行', aliases: ['室内骑车', '单车骑行'],
  equipmentIds: ['upright-bike'], secondaryMuscles: ['glutes', 'calves'],
  alternativeExerciseIds: [], recommendedSets: 1, doseUnit: 'seconds', range: [30, 60],
  recognition: '找有固定底座、车座和左右踏板的直立式健身车。车座下方有高度锁。',
  steps: [
    { illustration: 'setup', instruction: '先下车调座高，再锁好座杆。坐上慢踩一圈，脚在最低点时膝仍微弯。', caution: '若要歪着臀部才踩得到，停车下车，把座位调低再试。' },
    { illustration: 'start', instruction: '双脚踩稳踏板，有脚带就调到贴合鞋面。坐稳，轻握车把并放松肩膀。', caution: '系紧鞋带，确认脚带和座杆锁扣牢固。' },
    { illustration: 'move', instruction: '选手动低阻力，坐着平顺地交替踩踏。保持能顺畅说话的节奏，自然呼吸。', caution: '若身体随每圈左右摇晃，先减速、停车检查座高。' },
    { illustration: 'start', instruction: '逐渐放慢，等两侧踏板完全静止，松开脚带再下车。' },
  ],
  weightGuide: ['从低阻力短时间试骑。先找到能平稳连续转圈、能轻松说话的速度。'],
  commonMistakes: ['膝在最低点完全锁直。', '靠双手撑住上身重量。'],
  why: '反复蹬踏时大腿前侧伸膝，臀部和小腿配合。这里以适应器械和轻松有氧为目标。',
  sources: [source('Life Fitness 直立健身车座高调节', 'https://support.lifefitness.com/hc/en-us/articles/42862231037335-How-to-Adjust-the-Seat-on-Your-Life-Fitness-Atmos-Upright-Bike')],
};

export const barbellCurl: Lesson = {
  id: 'barbell-curl', name: '站姿直杠弯举', aliases: ['杠铃弯举', '直杆二头弯举'],
  equipmentIds: ['fixed-barbell'], secondaryMuscles: ['forearms'], difficulty: 'beginner',
  alternativeExerciseIds: ['dumbbell-curl'],
  recognition: '可用固定直杠或可装片直杠。装片款先核实空杆重量，两端对称装片并锁好。',
  steps: [
    { illustration: 'setup', instruction: '核对直杆和配重的总重量，确认配重牢固，前后都有站立和回放的空间。', caution: '重量不清楚时先问工作人员，避免只能靠甩动才能举起。' },
    { illustration: 'start', instruction: '双脚站稳，膝微松。掌心向前，双手约肩宽对称握杆，杆停在大腿前。', caution: '若手腕必须向一侧折才能握住直杆，改用可自由调整握法的哑铃。' },
    { illustration: 'move', instruction: '呼气，保持肘在身侧，弯肘带动杆向胸前上升，到不需要摆动身体的位置。', caution: '若下背反弓或肘向前甩，先回位，下一次换轻一点的杆。' },
    { illustration: 'start', instruction: '吸气慢慢伸肘，回到大腿前。最后一次放稳直杆，再松开双手。' },
  ],
  commonMistakes: ['向后仰借力甩杆。', '手腕在顶端向里折。'], weightGuide: lightLoad,
  why: '双手共同控制一根杆，弯肘时肱二头肌和肱肌发力。',
  sources: [source('ACE 杠铃弯举', 'https://www.acefitness.org/resources/everyone/exercise-library/70/bicep-curl/')],
};
