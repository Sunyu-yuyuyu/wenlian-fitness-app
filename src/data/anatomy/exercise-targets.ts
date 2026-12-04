import type { RegionId } from './regions';

import { reviewedLessons } from '../reviewed/reviewedLessons';

export interface ExerciseTargets {
  movement: string;
  primary: readonly RegionId[];
  secondary: readonly RegionId[];
  emphasis: readonly RegionId[];
}

function targets(movement: string, primary: RegionId[], secondary: RegionId[], emphasis: RegionId[] = []): ExerciseTargets {
  return { movement, primary, secondary, emphasis };
}

const chest: RegionId[] = ['pec-sternocostal', 'pec-clavicular', 'pec-abdominal'];
const elbowExtensors: RegionId[] = ['triceps-long', 'triceps-lateral', 'triceps-medial'];
const elbowFlexors: RegionId[] = ['biceps', 'brachialis', 'brachioradialis'];
const quads: RegionId[] = ['vastus-lateralis', 'vastus-medialis', 'rectus-femoris'];
const hamstrings: RegionId[] = ['biceps-femoris', 'semitendinosus', 'semimembranosus'];
const calves: RegionId[] = ['gastroc-medial', 'gastroc-lateral', 'soleus'];
const obliques: RegionId[] = ['external-oblique', 'internal-oblique'];

const inclinePress = targets('上斜推', ['pec-clavicular'],
  ['pec-sternocostal', 'pec-abdominal', 'delt-anterior', ...elbowExtensors], ['pec-clavicular']);

