/**
 * PlayerControls Component (Reanimated v2)
 *
 * A reusable component for music player controls with smooth Reanimated animations.
 * Handles playback actions (play, pause, seek, skip) and includes native press feedback.
 *
 * Features:
 * - Play/Pause toggle
 * - Next/Previous track navigation
 * - Forward/Backward seeking (10 seconds)
 * - Smooth Reanimated press feedback
 * - Configurable appearance (size, color, background)
 * - Automatic animation cleanup on unmount
 */

import React, { useEffect } from "react";
import { TouchableWithoutFeedback } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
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
 * Supported icon libraries for player controls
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
 * Maps IconType to its corresponding Expo icon component.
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
    default:
      return Ionicons;
  }
};

/**
 * PlayerControls Component
 *
 * Handles playback control actions and provides animated press feedback.
 * Built with Reanimated for native-performance animations.
 */
const PlayerControls: React.FC<PlayerControlProps> = ({
  size = THEME.fonts.sizes.xl,
  style,
  onPress,
  type,
  color,
  highlightBackground,
  disabled,
}) => {
  // Music control functions and state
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

  /** Shared value for press scale animation */
  const scale = useSharedValue(1);

  /** Play/pause toggle handler */
  const handlePlayPause = async () => {
    if (isPlaying) pause();
    else if (currentTrack) resume();
  };

  /** Calculate playback progress percentage */
  const getProgress = () => {
    if (!duration || duration === 0) return 0;
    return (currentPosition / duration) * 100;
  };

  /** Seek to a percentage of track duration */
  const handleSeek = (percentage: number) => {
    if (duration) {
      const newPosition = (percentage / 100) * duration;
      seekTo(newPosition);
    }
  };

  /** Seek forward/backward by 10s */
  const handleSeekForward = () =>
    handleSeek(Math.min(100, getProgress() + (10 / duration) * 100));
  const handleSeekBackward = () =>
    handleSeek(Math.max(0, getProgress() - (10 / duration) * 100));

  /** Map control type to icon + behavior */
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
      default:
        return { type: "ionicon", name: "play", onPress: handlePlayPause };
    }
  };

  const iconDetails = getPlayerIconDetails();
  const IconComponent = getIconType(iconDetails.type);

  /** Press animation handlers */
  const handlePressIn = () => {
    scale.value = withTiming(highlightBackground ? 1.07 : 1.15, {
      duration: 120,
      easing: Easing.out(Easing.ease),
    });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, {
      duration: 120,
      easing: Easing.in(Easing.ease),
    });
  };

  /** Cleanup: cancel any running animations on unmount */
  useEffect(() => {
    return () => {
      cancelAnimation(scale);
    };
  }, []);

  /** Animated style for press feedback */
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  /** Highlighted background sizing */
  const highlightedSize = size * 1.8;

  return (
    <TouchableWithoutFeedback
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress ?? iconDetails.onPress}
    >
      <Animated.View
        style={[
          { height: size },
          animatedStyle,
          highlightBackground && {
            ...styles.hightlightBackground,
            height: highlightedSize,
            width: highlightedSize,
            borderRadius: highlightedSize / 2,
          },
          defaultStyles.centered,
          style,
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
