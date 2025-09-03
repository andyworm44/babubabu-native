import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { cardStyles } from '../../styles/components';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  margin?: number;
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  padding,
  margin,
}) => {
  const customStyle: ViewStyle = {};
  
  if (padding !== undefined) {
    customStyle.padding = padding;
  }
  
  if (margin !== undefined) {
    customStyle.margin = margin;
  }

  return (
    <View style={[cardStyles.card, customStyle, style]}>
      {children}
    </View>
  );
};

export default Card;
