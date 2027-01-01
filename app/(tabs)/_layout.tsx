import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

const COR_ATIVA = '#0F766E';
const COR_INATIVA = '#6B7280';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COR_ATIVA,
        tabBarInactiveTintColor: COR_INATIVA,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Mural',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="list" color={focused ? COR_ATIVA : COR_INATIVA} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="map" color={focused ? COR_ATIVA : COR_INATIVA} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="person" color={focused ? COR_ATIVA : COR_INATIVA} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}