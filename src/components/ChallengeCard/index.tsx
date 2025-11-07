import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { unknownTrackImageUrl } from "src/constants/images";
import { THEME } from "src/constants/theme";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LoaderKitView } from "react-native-loader-kit";
import { defaultStyles } from "src/styles";
import { styles } from "./styles";
import { ChallengeCardProps } from "./types";
import { formatDuration } from "src/helpers/music";

/**
 * ChallengeCard
 *
 * Displays a single music challenge (track) with thumbnail, title, artist,
 * duration and a visual indicator when it's the current playing track.
 *
 * Props (see `ChallengeCardProps` in `./types`):
 * - challenge: MusicChallenge object containing metadata (id, title, artist, duration, thumbnail, points, completed)
 * - onPlay: callback invoked when the card is tapped to start playback
 * - isPlaying: whether the player is currently playing (used to show loader)
 * - isCurrentTrack: whether this card represents the currently selected track
 *
 * Example:
 * ```tsx
 * <ChallengeCard
 *   challenge={challenge}
 *   onPlay={(c) => play(c)}
 *   isPlaying={isPlaying}
 *   isCurrentTrack={currentTrackId === challenge.id}
 * />
 * ```
 */
export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  onPlay,
  isPlaying = false,
  isCurrentTrack,
}) => {
  return (
    <TouchableOpacity onPress={() => onPlay(challenge)}>
      <View style={styles.header}>
        <View style={defaultStyles.centered}>
          <Image
            source={{
              uri: challenge.thumbnail || unknownTrackImageUrl,
            }} //{}
            style={styles.trackImage}
            resizeMode="cover"
          />

          {isCurrentTrack &&
            (isPlaying ? (
              <LoaderKitView
                name="LineScaleParty"
                color={THEME.colors.icon}
                style={[styles.playingIndicator, styles.playingLoaderKit]}
              />
            ) : (
              <Ionicons
                name={"play"}
                size={THEME.fonts.sizes.lg}
                color={THEME.colors.icon}
                style={styles.playingIndicator}
              />
            ))}
        </View>

        <View style={defaultStyles.titleArtistSection}>
          <View style={styles.titleSection}>
            <Text style={defaultStyles.titleText}>{challenge.title}</Text>

            {challenge.completed && (
              <MaterialIcons
                name="verified"
                color={THEME.colors.secondary}
                size={THEME.fonts.sizes.md}
              />
            )}
          </View>
          <Text style={defaultStyles.artistText}>{challenge.artist}</Text>
        </View>

        <Text style={styles.infoValue}>
          {formatDuration(challenge.duration)}
        </Text>

        <Ionicons
          name="ellipsis-vertical"
          color={THEME.colors.text.secondary}
          size={THEME.fonts.sizes.md}
        />
      </View>
    </TouchableOpacity>
  );
};
