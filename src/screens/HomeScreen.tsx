import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {InfoCard} from '../components/InfoCard';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {amenities, hotelGuide} from '../data/hotel';
import {colors} from '../theme';

type HomeScreenProps = {
  onOpenHotel: () => void;
  onOpenAmenity: (amenityId: string) => void;
};

export function HomeScreen({
  onOpenHotel,
  onOpenAmenity,
}: HomeScreenProps): React.JSX.Element {
  return (
    <Screen>
      <View style={styles.hero}>
        <Image source={hotelGuide.image} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>{hotelGuide.title}</Text>
          <Text style={styles.heroSubtitle}>{hotelGuide.subtitle}</Text>
          <PrimaryButton title="Open Details" onPress={onOpenHotel} style={styles.heroButton} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>What Tourists Can Explore</Text>
      <Text style={styles.sectionIntro}>
        A practical guide to the spaces, experiences, and nearby places worth planning into a stay.
      </Text>

      {amenities.map(amenity => (
        <TouchableOpacity
          activeOpacity={0.84}
          key={amenity.id}
          onPress={() => onOpenAmenity(amenity.id)}>
          <InfoCard style={styles.amenityCard}>
            <Image source={amenity.image} style={styles.amenityImage} resizeMode="cover" />
            <View style={styles.amenityCopy}>
              <Text style={styles.amenityTitle}>{amenity.title}</Text>
              <Text style={styles.amenitySubtitle}>{amenity.subtitle}</Text>
              <Text style={styles.openHint}>Open guide</Text>
            </View>
          </InfoCard>
        </TouchableOpacity>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
    minHeight: 390,
    overflow: 'hidden',
  },
  heroImage: {
    height: 390,
    width: '100%',
  },
  heroOverlay: {
    backgroundColor: 'rgba(3,24,72,0.78)',
    bottom: 0,
    left: 0,
    padding: 18,
    position: 'absolute',
    right: 0,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 34,
  },
  heroSubtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  heroButton: {
    marginTop: 18,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 24,
  },
  sectionIntro: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  amenityCard: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },
  amenityImage: {
    borderRadius: 8,
    height: 98,
    width: 112,
  },
  amenityCopy: {
    flex: 1,
  },
  amenityTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
  },
  amenitySubtitle: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
  },
  openHint: {
    color: colors.yellow,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 9,
  },
});
