// Belong design tokens and theme constants

import { Dimensions } from "react-native";

export const THEME = {
  colors: {
    primary: "#7553DB", // Belong purple
    secondary: "#34CB76", // Belong green
    accent: "#FCBE25", // Belong yellow
    background: "#16192aff", //"#1a1a1a", // Dark background 1f1f27
    screenGradient: ["transparent", "#000000"],
    glass: "rgba(255, 255, 255, 0.1)",
    white: "#FFFFFF",
    favorite: "#c41b1bff",
    shadow: "#0201294D",
    icon: "#efefefff",
    maximumTrackTint: "rgba(255, 255, 255, 0.4)",
    minimumTrackTint: "rgba(255, 255, 255, 0.6)",
    text: {
      primary: "#FFFFFF",
      secondary: "rgba(255, 255, 255, 0.7)",
      tertiary: "rgba(255, 255, 255, 0.5)",
    },
    border: "rgba(255, 255, 255, 0.2)",
  },
  fonts: {
    regular: "System",
    medium: "System",
    bold: "System",
    sizes: {
      mini: 6,
      xxs: 8,
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 80,
  },
  imageSizes: {
    tiny: 8,
    mini: 12,
    xxs: 16,
    xs: 20,
    sm: 24,
    md: 32,
    lg: 48,
    xl: 64,
    xxl: 128,
    xxxl: 200,
  },
  screenPadding: 16,
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
  },

  glass: {
    blurIntensity: 20,
    gradientColors: {
      primary: ["rgba(117, 83, 219, 0.3)", "rgba(117, 83, 219, 0.1)"],
      secondary: ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"],
      card: ["rgba(255, 255, 255, 0.15)", "rgba(255, 255, 255, 0.05)"],
    },
  },
  primaryGradient: ["#2B0A5E", "#5601a5ff", "#6723c1ff"],
};
// "#1B0034",

const { width, height } = Dimensions.get("window");

export const screenWidth = width;
export const screenHeight = height;
