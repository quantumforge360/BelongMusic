import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { styles } from "./styles";
import { THEME } from "src/constants/theme";
import { TrackProgressProps } from "./types";

// TODO: Implement draggable progress functionality
// Requirements:
// 1. Add PanResponder to handle drag gestures
// 2. Enable drag only when challenge is completed
// 3. Add visual feedback during drag
// 4. Implement smooth snap-to-position on release
// 5. Add haptic feedback for better UX
// 6. Consider adding preview tooltip showing time at drag position

/**
 * TrackProgress Component
 *
 * A visual progress indicator for track playback that shows both a progress bar
 * and an optional animated dot indicator. The progress updates smoothly with
 * animations.
 *
 * Features:
 * - Smooth progress bar updates
 * - Optional animated position dot
 * - Configurable height
 * - Native animations for performance
 *
 * @example
 * ```tsx
 * <TrackProgress
 *   progress={50}
 *   hideDot={false}
 *   height={4}
 * />
 * ```
 */
const TrackProgress: React.FC<TrackProgressProps> = (props) => {
  // Destructure props with their types
  const {
    progress, // Current progress (0-100)
    hideDot, // Whether to show the position indicator dot
    height, // Optional custom height for the progress bar
  } = props;

  // Animation value for the dot position
  const widthAnim = useRef(new Animated.Value(progress)).current;

  // Store the actual width of the progress bar for dot positioning calculations
  const [barWidth, setBarWidth] = useState(0);

  /**
   * Handles smooth animation of the progress dot
   * Uses linear easing for consistent speed and native driver for performance
   */
  useEffect(() => {
    if (!hideDot) {
      Animated.timing(widthAnim, {
        toValue: progress / 100, // Convert progress percentage to decimal
        duration: 1, // Update instantly but smoothly
        easing: Easing.linear, // Use linear timing for smooth playback
        useNativeDriver: false, // Can't use native driver with layout animations
      }).start();
    }
  }, [progress, hideDot]);

  return (
    // Main container for the entire progress bar component
    <View style={styles.progressContainer}>
      {/* Track container - this is the background "rail" the dot moves along */}
      <View
        style={StyleSheet.flatten([
          styles.progressTrack,
          // Allow custom height for different visual styles
          height
            ? {
                height,
              }
            : undefined,
        ])}
        // Measure the actual width of the track for accurate dot positioning
        // This is crucial for proper animation calculations
        onLayout={(e) => {
          const width = e.nativeEvent.layout.width;
          setBarWidth(width);
        }}
      >
        {/* Filled portion of the track - only render if there's progress */}
        {progress > 0 ? (
          <View
            style={StyleSheet.flatten([
              styles.progressFill,
              // Width is set as percentage for responsive behavior
              { width: `${progress}%` },
            ])}
          />
        ) : null}
      </View>

      {/* Position indicator dot - only show if hideDot is false */}
      {hideDot ? null : (
        <Animated.View
          style={[
            styles.handle,
            {
              backgroundColor: THEME.colors.primary,
              transform: [
                {
                  // Smoothly interpolate dot position across the track width
                  // inputRange [0,1] represents progress from 0% to 100%
                  // outputRange maps this to actual pixel values
                  translateX: widthAnim.interpolate({
                    inputRange: [0, 1],
                    // Subtract dot size (THEME.fonts.sizes.sm) to prevent overflow
                    outputRange: [0, barWidth - THEME.fonts.sizes.sm],
                  }),
                },
                // Slight vertical offset to center the dot on the track
                { translateY: -3.5 },
              ],
            },
          ]}
        />
      )}
    </View>
  );
};

export default TrackProgress;
