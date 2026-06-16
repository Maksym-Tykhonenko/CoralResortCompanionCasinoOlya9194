import type {ImageSourcePropType} from 'react-native';
import {menuImages} from '../assets';

export type MenuCategory = 'Starters' | 'Main Courses' | 'Desserts' | 'Beverages';

export type MenuItem = {
  id: string;
  category: MenuCategory;
  title: string;
  ingredients: string[];
  image: ImageSourcePropType;
};

export const menuCategories: MenuCategory[] = [
  'Starters',
  'Main Courses',
  'Desserts',
  'Beverages',
];

export const categoryProfiles: Record<MenuCategory, string> = {
  Starters: 'Light opening plates, seafood bites, crisp textures, and shareable lounge snacks.',
  'Main Courses':
    'Full dinner choices with grilled seafood, steakhouse classics, pasta, poultry, and resort-style comfort food.',
  Desserts:
    'Sweet finishes built around chocolate, berries, tropical fruit, cream, espresso, and soft textures.',
  Beverages:
    'Refreshing drinks for beach days, cafe breaks, and evening lounge visits.',
};

export const menuItems: MenuItem[] = [
  {
    id: 'coral-shrimp-cocktail',
    category: 'Starters',
    title: 'Coral Shrimp Cocktail',
    ingredients: ['Shrimp', 'cocktail sauce', 'lemon', 'lettuce', 'herbs'],
    image: menuImages.coralShrimpCocktail,
  },
  {
    id: 'tuna-tartare-deluxe',
    category: 'Starters',
    title: 'Tuna Tartare Deluxe',
    ingredients: ['Fresh tuna', 'avocado', 'cucumber', 'sesame', 'soy glaze'],
    image: menuImages.tunaTartareDeluxe,
  },
  {
    id: 'mediterranean-bruschetta',
    category: 'Starters',
    title: 'Mediterranean Bruschetta',
    ingredients: ['Toasted bread', 'tomatoes', 'basil', 'olive oil', 'parmesan'],
    image: menuImages.mediterraneanBruschetta,
  },
  {
    id: 'crispy-calamari-bites',
    category: 'Starters',
    title: 'Crispy Calamari Bites',
    ingredients: ['Calamari', 'flour coating', 'lemon aioli', 'herbs'],
    image: menuImages.crispyCalamariBites,
  },
  {
    id: 'club-signature-nachos',
    category: 'Starters',
    title: 'Club Signature Nachos',
    ingredients: ['Tortilla chips', 'cheddar cheese', 'salsa', 'jalapenos', 'sour cream'],
    image: menuImages.casinoSignatureNachos,
  },
  {
    id: 'grilled-atlantic-salmon',
    category: 'Main Courses',
    title: 'Grilled Atlantic Salmon',
    ingredients: ['Atlantic salmon', 'asparagus', 'lemon butter sauce'],
    image: menuImages.grilledAtlanticSalmon,
  },
  {
    id: 'prime-ribeye-steak',
    category: 'Main Courses',
    title: 'Prime Ribeye Steak',
    ingredients: ['Ribeye steak', 'roasted potatoes', 'pepper sauce'],
    image: menuImages.primeRibeyeSteak,
  },
  {
    id: 'lobster-cream-pasta',
    category: 'Main Courses',
    title: 'Lobster Cream Pasta',
    ingredients: ['Lobster meat', 'fettuccine', 'cream sauce', 'parmesan'],
    image: menuImages.lobsterCreamPasta,
  },
  {
    id: 'herb-roasted-chicken',
    category: 'Main Courses',
    title: 'Herb Roasted Chicken',
    ingredients: ['Chicken breast', 'herbs', 'vegetables', 'garlic sauce'],
    image: menuImages.herbRoastedChicken,
  },
  {
    id: 'club-gourmet-burger',
    category: 'Main Courses',
    title: 'Club Gourmet Burger',
    ingredients: ['Beef patty', 'brioche bun', 'cheddar', 'bacon', 'fries'],
    image: menuImages.casinoGourmetBurger,
  },
  {
    id: 'chocolate-lava-delight',
    category: 'Desserts',
    title: 'Chocolate Lava Delight',
    ingredients: ['Dark chocolate', 'butter', 'eggs', 'vanilla ice cream'],
    image: menuImages.chocolateLavaDelight,
  },
  {
    id: 'coral-berry-cheesecake',
    category: 'Desserts',
    title: 'Coral Berry Cheesecake',
    ingredients: ['Cream cheese', 'berries', 'biscuit crust'],
    image: menuImages.coralBerryCheesecake,
  },
  {
    id: 'tropical-mango-mousse',
    category: 'Desserts',
    title: 'Tropical Mango Mousse',
    ingredients: ['Mango puree', 'cream', 'coconut flakes'],
    image: menuImages.tropicalMangoMousse,
  },
  {
    id: 'vanilla-creme-brulee',
    category: 'Desserts',
    title: 'Vanilla Creme Brulee',
    ingredients: ['Cream', 'vanilla', 'egg yolks', 'caramelized sugar'],
    image: menuImages.vanillaCremeBrulee,
  },
  {
    id: 'club-gold-tiramisu',
    category: 'Desserts',
    title: 'Club Gold Tiramisu',
    ingredients: ['Mascarpone', 'espresso', 'ladyfingers', 'cocoa powder'],
    image: menuImages.casinoGoldTiramisu,
  },
  {
    id: 'coral-sunset-mocktail',
    category: 'Beverages',
    title: 'Coral Sunset Mocktail',
    ingredients: ['Orange juice', 'pineapple juice', 'grenadine'],
    image: menuImages.coralSunsetMocktail,
  },
  {
    id: 'tropical-paradise-smoothie',
    category: 'Beverages',
    title: 'Tropical Paradise Smoothie',
    ingredients: ['Mango', 'banana', 'pineapple', 'yogurt'],
    image: menuImages.tropicalParadiseSmoothie,
  },
  {
    id: 'fresh-citrus-lemonade',
    category: 'Beverages',
    title: 'Fresh Citrus Lemonade',
    ingredients: ['Lemon', 'lime', 'mint', 'sparkling water'],
    image: menuImages.freshCitrusLemonade,
  },
  {
    id: 'premium-iced-coffee',
    category: 'Beverages',
    title: 'Premium Iced Coffee',
    ingredients: ['Espresso', 'milk', 'ice', 'vanilla syrup'],
    image: menuImages.premiumIcedCoffee,
  },
  {
    id: 'signature-club-martini',
    category: 'Beverages',
    title: 'Signature Club Martini',
    ingredients: ['Vodka', 'vermouth', 'olive garnish'],
    image: menuImages.signatureCasinoMartini,
  },
];

export function getMenuItem(id: string): MenuItem | undefined {
  return menuItems.find(item => item.id === id);
}
