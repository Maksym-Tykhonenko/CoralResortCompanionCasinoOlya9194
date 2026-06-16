import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {AmenityDetailScreen} from '../screens/AmenityDetailScreen';
import {AttractionDetailScreen} from '../screens/AttractionDetailScreen';
import {AttractionsScreen} from '../screens/AttractionsScreen';
import {CafeScreen} from '../screens/CafeScreen';
import {EventDetailScreen} from '../screens/EventDetailScreen';
import {EventsScreen} from '../screens/EventsScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {HotelDetailScreen} from '../screens/HotelDetailScreen';
import {MapScreen} from '../screens/MapScreen';
import {TravelToolsScreen} from '../screens/TravelToolsScreen';
import {getSavedEvents, setSavedEvents} from '../storage/appStorage';
import {colors} from '../theme';
import {BottomNav} from './BottomNav';
import type {AppRoute, TabKey} from './types';
import {getRouteTab} from './types';

export function MainNavigator(): React.JSX.Element {
  const [routes, setRoutes] = useState<AppRoute[]>([{name: 'tab', tab: 'home'}]);
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);
  const route = routes[routes.length - 1];
  const activeTab = getRouteTab(route);

  useEffect(() => {
    getSavedEvents().then(setSavedEventIds);
  }, []);

  const commitSavedEvents = (ids: string[]) => {
    setSavedEventIds(ids);
    setSavedEvents(ids).catch(() => undefined);
  };

  const toggleSavedEvent = (eventId: string) => {
    const saved = savedEventIds.includes(eventId);
    const nextIds = saved
      ? savedEventIds.filter(id => id !== eventId)
      : [...savedEventIds, eventId];

    commitSavedEvents(nextIds);
  };

  const navigateTab = (tab: TabKey) => {
    setRoutes([{name: 'tab', tab}]);
  };

  const push = (nextRoute: AppRoute) => {
    setRoutes(current => [...current, nextRoute]);
  };

  const goBack = () => {
    setRoutes(current =>
      current.length > 1 ? current.slice(0, -1) : [{name: 'tab', tab: 'home'}],
    );
  };

  const renderRoute = () => {
    if (route.name === 'hotelDetail') {
      return <HotelDetailScreen onBack={goBack} />;
    }

    if (route.name === 'amenityDetail') {
      return <AmenityDetailScreen amenityId={route.amenityId} onBack={goBack} />;
    }

    if (route.name === 'eventDetail') {
      return (
        <EventDetailScreen
          eventId={route.eventId}
          onBack={goBack}
          onToggleAttend={toggleSavedEvent}
          savedEventIds={savedEventIds}
        />
      );
    }

    if (route.name === 'attractionDetail') {
      return (
        <AttractionDetailScreen
          attractionId={route.attractionId}
          onBack={goBack}
          onShowMap={() => push({name: 'map', attractionId: route.attractionId})}
        />
      );
    }

    if (route.name === 'map') {
      return <MapScreen attractionId={route.attractionId} onBack={goBack} />;
    }

    if (route.tab === 'events') {
      return (
        <EventsScreen
          onSelectEvent={eventId => push({name: 'eventDetail', eventId})}
          savedEventIds={savedEventIds}
        />
      );
    }

    if (route.tab === 'cafe') {
      return <CafeScreen />;
    }

    if (route.tab === 'attractions') {
      return (
        <AttractionsScreen
          onSelectAttraction={attractionId =>
            push({name: 'attractionDetail', attractionId})
          }
        />
      );
    }

    if (route.tab === 'tools') {
      return <TravelToolsScreen />;
    }

    return (
      <HomeScreen
        onOpenAmenity={amenityId => push({name: 'amenityDetail', amenityId})}
        onOpenHotel={() => push({name: 'hotelDetail'})}
      />
    );
  };

  return (
    <View style={styles.root}>
      {renderRoute()}
      <BottomNav activeTab={activeTab} onChangeTab={navigateTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.navy,
    flex: 1,
  },
});
