import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  progressContainer: {
    marginBottom: THEME.spacing.md,
  },
  progressTrack: {
    height: THEME.fonts.sizes.mini,
    backgroundColor: THEME.colors.glass,
    borderRadius: THEME.fonts.sizes.mini / 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.fonts.sizes.mini / 2,
  },
  handle: {
    position: "absolute",
    width: THEME.fonts.sizes.sm,
    height: THEME.fonts.sizes.sm,
    borderRadius: THEME.fonts.sizes.sm / 2,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});
