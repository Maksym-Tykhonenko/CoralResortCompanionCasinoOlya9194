import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {colors, platformBottomInset, platformTopInset, spacing} from '../theme';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
};

export function Screen({
  children,
  scroll = true,
  style,
  contentStyle,
}: ScreenProps): React.JSX.Element {
  const bottomPadding = spacing.navHeight + platformBottomInset + 34;

  return (
    <SafeAreaView style={[styles.safe, style]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        {scroll ? (
          <ScrollView
            bounces={false}
            contentContainerStyle={[
              styles.content,
              {paddingTop: platformTopInset, paddingBottom: bottomPadding},
              contentStyle,
            ]}
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : (
          <View
            style={[
              styles.staticContent,
              {paddingTop: platformTopInset, paddingBottom: bottomPadding},
              contentStyle,
            ]}>
            {children}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.navy,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.screenX,
  },
  staticContent: {
    flex: 1,
    paddingHorizontal: spacing.screenX,
  },
});
