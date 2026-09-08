import { useLocalSearchParams } from 'expo-router';

import { ExerciseLearningScreen } from '@/screens/exercise-learning';

export default function ExerciseLearningRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ExerciseLearningScreen exerciseId={id} />;
}
