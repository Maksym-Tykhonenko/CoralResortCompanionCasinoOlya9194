import React, {useRef, useState} from 'react';
import {
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import {appImages} from '../assets';
import {PrimaryButton} from '../components/PrimaryButton';
import {colors, platformBottomInset, platformTopInset} from '../theme';

type OnboardingPage = {
  title: string;
  copy: string;
  image: ReturnType<typeof require>;
};

type OnboardingScreenProps = {
  onDone: () => void;
};

const pages: OnboardingPage[] = [
  {
    title: 'Welcome to Coral Resort',
    copy: 'Access resort services, dining, events and guest tools from one convenient place.',
    image: appImages.onboardingWelcome,
  },
  {
    title: 'Explore Events',
    copy: 'Discover daily activities, live entertainment and special resort experiences.',
    image: appImages.onboardingEvents,
  },
  {
    title: 'Explore Dining Styles',
    copy: 'Browse restaurant dishes, cafe drinks, desserts and lounge flavors before you visit.',
    image: appImages.onboardingCafe,
  },
  {
    title: 'Navigate Your Stay',
    copy: 'Find attractions, save useful trip notes and keep your resort plans close.',
    image: appImages.onboardingStay,
  },
];

export function OnboardingScreen({onDone}: OnboardingScreenProps): React.JSX.Element {
  const listRef = useRef<FlatList<OnboardingPage>>(null);
  const [index, setIndex] = useState(0);
  const {width} = useWindowDimensions();

  const handleContinue = () => {
    if (index === pages.length - 1) {
      onDone();
      return;
    }

    listRef.current?.scrollToIndex({index: index + 1, animated: true});
  };

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const pageIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setIndex(pageIndex);
  };

  return (
    <View style={styles.root}>
      <FlatList
        bounces={false}
        data={pages}
        horizontal
        keyExtractor={item => item.title}
        onMomentumScrollEnd={onScrollEnd}
        pagingEnabled
        ref={listRef}
        renderItem={({item}) => (
          <ImageBackground source={item.image} style={[styles.page, {width}]} resizeMode="cover">
            <View style={styles.dim} />
            <SafeAreaView style={styles.safe}>
              <View style={[styles.topBar, {paddingTop: platformTopInset}]}>
                <TouchableOpacity onPress={onDone} style={styles.skipButton}>
                  <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.bottom, {paddingBottom: platformBottomInset + 26}]}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.copy}>{item.copy}</Text>
                <View style={styles.dots}>
                  {pages.map((page, dotIndex) => (
                    <View
                      key={page.title}
                      style={[styles.dot, dotIndex === index && styles.activeDot]}
                    />
                  ))}
                </View>
                <PrimaryButton
                  title={index === pages.length - 1 ? 'Get Started' : 'Continue'}
                  onPress={handleContinue}
                  style={styles.button}
                />
              </View>
            </SafeAreaView>
          </ImageBackground>
        )}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.navy,
    flex: 1,
  },
  page: {
    flex: 1,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.26)',
  },
  safe: {
    flex: 1,
  },
  topBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 28,
  },
  skipButton: {
    padding: 10,
  },
  skipText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  bottom: {
    bottom: 0,
    left: 0,
    paddingHorizontal: 28,
    position: 'absolute',
    right: 0,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 31,
  },
  copy: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
  },
  dots: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 28,
  },
  dot: {
    backgroundColor: colors.blueSoft,
    borderRadius: 4,
    height: 6,
    marginHorizontal: 3,
    width: 6,
  },
  activeDot: {
    backgroundColor: colors.blue,
    width: 22,
  },
  button: {
    width: '100%',
  },
});
