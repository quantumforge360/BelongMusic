import React from "react";
import { Ionicons } from "@expo/vector-icons";
import TrackPlayer from "react-native-track-player";
import { TouchableOpacity } from "react-native";
import { THEME } from "src/constants/theme";
import { SkipToButtonProps } from "./types";

const SkipToButton: React.FC<SkipToButtonProps> = (props) => {
  const { iconSize = THEME.fonts.sizes.xl, style, isForward } = props;

  const handleSkipTo = () => {
    isForward ? TrackPlayer.skipToNext() : TrackPlayer.skipToPrevious;
  };
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleSkipTo}
      style={[{ height: iconSize }, style]}
    >
      <Ionicons
        name={isForward ? "play-skip-forward" : "play-skip-back"}
        size={iconSize}
        color={THEME.colors.text.primary}
      />
    </TouchableOpacity>
  );
};

export default SkipToButton;
