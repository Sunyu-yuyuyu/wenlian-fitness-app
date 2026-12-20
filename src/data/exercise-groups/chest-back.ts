import { neutralPulldown } from './station-lessons';
import { shrug } from './map-lessons';
import { defineGroup, lightLoad, source } from './define-group';

export const chest = defineGroup({
  id: 'chest', name: '胸', bodySide: 'front',
  briefDescription: '从一个向前推或向内合拢的动作开始。',
}, [
  {
    id: 'seated-machine-chest-press', name: '坐姿器械推胸', aliases: ['推胸机', '坐姿胸推机', '练胸机器'],
    equipmentIds: ['seated-chest-press-machine'], secondaryMuscles: ['shoulders', 'triceps'], recommendedSets: 3,
    recognition: '找带靠背的座椅、胸前两侧的推把。插销式机型旁边还有一列配重片。',
    steps: [
      { illustration: 'setup', instruction: '找座椅下方或侧面的调节件，让握把约与胸口中部同高。', caution: '握把太高会让你抬肩去推。调整后确认座椅卡稳，再坐回去。' },
      { illustration: 'start', instruction: '背贴靠垫，双脚踩稳，拇指绕过握把。', caution: '手腕往后折时，重新握把，让手背和前臂大致排成一线。' },
      { illustration: 'move', instruction: '把握把稳稳推出，手臂接近伸直时停下。', caution: '肩膀如果耸向耳朵，减轻重量，放松肩膀再试。' },
      { illustration: 'start', instruction: '缓慢收回握把，最后让配重轻轻归位。', caution: '回程也握住把手。配重片撞响时，下一次放慢。' },
    ],
    commonMistakes: ['身体离开靠背来帮忙推。', '推出时突然把肘顶直。'],
    weightGuide: lightLoad, why: '靠背提供支撑，回程放慢更容易判断自己能否控制当前重量。',
    sources: [source('NASM 坐姿器械推胸', 'https://www.nasm.org/resource-center/exercise-library/chest-press-machine')],
  },
  {
    id: 'incline-machine-chest-press', name: '上斜器械推胸', aliases: ['上斜推胸机'],
    equipmentIds: ['incline-press-machine'], secondaryMuscles: ['shoulders', 'triceps'],
    recognition: '找写着 Incline Press 的器械。靠垫后倾，握把向前上方移动。',
    steps: [
      { illustration: 'setup', instruction: '调座椅，让起始握把在上胸附近，确认调节件锁住。', caution: '坐下要抬肩才能够到握把时，先调座椅，参考机身图示。' },
      { illustration: 'start', instruction: '双脚踩地，臀和背留在靠垫上，握住两边。', caution: '腰为了推把明显拱起时，先减轻重量，再确认座椅位置。' },
      { illustration: 'move', instruction: '沿器械轨迹向前上方推，两手同时移动。', caution: '一侧先冲出去时，放慢速度或减重，让两侧同步。' },
      { illustration: 'start', instruction: '慢慢回到上胸附近，等配重完全归位再松手。' },
    ],
    commonMistakes: ['用脚蹬起臀部借力。', '回程甩回起点。'],
    weightGuide: lightLoad, why: '握把斜向上走，与平推相比，肩前侧也会参与较多。',
    sources: [source('Hammer Strength MTS 使用手册，上斜推胸', 'https://www.lifefitness.com.au/sb-assets/292045577297161/x/4728f48ac8/mts-manual-11-08a-1-354.pdf#page=12')],
  },
  {
    id: 'pec-deck-fly', name: '蝴蝶机夹胸', aliases: ['蝴蝶机', '夹胸'],
    equipmentIds: ['pec-deck-machine'], secondaryMuscles: ['shoulders'],
    recognition: '找有靠背、两侧各一根横向摆臂的机器。若也能练后肩，先找机身的夹胸图示。',
    steps: [
      { illustration: 'setup', instruction: '按夹胸图示调整座椅和摆臂起点，坐下试握。', caution: '把手在身后、要硬拉肩才能够到时，把起点调近或请工作人员帮忙。' },
      { illustration: 'start', instruction: '背贴靠垫，双脚踩实，握住把手，肘略弯。', caution: '肘如果越做越直，先减重，让肘的弯度大致保持一致。' },
      { illustration: 'move', instruction: '把两侧摆臂向胸前合拢，接近时减速。', caution: '合拢时两边容易相撞。在把手相碰前停住，再慢慢打开。' },
      { illustration: 'start', instruction: '打开到胸口有轻微牵拉、肩仍舒服的位置，再回到起点。' },
    ],
    commonMistakes: ['身体前探去追把手。', '回程硬拉肩到尽头。'],
    weightGuide: lightLoad, why: '肘的弯度保持相近时，更容易练习在肩部带动手臂向中间合拢。',
    sources: [source('HOIST 蝴蝶机使用手册', 'https://hoistfitnesscom.s3.amazonaws.com/Resources/OwnerManuals/RS-1302-OM.pdf')],
  },
  {
    id: 'dumbbell-bench-press', name: '哑铃卧推', aliases: ['平板哑铃卧推', '哑铃推胸'],
    equipmentIds: ['dumbbells', 'flat-bench'], secondaryMuscles: ['shoulders', 'triceps'], difficulty: 'beginner',
    recognition: '准备两只同重量的哑铃和一张平放、不会摇晃的训练凳。',
    steps: [
      { illustration: 'setup', instruction: '坐在凳边，把轻哑铃先放在大腿上，再在控制下躺到凳上。', caution: '不确定如何安全躺下或结束时，先用空手练习，或请工作人员在旁协助。' },
      { illustration: 'move', instruction: '让头、上背和臀部贴住凳面，双脚踩稳，握紧哑铃。', caution: '脚滑动或臀部抬起会失去支撑。重新放稳双脚，臀部留在凳面。' },
      { illustration: 'start', instruction: '吸气，慢慢把两只哑铃降到胸两侧的舒适位置。', caution: '哑铃不要为了降得更低而往外散开。让手腕大致在肘上方，手背与前臂保持一线。' },
      { illustration: 'move', instruction: '呼气，平稳向上推，组末收回哑铃并在控制下坐起。', caution: '推到顶端不要碰撞哑铃，也别向身体两侧直接扔下。需要时请人协助结束。' },
    ],
    commonMistakes: ['一只哑铃比另一只先落下。', '为追求幅度让肩前侧出现挤压感。'],
    weightGuide: lightLoad, why: '两只哑铃分别移动，先把左右节奏练稳，再考虑增加负荷。',
    sources: [source('ACE 哑铃胸推', 'https://www.acefitness.org/resources/everyone/exercise-library/19/chest-press/')],
  },
  {
    id: 'incline-dumbbell-press', name: '上斜哑铃卧推', aliases: ['上斜哑铃推胸'],
    equipmentIds: ['dumbbells', 'adjustable-bench'], secondaryMuscles: ['shoulders', 'triceps'],
    difficulty: 'beginner', alternativeExerciseIds: ['incline-machine-chest-press', 'dumbbell-bench-press'],
    recognition: '找靠背背后带档位或插销的训练凳，准备一对同重量的轻哑铃。',
    steps: [
      { illustration: 'setup', instruction: '放下哑铃，把空凳的靠背调到低上斜档，约与地面成 30 度。', caution: '让支撑杆完全落进卡槽或让插销复位，空手压一压靠背，确认它已锁稳。' },
      { illustration: 'start', instruction: '坐稳后靠上斜垫，双脚踩实，握住哑铃放在上胸两侧，手腕对齐肘部。', caution: '第一次先空手练习躺下和坐起。自己拿不稳哑铃时，先放回，请工作人员协助就位。' },
      { illustration: 'move', instruction: '把两只哑铃同时向上推，到上胸上方稍停，两只哑铃之间留一点空隙。', caution: '头、上背和臀部贴垫。若要挺腰或抬臀才能推起，下一次用更轻的重量。' },
      { illustration: 'start', instruction: '慢慢屈肘，让哑铃回到胸两侧的舒适高度。做完后在控制下收回哑铃并坐起。', caution: '哑铃开始向两旁散开时，提早结束这组。收不稳时请人接应。' },
    ],
    commonMistakes: ['靠背调得太直，动作变成向上推肩。', '两只哑铃在顶端相撞，手腕后折。'],
    weightGuide: ['先空手找到路线，再用一对能平稳放回的轻哑铃练习。'],
    why: '斜靠垫改变推举时上臂相对身体的方向，让胸大肌靠近锁骨的部分承担更多工作。',
    sources: [
      source('ACE 上斜哑铃推胸', 'https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/'),
      source('不同卧推倾角与胸大肌区域参与的研究', 'https://pubmed.ncbi.nlm.nih.gov/33049982/'),
    ],
  },
]);

