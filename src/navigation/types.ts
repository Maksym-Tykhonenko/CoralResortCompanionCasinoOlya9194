export type TabKey = 'home' | 'events' | 'cafe' | 'attractions' | 'tools';

export type AppRoute =
  | {name: 'tab'; tab: TabKey}
  | {name: 'hotelDetail'}
  | {name: 'amenityDetail'; amenityId: string}
  | {name: 'eventDetail'; eventId: string}
  | {name: 'attractionDetail'; attractionId: string}
  | {name: 'map'; attractionId?: string};

export function getRouteTab(route: AppRoute): TabKey {
  if (route.name === 'hotelDetail' || route.name === 'amenityDetail') {
    return 'home';
  }

  if (route.name === 'eventDetail') {
    return 'events';
  }

  if (route.name === 'attractionDetail' || route.name === 'map') {
    return 'attractions';
  }

  return route.tab;
}
