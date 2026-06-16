import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {PrimaryButton} from '../components/PrimaryButton';
import {Screen} from '../components/Screen';
import {getEventById} from '../data/events';
import {colors} from '../theme';

type EventDetailScreenProps = {
  eventId: string;
  onBack: () => void;
  onToggleAttend: (eventId: string) => void;
  savedEventIds: string[];
};

export function EventDetailScreen({
  eventId,
  onBack,
  onToggleAttend,
  savedEventIds,
}: EventDetailScreenProps): React.JSX.Element {
  const event = getEventById(eventId);
  const saved = savedEventIds.includes(eventId);

  return (
    <Screen>
      <AppHeader title={event.title} onBack={onBack} />
      <Image source={event.image} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.meta}>
        {event.date} - {event.time}
      </Text>
      <Text style={styles.venue}>{event.venue}</Text>
      <Text style={styles.description}>{event.shortDescription}</Text>
      <Text style={styles.longText}>{event.detailedDescription}</Text>
      <View style={styles.buttonWrap}>
        <PrimaryButton
          title={saved ? 'Saved To Guide' : 'Save To Guide'}
          onPress={() => onToggleAttend(eventId)}
          style={saved ? styles.savedButton : undefined}
        />
      </View>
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
  meta: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 12,
  },
  venue: {
    color: colors.yellow,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 10,
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
  },
  longText: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 25,
    marginTop: 16,
  },
  buttonWrap: {
    marginTop: 28,
  },
  savedButton: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
});
