// Glass design system components - Belong's signature UI
import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient, LinearGradientPoint } from "expo-linear-gradient";
import { THEME } from "../../../constants/theme";
import { styles } from "./styles";

// Glass Card Component
interface GlassCardProps {
  children: React.ReactNode;
  blurIntensity?: number;
  borderRadius?: number;
  style?: ViewStyle;
  gradientColors?: readonly string[];
  start?: LinearGradientPoint;
  end?: LinearGradientPoint;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  blurIntensity = THEME.glass.blurIntensity,
  borderRadius = THEME.borderRadius.md,
  gradientColors = THEME.glass.gradientColors.card,
  style,
  start,
  end,
}) => {
  return (
    <View
      style={StyleSheet.flatten([{ borderRadius, overflow: "hidden" }, style])}
    >
      <BlurView
        intensity={blurIntensity}
        style={{ ...StyleSheet.absoluteFillObject }}
        tint="dark"
      />

      <LinearGradient
        colors={gradientColors as [string, string]}
        start={start}
        end={end}
        style={{ ...StyleSheet.absoluteFillObject }}
      />

      <View
        style={{
          ...StyleSheet.absoluteFillObject,
          borderRadius,
          // borderWidth: 1,
          // borderColor: THEME.colors.border,
        }}
      />

      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
};
