// Profile screen - User progress and stats
import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
} from "react-native";
import { GlassCard } from "src/components/ui/glassCard";
import { useMusicStore, selectChallenges } from "src/stores/musicStore";
import {
  useUserStore,
  selectTotalPoints,
  selectCompletedChallenges,
} from "src/stores/userStore";
import { THEME } from "src/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import ScreenContainer from "src/components/ScreenContainer";
import { coinsImageUri, successImageUri } from "src/constants/images";
import TrackProgress from "src/components/TrackProgress";
import { useTranslation } from "react-i18next";
import { MusicChallenge } from "src/types";
import { defaultStyles } from "src/styles";

export default function ProfileScreen() {
  const challenges = useMusicStore(selectChallenges);
  const totalPoints = useUserStore(selectTotalPoints);
  const completedChallenges = useUserStore(selectCompletedChallenges);

  const { t } = useTranslation();

  const totalChallenges = challenges.length;
  const completionRate =
    totalChallenges > 0
      ? (completedChallenges.length / totalChallenges) * 100
      : 0;

  const renderChallenge = ({ item }: ListRenderItemInfo<MusicChallenge>) => {
    return (
      <View key={item.id}>
        <View style={styles.challengeItem}>
          <View style={styles.challengeHeader}>
            <Image
              source={item.thumbnail}
              style={styles.challengeThumbnailImage}
            />

            <View style={{ gap: 4 }}>
              <Text style={styles.challengeTitle}>{item.title}</Text>
              <Text style={styles.progressText}>
                {Math.round(item.progress * item.points) / 100} /{item.points}{" "}
                points
              </Text>
            </View>
          </View>

          <Text style={styles.progressText}>{Math.round(item.progress)}%</Text>
        </View>

        <TrackProgress progress={item.progress} hideDot height={2} />
      </View>
    );
  };

  const renderEmptyChallenges = () => {
    return (
      <Text style={styles.noAchievements}>
        {t("profile.no_completed_challenges_subtitle")}
      </Text>
    );
  };
  return (
    <ScreenContainer
      title={t("profile.title")}
      style={
        completedChallenges.length ? styles.container : defaultStyles.flex1
      }
    >
      {/* Stats Overview */}
      <View style={styles.statsCard}>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Image source={coinsImageUri} style={styles.stateImage} />
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>{t("profile.stats_label_1")}</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons
              name="verified"
              color={THEME.colors.secondary}
              size={THEME.fonts.sizes.xl}
              style={styles.stateImage}
            />
            <Text style={styles.statValue}>{completedChallenges.length}</Text>
            <Text style={styles.statLabel}>{t("profile.stats_label_2")}</Text>
          </View>
          <View style={styles.statItem}>
            <Image
              source={successImageUri}
              style={[styles.stateImage, styles.successImage]}
              resizeMode="cover"
            />
            <Text style={styles.statValue}>{Math.round(completionRate)}%</Text>
            <Text style={styles.statLabel}>{t("profile.stats_label_3")}</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <GlassCard>
        <Text style={styles.sectionTitle}>
          {t("profile.achievement_title")}
        </Text>

        {totalPoints >= 100 && (
          <View style={styles.achievement}>
            <Text style={styles.achievementIcon}>🏆</Text>
            <Text style={styles.achievementText}>
              {t("profile.achievement_first_100")}
            </Text>
          </View>
        )}

        {completedChallenges.length >= 1 && (
          <View style={styles.achievement}>
            <Text style={styles.achievementIcon}>🎵</Text>
            <Text style={styles.achievementText}>
              {t("profile.achievement_completed_challenges")}
            </Text>
          </View>
        )}

        {completionRate >= 100 && (
          <View style={styles.achievement}>
            <Text style={styles.achievementIcon}>🌟</Text>
            <Text style={styles.achievementText}>
              {t("profile.achievement_completion_rate")}
            </Text>
          </View>
        )}

        {totalPoints === 0 && completedChallenges.length === 0 && (
          <Text style={styles.noAchievements}>
            {t("profile.no_achievements_subtitle")}
          </Text>
        )}
      </GlassCard>

      {/* Challenge Progress */}
      <GlassCard>
        <Text style={styles.sectionTitle}>
          {t("profile.completed_challenges_title")}
        </Text>

        <FlatList
          data={challenges.filter((challenge) => challenge.completed)}
          renderItem={renderChallenge}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyChallenges}
        />
      </GlassCard>
    </ScreenContainer>
  );
}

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
