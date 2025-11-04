/**
 * PlayerControls Component
 *
 * A reusable component for music player controls that handles various playback
 * actions like play, pause, seek, and skip. Features animated press feedback
 * and supports multiple icon libraries.
 *
 * Features:
 * - Play/Pause toggle
 * - Next/Previous track navigation
 * - Forward/Backward seeking (10 seconds)
 * - Animated press feedback
 * - Support for multiple icon libraries
 * - Configurable appearance (size, color, background)
 *
 * @example
 * ```tsx
 * <PlayerControls
 *   type={ControlType.PLAY}
 *   size={24}
 *   color="#ffffff"
 *   highlightBackground
 * />
 * ```
 */

import React, { useRef } from "react";
import { Animated, Easing, TouchableWithoutFeedback } from "react-native";
import { THEME } from "src/constants/theme";
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";
import { PlayerControlProps } from "./type";
import { styles } from "./styles";
import { defaultStyles } from "src/styles";
import { ControlType } from "src/constants/enums";
import { useMusicPlayer } from "src/hooks/useMusicPlayer";

/**
 * Supported icon libraries for the player controls.
 * Each control can specify which icon library to use via this type.
 */
export type IconType =
  | "zocial"
  | "octicon"
  | "material"
  | "material-community"
  | "ionicon"
  | "foundation"
  | "evilicon"
  | "entypo"
  | "font-awesome"
  | "font-awesome5"
  | "font-awesome6"
  | "simple-line-icon"
  | "feather"
  | "antdesign"
  | "fontisto";

/**
 * Maps IconType to the corresponding icon component from @expo/vector-icons.
 * Defaults to Ionicons if no match or if type is 'ionicon'.
 *
 * @param type - The icon library identifier
 * @returns The corresponding icon component
 */
const getIconType = (type: IconType) => {
  switch (type) {
    case "zocial":
      return Zocial;
    case "octicon":
      return Octicons;
    case "material":
      return MaterialIcons;
    case "material-community":
      return MaterialCommunityIcons;
    case "foundation":
      return Foundation;
    case "evilicon":
      return EvilIcons;
    case "entypo":
      return Entypo;
    case "font-awesome":
      return FontAwesome;
    case "font-awesome5":
      return FontAwesome5;
    case "font-awesome6":
      return FontAwesome6;
    case "fontisto":
      return Fontisto;
    case "simple-line-icon":
      return SimpleLineIcons;
    case "feather":
      return Feather;
    case "antdesign":
      return AntDesign;
    case "ionicon":
    default:
      return Ionicons;
  }
};

/**
 * PlayerControls component handles all music playback control interactions.
 * It provides animated feedback on press and manages different control types
 * (play, pause, seek, skip) with appropriate icons and behaviors.
 */
const PlayerControls: React.FC<PlayerControlProps> = (props) => {
  // Destructure props with defaults
  const {
    size = THEME.fonts.sizes.xl,
    style,
    onPress,
    type,
    color,
    highlightBackground,
    disabled,
  } = props;

  // Get playback controls and state from music player hook
  const {
    currentTrack,
    isPlaying,
    currentPosition,
    duration,
    pause,
    resume,
    seekTo,
    playNext,
    playPrevious,
  } = useMusicPlayer();

  /**
   * Toggles between play and pause states.
   * Only resumes if there's a current track loaded.
   */
  const handlePlayPause = async () => {
    if (isPlaying) {
      pause();
    } else {
      if (currentTrack) {
        resume();
      }
    }
  };

  /**
   * Calculates current playback progress as a percentage
   * @returns number between 0-100 representing progress
   */
  const getProgress = () => {
    if (!duration || duration === 0) return 0;
    return (currentPosition / duration) * 100;
  };

  /**
   * Seeks to a specific percentage of the track duration
   * @param percentage - Target position as percentage (0-100)
   */
  const handleSeek = (percentage: number) => {
    if (duration) {
      const newPosition = (percentage / 100) * duration;
      seekTo(newPosition);
    }
  };

  /**
   * Seeks forward 10 seconds, capped at track duration
   */
  const handleSeekForward = () =>
    handleSeek(Math.max(0, getProgress() + (10 / duration) * 100));

  /**
   * Seeks backward 10 seconds, capped at 0
   */
  const handleSeekBackward = () =>
    handleSeek(Math.max(0, getProgress() - (10 / duration) * 100));

  /**
   * Maps control types to their corresponding icon and handler configurations
   * @returns Object containing icon type, name, and associated press handler
   */
  const getPlayerIconDetails = (): {
    type: IconType;
    name: string;
    onPress: () => void;
  } => {
    switch (type) {
      case ControlType.PLAY_NEXT:
        return {
          type: "ionicon",
          name: "play-skip-forward",
          onPress: playNext,
        };

      case ControlType.PLAY_PREVIOUS:
        return {
          type: "ionicon",
          name: "play-skip-back",
          onPress: playPrevious,
        };

      case ControlType.PLAY:
        return { type: "ionicon", name: "play", onPress: handlePlayPause };

      case ControlType.PAUSE:
        return { type: "ionicon", name: "pause", onPress: handlePlayPause };

      case ControlType.SEEK_FORWARD:
        return {
          type: "material",
          name: "forward-10",
          onPress: handleSeekForward,
        };

      case ControlType.SEEK_BACKWARD:
        return {
          type: "material",
          name: "replay-10",
          onPress: handleSeekBackward,
        };
    }
  };

  // Get icon configuration based on control type
  const iconDetails = getPlayerIconDetails();

  // Get the appropriate icon component for the selected type
  const IconComponent = getIconType(iconDetails.type);

  // Animation value for press feedback
  const scaleAnim = useRef(new Animated.Value(1)).current;

  /**
   * Handles press-in animation
   * Scales up the button slightly for visual feedback
   * Uses different scale values for highlighted and normal backgrounds
   */
  const handlePressIn = () => {
    Animated.timing(scaleAnim, {
      toValue: highlightBackground ? 1.07 : 1.15,
      duration: 120,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  /**
   * Handles press-out animation
   * Returns the button to its original size
   */
  const handlePressOut = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 120,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  // Calculate size for highlighted background (1.8x larger than icon)
  const highlightedBackgroundSize = size * 1.8;

  return (
    <TouchableWithoutFeedback
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress ?? iconDetails.onPress} // Use custom onPress if provided, else use default handler
    >
      <Animated.View
        style={[
          // Base styles with scale animation
          { height: size, transform: [{ scale: scaleAnim }] },
          // Conditional highlight background
          highlightBackground && {
            ...styles.hightlightBackground,
            height: highlightedBackgroundSize,
            width: highlightedBackgroundSize,
            borderRadius: highlightedBackgroundSize / 2,
          },
          defaultStyles.centered,
          style, // Allow custom style overrides
        ]}
      >
        <IconComponent
          name={iconDetails.name}
          size={size}
          color={color ?? THEME.colors.text.primary}
        />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default PlayerControls;
