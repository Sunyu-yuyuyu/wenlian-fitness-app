import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FrostedLayer } from '@/components/glass';
import { type ColorValue } from 'react-native';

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
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        tabBarInactiveTintColor: colors.secondaryLabel,
        tabBarLabelStyle: { fontWeight: '700', fontSize: 12 },
        tabBarBackground: () => <FrostedLayer />,
        tabBarLabelPosition: 'below-icon',
        tabBarActiveBackgroundColor: 'rgba(130,244,216,0.16)',
        tabBarItemStyle: { borderRadius: 32, overflow: 'hidden', marginHorizontal: 2 },
        tabBarStyle: {
          position: 'absolute', bottom: Math.max(12, bottom), marginHorizontal: 16, height: 70,
          paddingHorizontal: 5, paddingVertical: 5, paddingBottom: 5, borderRadius: 35, overflow: 'hidden',
          backgroundColor: 'transparent', borderWidth: 1, borderTopWidth: 1,
          borderColor: colors.glassEdge, borderTopColor: '#7A8B94',
        },
        tabBarActiveTintColor: colors.accent,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '首页',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'house.fill', android: 'home', web: 'home' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: '探索',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'square.grid.2x2.fill', android: 'explore', web: 'grid_view' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: '社区',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'person.2.fill', android: 'groups', web: 'groups' }} />
          ),
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: '我的',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name={{ ios: 'person.fill', android: 'person', web: 'person' }} />
          ),
        }}
      />
    </Tabs>
  );
}
