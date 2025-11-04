import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  container: {
    paddingBottom: THEME.spacing.sm,
    gap: THEME.spacing.sm,
  },
  title: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: "700",
    color: THEME.colors.text.primary,
  },
  subtitle: {
    fontSize: THEME.fonts.sizes.md,
    fontWeight: "500",
    color: THEME.colors.text.secondary,
  },
});
