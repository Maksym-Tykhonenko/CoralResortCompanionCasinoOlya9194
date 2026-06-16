import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {AppHeader} from '../components/AppHeader';
import {Screen} from '../components/Screen';
import {attractions, getAttractionById} from '../data/attractions';
import {colors} from '../theme';

type MapScreenProps = {
  attractionId?: string;
  onBack: () => void;
};

export function MapScreen({attractionId, onBack}: MapScreenProps): React.JSX.Element {
  const activeAttraction = attractionId ? getAttractionById(attractionId) : attractions[0];

  return (
    <Screen scroll={false}>
      <AppHeader title="Map" onBack={onBack} />
      <View style={styles.mapWrap}>
        <MapView
          initialRegion={{
            latitude: activeAttraction.latitude,
            longitude: activeAttraction.longitude,
            latitudeDelta: 0.035,
            longitudeDelta: 0.035,
          }}
          style={styles.map}>
          {attractions.map(attraction => (
            <Marker
              coordinate={{
                latitude: attraction.latitude,
                longitude: attraction.longitude,
              }}
              description={attraction.shortDescription}
              key={attraction.id}
              pinColor={attraction.id === attractionId ? colors.yellow : colors.blue}
              title={attraction.title}
            />
          ))}
        </MapView>
        <View style={styles.mapLabel}>
          <Text style={styles.mapTitle}>{activeAttraction.title}</Text>
          <Text style={styles.mapCopy}>{activeAttraction.shortDescription}</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    flex: 1,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  mapLabel: {
    backgroundColor: 'rgba(6,35,91,0.9)',
    borderTopColor: 'rgba(255,255,255,0.14)',
    borderTopWidth: 1,
    padding: 14,
  },
  mapTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  mapCopy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
});
