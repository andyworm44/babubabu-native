import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { buttonStyles, textStyles } from '../../styles/components';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = (): ViewStyle[] => {
    const styles: ViewStyle[] = [buttonStyles[variant]];
    
    if (size !== 'medium') {
      styles.push(buttonStyles[size]);
    }
    
    if (fullWidth) {
      styles.push(buttonStyles.fullWidth);
    }
    
    if (disabled || loading) {
      styles.push(buttonStyles.disabled);
    }
    
    if (style) {
      styles.push(style);
    }
    
    return styles;
  };

  const getTextStyle = (): TextStyle[] => {
    const styles: TextStyle[] = [];
    
    switch (variant) {
      case 'primary':
        styles.push(textStyles.primaryText);
        break;
      case 'secondary':
        styles.push(textStyles.secondaryText);
        break;
      case 'outline':
        styles.push(textStyles.outlineText);
        break;
      case 'ghost':
        styles.push(textStyles.ghostText);
        break;
    }
    
    if (textStyle) {
      styles.push(textStyle);
    }
    
    return styles;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'outline' ? '#4A90E2' : '#FFFFFF'} 
          size="small" 
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
