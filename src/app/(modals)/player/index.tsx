// Player modal - Full-screen audio player (Expo Router modal)
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Image,
  ImageBackground,
} from "react-native";
import { screenHeight, screenWidth, THEME } from "../../../constants/theme";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { coinsImageUri, unknownTrackImageUrl } from "src/constants/images";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import TrackProgress from "src/components/TrackProgress";
import { router } from "expo-router";
import { useMusicStore } from "src/stores/musicStore";
import PlayerControls from "src/components/PlayerControls";
import { ControlType } from "src/constants/enums";
import { formatTime } from "src/helpers/music";
import TrackPlayer from "react-native-track-player";
import { useMusicQueueStore } from "src/stores/musicQueueStore";
import LoaderKitView from "react-native-loader-kit";
import { useTranslation } from "react-i18next";
import { useMusicPlayer } from "src/hooks/useMusicPlayer";
import { resetPlayer } from "src/services/audioService";

const PlayerModal: React.FC = () => {
  const { currentTrack, isPlaying, currentPosition, duration, error } =
    useMusicPlayer();

  const updateFavorites = useMusicStore((state) => state.updateFavorites);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);

  const setQueueLength = useMusicQueueStore((state) => state.setQueueLength);
  const setActiveQueueId = useMusicQueueStore(
    (state) => state.setActiveQueueId
  );

  const isCurrentTrackFavorite = !!currentTrack?.isFavorite;

  const { t } = useTranslation();

  const getProgress = () => {
    if (!duration || duration === 0) return 0;
    return (currentPosition / duration) * 100;
  };

  if (error) {
    Alert.alert("Playback Error", error);
  }

  const renderHeader = () => {
    return (
      <View style={styles.headerSection}>
        {currentTrack && (
          <Ionicons
            name={isCurrentTrackFavorite ? "heart" : "heart-outline"}
            size={THEME.fonts.sizes.xl}
            color={
              isCurrentTrackFavorite ? THEME.colors.white : THEME.colors.icon
            }
            onPress={handleFavoritesPress}
          />
        )}
        <Ionicons
          name="close"
          color={THEME.colors.icon}
          size={THEME.fonts.sizes.xl}
          onPress={handleClosePress}
        />
      </View>
    );
  };

  if (!currentTrack) {
    return (
      <View style={[styles.container, styles.content, styles.noTrackContainer]}>
        {renderHeader()}

        <View style={styles.noTrackCard}>
          <Text style={styles.noTrackText}>{t("player.no_track_title")}</Text>
          <Text style={styles.noTrackSubtext}>
            {t("player.no_track_subtitle")}
          </Text>
        </View>
      </View>
    );
  }

  const handleFavoritesPress = () => {
    updateFavorites(currentTrack.id);
  };

  const handleClosePress = async () => {
    await resetPlayer();
    setActiveQueueId("");
    setQueueLength(0);
    setCurrentTrack(null);

    router.canGoBack() && router.back();
  };

  return (
    <>
      <View style={[styles.container]}>
        <ImageBackground
          source={{
            uri: currentTrack.thumbnail || unknownTrackImageUrl,
          }}
          style={{
            height: screenHeight,
            width: screenWidth,
            flex: 1,
          }}
        >
          <LinearGradient
            colors={THEME.colors.screenGradient as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ ...StyleSheet.absoluteFillObject }}
          />
          <BlurView intensity={6} style={StyleSheet.absoluteFillObject} />

          <View style={styles.content}>
            {renderHeader()}
            <View>
              <View style={styles.glowContainer}>
                <View style={styles.thumbnail}>
                  <BlurView
                    intensity={30}
                    style={StyleSheet.absoluteFillObject}
                  />

                  {isPlaying ? (
                    <LoaderKitView
                      name="LineScalePulseOutRapid"
                      color={THEME.colors.icon}
                      style={[styles.playingLoaderKit]}
                    />
                  ) : (
                    <PlayerControls
                      size={THEME.fonts.sizes.xxl * 2}
                      type={ControlType.PLAY}
                      disabled
                    />
                  )}
                </View>
              </View>
            </View>

            <View style={styles.trackInfoCard}>
              {/* Track Info */}
              <View style={styles.pointsContainer}>
                <View style={styles.titleSection}>
                  <Text style={styles.trackTitle}>{currentTrack.title}</Text>
                  {currentTrack.completed && (
                    <MaterialIcons
                      name="verified"
                      color={THEME.colors.secondary}
                      size={THEME.fonts.sizes.xl}
                    />
                  )}
                </View>
                <Text style={styles.trackArtist}>{currentTrack.artist}</Text>
              </View>

              {/* Challenge Progress */}
              <View>
                <View style={styles.challengeCard}>
                  {currentTrack.points ? (
                    <View style={styles.challengeInfo}>
                      <Text style={styles.challengeProgress}>
                        +{currentTrack.points}
                      </Text>
                      <Image source={coinsImageUri} style={styles.coinsImage} />
                    </View>
                  ) : null}
                </View>
              </View>
            </View>

            <View style={styles.controlsSection}>
              <View style={styles.controlsCard}>
                <View style={styles.progressTimeSection}>
                  <TrackProgress progress={getProgress()} />
                  {/* Time Display */}
                  <View style={styles.timeContainer}>
                    <Text style={styles.timeText}>
                      {formatTime(currentPosition)}
                    </Text>
                    <Text style={styles.timeText}>{formatTime(duration)}</Text>
                  </View>
                </View>

                {/* Player Controls */}
                <View style={styles.controlsRow}>
                  <PlayerControls
                    type={ControlType.PLAY_PREVIOUS}
                    size={THEME.fonts.sizes.xxl}
                  />

                  <PlayerControls
                    type={ControlType.SEEK_BACKWARD}
                    size={THEME.fonts.sizes.xxxl}
                  />

                  <PlayerControls
                    type={isPlaying ? ControlType.PAUSE : ControlType.PLAY}
                    size={THEME.fonts.sizes.xxl}
                    color={THEME.colors.primary}
                    highlightBackground
                  />

                  <PlayerControls
                    type={ControlType.SEEK_FORWARD}
                    size={THEME.fonts.sizes.xxxl}
                  />

                  <PlayerControls
                    type={ControlType.PLAY_NEXT}
                    size={THEME.fonts.sizes.xxl}
                  />
                </View>

                {error && <Text style={styles.errorText}>{error}</Text>}
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </>
  );
};

