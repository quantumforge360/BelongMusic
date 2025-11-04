import { StyleSheet } from "react-native";
import { screenHeight, screenWidth, THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 99999,
    elevation: 99999,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  container: {
    backgroundColor: THEME.colors.background,
    width: screenWidth * 0.8,
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl,
    alignSelf: "center",
    position: "absolute",
    zIndex: 100000,
    bottom: screenHeight / 2.4,
  },
  innerContainer: {
    gap: THEME.spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  containerRadius: {
    borderRadius: THEME.borderRadius.md,
    overflow: "hidden",
  },
  closeIcon: {
    right: 0,
    alignSelf: "flex-end",
  },
  textContainer: {
    gap: THEME.spacing.md,
    overflow: "scroll",
    alignItems: "center",
  },
  trackImageShadow: {
    shadowColor: "#000000a5", //theme.components.modalBackground,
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
  titleText: {
    fontSize: THEME.fonts.sizes.xl,
    textAlign: "center",
  },
  descriptionText: {
    fontSize: THEME.fonts.sizes.lg,
    color: THEME.colors.text.primary,
    textAlign: "center",
  },
});
