import "../global.css";
import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { useAuthStore } from "../src/store/use-auth-store";
import { useThemeStore } from "../src/store/use-theme-store";
import { View } from "react-native";

export default function RootLayout() {
  const { isLoggedIn } = useAuthStore();
  const { theme } = useThemeStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const inAuthGroup = segments[0] === "(auth)";

    if (!isLoggedIn && !inAuthGroup) {
      router.replace("/login");
    } else if (isLoggedIn && inAuthGroup) {
      router.replace("/(main)");
    }
  }, [isLoggedIn, segments]);

  return (
    <View className={`flex-1 ${theme}`}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </View>
  );
}
