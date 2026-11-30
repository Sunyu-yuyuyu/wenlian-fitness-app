export type BodySide = 'front' | 'back';

export type Difficulty = 'beginner-friendly' | 'beginner' | 'intermediate' | 'advanced';

export type EquipmentCategory =
  | 'machine'
  | 'free-weight'
  | 'cable'
  | 'support';

export interface RepRange {
  min: number;
  max: number;
}

export interface DemoMedia {
  type: 'video' | 'animation' | 'image-sequence';
  assetId: string;
  alt: string;
}

export interface DeepKnowledgeItem {
  title: string;
  body: string;
}

export interface ExerciseStep {
  instruction: string;
  caution?: string;
}

export interface ExerciseSource {
  name: string;
  url: `https://${string}`;
}

export interface Exercise {
  id: string;
  name: string;
  aliases: string[];
  primaryMuscles: string[];
  secondaryMuscles: string[];
  equipmentIds: string[];
  difficulty: Difficulty;
  recommendedSets: number;
  recommendedRepRange: RepRange;
  doseUnit: 'reps' | 'reps-per-side' | 'seconds';
  recognition: string;
  steps: ExerciseStep[];
  commonMistakes: string[];
  weightGuide: string[];
  alternativeExerciseIds: string[];
  demoMedia: DemoMedia | null;
  deepKnowledge: DeepKnowledgeItem[];
  sources: ExerciseSource[];
}

export interface Equipment {
  id: string;
  name: string;
  aliases: string[];
  category: EquipmentCategory;
  targetMuscles: string[];
  recognitionTips: string[];
  adjustmentSteps: string[];
  usageSteps: string[];
  exerciseIds: string[];
  defaultExerciseId: string;
  imageAssetId: string | null;
}

export interface Muscle {
  id: string;
  name: string;
  bodySide: BodySide;
  briefDescription: string;
  recommendedExerciseIds: string[];
  allExerciseIds: string[];
}
