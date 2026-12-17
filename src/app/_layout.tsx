import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useFonts, Outfit_600SemiBold, Outfit_700Bold } from "@expo-google-fonts/outfit";
import { Manrope_400Regular, Manrope_500Medium, Manrope_700Bold } from "@expo-google-fonts/manrope";
import { AuthProvider, useAuth } from "../context/AuthContext";

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { user, loading } = useAuth();
  const [loaded, error] = useFonts({ Outfit_600SemiBold, Outfit_700Bold, Manrope_400Regular, Manrope_500Medium, Manrope_700Bold });
  const ready = (loaded || !!error) && !loading;
  useEffect(() => { if (ready) SplashScreen.hideAsync(); }, [ready]);
  if (!ready) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}><Stack.Screen name="(app)" /></Stack.Protected>
      <Stack.Protected guard={!user}><Stack.Screen name="(auth)" /></Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider><RootNavigator /></AuthProvider>
    </GestureHandlerRootView>
  );
}