import { useLocalSearchParams } from 'expo-router';

import { ExerciseDetailScreen } from '@/screens/exercise-detail';

export default function ExerciseDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExerciseDetailScreen exerciseId={id} />;
}
