import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  progressContainer: {
    width: "100%",
    justifyContent: "center",
    height: THEME.fonts.sizes.mini / 2,
  },
  progressTrack: {
    width: "100%",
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
  },
});
