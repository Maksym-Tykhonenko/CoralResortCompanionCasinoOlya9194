import React from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {appImages} from '../assets';
import {colors, platformBottomInset} from '../theme';

export function SplashScreen(): React.JSX.Element {
  const {width} = useWindowDimensions();
  const logoSize = Math.min(210, width * 0.52);

  return (
    <ImageBackground source={appImages.splashBackground} style={styles.root} resizeMode="cover">
      <View style={styles.center}>
        <Image
          source={appImages.logo}
          resizeMode="cover"
          style={[styles.logo, {width: logoSize, height: logoSize}]}
        />
        <View style={styles.copyPanel}>
          <Text style={styles.title}>Coral Resort{'\n'} Casino Companion</Text>
          <Text style={styles.subtitle}>Your Digital Resort Assistant</Text>
        </View>
      </View>
      <ActivityIndicator color={colors.text} size="small" style={styles.loader} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -60,
  },
  logo: {
    borderRadius: 14,
    marginBottom: 28,
    shadowColor: '#70a7ff',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  copyPanel: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.38)',
    paddingHorizontal: 22,
    paddingVertical: 14,
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 34,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.text,
    fontSize: 16,
    letterSpacing: 0,
    marginTop: 20,
    textAlign: 'center',
  },
  loader: {
    bottom: platformBottomInset + 70,
    left: 0,
    position: 'absolute',
    right: 0,
  },
});
