import type { RegionId } from '../data/anatomy/regions';
import type { ExerciseTargets } from '../data/anatomy/exercise-targets';

import type { ExistingReview, ReviewedStation } from '../data/reviewed/types';

export type BodySide = 'front' | 'back';

export type Difficulty = 'beginner-friendly' | 'beginner' | 'intermediate' | 'advanced';

export type EquipmentCategory =
  | 'machine'
  | 'free-weight'
  | 'cable'
  | 'support'
  | 'dumbbell'
  | 'bodyweight'
  | 'cardio'
  | 'rack'
  | 'attachment'
  | 'functional';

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
  illustration?: 'setup' | 'start' | 'move';
}

export interface ExerciseSource {
  name: string;
  url: `https://${string}`;
}

export interface Exercise {
  review?: ExistingReview;
  anatomy: ExerciseTargets;
  id: string;
  name: string;
  aliases: string[];
  primaryMuscles: string[];
  secondaryMuscles: string[];
  equipmentIds: string[];
  equipmentOptions: string[][];
  difficulty: Difficulty;
  recommendedSets: number;
  recommendedRepRange: RepRange;
  doseUnit: 'reps' | 'reps-per-side' | 'seconds';
  recognition: string;
  steps: ExerciseStep[];
  correction: string;
  breathing: string;
  commonMistakes: string[];
  weightGuide: string[];
  alternativeExerciseIds: string[];
  demoMedia: DemoMedia | null;
  deepKnowledge: DeepKnowledgeItem[];
  sources: ExerciseSource[];
}

export interface Equipment {
  review?: ReviewedStation;
  englishName: string;
  audience: string;
  attachments: { name: string; guide: string }[];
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
  description: string;
  imageSource: number;
  primaryRegions: RegionId[];
  secondaryRegions: RegionId[];
  bodyParts: string[];
  safety: string[];
  searchTerms: string[];
}

export interface Muscle {
  id: string;
  name: string;
  bodySide: BodySide;
  briefDescription: string;
  recommendedExerciseIds: string[];
  allExerciseIds: string[];
}
