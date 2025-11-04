import React, { useEffect, useRef } from "react";
import { StyleSheet, Text, View, TouchableWithoutFeedback } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { defaultStyles } from "src/styles";
import { styles } from "./styles";
import { BlurView } from "expo-blur";
import LottieView from "lottie-react-native";
import { THEME } from "src/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useMusicStore } from "src/stores/musicStore";

// TODO: Refactor modal logic to be shown above Player screen as well when player screen is in focus
//       Current implementation only shows the modal in the root layout
//       Need to:
//       1. Extract modal state management to a separate hook
//       2. Allow modal to be rendered globally above every screen
//       3. Handle z-index and backdrop properly when shown above Player

/**
 * ChallengeCompletionModal
 *
 * A modal component that displays a congratulatory animation and message when a
 * music challenge is completed. Features a Lottie animation, points earned display,
 * and a dismissible interface.
 *
 * Features:
 * - Blurred backdrop overlay
 * - Lottie animation that auto-stops after 3 seconds
 * - Points earned display
 * - Localized text content
 * - Dismissible via close button
 *
 * State Management:
 * - Uses musicStore for controlling visibility and points
 * - Manages animation state via useRef and useEffect
 */
const ChallengeCompletionModal = () => {
  // Get modal state and actions from the music store
  const {
    showCompletionAnimation,
    setShowCompletionAnimation,
    pointsEarned,
    setPointsEarned,
  } = useMusicStore();

  // Reference to control the Lottie animation
  const lottieRef = useRef<LottieView>(null);

  // Get translation function for i18n
  const { t } = useTranslation();

  // Handle animation lifecycle
  useEffect(() => {
    // Start playing animation when modal mounts
    lottieRef.current?.play();

    // Auto-pause animation after 3 seconds for better UX
    // This prevents the animation from being too distracting
    const timer = setTimeout(() => {
      lottieRef.current?.pause();
    }, 3000);

    // Cleanup timer on unmount to prevent memory leaks
    return () => clearTimeout(timer);
  }, []);

  /**
   * Handles the modal dismissal
   * - Hides the completion animation
   * - Resets points earned to prevent showing stale points
   */
  const handleClosePress = () => {
    setShowCompletionAnimation(false);
    setPointsEarned(0);
  };

  // Early return if modal shouldn't be shown
  if (!showCompletionAnimation) {
    return null;
  }

  return (
    <View style={styles.overlayContainer}>
      {/* Blurred backdrop for modal */}
      <BlurView intensity={10} style={StyleSheet.absoluteFillObject} />

      <View style={[styles.container, styles.containerRadius]}>
        {/* Close button */}
        <TouchableWithoutFeedback onPress={handleClosePress}>
          <View style={styles.closeIcon}>
            <Ionicons
              name="close"
              color={THEME.colors.icon}
              size={THEME.fonts.sizes.xl}
            />
          </View>
        </TouchableWithoutFeedback>

        {/* Lottie animation layer - pointerEvents none to prevent interaction */}
        <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
          <LottieView
            ref={lottieRef}
            loop={true}
            style={StyleSheet.absoluteFillObject}
            source={require("assets/jsons/congrats.json")}
          />
        </View>

        {/* Content container */}
        <View style={[styles.innerContainer, styles.containerRadius]}>
          <View style={[defaultStyles.flex1, styles.textContainer]}>
            {/* Success icon */}
            <MaterialIcons
              name="verified"
              color={THEME.colors.secondary}
              size={THEME.fonts.sizes.xxl}
            />

            {/* Congratulation message */}
            <Text style={[defaultStyles.titleText, styles.titleText]}>
              {t("player.challenge_completed_modal_title")}
            </Text>

            {/* Points earned - only shown if points exist */}
            {pointsEarned ? (
              <Text style={styles.descriptionText}>
                {t("player.challenge_completed_modal_subtitle", {
                  pointsEarned,
                })}
              </Text>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
};

export default ChallengeCompletionModal;