export const exerciseTargets: Record<string, ExerciseTargets> = {
  ...Object.fromEntries(reviewedLessons.map(c => [c.id, targets(c.movement, c.primary, c.secondary)])),
  'adduction': targets('髋内收', ["adductors"], []),
  'machine-kickback': targets('伸髋', ["glute-max"], ["biceps-femoris", "semitendinosus", "semimembranosus"]),
  'seated-back-extension': targets('躯干伸展', ["erectors"], []),
  'trap-deadlift': targets('伸髋与伸膝', ["glute-max", "vastus-lateralis", "vastus-medialis"], ["erectors", "biceps-femoris", "wrist-flexors"]),
  'smith-squat': targets('伸髋与伸膝', ["vastus-lateralis", "vastus-medialis", "rectus-femoris", "glute-max"], ["adductors", "erectors"]),
  'rack-squat': targets('伸髋与伸膝', ["vastus-lateralis", "vastus-medialis", "rectus-femoris", "glute-max"], ["adductors", "erectors"]),
  'pullup': targets('垂直拉', ["lats"], ["biceps", "brachialis", "teres-major", "trap-lower"]),
  'parallel-dip': targets('撑体屈伸肘', ["triceps-long", "triceps-medial", "triceps-lateral", "pec-sternocostal"], ["delt-anterior"]),
  'ez-curl': targets('屈肘', ["biceps", "brachialis"], ["brachioradialis", "wrist-flexors"]),
  'treadmill-walk': targets('交替迈步与蹬地', ["glute-max", "vastus-medialis", "vastus-lateralis", "soleus"], ["tibialis", "glute-med"]),
  'elliptical-stride': targets('髋膝交替屈伸', ["glute-max", "vastus-lateralis", "vastus-medialis"], ["soleus", "glute-med"]),
  'spin-cycling': targets('交替伸髋伸膝', ["vastus-lateralis", "vastus-medialis", "rectus-femoris"], ["glute-max", "soleus"]),
  'erg-row': targets('蹬腿、伸髋与水平拉', ["vastus-medialis", "vastus-lateralis", "glute-max", "lats"], ["erectors", "biceps", "rhomboids"]),
  'stair-climb': targets('交替伸髋与伸膝', ["glute-max", "vastus-medialis", "vastus-lateralis"], ["soleus", "glute-med"]),
  'fan-cycling': targets('蹬踏与交替推拉', ["vastus-medialis", "vastus-lateralis", "glute-max"], ["lats", "triceps-lateral", "biceps"]),
  'cable-fly': targets('肩水平内收', ["pec-sternocostal", "pec-clavicular"], ["delt-anterior"]),
  'face-pull': targets('肩水平外展与外旋', ["delt-posterior", "trap-middle", "rhomboids"], ["biceps", "trap-lower"]),
  'straight-pulldown': targets('肩伸展', ["lats", "teres-major"], ["triceps-long", "rectus-abdominis"]),
  'db-fly': targets('肩水平内收', ["pec-sternocostal", "pec-clavicular"], ["delt-anterior"]),
  'db-lateral': targets('肩外展', ["delt-middle"], ["trap-upper", "trap-lower"]),
  'db-row': targets('肩伸展与屈肘', ["lats", "rhomboids", "trap-middle"], ["biceps", "delt-posterior"]),
  'assist-dip': targets('辅助撑体推', ["triceps-long", "triceps-medial", "triceps-lateral", "pec-sternocostal"], ["delt-anterior"]),
  'kneeling-pulldown': targets('垂直拉', ["lats"], ["biceps", "brachialis", "teres-major"]),
  'seated-machine-chest-press': targets('水平推', chest, ['delt-anterior', ...elbowExtensors]),
  'incline-machine-chest-press': inclinePress,
  'incline-dumbbell-press': inclinePress,
  'pec-deck-fly': targets('肩水平内收', chest, ['delt-anterior']),
  'dumbbell-bench-press': targets('水平推', chest, ['delt-anterior', ...elbowExtensors]),
  'lat-pulldown': targets('垂直拉', ['lats'], ['teres-major', ...elbowFlexors, 'trap-lower', 'rhomboids', 'wrist-flexors']),
  'neutral-lat-pulldown': targets('垂直拉', ['lats'], ['teres-major', ...elbowFlexors, 'trap-lower', 'rhomboids', 'wrist-flexors']),
  'upright-cycling': targets('有氧骑行', quads, ['glute-max', ...calves]),
  'assisted-pull-up': targets('垂直拉', ['lats'], ['teres-major', ...elbowFlexors, 'trap-lower', 'wrist-flexors']),
  'seated-cable-row': targets('水平拉', ['lats','rhomboids','trap-middle'], ['teres-major','delt-posterior', ...elbowFlexors, 'erectors', 'wrist-flexors']),
  'chest-supported-machine-row': targets('水平拉', ['lats','rhomboids','trap-middle'], ['teres-major','delt-posterior', ...elbowFlexors]),
  'machine-shoulder-press': targets('垂直推', ['delt-anterior','delt-middle'], [...elbowExtensors, 'trap-upper','trap-lower']),
  'seated-dumbbell-shoulder-press': targets('垂直推', ['delt-anterior','delt-middle'], [...elbowExtensors,'trap-upper','trap-lower']),
  'machine-lateral-raise': targets('肩外展', ['delt-middle'], ['trap-upper','trap-lower'], ['delt-middle']),
  'cable-lateral-raise': targets('肩外展', ['delt-middle'], ['trap-upper','trap-lower'], ['delt-middle']),
  'dumbbell-curl': targets('屈肘', ['biceps','brachialis'], ['brachioradialis','wrist-flexors']),
  'barbell-curl': targets('屈肘', ['biceps','brachialis'], ['brachioradialis','wrist-flexors']),
  'cable-curl': targets('屈肘', ['biceps','brachialis'], ['brachioradialis','wrist-flexors']),
  'preacher-curl': targets('支撑屈肘', ['biceps','brachialis'], ['brachioradialis']),
  'rope-pushdown': targets('伸肘', elbowExtensors, ['wrist-flexors']),
  'cable-overhead-extension': targets('过顶伸肘', elbowExtensors, ['rectus-abdominis'], ['triceps-long']),
  'seated-dip': targets('下压推', elbowExtensors, ['pec-sternocostal','pec-abdominal','delt-anterior','pec-minor']),
  'machine-crunch': targets('躯干屈曲', ['rectus-abdominis'], obliques),
  'dead-bug': targets('躯干抗伸展', ['rectus-abdominis', ...obliques], ['transversus']),
  'forearm-plank': targets('躯干抗伸展', ['rectus-abdominis', ...obliques], ['transversus','glute-max']),
  'pallof-press': targets('躯干抗旋转', obliques, ['rectus-abdominis','transversus']),
  'glute-bridge': targets('伸髋', ['glute-max'], [...hamstrings,'erectors']),
  'machine-hip-thrust': targets('伸髋', ['glute-max'], [...hamstrings,'adductors']),
  'hip-abduction': targets('髋外展', ['glute-med','glute-min'], ['glute-max']),
  'cable-glute-kickback': targets('伸髋', ['glute-max'], [...hamstrings,'glute-med']),
  'seated-leg-press': targets('蹬伸', [...quads,'glute-max'], ['adductors']),
  'leg-extension': targets('伸膝', quads, []),
  'hack-squat': targets('下蹲与起立', [...quads,'glute-max'], ['adductors']),
  'goblet-squat': targets('下蹲与起立', [...quads,'glute-max'], ['adductors','erectors','rectus-abdominis']),
  'seated-leg-curl': targets('屈膝', hamstrings, ['gastroc-medial','gastroc-lateral']),
  'prone-leg-curl': targets('屈膝', hamstrings, ['gastroc-medial','gastroc-lateral']),
  'dumbbell-rdl': targets('髋铰链', [...hamstrings,'glute-max'], ['erectors','adductors','wrist-flexors','wrist-extensors']),
  'standing-calf-raise': targets('踝跖屈', calves, [], ['gastroc-medial','gastroc-lateral']),
  'seated-calf-raise': targets('屈膝踝跖屈', ['soleus'], ['gastroc-medial','gastroc-lateral'], ['soleus']),
  'leg-press-calf-raise': targets('踝跖屈', calves, []),
  'seated-toe-raise': targets('踝背屈', ['tibialis'], []),
  'hammer-curl': targets('中立握屈肘', elbowFlexors, ['wrist-flexors'], ['brachioradialis']),
  'supported-wrist-curl': targets('屈腕', ['wrist-flexors'], []),
  'supported-wrist-extension': targets('伸腕', ['wrist-extensors'], []),
  'side-lying-adduction': targets('髋内收', ['adductors'], []),
  'knee-side-plank': targets('躯干抗侧屈', [...obliques,'quadratus-lumborum'], ['transversus','glute-med']),
  'machine-reverse-fly': targets('肩水平外展', ['delt-posterior'], ['rhomboids','trap-middle'], ['delt-posterior']),
  'dumbbell-shrug': targets('肩胛骨上提', ['trap-upper'], ['wrist-flexors'], ['trap-upper']),
};
