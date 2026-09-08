import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';

import { colors } from '@/theme';

function TabIcon({
  color,
  name,
}: {
  color: ColorValue;
  name: Parameters<typeof SymbolView>[0]['name'];
}) {
  return <SymbolView name={name} size={24} tintColor={color} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.accent,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '首页',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'house.fill', android: 'home', web: 'home' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: '发现',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'square.grid.2x2.fill', android: 'explore', web: 'explore' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="workout"
        options={{
          title: '训练',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'dumbbell.fill', android: 'fitness_center', web: 'fitness_center' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: '我的',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'person.fill', android: 'person', web: 'person' }} />
          ),
        }}
      />
    </Tabs>
  );
}
