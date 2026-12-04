import { forearms, adductors } from './exercise-groups/map-lessons';
import { chest, back } from './exercise-groups/chest-back';
import { core, glutes } from './exercise-groups/core-glutes';
import { calves, hamstrings, quads } from './exercise-groups/legs';
import { biceps, shoulders, triceps } from './exercise-groups/shoulders-arms';

export const exerciseGroups = [chest, back, shoulders, biceps, triceps, core, glutes, quads, hamstrings, calves, forearms, adductors];
export const exercises = exerciseGroups.flatMap((group) => group.exercises);
