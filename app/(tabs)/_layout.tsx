import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, TouchableOpacity, Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderTopWidth: 0,
          elevation: 5,
          position: 'absolute',
          bottom: 10,
          left: 20,
          right: 20,
          borderRadius: 20,
          height: 60,
        },
      }}>
      <Tabs.Screen name="index" options={{
        title: 'Home',
        tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'home' : 'home-outline'} size={26} color={color || '#FF8BA7'} />
        ),
      }} />
      <Tabs.Screen name="create" options={{
        title: 'Match',
        tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'heart' : 'heart-outline'} size={28} color={color || '#F6A5C0'} />
        ),
      }} />
      <Tabs.Screen name="chat" options={{
        title: 'Chat',
        tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'chatbubble' : 'chatbubble-outline'} size={26} color={color || '#FF8BA7'} />
        ),
      }} />
      <Tabs.Screen name="jelajah" options={{
        title: 'Jelajah',
        tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'compass' : 'compass-outline'} size={26} color={color || '#FF8BA7'} />
        ),
      }} />
      <Tabs.Screen name="two" options={{
        title: 'Profile',
        tabBarIcon: ({ color, focused }) => (
          <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color || '#A17CF3'} />
        ),
      }} />
    </Tabs>
  );
}
