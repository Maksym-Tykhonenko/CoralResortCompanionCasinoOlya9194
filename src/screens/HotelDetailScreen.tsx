import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {Screen} from '../components/Screen';
import {hotelGuide} from '../data/hotel';
import {colors} from '../theme';

type HotelDetailScreenProps = {
  onBack: () => void;
};

export function HotelDetailScreen({onBack}: HotelDetailScreenProps): React.JSX.Element {
  return (
    <Screen>
      <AppHeader title="Hotel Guide" onBack={onBack} />
      <Image source={hotelGuide.image} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{hotelGuide.title}</Text>
      <Text style={styles.subtitle}>{hotelGuide.subtitle}</Text>
      <Text style={styles.details}>{hotelGuide.details}</Text>
      <InfoCard style={styles.card}>
        <Text style={styles.cardTitle}>Why tourists come here</Text>
        {hotelGuide.highlights.map(item => (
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
    height: 230,
    width: '100%',
  },
  title: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 32,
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
