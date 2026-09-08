import { useLocalSearchParams } from 'expo-router';

import { MuscleDetailScreen } from '@/screens/muscle-detail';

export default function MuscleDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MuscleDetailScreen muscleId={id} />;
}
