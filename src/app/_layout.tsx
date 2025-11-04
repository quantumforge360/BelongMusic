// Root layout for Expo Router
import { Stack } from "expo-router";
import { useCallback } from "react";
import useSetupTrackPlayer from "src/hooks/useSetupTrackPlayer";
import { SplashScreen } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { THEME } from "src/constants/theme";
import ChallengeCompletionModal from "src/components/ChallengeCompletionModal";
import "../i18n/i18n";
import { StackGroup } from "src/constants/router";
import { LogBox } from "react-native";

if (__DEV__) {
  LogBox.ignoreAllLogs(true);
}

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const handleTrackPlayerLoading = useCallback(() => {
    SplashScreen.hideAsync();
  }, []);

  useSetupTrackPlayer({ onLoad: handleTrackPlayerLoading });

  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name={StackGroup.TABS} />
        <Stack.Screen
          name={StackGroup.MODAL}
          options={{
            presentation: "modal",
            contentStyle: { backgroundColor: "transparent" },
          }}
        />
      </Stack>
      <StatusBar style="light" backgroundColor={THEME.colors.background} />

      <ChallengeCompletionModal />
    </SafeAreaProvider>
  );
}
