import { ReactElement } from "react";
import { StyleProp, ViewStyle } from "react-native";

export interface ScreenContainerProps {
  children: ReactElement | ReactElement[];
  title?: string;
  subtitle?: string;
  style?: StyleProp<ViewStyle>;
}
