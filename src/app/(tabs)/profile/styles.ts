import { StyleSheet } from "react-native";
import { THEME } from "src/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 0,
    paddingBottom: THEME.spacing.xxxl * 2,
    gap: THEME.spacing.lg,
  },
  statsCard: {
    marginBottom: THEME.spacing.md,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  stateImage: {
    height: THEME.fonts.sizes.xl,
    width: THEME.fonts.sizes.xl,
    marginBottom: THEME.spacing.md,
  },
  successImage: {
    height: THEME.fonts.sizes.xl,
    width: THEME.fonts.sizes.xxl,
  },
  statValue: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
    textAlign: "center",
    marginBottom: THEME.spacing.xs,
  },
  statLabel: {
    width: "100%",
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: "500",
    color: THEME.colors.text.secondary,
    flex: 1,
  },
  sectionTitle: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.md,
  },
  challengeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: THEME.spacing.sm,
  },
  challengeThumbnailImage: {
    height: THEME.imageSizes.md,
    width: THEME.imageSizes.md,
    borderRadius: THEME.imageSizes.md / 2,
  },
  challengeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: THEME.spacing.xs,
    gap: THEME.spacing.sm,
    flex: 1,
  },
  challengeTitle: {
    fontSize: THEME.fonts.sizes.sm,
    fontWeight: "500",
    color: THEME.colors.text.primary,
  },
  progressText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.secondary,
    textAlign: "right",
  },
  achievement: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: THEME.spacing.sm,
  },
  achievementIcon: {
    fontSize: THEME.fonts.sizes.xl,
    marginRight: THEME.spacing.md,
  },
  achievementText: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.primary,
  },
  noAchievements: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
    textAlign: "center",
    fontStyle: "italic",
  },
});
