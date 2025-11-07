import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { defaultStyles } from "src/styles";
import { styles } from "./styles";
import { useMusicPlayer } from "src/hooks/useMusicPlayer";
import { selectCurrentTrack, useMusicStore } from "src/stores/musicStore";
import { router } from "expo-router";
import { unknownTrackImageUrl } from "src/constants/images";
import { BlurView } from "expo-blur";
import { AnimatedText } from "../AnimatedText";
import PlayerControls from "../PlayerControls";
import { ControlType } from "src/constants/enums";

/**
 * FloatingPlayer component displays a mini player bar at the bottom of the screen
 * showing the currently playing track with basic playback controls.
 *
 * @component
 * @description
 * This component renders a floating bar with:
 * - Track thumbnail image
 * - Animated track title
 * - Artist name
 * - Play/Pause button
 * - Next track button
 * - Blur background effect
 *
 * When pressed, it navigates to the full player modal screen.
 * The component automatically hides itself when no track is selected.
 *
 * @example
 * ```tsx
 * <FloatingPlayer />
 * ```
 *
 * @returns {React.ReactElement | null} Returns the floating player component when a track is selected, null otherwise
 */
const FloatingPlayer = () => {
  const { isPlaying } = useMusicPlayer();
  const currentTrack = useMusicStore(selectCurrentTrack);

  if (!currentTrack) {
    return null;
  }

  /**
   * Handles the press event on the floating player
   * Navigates to the full player modal screen
   * @async
   */
  const handleFloatingPlayerPress = async () => {
    try {
      router.push("/(modals)/player");
    } catch (error) {
      console.error("Failed to play challenge:", error);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleFloatingPlayerPress}>
      <View style={[styles.container, styles.containerRadius]}>
        <BlurView
          intensity={25}
          style={[StyleSheet.absoluteFillObject, styles.containerRadius]}
        />

        <View style={[styles.trackImage, styles.trackImageShadow]}>
          <Image
            source={{ uri: currentTrack.thumbnail || unknownTrackImageUrl }}
            style={styles.trackImage}
            resizeMode="cover"
          />
        </View>

        <View style={[defaultStyles.flex1, styles.textContainer]}>
          <AnimatedText
            text={currentTrack.title}
            style={defaultStyles.titleText}
            animationThreshold={25}
          />

          <Text style={defaultStyles.artistText}>{currentTrack.artist}</Text>
        </View>

        <PlayerControls
          type={isPlaying ? ControlType.PAUSE : ControlType.PLAY}
        />

        <PlayerControls type={ControlType.PLAY_NEXT} />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default FloatingPlayer;
