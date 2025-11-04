import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: THEME.glass.gradientColors.primary[0],
    marginHorizontal: THEME.screenPadding,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    gap: THEME.spacing.md,
    alignItems: "center",
    position: "absolute",
    bottom: 100,
  },
  containerRadius: {
    borderRadius: THEME.borderRadius.md,
    overflow: "hidden",
  },
  textContainer: {
    gap: THEME.spacing.xs,
    overflow: "scroll",
  },
  trackImageShadow: {
    shadowColor: THEME.colors.shadow,
    shadowOffset: { width: 2, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 1,
  },
  trackImage: {
    height: THEME.imageSizes.lg,
    width: THEME.imageSizes.lg,
    borderRadius: THEME.imageSizes.lg / 2,
  },
});
