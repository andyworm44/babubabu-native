import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { inputStyles, textStyles } from '../../styles/components';
import { theme } from '../../styles/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  multiline?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  multiline = false,
  onFocus,
  onBlur,
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const getInputStyle = () => {
    const styles: any[] = [multiline ? inputStyles.textArea : inputStyles.input];
    
    if (isFocused) {
      styles.push(inputStyles.inputFocused);
    }
    
    if (error) {
      styles.push(inputStyles.inputError);
    }
    
    if (style) {
      styles.push(style);
    }
    
    return styles;
  };

  return (
    <View style={containerStyle}>
      {label && (
        <Text style={[textStyles.body, styles.label]}>{label}</Text>
      )}
      <TextInput
        style={getInputStyle()}
        onFocus={handleFocus}
        onBlur={handleBlur}
        multiline={multiline}
        placeholderTextColor={theme.colors.text.secondary}
        {...props}
      />
      {error && (
        <Text style={[textStyles.caption, styles.errorText]}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: theme.spacing.sm,
    fontWeight: theme.typography.weights.medium,
  },
  errorText: {
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  },
});

export default Input;
