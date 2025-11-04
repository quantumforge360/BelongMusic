import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { defaultStyles } from "src/styles";
import Header from "../Header";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScreenContainerProps } from "./types";
import { styles } from "./styles";
import { LinearGradient } from "expo-linear-gradient";
import { THEME } from "src/constants/theme";

/**
 * A container component that provides consistent layout and styling for screens
 *
 * @component
 * @description
 * ScreenContainer provides:
 * - Safe area-aware scrollable content
 * - Gradient background
 * - Header with title and optional subtitle
 * - Consistent styling and margins
 *
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render within the container
 * @param {string} props.title - The title to display in the header
 * @param {string} [props.subtitle] - Optional subtitle to display in the header
 * @param {StyleProp<ViewStyle>} [props.style] - Additional styles to apply to the container
 *
 * @example
 * ```tsx
 * <ScreenContainer
 *   title="My Screen"
 *   subtitle="Optional subtitle"
 * >
 *   <YourContent />
 * </ScreenContainer>
 * ```
 *
 * @returns {React.ReactElement} A scrollable screen container with header and gradient background
 */
const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  title,
  subtitle,
  style,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <>
      <LinearGradient
        colors={THEME.colors.screenGradient as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ ...StyleSheet.absoluteFillObject }}
      />
      <ScrollView
        style={[styles.mainStyle]}
        contentContainerStyle={[
          defaultStyles.container,
          title && defaultStyles.flex1,
          {
            marginTop: insets.top,
          },
          style,
        ]}
      >
        <Header title={title} subtitle={subtitle} />
        {children}
      </ScrollView>
    </>
  );
};

export default ScreenContainer;
