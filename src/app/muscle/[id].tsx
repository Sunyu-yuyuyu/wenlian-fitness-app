import { useLocalSearchParams } from 'expo-router';

import { muscles } from '@/data';
import { MuscleDetailScreen } from '@/screens/muscle-detail';

export function generateStaticParams() {
  return muscles.map(({ id }) => ({ id }));
}

export default function MuscleDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MuscleDetailScreen muscleId={id} />;
}
