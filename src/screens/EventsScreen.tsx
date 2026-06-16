import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../components/AppHeader';
import {InfoCard} from '../components/InfoCard';
import {Screen} from '../components/Screen';
import {events} from '../data/events';
import {colors} from '../theme';

type EventsScreenProps = {
  onSelectEvent: (eventId: string) => void;
  savedEventIds: string[];
};

export function EventsScreen({
  onSelectEvent,
  savedEventIds,
}: EventsScreenProps): React.JSX.Element {
  return (
    <Screen>
      <AppHeader title="Events" />
      {events.map(event => {
        const saved = savedEventIds.includes(event.id);

        return (
          <TouchableOpacity
            activeOpacity={0.84}
            key={event.id}
            onPress={() => onSelectEvent(event.id)}>
            <InfoCard style={styles.eventCard}>
              <Image source={event.image} style={styles.image} resizeMode="cover" />
              <View style={styles.titleRow}>
                <Text style={styles.title} numberOfLines={2}>
                  {event.title}
                </Text>
                {saved ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Saved</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.meta}>
                {event.date} - {event.time}
              </Text>
              <Text style={styles.venue}>{event.venue}</Text>
              <Text style={styles.description}>{event.shortDescription}</Text>
            </InfoCard>
          </TouchableOpacity>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eventCard: {
    marginBottom: 14,
  },
  image: {
    borderRadius: 7,
    height: 124,
    marginBottom: 12,
    width: '100%',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  title: {
    color: colors.text,
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 22,
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 7,
  },
  venue: {
    color: colors.yellow,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 6,
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  badge: {
    backgroundColor: 'rgba(123,211,19,0.18)',
    borderRadius: 14,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  badgeText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '800',
  },
});
