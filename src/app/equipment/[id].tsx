import { useLocalSearchParams } from 'expo-router';

import { equipment } from '@/data/equipment';
import { EquipmentDetail } from '@/screens/equipment/detail';

export function generateStaticParams() {
  return equipment.map(({ id }) => ({ id }));
}

export default function EquipmentRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <EquipmentDetail id={id} />;
}
