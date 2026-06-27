import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1976D2',
        tabBarInactiveTintColor: '#777',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderColor: '#ddd',
          height: 65,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontWeight: '600',
          marginTop: 2,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Habit Tracker',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="clipboard-text" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Feather name="search" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
