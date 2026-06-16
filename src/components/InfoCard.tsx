import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {colors, spacing} from '../theme';

type InfoCardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function InfoCard({children, style}: InfoCardProps): React.JSX.Element {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: spacing.radius,
    borderWidth: 1,
    padding: spacing.card,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 3,
  },
});
