// Tab layout for main navigation
import { Tabs } from "expo-router";
import { memo, useCallback, useMemo } from "react";
import { THEME } from "src/constants/theme";
import { BlurView } from "expo-blur";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import FloatingPlayer from "src/components/FloatingPlayer";
import { Screen } from "src/constants/router";
import { useTranslation } from "react-i18next";
import { StyleSheet } from "react-native";

// Memoized BlurView component to prevent unnecessary re-renders
const TabBarBackground = memo(() => (
  <BlurView intensity={30} style={styles.blurView} />
));
TabBarBackground.displayName = "TabBarBackground";

export default function TabLayout() {
  const { t } = useTranslation();

  // Memoized screen options to prevent unnecessary re-renders
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      tabBarActiveTintColor: THEME.colors.text.primary,
      tabBarInactiveTintColor: THEME.colors.text.tertiary,
      tabBarLabelStyle: styles.tabBarLabel,
      tabBarStyle: styles.tabBar,
      tabBarBackground: () => <TabBarBackground />,
    }),
    []
  );

  // Memoized tab icons
  const renderChallengesIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <Ionicons
        name={focused ? "musical-notes" : "musical-notes-outline"}
        size={THEME.fonts.sizes.md + THEME.fonts.sizes.xxs}
        color={color}
      />
    ),
    []
  );

  const renderFavoritesIcon = useCallback(
    ({ focused }: { focused: boolean }) => (
      <Ionicons
        name={focused ? "heart" : "heart-outline"}
        size={THEME.fonts.sizes.xl}
        color={THEME.colors.icon}
      />
    ),
    []
  );

  const renderProfileIcon = useCallback(
    ({ color, focused }: { color: string; focused: boolean }) => (
      <FontAwesome5
        name={focused ? "user-alt" : "user"}
        size={THEME.fonts.sizes.mini + THEME.fonts.sizes.xs}
        color={color}
      />
    ),
    []
  );

  return (
    <>
      <Tabs screenOptions={screenOptions}>
        <Tabs.Screen
          name={Screen.CHALLENGES}
          options={{
            title: t("challenges.title"),
            tabBarIcon: renderChallengesIcon,
          }}
        />
        <Tabs.Screen
          name={Screen.FAVORITES}
          options={{
            title: t("favorites.title"),
            tabBarIcon: renderFavoritesIcon,
          }}
        />
        <Tabs.Screen
          name={Screen.PROFILE}
          options={{
            title: t("profile.title"),
            tabBarIcon: renderProfileIcon,
          }}
        />
      </Tabs>

      <FloatingPlayer />
    </>
  );
}

export const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: THEME.glass.gradientColors.primary[1],
    borderTopColor: THEME.colors.border,
    borderTopStartRadius: THEME.borderRadius.lg,
    borderTopEndRadius: THEME.borderRadius.lg,
    borderTopWidth: 0,
    paddingTop: THEME.spacing.sm,
    position: "absolute",
  },
  tabBarLabel: {
    fontSize: THEME.fonts.sizes.xs,
    fontWeight: "500",
  },
  blurView: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
    borderTopStartRadius: THEME.borderRadius.lg,
    borderTopEndRadius: THEME.borderRadius.lg,
  },
});
