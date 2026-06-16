import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {Screen} from '../components/Screen';
import {getAmenityById} from '../data/hotel';
import {colors} from '../theme';

type AmenityDetailScreenProps = {
  amenityId: string;
  onBack: () => void;
};

export function AmenityDetailScreen({
  amenityId,
  onBack,
}: AmenityDetailScreenProps): React.JSX.Element {
  const amenity = getAmenityById(amenityId);

  return (
    <Screen>
      <AppHeader title={amenity.title} onBack={onBack} />
      <Image source={amenity.image} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{amenity.title}</Text>
      <Text style={styles.subtitle}>{amenity.subtitle}</Text>
      <Text style={styles.details}>{amenity.details}</Text>
      <InfoCard style={styles.card}>
        <Text style={styles.cardTitle}>Useful to know</Text>
        {amenity.highlights.map(item => (
          <View key={item} style={styles.bulletRow}>
            <Text style={styles.bullet}>-</Text>
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}
      </InfoCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 10,
    height: 220,
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 30,
    marginTop: 18,
  },
  subtitle: {
    color: colors.yellow,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 22,
    marginTop: 10,
  },
  details: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 25,
    marginTop: 18,
  },
  card: {
    marginTop: 22,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    marginTop: 9,
  },
  bullet: {
    color: colors.yellow,
    fontSize: 16,
    marginRight: 8,
  },
  bulletText: {
    color: colors.muted,
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
});
