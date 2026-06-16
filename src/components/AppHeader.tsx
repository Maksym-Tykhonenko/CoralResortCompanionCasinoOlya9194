import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors, spacing} from '../theme';

type AppHeaderProps = {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
};

export function AppHeader({title, onBack, right}: AppHeaderProps): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      <View style={styles.titleRow}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backButton} activeOpacity={0.78}>
            <Text style={styles.backText}>{'<'}</Text>
          </TouchableOpacity>
        ) : null}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.right}>{right}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderBottomColor: 'rgba(255,255,255,0.12)',
    borderBottomWidth: 1,
    marginBottom: 16,
    paddingBottom: 14,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 36,
  },
  backButton: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    marginLeft: -8,
    marginRight: 4,
    width: 32,
  },
  backText: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 32,
  },
  title: {
    color: colors.text,
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0,
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: spacing.card,
  },
});
