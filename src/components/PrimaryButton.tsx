import React from 'react';
import {StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import {colors} from '../theme';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  outline?: boolean;
  style?: ViewStyle;
};

export function PrimaryButton({
  title,
  onPress,
  disabled,
  outline,
  style,
}: PrimaryButtonProps): React.JSX.Element {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        outline && styles.outline,
        disabled && styles.disabled,
        style,
      ]}>
      <Text style={[styles.text, outline && styles.outlineText]} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: colors.blue,
    borderRadius: 9,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 16,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.red,
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.7,
  },
  text: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0,
  },
  outlineText: {
    color: colors.red,
  },
});
