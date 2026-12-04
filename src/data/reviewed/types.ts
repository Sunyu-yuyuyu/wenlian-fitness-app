import type { RegionId } from '../anatomy/regions';
import type { Difficulty, EquipmentCategory, ExerciseSource } from '../../types/content';

export interface ExistingReview {
  sources: ExerciseSource[];
  classification: string;
  reviewId: string;
  primaryLabel: string;
  secondaryLabel: string;
  start: string;
}

export interface ReviewedStation {
  reviewId: string;
  name: string;
  englishName: string;
  aliases: string[];
  category: EquipmentCategory;
  reviewedCategory: string;
  description: string;
  recognition: string;
  guide: string;
  difference: string;
  primaryLabel: string;
  secondaryLabel: string;
  supported: string;
  sources: ExerciseSource[];
}

export interface ReviewedLesson extends ExistingReview {
  id: string;
  name: string;
  aliases: string[];
  group: string;
  options: string[][];
  required: string;
  primary: RegionId[];
  secondary: RegionId[];
  movement: string;
  steps: string[];
  safety: string;
  mistake: string;
  breathing: string;
  difficulty: Difficulty;
}
