import type {ImageSourcePropType} from 'react-native';
import {attractionImages} from '../assets';

export type Attraction = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  shortDescription: string;
  detailedDescription: string;
  image: ImageSourcePropType;
};

export const attractions: Attraction[] = [
  {
    id: 'azure-sands-beach',
    title: 'Azure Sands Beach',
    latitude: 25.1284,
    longitude: -77.3147,
    shortDescription: 'Crystal waters and soft sands',
    detailedDescription:
      'Azure Sands Beach is one of the most popular coastal destinations near Coral entertainment hub Resort. Visitors are welcomed by turquoise waters, powdery white sand, and stunning ocean views. The beach offers excellent conditions for swimming, sunbathing, and relaxing throughout the day. Its peaceful atmosphere attracts both couples and families.\n\nBeachfront loungers and shaded cabanas are available for guests seeking additional comfort. Local vendors offer refreshing beverages and light snacks throughout the area. Early mornings are especially beautiful for quiet walks along the shoreline. Sunset views create unforgettable photo opportunities for visitors.',
    image: attractionImages.azureSandsBeach,
  },
  {
    id: 'coral-heritage-museum',
    title: 'Coral Heritage Museum',
    latitude: 25.1321,
    longitude: -77.3185,
    shortDescription: 'Discover local history treasures',
    detailedDescription:
      "Coral Heritage Museum showcases the rich cultural history of the region through interactive exhibits and carefully preserved artifacts. Guests can explore fascinating displays covering maritime traditions, local communities, and historical events. Informative presentations provide insight into the area's development over time. The museum offers an engaging experience for visitors of all ages.\n\nGuided tours are available throughout the day for those seeking deeper knowledge. Special exhibitions frequently introduce new stories and discoveries. Comfortable indoor galleries make it an excellent destination regardless of weather conditions. Visitors often leave with a greater appreciation for the local heritage.",
    image: attractionImages.coralHeritageMuseum,
  },
  {
    id: 'ocean-vista-lookout',
    title: 'Ocean Vista Lookout',
    latitude: 25.1358,
    longitude: -77.3224,
    shortDescription: 'Spectacular panoramic ocean views',
    detailedDescription:
      "Ocean Vista Lookout provides breathtaking panoramic views of the coastline and surrounding islands. Elevated above the shoreline, the observation area offers a unique perspective of the region's natural beauty. Visitors can enjoy clear views stretching far across the horizon. The location is especially popular during sunrise and sunset.\n\nWell-maintained walking paths lead guests safely to several viewing platforms. Informational signs highlight notable landmarks visible from the lookout. Photography enthusiasts frequently visit to capture stunning landscapes. The peaceful setting makes it an ideal place to relax and enjoy nature.",
    image: attractionImages.oceanVistaLookout,
  },
  {
    id: 'palm-grove-botanical-park',
    title: 'Palm Grove Botanical Park',
    latitude: 25.1269,
    longitude: -77.3098,
    shortDescription: 'Tropical gardens and pathways',
    detailedDescription:
      'Palm Grove Botanical Park features an impressive collection of tropical plants, flowers, and native species. Winding pathways guide visitors through beautifully landscaped gardens filled with vibrant colors and natural beauty. The park provides a peaceful escape from busy tourist areas. Educational displays offer information about local ecosystems.\n\nComfortable seating areas allow guests to relax beneath shaded trees. Seasonal blooms ensure that every visit offers something new to discover. Birdwatchers often spot unique species throughout the gardens. The park is perfect for leisurely walks and quiet moments outdoors.',
    image: attractionImages.palmGroveBotanicalPark,
  },
  {
    id: 'harbor-market-district',
    title: 'Harbor Market District',
    latitude: 25.1296,
    longitude: -77.3261,
    shortDescription: 'Shopping dining and entertainment',
    detailedDescription:
      'Harbor Market District is a lively destination filled with boutique shops, restaurants, and entertainment venues. Visitors can browse unique products ranging from handcrafted goods to luxury fashion. The area combines local culture with modern shopping experiences. Street performers and musicians often add energy to the atmosphere.\n\nNumerous cafes and eateries offer opportunities to enjoy local and international cuisine. Evening hours bring additional excitement with live entertainment and special events. The district is popular among both tourists and residents. It provides an excellent way to experience the local lifestyle.',
    image: attractionImages.harborMarketDistrict,
  },
  {
    id: 'emerald-lagoon-nature-reserve',
    title: 'Emerald Lagoon Nature Reserve',
    latitude: 25.1413,
    longitude: -77.3207,
    shortDescription: 'Protected wildlife and scenery',
    detailedDescription:
      'Emerald Lagoon Nature Reserve protects a beautiful coastal ecosystem rich in wildlife and natural landscapes. Visitors can explore scenic trails winding through wetlands, mangroves, and observation areas. The reserve offers excellent opportunities for birdwatching and nature photography. Its tranquil environment attracts outdoor enthusiasts throughout the year.\n\nGuided eco-tours provide valuable information about conservation efforts and local species. Observation platforms offer excellent views without disturbing sensitive habitats. Educational programs are available for families and school groups. The reserve highlights the region\'s commitment to environmental preservation.',
    image: attractionImages.emeraldLagoonNatureReserve,
  },
  {
    id: 'sunset-pier-promenade',
    title: 'Sunset Pier Promenade',
    latitude: 25.1248,
    longitude: -77.3129,
    shortDescription: 'Scenic waterfront evening strolls',
    detailedDescription:
      'Sunset Pier Promenade stretches along the waterfront and offers one of the area\'s most picturesque walking experiences. Visitors enjoy beautiful ocean views, fresh sea breezes, and charming coastal scenery. The promenade becomes particularly vibrant during the evening hours. Many guests gather here to watch the sunset over the water.\n\nRestaurants and cafes line portions of the walkway, creating a welcoming atmosphere. Public art installations add character to the area. Benches provide comfortable places to relax and enjoy the surroundings. The promenade is ideal for casual walks and memorable photographs.',
    image: attractionImages.sunsetPierPromenade,
  },
  {
    id: 'sapphire-reef-aquarium',
    title: 'Sapphire Reef Aquarium',
    latitude: 25.1375,
    longitude: -77.3154,
    shortDescription: 'Explore vibrant marine life',
    detailedDescription:
      'Sapphire Reef Aquarium offers an immersive journey into the underwater world of tropical marine ecosystems. Visitors can observe colorful fish, coral formations, and fascinating aquatic creatures. Interactive exhibits provide educational experiences suitable for all ages. Large viewing tanks create the feeling of being beneath the ocean surface.\n\nSpecial feeding demonstrations take place throughout the day. Conservation programs highlight efforts to protect marine environments. Families especially enjoy the hands-on learning opportunities available throughout the facility. The aquarium combines entertainment with environmental education.',
    image: attractionImages.sapphireReefAquarium,
  },
  {
    id: 'crystal-cove-beach-park',
    title: 'Crystal Cove Beach Park',
    latitude: 25.1219,
    longitude: -77.3075,
    shortDescription: 'Relax beside turquoise waters',
    detailedDescription:
      'Crystal Cove Beach Park combines natural beauty with recreational facilities for visitors seeking a relaxing outdoor experience. The park features soft sandy beaches, shaded picnic areas, and excellent swimming conditions. Families appreciate the safe environment and spacious layout. Beautiful coastal views can be enjoyed from every corner of the park.\n\nWalking paths connect various sections of the beach and surrounding landscape. Guests can participate in outdoor activities or simply enjoy the scenery. The park remains one of the most popular gathering places near the resort. Its welcoming atmosphere appeals to visitors of all ages.',
    image: attractionImages.crystalCoveBeachPark,
  },
  {
    id: 'lighthouse-point-viewdeck',
    title: 'Lighthouse Point Viewdeck',
    latitude: 25.1446,
    longitude: -77.3289,
    shortDescription: 'Historic lighthouse scenic overlooks',
    detailedDescription:
      'Lighthouse Point Viewdeck combines historical significance with spectacular coastal scenery. The landmark lighthouse has guided ships through nearby waters for generations. Visitors can learn about maritime history while enjoying panoramic ocean views. Informative displays share stories from the region\'s seafaring past.\n\nSeveral observation areas provide excellent opportunities for photography. The elevated location offers refreshing sea breezes and expansive vistas. Visitors frequently spend time exploring both the lighthouse and surrounding grounds. The destination blends education, history, and natural beauty.',
    image: attractionImages.lighthousePointViewdeck,
  },
  {
    id: 'paradise-bay-water-gardens',
    title: 'Paradise Bay Water Gardens',
    latitude: 25.1308,
    longitude: -77.3043,
    shortDescription: 'Elegant fountains tropical landscapes',
    detailedDescription:
      'Paradise Bay Water Gardens feature beautifully designed fountains, ponds, and tropical landscaping. Visitors can stroll through carefully maintained pathways surrounded by lush vegetation. The gardens create a peaceful and visually impressive environment. Water features add soothing sounds throughout the area.\n\nSeasonal floral displays enhance the beauty of the gardens year-round. Comfortable seating areas encourage guests to slow down and enjoy the scenery. The location is especially popular among photographers and nature enthusiasts. Its tranquil atmosphere makes it a favorite nearby attraction.',
    image: attractionImages.paradiseBayWaterGardens,
  },
  {
    id: 'seaside-artisan-village',
    title: 'Seaside Artisan Village',
    latitude: 25.1274,
    longitude: -77.3218,
    shortDescription: 'Local crafts and culture',
    detailedDescription:
      'Seaside Artisan Village showcases the creativity and craftsmanship of local artists and makers. Visitors can browse galleries, workshops, and boutiques featuring unique handmade products. The village celebrates local culture through art, design, and community events. Its charming atmosphere encourages exploration and discovery.\n\nLive demonstrations allow guests to watch artisans at work throughout the day. Cafes and outdoor seating areas provide opportunities to relax between visits. Seasonal festivals bring additional excitement and entertainment to the village. It offers a memorable cultural experience near Coral entertainment hub Resort.',
    image: attractionImages.seasideArtisanVillage,
  },
];

export function getAttractionById(id: string): Attraction {
  return attractions.find(attraction => attraction.id === id) ?? attractions[0];
}
