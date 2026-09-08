import { equipment, exercises, muscles } from '@/data';

export function findMuscle(id: string) {
  return muscles.find((item) => item.id === id);
}

export function findExercise(id: string) {
  return exercises.find((item) => item.id === id);
}

export function findEquipment(id: string) {
  return equipment.find((item) => item.id === id);
}
