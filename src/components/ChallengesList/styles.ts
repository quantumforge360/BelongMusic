import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  listContainer: {
    paddingTop: THEME.spacing.sm,
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xxl * 4,
    flex: 1,
  },
});
