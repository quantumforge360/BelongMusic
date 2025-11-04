import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const defaultStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: THEME.spacing.md,
    gap: THEME.spacing.md,
    backgroundColor: THEME.colors.background,
  },
  titleArtistSection: {
    flex: 1,
    marginRight: THEME.spacing.sm,
    gap: THEME.spacing.xs,
  },
  titleText: {
    fontSize: THEME.fonts.sizes.md,
    fontWeight: "600",
    color: THEME.colors.text.primary,
  },
  artistText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
  },
  flex0: {
    flex: 0,
  },
  flex1: {
    flex: 1,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
});
