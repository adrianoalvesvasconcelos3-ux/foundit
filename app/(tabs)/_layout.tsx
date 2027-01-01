import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { tema } from '../../theme';

const COR_ATIVA = tema.primaria;
const COR_INATIVA = tema.textoSuave;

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