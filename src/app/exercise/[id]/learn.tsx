import { useLocalSearchParams } from 'expo-router';

import { exercises } from '@/data';
import { ExerciseLearningScreen } from '@/screens/exercise-learning';

export function generateStaticParams() {
  return exercises.map(({ id }) => ({ id }));
}

export default function ExerciseLearningRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExerciseLearningScreen key={id} exerciseId={id} />;
}
