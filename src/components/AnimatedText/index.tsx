import { useEffect } from "react";
import { StyleProp, TextStyle } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { THEME } from "src/constants/theme";

/**
 * Props for AnimatedText
 * - text: The text to display
 * - animationThreshold: Minimum number of characters required to enable scrolling animation
 * - style: Optional Text style or animated style
 */
export type AnimatedTextProps = {
  text: string;
  animationThreshold: number;
  style?: StyleProp<TextStyle>;
};

/**
 * AnimatedText
 *
 * Renders a single-line text element that will automatically scroll (marquee)
 * when the text length exceeds the provided `animationThreshold`.
 *
 * Notes on typing: `react-native-reanimated` returns an animated style object
 * from `useAnimatedStyle` which is not assignable directly to regular
 * `TextStyle`/`StyleProp<TextStyle>` in TypeScript. We cast the animated style
 * to `any` when composing the final `style` array to satisfy the compiler
 * while preserving runtime correctness.
 */
export const AnimatedText = ({
  text,
  animationThreshold,
  style,
}: AnimatedTextProps) => {
  const translateX = useSharedValue(0);
  const shouldAnimate = text.length >= animationThreshold;

  const textWidth = text.length * 3;

  useEffect(() => {
    if (!shouldAnimate) return;

    translateX.value = withDelay(
      1000,
      withRepeat(
        withTiming(-textWidth, {
          duration: 5000,
          easing: Easing.linear,
        }),
        -1,
        true
      )
    );

    return () => {
      cancelAnimation(translateX);
      translateX.value = 0;
    };
  }, [translateX, text, animationThreshold, shouldAnimate, textWidth]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <Animated.Text
      numberOfLines={1}
      style={[
        style,
        animatedStyle,
        shouldAnimate && {
          width: 9999, // preventing the ellipsis from appearing
          paddingLeft: THEME.spacing.md, // avoid the initial character being barely visible
        },
      ]}
    >
      {text}
    </Animated.Text>
  );
};
