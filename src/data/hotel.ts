import type {ImageSourcePropType} from 'react-native';
import {appImages, attractionImages, menuImages} from '../assets';

export type Amenity = {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  image: ImageSourcePropType;
  highlights: string[];
};

export const hotelGuide = {
  title: 'Coral Resort Companion Casino',
  subtitle: 'Luxury beach casino resort and entertainment guide',
  image: appImages.onboardingWelcome,
  details:
    'Coral Resort Companion Casino is designed as a complete seaside escape for travelers who want casino entertainment, beach relaxation, dining, nightlife, wellness spaces, and local discovery in one destination. The resort combines oceanfront views with elegant interiors, live entertainment venues, curated lounges, and easy access to nearby attractions.\n\nVisitors can use this guide to understand what is available around the property, choose events, explore food styles, plan sightseeing, and keep useful trip notes close at hand. The experience is built for tourists, couples, families, and groups who want a polished resort stay without guessing where to go next.',
  highlights: [
    'Oceanfront resort setting with evening entertainment',
    'Casino floor, lounges, restaurants, beach areas, and gardens',
    'Nearby cultural, nature, shopping, and waterfront attractions',
    'Tourist tools for saved meeting points and personal checklist',
  ],
};

export const amenities: Amenity[] = [
  {
    id: 'casino-entertainment',
    title: 'Casino & Nightlife',
    subtitle: 'Gaming floors, VIP lounges, music nights, and themed evenings',
    details:
      'The casino side of the resort is built around evening energy: gaming areas, social lounges, hosted entertainment, and special themed nights. Tourists can explore the atmosphere, choose events that match their style, and plan a polished night out without needing a separate venue.',
    image: appImages.logo,
    highlights: [
      'Main casino floor and premium lounge areas',
      'Hosted social evenings and luxury casino nights',
      'Live music, DJ events, and late-night gathering spaces',
    ],
  },
  {
    id: 'beach-pool',
    title: 'Beach & Pool Areas',
    subtitle: 'Ocean walks, pool activities, loungers, and sunset viewpoints',
    details:
      'The beach and pool zones are useful for slow mornings, family afternoons, and sunset plans. Guests can move between oceanfront relaxation, poolside activity, and scenic walking areas around the resort coastline.',
    image: attractionImages.azureSandsBeach,
    highlights: [
      'Beach access with soft sand and clear water',
      'Poolside activities and family-friendly areas',
      'Sunset walk spots close to cafes and lounges',
    ],
  },
  {
    id: 'dining-bars',
    title: 'Dining & Bars',
    subtitle: 'Restaurant dishes, cocktails, desserts, and casual cafe options',
    details:
      'Dining at the resort covers refined dinners, beachside drinks, cafe dishes, desserts, and refreshing beverages. The dining guide is informational, showing the styles of food and ingredients travelers can expect while exploring the resort.',
    image: menuImages.grilledAtlanticSalmon,
    highlights: [
      'Seafood, steak, pasta, burgers, and lighter starters',
      'Desserts, mocktails, smoothies, coffee, and cocktails',
      'Elegant dinner settings and relaxed cafe-style options',
    ],
  },
  {
    id: 'wellness-leisure',
    title: 'Wellness & Leisure',
    subtitle: 'Yoga, gardens, quiet decks, and relaxed resort mornings',
    details:
      'Wellness options are shaped for travelers who want balance between entertainment and rest. Garden decks, sunrise sessions, tropical paths, and quiet corners help make the resort useful beyond nightlife.',
    image: attractionImages.palmGroveBotanicalPark,
    highlights: [
      'Sunrise yoga and peaceful garden areas',
      'Slow walking paths and shaded seating',
      'Fresh drinks and calm morning routines',
    ],
  },
  {
    id: 'local-discovery',
    title: 'Nearby Discovery',
    subtitle: 'Museums, markets, lookouts, beaches, and nature reserves',
    details:
      'The surrounding area adds culture, scenery, shopping, and nature to the trip. Tourists can use the attraction list and map to plan short outings from the resort without losing the casino and beach base.',
    image: attractionImages.harborMarketDistrict,
    highlights: [
      'Waterfront promenades, beaches, and lookout decks',
      'Local markets, artisan village, and heritage museum',
      'Aquarium, botanical spaces, and protected nature reserves',
    ],
  },
];

export function getAmenityById(id: string): Amenity {
  return amenities.find(amenity => amenity.id === id) ?? amenities[0];
}
