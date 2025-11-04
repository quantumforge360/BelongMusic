import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  titleSection: {
    flexDirection: "row",
    gap: THEME.spacing.xs,
    alignItems: "center",
  },
  playingIndicator: {
    position: "absolute",
  },
  playingLoaderKit: {
    width: THEME.imageSizes.xs,
    height: THEME.imageSizes.xs,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: THEME.spacing.sm,
    gap: THEME.spacing.sm,
  },
  infoValue: {
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: "600",
    color: THEME.colors.text.tertiary,
  },
  trackImage: {
    height: THEME.imageSizes.md + THEME.imageSizes.xs,
    width: THEME.imageSizes.md + THEME.imageSizes.xs,
    borderRadius: THEME.imageSizes.md + THEME.imageSizes.xs / 2,
  },
});
