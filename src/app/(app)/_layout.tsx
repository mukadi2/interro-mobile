import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="team" options={{ title: 'Équipe' }} />
      <Stack.Screen name="forms" options={{ headerShown: false }} />
    </Stack>
  );
}