const thumbnailHeight = screenWidth * 0.65;
const thumbnailWidth = screenWidth * 0.85;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    gap: THEME.spacing.sm,
  },
  glowContainer: {
    shadowColor: THEME.colors.shadow,
    shadowOffset: { width: 6, height: 4 },
    shadowOpacity: 10,
    shadowRadius: 6,
    elevation: 1,
    alignItems: "center",
  },
  content: {
    gap: THEME.spacing.xxl,
    justifyContent: "space-between",
    paddingBottom: THEME.spacing.xxl,
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
  },
  noTrackContainer: {
    justifyContent: "flex-start",
  },
  noTrackCard: {
    flex: 0.8,
    margin: THEME.spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  noTrackText: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.sm,
  },
  noTrackSubtext: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.secondary,
    textAlign: "center",
  },
  headerSection: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: THEME.spacing.lg,
  },
  trackInfoCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleSection: {
    flexDirection: "row",
    gap: THEME.spacing.xs,
    alignItems: "center",
  },
  trackTitle: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
  },
  trackArtist: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.secondary,
  },
  trackDescription: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
    marginBottom: THEME.spacing.lg,
  },
  pointsContainer: {
    justifyContent: "center",
    gap: THEME.spacing.xs,
  },
  pointsLabel: {
    fontSize: THEME.fonts.sizes.sm,
  },
  pointsValue: {
    fontSize: THEME.fonts.sizes.xl,
    fontWeight: "bold",
  },
  progressLabel: {
    fontSize: THEME.fonts.sizes.md,
    fontWeight: "600",
    color: THEME.colors.text.primary,
    textAlign: "center",
    marginBottom: THEME.spacing.md,
  },
  progressTrack: {
    marginBottom: THEME.spacing.md,
  },
  progressBackground: {
    height: THEME.spacing.xs,
    backgroundColor: THEME.colors.glass,
    borderRadius: THEME.borderRadius.xs,
    overflow: "hidden",
  },
  progressTimeSection: {
    gap: THEME.spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: THEME.colors.text.primary,
    borderRadius: 4,
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.secondary,
  },
  progressPercentage: {
    fontSize: THEME.fonts.sizes.xxl,
    fontWeight: "bold",
    color: THEME.colors.primary,
    textAlign: "center",
  },
  controlsSection: {
    width: "100%",
  },
  controlsCard: {
    gap: THEME.spacing.xl,
    paddingVertical: THEME.spacing.md,
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  controlButton: {
    flex: 0.25,
    marginHorizontal: THEME.spacing.xs,
  },
  mainControlButton: {
    marginHorizontal: THEME.spacing.xs,
    backgroundColor: THEME.colors.text.primary,
    height: THEME.spacing.xxl,
    width: THEME.spacing.xxl,
    borderRadius: THEME.borderRadius.lg,
  },
  errorText: {
    color: "#FF6B6B",
    fontSize: THEME.fonts.sizes.sm,
    textAlign: "center",
    marginTop: THEME.spacing.md,
  },
  challengeCard: {
    // Card styling handled by GlassCard
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 10,
    justifyContent: "center",
  },

  challengeInfo: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: THEME.spacing.xs,
  },
  challengeStatus: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: "bold",
    marginBottom: THEME.spacing.xs,
    color: THEME.colors.text.primary,
  },
  challengeProgress: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: "700",
    color: THEME.colors.text.primary,
  },
  playingLoaderKit: {
    width: THEME.imageSizes.xl,
    height: THEME.imageSizes.xl,
  },
  coinsImage: {
    height: THEME.imageSizes.md,
    width: THEME.imageSizes.md,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  thumbnail: {
    height: thumbnailHeight,
    width: thumbnailWidth,
    borderRadius: THEME.borderRadius.lg,
    borderCurve: "continuous",
    backgroundColor: THEME.colors.glass,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  completedReward: {
    height: THEME.fonts.sizes.xxl,
    width: THEME.fonts.sizes.xxl,
  },
});

export default PlayerModal;
