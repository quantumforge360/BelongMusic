import { StyleProp, ViewStyle } from "react-native";
import { IconType } from ".";
import { ControlTypeType } from "src/types/components";

export interface PlayerControlProps {
  name?: string;
  type: ControlTypeType;
  size?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  color?: string;
  highlightBackground?: boolean;
  disabled?: boolean;
}
