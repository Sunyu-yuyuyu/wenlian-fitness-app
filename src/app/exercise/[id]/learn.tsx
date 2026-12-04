import { useLocalSearchParams } from 'expo-router';

import { exercises } from '@/data';
import { ExerciseLearningScreen } from '@/screens/exercise-learning';

export function generateStaticParams() {
  return exercises.map(({ id }) => ({ id }));
}

export default function ExerciseLearningRoute() {
  const { id, angle } = useLocalSearchParams<{ id: string; angle?: string }>();
  const initialAngle = angle === 'side' || angle === 'rear' ? angle : undefined;
  return <ExerciseLearningScreen key={id} exerciseId={id} initialAngle={initialAngle} />;
}
