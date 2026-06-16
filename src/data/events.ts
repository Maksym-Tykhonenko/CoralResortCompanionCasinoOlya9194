import type {ImageSourcePropType} from 'react-native';
import {appImages, attractionImages, menuImages} from '../assets';

export type ResortEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  shortDescription: string;
  detailedDescription: string;
  image: ImageSourcePropType;
};

export const events: ResortEvent[] = [
  {
    id: 'sunset-dj-beach-party',
    title: 'Sunset DJ Beach Party',
    date: 'July 12, 2026',
    time: '7:00 PM',
    venue: 'Coral Beach Stage',
    shortDescription: 'Sunset beats by the ocean',
    detailedDescription:
      'Join us for an unforgettable evening as world-class DJs bring energetic sounds to the shoreline. Dance barefoot in the sand while enjoying breathtaking sunset views over the water. Vibrant lighting effects and premium entertainment will create an incredible party atmosphere. This event is perfect for guests looking to celebrate summer in style.\n\nEnjoy signature cocktails, beachside lounges, and exclusive drink specials throughout the night. Our entertainment team will keep the energy high with interactive performances and surprise moments. Meet fellow guests and make lasting memories under the stars. Arrive early to secure the selected spot near the stage.',
    image: appImages.onboardingWelcome,
  },
  {
    id: 'mafia-mystery-night',
    title: 'Mafia Mystery Night',
    date: 'July 14, 2026',
    time: '8:00 PM',
    venue: 'Grand Lounge Hall',
    shortDescription: 'Interactive social deduction game',
    detailedDescription:
      'Join fellow guests for an exciting evening of strategy, mystery, and entertainment during our Mafia Night experience. Players will be assigned secret roles and work together to uncover personal identities while navigating unexpected twists. The game encourages communication, teamwork, and creative thinking throughout each round. No previous experience is required, making it enjoyable for both newcomers and seasoned players.\n\nAs the story unfolds, alliances will form, suspicions will rise, and every decision may change the outcome of the game. Professional hosts will guide participants through the rules and keep the atmosphere engaging from start to finish. Guests can enjoy a lively social environment while testing their deduction skills. Whether you become a clever detective or a master of deception, an unforgettable evening awaits.',
    image: appImages.onboardingEvents,
  },
  {
    id: 'tropical-cocktail-tasting',
    title: 'Tropical Cocktail Tasting',
    date: 'July 15, 2026',
    time: '6:30 PM',
    venue: 'Ocean Breeze Lounge',
    shortDescription: 'Discover exotic cocktail flavors',
    detailedDescription:
      'Explore a curated selection of tropical cocktails crafted by our talented mixologists. Guests will learn about premium ingredients, preparation techniques, and flavor combinations. Each tasting highlights unique recipes inspired by island destinations around the world. The relaxed atmosphere makes it easy to enjoy every sip.\n\nExpert bartenders will share fascinating stories behind each signature creation. Light gourmet appetizers will accompany every tasting experience. This event is ideal for guests seeking a sophisticated yet enjoyable evening. Expand your palate while enjoying beautiful resort surroundings.',
    image: menuImages.coralSunsetMocktail,
  },
  {
    id: 'wellness-sunrise-yoga',
    title: 'Wellness Sunrise Yoga',
    date: 'July 16, 2026',
    time: '7:00 AM',
    venue: 'Serenity Garden Deck',
    shortDescription: 'Relax and recharge naturally',
    detailedDescription:
      'Start your morning with a peaceful yoga session surrounded by tropical beauty. Professional instructors will guide participants through gentle stretches and breathing exercises. The calming environment encourages relaxation and mindfulness from the very beginning of the day. All skill levels are welcome to join.\n\nThe session focuses on balance, flexibility, and mental clarity. Fresh fruit smoothies will be served after the class. Guests often describe this experience as one of the most refreshing parts of their stay. Begin your day feeling energized and completely renewed.',
    image: attractionImages.palmGroveBotanicalPark,
  },
  {
    id: 'live-jazz-dinner-evening',
    title: 'Live Jazz Dinner Evening',
    date: 'July 17, 2026',
    time: '7:30 PM',
    venue: 'Coral Signature Restaurant',
    shortDescription: 'Elegant dining with jazz',
    detailedDescription:
      'Experience an evening where fine dining meets exceptional live entertainment. Talented jazz musicians will perform classic favorites and modern interpretations throughout dinner service. The intimate setting creates the perfect atmosphere for a memorable night. Guests can enjoy premium cuisine while listening to beautiful music.\n\nOur chefs have prepared a special menu exclusively for this event. Every course is carefully designed to complement the sophisticated ambiance. Whether celebrating a special occasion or simply enjoying vacation time, this dinner promises an elevated experience. Arriving early is recommended.',
    image: appImages.onboardingCafe,
  },
  {
    id: 'family-pool-adventure-day',
    title: 'Family Pool Adventure Day',
    date: 'July 18, 2026',
    time: '11:00 AM',
    venue: 'Main Resort Pool',
    shortDescription: 'Fun activities for everyone',
    detailedDescription:
      'Bring the entire family together for a day filled with exciting poolside entertainment. Guests can participate in games, friendly competitions, and interactive challenges throughout the afternoon. Dedicated activity coordinators ensure fun experiences for both children and adults. Laughter and excitement can be found around every corner.\n\nSpecial prizes will be awarded during various contests throughout the event. Parents can relax while children enjoy supervised activities in a safe environment. Refreshments and snacks will be available poolside all day long. This event creates wonderful opportunities for family bonding and unforgettable vacation memories.',
    image: attractionImages.crystalCoveBeachPark,
  },
  {
    id: 'sports-championship-viewing-night',
    title: 'Sports Championship Viewing Night',
    date: 'July 19, 2026',
    time: '8:00 PM',
    venue: 'Coral Sports Bar',
    shortDescription: 'Watch the biggest match',
    detailedDescription:
      'Gather with fellow sports fans to watch a major championship event on giant screens. The lively atmosphere brings together guests who share a passion for competition and excitement. Multiple viewing areas ensure excellent visibility from every seat. Cheer alongside supporters from around the world.\n\nSpecial food and beverage packages will be available throughout the evening. Live commentary and pre-game analysis enhance the overall experience. The excitement continues long after the final whistle with post-match celebrations. Enjoy a thrilling night of sports entertainment.',
    image: menuImages.casinoSignatureNachos,
  },
  {
    id: 'vip-casino-royale-night',
    title: 'VIP Casino Royale Night',
    date: 'July 21, 2026',
    time: '9:00 PM',
    venue: 'VIP Diamond Lounge',
    shortDescription: 'Exclusive luxury gaming experience',
    detailedDescription:
      'Step into an evening of elegance, sophistication, and premium casino entertainment. Guests will enjoy exclusive gaming tables, luxury hospitality, and personalized service. The atmosphere is inspired by classic casino glamour with modern luxury touches. Every detail has been carefully designed to impress.\n\nComplimentary champagne and gourmet canapes will be served throughout the evening. Live performers add an extra layer of excitement and prestige. This event is reserved for guests seeking a truly elevated resort experience. Dress elegantly and prepare for an unforgettable night.',
    image: appImages.logo,
  },
  {
    id: 'beach-bonfire-celebration',
    title: 'Beach Bonfire Celebration',
    date: 'July 23, 2026',
    time: '8:30 PM',
    venue: 'South Beach Cove',
    shortDescription: 'Music and bonfire vibes',
    detailedDescription:
      'Spend a magical evening around a beachfront bonfire with fellow resort guests. Live acoustic performances create the perfect soundtrack for a relaxing night by the ocean. Comfortable seating areas invite guests to unwind and enjoy the scenery. The warm glow of the fire enhances the welcoming atmosphere.\n\nRoasted treats and specialty beverages will be available throughout the event. Guests can share stories, meet new friends, and enjoy unforgettable coastal views. The combination of music, firelight, and ocean breezes creates a truly unique experience. This celebration captures the spirit of a perfect beach vacation.',
    image: attractionImages.sunsetPierPromenade,
  },
  {
    id: 'coral-talent-showcase',
    title: 'Coral Talent Showcase',
    date: 'July 24, 2026',
    time: '7:00 PM',
    venue: 'Resort Entertainment Theater',
    shortDescription: 'Amazing performances and surprises',
    detailedDescription:
      'Enjoy a spectacular evening featuring talented performers from around the region. The showcase includes music, dance, comedy, and variety acts designed to entertain audiences of all ages. Every performance brings something unique to the stage. Guests can expect an engaging and dynamic experience.\n\nProfessional production elements enhance every moment of the show. Comfortable seating and excellent acoustics ensure a premium viewing experience. Families, couples, and groups of friends will all find something to enjoy. Prepare for an evening filled with excitement and applause.',
    image: attractionImages.coralHeritageMuseum,
  },
  {
    id: 'wine-and-gourmet-pairing-night',
    title: 'Wine and Gourmet Pairing Night',
    date: 'July 25, 2026',
    time: '6:00 PM',
    venue: 'Coral Wine Cellar',
    shortDescription: 'Refined flavors perfectly paired',
    detailedDescription:
      'Discover the art of pairing premium wines with expertly crafted gourmet dishes. Our culinary and wine specialists will guide guests through a carefully selected tasting journey. Each pairing is designed to highlight unique flavors and aromas. The experience combines education with indulgence.\n\nGuests will gain insights into wine regions, grape varieties, and pairing techniques. Elegant surroundings create a relaxed and sophisticated atmosphere. This event is ideal for food lovers and wine enthusiasts alike. Enjoy an evening dedicated to exceptional taste and hospitality.',
    image: menuImages.primeRibeyeSteak,
  },
  {
    id: 'starlight-gala-experience',
    title: 'Starlight Gala Experience',
    date: 'July 27, 2026',
    time: '8:00 PM',
    venue: 'Coral Grand Ballroom',
    shortDescription: 'Luxury entertainment under lights',
    detailedDescription:
      'Celebrate your stay with an extraordinary gala evening featuring live performances and elegant dining. The ballroom will be transformed into a glamorous venue filled with sparkling decor and sophisticated ambiance. Guests will enjoy a carefully curated entertainment program throughout the night. Every aspect of the event reflects the luxury of Coral Casino Resort.\n\nA multi-course dinner and premium beverages are included with admission. Live musicians, dancers, and special guest performers create an unforgettable atmosphere. This event serves as one of the highlights of the resort calendar. Dress to impress and enjoy an exceptional night of celebration.',
    image: appImages.splashBackground,
  },
];

export function getEventById(id: string): ResortEvent {
  return events.find(event => event.id === id) ?? events[0];
}
