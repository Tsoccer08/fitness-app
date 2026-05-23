import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
    <Tabs.Screen name="index" options={{ title: 'Home' }} />
    <Tabs.Screen name="explore" options={{ title: 'Tips' }} />
    <Tabs.Screen name="goals" options={{ title: 'Goals' }} />
</Tabs>
  );
}