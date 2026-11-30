import { useLocalSearchParams } from 'expo-router';

import { exercises } from '@/data';
import { ExerciseDetailScreen } from '@/screens/exercise-detail';

export function generateStaticParams() {
  return exercises.map(({ id }) => ({ id }));
}

export default function ExerciseDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExerciseDetailScreen key={id} exerciseId={id} />;
}
