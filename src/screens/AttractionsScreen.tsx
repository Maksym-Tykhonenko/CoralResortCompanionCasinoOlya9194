import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {Screen} from '../components/Screen';
import {attractions} from '../data/attractions';
import {colors} from '../theme';
import {formatCoordinates} from './formatCoordinates';

type AttractionsScreenProps = {
  onSelectAttraction: (attractionId: string) => void;
};

export function AttractionsScreen({
  onSelectAttraction,
}: AttractionsScreenProps): React.JSX.Element {
  return (
    <Screen>
      <AppHeader title="Attractions" />
      {attractions.map(attraction => (
        <TouchableOpacity
          activeOpacity={0.84}
          key={attraction.id}
          onPress={() => onSelectAttraction(attraction.id)}>
          <InfoCard style={styles.card}>
            <Image source={attraction.image} style={styles.image} resizeMode="cover" />
            <Text style={styles.title}>{attraction.title}</Text>
            <Text style={styles.coords}>
              ⊙ {formatCoordinates(attraction.latitude, attraction.longitude)}
            </Text>
            <Text style={styles.copy}>{attraction.shortDescription}</Text>
          </InfoCard>
        </TouchableOpacity>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
  image: {
    borderRadius: 7,
    height: 128,
    marginBottom: 12,
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0,
  },
  coords: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },
  copy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
});
