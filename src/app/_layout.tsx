// Root layout for Expo Router
import { Stack } from "expo-router";
import { useCallback, useEffect } from "react";
import useSetupTrackPlayer from "src/hooks/useSetupTrackPlayer";
import { SplashScreen } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { THEME } from "src/constants/theme";
import ChallengeCompletionModal from "src/components/ChallengeCompletionModal";
import "../i18n/i18n";
import { StackGroup } from "src/constants/router";
import { LogBox } from "react-native";
import TrackPlayer from "react-native-track-player";

if (__DEV__) {
  // TODO: Remove after interview
  LogBox.ignoreAllLogs(true);
}

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const handleTrackPlayerLoading = useCallback(() => {
    SplashScreen.hideAsync();
  }, []);

  useSetupTrackPlayer({ onLoad: handleTrackPlayerLoading });

  useEffect(() => {
    return () => {
      // Cleanup audio resources
      TrackPlayer.reset();
    };
  }, []);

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
