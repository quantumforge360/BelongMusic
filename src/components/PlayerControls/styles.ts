import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  hightlightBackground: {
    marginHorizontal: THEME.spacing.xs,
    backgroundColor: THEME.colors.text.primary,
    height: THEME.spacing.xxl,
    width: THEME.spacing.xxl,
    borderRadius: THEME.borderRadius.lg,
  },
});
