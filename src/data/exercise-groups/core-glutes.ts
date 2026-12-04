import { sidePlank } from './map-lessons';
import { defineGroup, lightLoad, source } from './define-group';

export const core = defineGroup({
  id: 'core', name: '腹部与核心', bodySide: 'front', briefDescription: '从短时间、能自然呼吸的练习开始。',
}, [
  {
    id: 'machine-crunch', name: '器械卷腹', aliases: ['卷腹机'],
    equipmentIds: ['crunch-machine'], secondaryMuscles: [],
    recognition: '找写着 Abdominal Crunch 的座式器械。按机身图确认肩垫或握把，以及脚的支撑位置。',
    steps: [
      { illustration: 'setup', instruction: '按示意调座椅，让脚能踩稳，肩垫或握把在图示位置。', caution: '垫子如果顶到脖子，停下重新调座高。' },
      { illustration: 'move', instruction: '呼气，让下肋缓缓朝骨盆靠近，做一个小幅卷曲。', caution: '若感到手臂在拉把或脖子先低下，减重，让躯干带动器械。' },
      { illustration: 'start', instruction: '慢慢回到坐直，不把身体往后仰。', caution: '回程若被机器拖着走，缩短幅度并减重。' },
    ],
    commonMistakes: ['用脚蹬起来借力。', '为了卷得更深而猛低头。'],
    weightGuide: lightLoad, why: '小幅往前卷也能练到腹部，保持动作慢一点更容易感觉到。',
    sources: [source('Life Fitness Circuit 器械卷腹使用手册', 'https://www.lftechsupport.com/c/document_library/get_file?folderId=1625614&name=DLFE-116805.pdf&p_l_id=1691375')],
  },
  {
    id: 'dead-bug', name: '死虫式', aliases: ['死虫'],
    equipmentIds: ['exercise-mat'], secondaryMuscles: [], doseUnit: 'reps-per-side', range: [6, 8],
    recognition: '找一块防滑垫和够手脚伸展的空地。',
    steps: [
      { illustration: 'setup', instruction: '仰躺，双手朝天，抬腿至膝和髋大致弯成直角。', caution: '若抬起两条腿就难以稳住腰，先让一脚踩地。' },
      { illustration: 'move', instruction: '把一侧手和另一侧脚慢慢向外伸。', caution: '腰部突然拱高或身体转向一侧时，停在更短的伸展距离。' },
      { illustration: 'start', instruction: '回到起点，换边，保持呼吸。', caution: '不必把手脚贴到地面。能控制身体比伸得远更重要。' },
    ],
    commonMistakes: ['两肢同时快速落下。', '为了稳住动作一直憋气。'],
    weightGuide: ['空手开始。先做小幅度，只动一条腿也可以；每侧都能稳定完成后再加长距离。'],
    why: '手脚在动，躯干尽量留在原位，这就是这个动作练的能力。',
    sources: [source('NASM 死虫式', 'https://www.nasm.org/resource-center/exercise-library/dead-bug')],
  },
  {
    id: 'forearm-plank', name: '平板支撑', aliases: ['前臂平板'],
    equipmentIds: ['exercise-mat'], secondaryMuscles: [], doseUnit: 'seconds', range: [10, 20],
    recognition: '找一块不会滑动的垫子；本教程用前臂支撑。',
    steps: [
      { illustration: 'setup', instruction: '两只前臂贴垫，手肘放在肩下方。', caution: '手肘放太远会更难支撑。先把肘移到肩下，再开始计时。' },
      { illustration: 'move', instruction: '脚尖踩垫，抬起膝盖，让头、躯干、腿大致成一直线。', caution: '腰一开始下沉就缩短时间，或改用双膝支撑。' },
      { illustration: 'start', instruction: '保持自然呼吸，结束时缓缓放下膝盖。', caution: '不能自然呼吸或开始明显发抖时，先放下膝盖休息。' },
    ],
    commonMistakes: ['把臀部抬得很高来延长时间。', '抬头看前面，让脖子紧绷。'],
    weightGuide: ['用自身体重，从 10 秒或更短开始。能一直保持呼吸和姿势时，再加几秒。'],
    why: '短时间内维持稳定，比撑到姿势变形更符合这项练习的目标。',
    sources: [source('ACE 前臂平板支撑', 'https://www.acefitness.org/resources/everyone/exercise-library/32/front-plank/')],
  },
  {
    id: 'pallof-press', name: '绳索抗旋转推', aliases: ['Pallof Press', '帕洛夫推'],
    equipmentIds: ['cable-station'], secondaryMuscles: [], doseUnit: 'reps-per-side',
    recognition: '找可调高度的龙门架和单手握把。这个动作双手共握一个把手。',
    steps: [
      { illustration: 'setup', instruction: '把滑轮调到约胸高，扣好握把，侧身站稳。', caution: '绳索把胸口拽向器械时，减重，并让肩和髋都朝正前方。' },
      { illustration: 'move', instruction: '两手从胸前把握把向正前方缓缓推出。', caution: '如果肩转了或重量移到一只脚，先缩短前推距离。' },
      { illustration: 'start', instruction: '缓缓收回胸前。结束后靠近机器放回握把，再换边。', caution: '换边前先让配重停稳，避免转身时被握把牵着走。' },
    ],
    commonMistakes: ['把动作做成向一侧转体。', '脚站在同一直线上而容易失衡。'],
    weightGuide: lightLoad, why: '绳索从侧面拉，保持朝前时躯干需要抵抗转动。',
    sources: [source('ACE 抗旋转动作教学', 'https://www.acefitness.org/resources/pros/expert-articles/5625/7-exercises-to-create-an-anti-rotation-progression-sequence/')],
  },
  sidePlank,
]);

