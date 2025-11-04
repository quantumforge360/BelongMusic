import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles";
import { HeaderProps } from "./types";

/**
 * Header component that displays a title and an optional subtitle
 * @component
 * @param {object} props - The component props
 * @param {string} props.title - The main title text to display
 * @param {string} [props.subtitle] - Optional subtitle text to display below the title
 * @returns {React.ReactElement} A header component with title and optional subtitle
 */
const Header: React.FC<HeaderProps> = (props) => {
  const { title, subtitle } = props;

  return (
    (title || subtitle) && (
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    )
  );
};

export default Header;
