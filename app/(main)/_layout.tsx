import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { Tabs, useSegments } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

export default function RootLayout() {
  const iconOptions = (focused: boolean) => ({
    size: focused ? 28 : 24,
  });

  const segments = useSegments();

  // build a simple pathname from segments so we can mark active tab
  const pathname = segments.filter(Boolean).slice(-1)[0] ?? '';

  const labelOptions = (focused: boolean, title: string) => (
    <Text
      style={{
        fontSize: focused ? 14 : 12,
        color: focused ? colors.white : colors.gray[200],
        fontWeight: focused ? 'bold' : 'normal',
      }}>
      {title}
    </Text>
  );

  const borderOptions = (focused: boolean) => ({
    borderTopWidth: focused ? 3 : 0,
    borderTopColor: focused ? colors.white : 'transparent',
  });

  return (
    <Tabs
      screenOptions={{
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.brand[500],
        },
        tabBarInactiveTintColor: colors.gray[200],
        tabBarActiveTintColor: colors.white,
        tabBarIconStyle: {
          color: colors.white,
        },
        tabBarLabelStyle: {
          color: colors.white,
          fontSize: 12,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          tabBarItemStyle: borderOptions(pathname === 'home'),
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name="home" {...iconOptions(focused)} color={color} />
          ),
          tabBarLabel: ({ focused }) => labelOptions(focused, 'Início'),
        }}
      />
      <Tabs.Screen
        name="notes"
        options={{
          title: 'Notas',
          tabBarItemStyle: borderOptions(pathname === 'notes'),
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name="list" {...iconOptions(focused)} color={color} />
          ),
          tabBarLabel: ({ focused }) => labelOptions(focused, 'Notas'),
        }}
      />
      <Tabs.Screen
        name="exam/list"
        options={{
          title: 'Listar exames',
          href: null,
        }}
      />
      <Tabs.Screen
        name="exam/[hash_or_new]"
        options={{
          title: 'Adicionar Nota',
          href: null,
        }}
      />
    </Tabs>
  );
}
