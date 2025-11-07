/**
 * TrackProgress Component
 *
 * A smooth, animated progress bar for audio track playback using Reanimated v2.
 * This component visually represents playback progress and optionally displays
 * an animated dot (handle) that moves along the track as playback progresses.
 *
 * Features:
 * - Smooth native animations (via Reanimated)
 * - Responsive layout with dynamic width measurement
 * - Optional animated handle/dot for progress indication
 * - Configurable height
 *
 * @example
 * ```tsx
 * <TrackProgress
 *   progress={65}     // current progress in percentage
 *   hideDot={false}   // whether to show moving dot
 *   height={6}        // optional custom bar height
 * />
 * ```
 */

import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";
import { THEME } from "src/constants/theme";
import { TrackProgressProps } from "./types";
import { styles } from "./styles";

const TrackProgress: React.FC<TrackProgressProps> = ({
  progress, // Current playback progress (0–100)
  hideDot, // Flag to hide/show animated position dot
  height, // Optional custom height for the progress bar
}) => {
  /**
   * Shared value to hold progress (normalized from 0–1).
   * Stored on the UI thread for smoother animation and no JS lag.
   */
  const progressValue = useSharedValue(progress / 100);

  /**
   * Stores actual width of the progress track, measured at runtime.
   * Needed to calculate accurate dot translation distance.
   */
  const [barWidth, setBarWidth] = useState(0);

  /**
   * Animate progress whenever the `progress` prop changes.
   * The animation is smooth and runs natively for better performance.
   */
  useEffect(() => {
    progressValue.value = withTiming(progress / 100, {
      duration: 300, // controls transition speed
      easing: Easing.linear, // consistent playback-like motion
    });

    // Cancel running animation on unmount
    return () => {
      cancelAnimation(progressValue);
    };
  }, [progress]);

  /**
   * Animated style for the filled portion of the progress track.
   * Dynamically updates the width based on current progress.
   */
  const fillStyle = useAnimatedStyle(() => {
    return {
      width: `${progressValue.value * 100}%`,
    };
  });

  /**
   * Animated style for the dot (handle) that moves along the track.
   * Uses the measured track width to calculate exact pixel translation.
   */
  const dotStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: progressValue.value * (barWidth - THEME.spacing.md),
        },
      ],
    };
  });

  return (
    <View style={styles.progressContainer}>
      <View
        style={[styles.progressTrack, height ? { height } : undefined]}
        onLayout={(e) => {
          // Capture actual rendered width for accurate dot movement
          setBarWidth(e.nativeEvent.layout.width);
        }}
      >
        {/* Animated filled section of progress bar */}
        <Animated.View style={[styles.progressFill, fillStyle]} />
      </View>

      {/* Animated dot showing current position (hidden if hideDot=true) */}
      {!hideDot && (
        <Animated.View
          style={[
            styles.handle,
            { backgroundColor: THEME.colors.primary },
            dotStyle,
          ]}
        />
      )}
    </View>
  );
};

export default TrackProgress;
