import React from 'react';
import {Image, StyleSheet, Text} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {getAttractionById} from '../data/attractions';
import {colors} from '../theme';
import {formatCoordinates} from './formatCoordinates';

type AttractionDetailScreenProps = {
  attractionId: string;
  onBack: () => void;
  onShowMap: () => void;
};

export function AttractionDetailScreen({
  attractionId,
  onBack,
  onShowMap,
}: AttractionDetailScreenProps): React.JSX.Element {
  const attraction = getAttractionById(attractionId);

  return (
    <Screen>
      <AppHeader title={attraction.title} onBack={onBack} />
      <Image source={attraction.image} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{attraction.title}</Text>
      <Text style={styles.coords}>
        ⊙ {formatCoordinates(attraction.latitude, attraction.longitude)}
      </Text>
      <Text style={styles.description}>{attraction.shortDescription}</Text>
      <Text style={styles.longText}>{attraction.detailedDescription}</Text>
      <PrimaryButton title="Show On Map" onPress={onShowMap} style={styles.button} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 8,
    height: 210,
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 29,
    marginTop: 18,
  },
  coords: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 12,
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 22,
  },
  longText: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 25,
    marginTop: 16,
  },
  button: {
    marginTop: 28,
  },
});
