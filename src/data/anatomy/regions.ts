import type { BodySide } from '@/types/content';

export type Layer = '表层' | '深层' | '腹壁最内层';
type Kind = '肌肉' | '肌群' | '肌头' | '肌束' | '纤维区域';
type Entry = readonly [id: string, name: string, group: string, side: BodySide, layer: Layer, kind: Kind, action: string];

const entries = [
  ['pec-clavicular', '胸大肌锁骨部', '胸部', 'front', '表层', '纤维区域', '靠近锁骨，帮助上臂向前、向身体中间移动。上斜推胸更强调这一带。'],
  ['pec-sternocostal', '胸大肌胸肋部', '胸部', 'front', '表层', '纤维区域', '从胸骨、肋骨附近伸向上臂。向前推或把手臂合向胸前时会用到。'],
  ['pec-abdominal', '胸大肌腹部', '胸部', 'front', '表层', '纤维区域', '胸大肌下缘的纤维，和胸肋部共同带动上臂内收。图中分区用于观察训练侧重。'],
  ['pec-minor', '胸小肌', '胸部', 'front', '深层', '肌肉', '藏在胸大肌下，连接肋骨与肩胛骨，帮助肩胛骨向前下方移动。'],
  ['delt-anterior', '三角肌前束', '肩部', 'front', '表层', '肌束', '位于肩前方，帮你把手臂向前抬起，也参与推举。'],
  ['delt-middle', '三角肌中束', '肩部', 'front', '表层', '肌束', '从肩峰延伸到上臂外侧，把上臂向身体两侧抬起。'],
  ['biceps', '肱二头肌', '上臂', 'front', '表层', '肌肉', '弯曲手肘，也帮助前臂旋转，让掌心朝上。'],
  ['brachialis', '肱肌', '上臂', 'front', '表层', '肌肉', '大部分在肱二头肌下方，外缘在肘上可见。不同握法下都能帮助弯肘。'],
  ['brachioradialis', '肱桡肌', '前臂', 'front', '表层', '肌肉', '沿前臂拇指一侧走行。拇指朝上握物时，它能帮助弯肘。'],
  ['wrist-flexors', '前臂屈肌群', '前臂', 'front', '表层', '肌群', '前臂掌侧的一组肌肉，参与屈腕、屈指和握紧器械。'],
  ['rectus-abdominis', '腹直肌', '腹部与核心', 'front', '表层', '肌肉', '沿腹部中线两旁走行。卷腹时让下肋靠近骨盆，支撑时帮助躯干保持稳定。'],
  ['external-oblique', '腹外斜肌', '腹部与核心', 'front', '表层', '肌肉', '位于两侧腹壁表面，帮助躯干转向对侧，也能抵抗被外力转动。'],
  ['internal-oblique', '腹内斜肌', '腹部与核心', 'front', '深层', '肌肉', '位于腹外斜肌下面，帮助躯干转向同侧，并与其他腹肌共同稳住身体。'],
  ['transversus', '腹横肌', '腹部与核心', 'front', '腹壁最内层', '肌肉', '腹壁最内一层的肌肉，帮助收紧腹壁。在四肢移动时和其他核心肌肉一起稳定躯干。'],
  ['rectus-femoris', '股直肌', '大腿前侧', 'front', '表层', '肌肉', '位于大腿前方中央，能伸直膝盖，也能把大腿向前抬。'],
  ['vastus-lateralis', '股外侧肌', '大腿前侧', 'front', '表层', '肌肉', '位于大腿前外侧，和其他股四头肌一起伸膝。'],
  ['vastus-medialis', '股内侧肌', '大腿前侧', 'front', '表层', '肌肉', '位于大腿前内侧，靠近膝盖处更明显，参与伸膝。'],
  ['adductors', '内收肌群', '大腿内侧', 'front', '表层', '肌群', '把大腿向身体中线带回。下蹲和站起时，部分内收肌也会参与伸髋。'],
  ['tibialis', '胫骨前肌', '小腿', 'front', '表层', '肌肉', '沿小腿迎面骨的外侧走行，把前脚掌向小腿方向抬起。'],
  ['delt-posterior', '三角肌后束', '肩部', 'back', '表层', '肌束', '位于肩后，帮助上臂向后移动或水平向外打开。'],
  ['trap-upper', '斜方肌上束', '肩背', 'back', '表层', '肌束', '从颈后延伸到肩部，能抬高肩胛骨，也参与抬臂时的上回旋。'],
  ['trap-middle', '斜方肌中束', '肩背', 'back', '表层', '肌束', '横跨上背，帮助两侧肩胛骨向脊柱靠近。'],
  ['trap-lower', '斜方肌下束', '肩背', 'back', '表层', '肌束', '从中背斜向肩胛骨，帮助肩胛骨下压、上回旋和保持稳定。'],
  ['rhomboids', '菱形肌', '肩背', 'back', '深层', '肌群', '大、小菱形肌位于斜方肌下，把肩胛骨向脊柱拉近。'],
  ['lats', '背阔肌', '肩背', 'back', '表层', '肌肉', '从背部两侧连向上臂，把上臂向下、向后拉近身体。'],
  ['teres-major', '大圆肌', '肩背', 'back', '表层', '肌肉', '位于腋窝后缘，配合背阔肌把上臂向后、向内带。'],
  ['triceps-long', '肱三头肌长头', '上臂', 'back', '表层', '肌头', '跨过肩和肘，负责伸肘，也参与上臂后伸。过顶伸肘能在上臂抬高的位置训练它。'],
  ['triceps-lateral', '肱三头肌外侧头', '上臂', 'back', '表层', '肌头', '位于上臂后外侧，与另外两个肌头一起把肘伸直。'],
  ['triceps-medial', '肱三头肌内侧头', '上臂', 'back', '深层', '肌头', '大部分被另外两个肌头覆盖，靠近肘部有一部分较浅。它也参与伸肘。'],
  ['wrist-extensors', '前臂伸肌群', '前臂', 'back', '表层', '肌群', '帮助把手背朝前臂抬起，握持器械时也会稳定手腕。'],
  ['erectors', '竖脊肌', '腰背', 'back', '表层', '肌群', '沿脊柱两侧形成纵向肌柱。图示腰背轮廓，在髋部弯曲时帮助维持脊柱姿势。'],
  ['quadratus-lumborum', '腰方肌', '腰背', 'back', '深层', '肌肉', '在腰椎两侧深处连接骨盆与最下方的肋骨，帮助侧弯或抵抗向一侧倾倒。'],
  ['glute-max', '臀大肌', '臀部', 'back', '表层', '肌肉', '覆盖臀部后侧，把大腿向后带，帮助从坐姿或蹲姿站起。'],
  ['glute-med', '臀中肌', '臀部', 'back', '表层', '肌肉', '位于髋外侧，上部可从表面观察。能把腿向外打开，也帮助单腿站稳。'],
  ['glute-min', '臀小肌', '臀部', 'back', '深层', '肌肉', '在臀中肌下方，协助髋外展，并在站立时稳定骨盆。'],
  ['biceps-femoris', '股二头肌', '大腿后侧', 'back', '表层', '肌肉', '位于大腿后外侧，能弯膝。它的长头还跨过髋关节，参与伸髋。'],
  ['semitendinosus', '半腱肌', '大腿后侧', 'back', '表层', '肌肉', '位于大腿后内侧，参与弯膝和伸髋。'],
  ['semimembranosus', '半膜肌', '大腿后侧', 'back', '深层', '肌肉', '在大腿后内侧、半腱肌的深面，参与弯膝和伸髋。'],
  ['gastroc-medial', '腓肠肌内侧头', '小腿', 'back', '表层', '肌头', '构成小腿肚内侧轮廓。提踵时与外侧头共同抬起脚跟。'],
  ['gastroc-lateral', '腓肠肌外侧头', '小腿', 'back', '表层', '肌头', '构成小腿肚外侧轮廓，和内侧头、比目鱼肌一起通过跟腱提起脚跟。'],
  ['soleus', '比目鱼肌', '小腿', 'back', '深层', '肌肉', '在腓肠肌下面，能抬起脚跟。坐姿屈膝提踵时仍能充分工作。'],
  ['cuff-external', '肩袖外旋肌群', '肩部', 'back', '深层', '肌群', '冈下肌与小圆肌协助上臂向外转动。'],
  ['subscapularis', '肩胛下肌', '肩部', 'front', '深层', '肌肉', '位于肩胛骨前方，参与肩内旋。'],
] as const satisfies readonly Entry[];

export type RegionId = typeof entries[number][0];
export type RegionGroup = typeof entries[number][2];
export interface AnatomyRegion {
  id: RegionId; name: string; group: RegionGroup; side: BodySide; layer: Layer; kind: Kind; action: string;
}
export const regions: AnatomyRegion[] = entries.map(([id, name, group, side, layer, kind, action]) => ({
  id, name, group, side, layer, kind, action,
}));
export function findRegion(id: unknown) { return regions.find(region => region.id === id); }
