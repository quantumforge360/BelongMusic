import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles";
import { EmptyCardProps } from "./types";

const EmptyCard: React.FC<EmptyCardProps> = (props) => {
  const { title, subtitle, style } = props;

  return (
    (title || subtitle) && (
      <View style={[styles.card, style]}>
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    )
  );
};

export default EmptyCard;
