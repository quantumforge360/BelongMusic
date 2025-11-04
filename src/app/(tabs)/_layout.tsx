// Tab layout for main navigation
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";
import { BlurView } from "expo-blur";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import FloatingPlayer from "src/components/FloatingPlayer";
import { Screen } from "src/constants/router";
import { useTranslation } from "react-i18next";

export default function TabLayout() {
  const { t } = useTranslation();
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: THEME.colors.text.primary,
          tabBarInactiveTintColor: THEME.colors.text.tertiary,
          tabBarLabelStyle: {
            fontSize: THEME.fonts.sizes.xs,
            fontWeight: "500",
          },

          tabBarStyle: {
            backgroundColor: THEME.glass.gradientColors.primary[1],
            borderTopColor: THEME.colors.border,
            borderTopStartRadius: THEME.borderRadius.lg,
            borderTopEndRadius: THEME.borderRadius.lg,
            borderTopWidth: 0,
            paddingTop: THEME.spacing.sm,
            position: "absolute",
          },

          tabBarBackground: () => (
            <BlurView
              intensity={30}
              style={{
                ...StyleSheet.absoluteFillObject,
                overflow: "hidden",
                borderTopStartRadius: THEME.borderRadius.lg,
                borderTopEndRadius: THEME.borderRadius.lg,
              }}
            />
          ),
        }}
      >
        <Tabs.Screen
          name={Screen.CHALLENGES}
          options={{
            title: t("challenges.title"),
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "musical-notes" : "musical-notes-outline"}
                size={THEME.fonts.sizes.md + THEME.fonts.sizes.xxs}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name={Screen.FAVORITES}
          options={{
            title: t("favorites.title"),
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "heart" : "heart-outline"}
                size={THEME.fonts.sizes.xl}
                color={THEME.colors.icon}
              />
            ),
          }}
        />
        <Tabs.Screen
          name={Screen.PROFILE}
          options={{
            title: t("profile.title"),
            tabBarIcon: ({ color, focused }) => (
              <FontAwesome5
                name={focused ? "user-alt" : "user"}
                size={THEME.fonts.sizes.mini + THEME.fonts.sizes.xs}
                color={color}
              />
            ),
          }}
        />
      </Tabs>

      <FloatingPlayer />
    </>
  );
}