export const back = defineGroup({
  id: 'back', name: '背', bodySide: 'back',
  briefDescription: '可以从上往下拉，也可以把握把拉向身体。',
}, [
  {
    id: 'lat-pulldown', name: '高位下拉', aliases: ['下拉', '拉背机器'],
    equipmentIds: ['lat-pulldown-machine'], secondaryMuscles: ['biceps'],
    recognition: '找头顶挂着长杆、座椅前有压腿垫的器械。',
    steps: [
      { illustration: 'setup', instruction: '把大腿垫调到贴住大腿，坐下时双脚踩地。', caution: '腿垫留太大空隙，人会被拉离座位。先调到能稳稳坐住。' },
      { illustration: 'start', instruction: '两手对称握住横杆，坐稳，上身略后倾。', caution: '过宽会让有些人难以控制。用略宽于肩的舒适握距起步。' },
      { illustration: 'move', instruction: '让肘往身体两侧下方走，将横杆拉到上胸附近。', caution: '横杆走在脸前。出现大幅后仰才能拉下的情况，先减重。' },
      { illustration: 'start', instruction: '慢慢让横杆升回去，配重停稳后再松手。' },
    ],
    commonMistakes: ['把杆拉到后颈。', '回程被重量突然拽起。'],
    weightGuide: lightLoad, why: '固定大腿能让身体少晃动，更容易感受肘往下拉。',
    sources: [
      source('NASM 高位下拉动作与握法', 'https://www.nasm.org/resource-center/blog/training/the-biomechanics-of-the-lat-pulldown-muscles-grip-and-form'),
      source('斯特灵大学 Cybex 器械操作手册', 'https://sportsciencesafety.stir.ac.uk/wp-content/uploads/2020/09/SOPcybexResistanceMachines.pdf'),
    ],
  },
  neutralPulldown,
  {
    id: 'seated-cable-row', name: '坐姿绳索划船', aliases: ['坐姿划船', '低位划船'],
    equipmentIds: ['cable-row-station'], secondaryMuscles: ['biceps'],
    recognition: '找低位滑轮、长凳和前方脚踏板，通常没有胸垫。',
    steps: [
      { illustration: 'setup', instruction: '让配重落底，装好短握把，确认扣环闭合再坐下。', caution: '扣环没闭合时，握把可能脱开。重新扣好后再施力。' },
      { illustration: 'start', instruction: '踩稳脚板，膝略弯，坐直握住把手。', caution: '够把时如果需要弓背，先靠近取把，再坐到稳定的位置。' },
      { illustration: 'move', instruction: '让肘向后，把握把拉到下肋附近。', caution: '身体如果随每次拉动前后摆，减轻重量，保持躯干大致不动。' },
      { illustration: 'start', instruction: '慢慢伸手回去，等配重完全停稳再放把手。' },
    ],
    commonMistakes: ['拉到末端时耸肩。', '脚尖滑离脚板仍继续拉。'],
    weightGuide: lightLoad, why: '让躯干少晃动，可以用同一段幅度判断每次拉动是否可控。',
    sources: [source('PureGym 教练示范，坐姿绳索划船', 'https://www.puregym.com/exercises/back/rows/seated-cable-row/')],
  },
  {
    id: 'chest-supported-machine-row', name: '坐姿器械划船', aliases: ['胸托划船', '器械划船'],
    equipmentIds: ['chest-supported-row-machine'], secondaryMuscles: ['biceps', 'shoulders'],
    recognition: '找座椅正前方有胸垫、胸垫两侧有固定轨迹握把的器械。',
    steps: [
      { illustration: 'setup', instruction: '调座椅和胸垫，胸垫贴胸中部，手刚好能伸到把手。', caution: '胸垫顶到喉咙或腹部就重新调高度，确认垫和座椅都卡牢。' },
      { illustration: 'start', instruction: '胸靠垫，脚踩稳，选让手腕自然的握把。', caution: '把手太远会让胸离垫。若机型可调距离，把垫调到能保持支撑。' },
      { illustration: 'move', instruction: '把肘向后带，拉到上臂接近身体两侧。', caution: '胸离开胸垫或肩耸起时，减重并缩短拉到最后的距离。' },
      { illustration: 'start', instruction: '手臂缓慢伸回，胸仍留在垫上。' },
    ],
    commonMistakes: ['用上身反弹来完成划动。', '回程让把手猛地往前跑。'],
    weightGuide: lightLoad, why: '胸垫给上身一个支点，让你更容易专注于手臂和背的拉动。',
    sources: [
      source('ACE 带胸垫的坐姿划船', 'https://www.acefitness.org/resources/everyone/exercise-library/168/seated-row/'),
      source('Life Fitness 坐姿划船设备手册', 'https://www.lftechsupport.com/c/document_library/get_file?folderId=1625614&name=DLFE-116805.pdf&p_l_id=1691375'),
    ],
  },
  {
    id: 'assisted-pull-up', name: '辅助引体', aliases: ['辅助引体向上'],
    equipmentIds: ['assisted-pull-up-machine'], secondaryMuscles: ['biceps'], difficulty: 'beginner',
    recognition: '找有上方引体握杆、固定台阶和可上下移动膝垫的辅助引体机。',
    steps: [
      { illustration: 'setup', instruction: '先按机身指引选较多辅助，并确认哪块是台阶、哪块是活动膝垫。', caution: '这台机器的配重是辅助。插销式机型通常选得越重，给你的帮助越大。' },
      { illustration: 'start', instruction: '踩固定台阶，握牢上方把手，再按图示把膝放上垫子。', caution: '活动垫会移动。手未握稳时不要先踩活动垫。' },
      { illustration: 'move', instruction: '让肘朝下拉，身体直着上升到自己可控制的高度。', caution: '用腿弹垫或伸脖子去够横杆时，增加辅助或减小幅度。' },
      { illustration: 'setup', instruction: '慢慢降回，握稳把手，按机身指引返回固定台阶。', caution: '离开膝垫时它可能上升。一次移动一侧，等身体站稳再松手。' },
    ],
    commonMistakes: ['以为增加配重会更难。', '下机时两膝同时跳离平台。'],
    weightGuide: ['先请工作人员确认辅助方向和上下踏板的方法。需要摆动才能上去时先停下，离开活动踏板后再按机身说明调整辅助。'],
    why: '膝垫向上托住一部分体重，你可以用更小的自身力量练习向上拉。',
    sources: [source('香港大学运动中心辅助引体器械指引', 'https://www.cse.hku.hk/document/exercises-SHSC-UpperBack.pdf')],
  },
  shrug,
]);