export const glutes = defineGroup({
  id: 'glutes', name: '臀', bodySide: 'back', briefDescription: '可以从抬起髋部或把大腿向外打开开始。',
}, [
  {
    id: 'glute-bridge', name: '臀桥', aliases: ['地面臀桥'],
    equipmentIds: ['exercise-mat'], secondaryMuscles: ['hamstrings', 'core'],
    recognition: '准备防滑垫。臀桥从仰躺开始，不需要机器。',
    steps: [
      { illustration: 'setup', instruction: '仰躺屈膝，双脚约与髋同宽，脚掌贴垫。', caution: '脚离臀太远、腿后侧容易抽紧时，试着把脚略移近。' },
      { illustration: 'move', instruction: '脚掌踩稳，抬髋到肩、髋、膝接近一线。', caution: '如果腰先拱起来，降低抬起高度，让臀部带动。' },
      { illustration: 'start', instruction: '短暂停住，再慢慢放下。', caution: '膝盖如果往内碰，放慢，让膝盖大致跟随脚尖方向。' },
    ],
    commonMistakes: ['用脖子硬顶地面。', '抬髋时脚掌左右翻动。'],
    weightGuide: ['先徒手练习。抬高时腰部开始拱起，就降低高度或减少次数。'],
    why: '脚与上背都在地面，容易在有支撑的情况下练习髋伸展。',
    sources: [source('ACE 臀桥', 'https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/')],
  },
  {
    id: 'machine-hip-thrust', name: '器械臀推', aliases: ['臀推机'],
    equipmentIds: ['hip-thrust-machine'], secondaryMuscles: ['hamstrings'], difficulty: 'beginner',
    recognition: '找带背部支撑、脚踏板和髋带或髋垫的臀推机。',
    steps: [
      { illustration: 'setup', instruction: '依本机说明调髋带或髋垫，把它稳固放在髋前。', caution: '固定件应按机身图压在髋部。位置滑向腹部或不知如何解锁时，先请人示范。' },
      { illustration: 'start', instruction: '让上背靠住支撑、双脚踩实踏板。', caution: '起始或回位时脚底不稳，先改脚位或用地面臀桥。' },
      { illustration: 'move', instruction: '把髋向上推到躯干和大腿接近一线，再缓慢放回。', caution: '顶端若还靠腰向后拱来加高度，在拱腰前停下。' },
      { illustration: 'setup', instruction: '按机身图让负荷完全回到支撑，再解开髋带。', caution: '仍承受负荷时不要解带，先确认摆臂已经停在支撑上。' },
    ],
    commonMistakes: ['靠脚尖推，脚跟离开踏板。', '没确认锁止就试着下机。'],
    weightGuide: ['先用本机最低可控阻力。空机仍太重或锁止不熟悉时，先改用地面臀桥。', ...lightLoad],
    why: '器械给背和脚提供支撑，动作主要发生在髋部。',
    sources: [source('Nautilus Glute Drive 厂商器械说明', 'https://www.corehandf.com/products/nautilus-plate-loaded-glute-drive')],
  },
  {
    id: 'hip-abduction', name: '髋外展机', aliases: ['坐姿髋外展', '大腿外推'],
    equipmentIds: ['hip-abduction-machine'], secondaryMuscles: [],
    recognition: '找大腿两侧有软垫的座式机器。组合机先确认软垫在大腿外侧，机身选择外展模式。',
    steps: [
      { illustration: 'setup', instruction: '把起点调到不需要夹得很紧就能坐好，双脚有支撑。', caution: '组合机可能装在内收模式。先确认标示和软垫方向再施力。' },
      { illustration: 'move', instruction: '坐稳，用大腿外侧推开软垫。', caution: '骨盆在座椅上扭动时，减重并缩小打开距离。' },
      { illustration: 'start', instruction: '开到舒服的幅度，慢慢合回。', caution: '不要让两个垫子弹回相撞，快要合拢时再放慢一点。' },
    ],
    commonMistakes: ['双手用力推腿帮忙。', '为了开得更大而抬起一边臀部。'],
    weightGuide: lightLoad, why: '外推时，上身和骨盆保持稳定可以让力量集中在髋外侧。',
    sources: [source('Life Fitness 坐姿髋外展机厂商说明', 'https://www.lifefitness.com/en-us/catalog/strength-training/selectorized/insignia-series-sit-stand-hip-abductor')],
  },
  {
    id: 'cable-glute-kickback', name: '绳索后踢腿', aliases: ['绳索臀后踢'],
    equipmentIds: ['cable-station'], secondaryMuscles: ['hamstrings'], doseUnit: 'reps-per-side',
    difficulty: 'beginner',
    recognition: '找能调到低位的滑轮、牢固的脚踝带和可扶的固定立柱。',
    steps: [
      { illustration: 'setup', instruction: '配重落底后扣好脚踝带，调低滑轮，面对器械扶稳。', caution: '脚踝带松动或绳索会擦过支撑腿时，先重新固定和调整站位。' },
      { illustration: 'move', instruction: '让支撑腿略弯，另一条腿缓慢向后送。', caution: '如果骨盆转开或腰往后拱，腿往后送少一点。' },
      { illustration: 'start', instruction: '慢慢把腿收回，站稳后再换侧。', caution: '若配重把脚突然拉回，选轻一档。配重落底后再解开踝带。' },
    ],
    commonMistakes: ['靠腿甩动把配重提起来。', '为了踢得更高而弄丢支撑。'],
    weightGuide: lightLoad, why: '动作幅度可以很小，骨盆能稳住时更容易让臀部出力。',
    sources: [source('PureGym 教练示范，绳索后踢腿', 'https://www.puregym.com/exercises/glutes/glute-kickbacks/cable-kickbacks/')],
  },
]);
