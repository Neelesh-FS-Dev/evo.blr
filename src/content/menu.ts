import type { Dish, MenuCategory } from '../types/content'
import { media } from './media'

/*
 * Verification rules for this file:
 * - Names and descriptions are quoted from EVO's own Instagram posts, graphics or captions
 *   (@evo.blr). Each entry records the post it came from.
 * - No prices, no dietary labels (vegan, gluten-free, allergens) and no ingredients beyond
 *   what EVO itself published. Ask EVO for the full menu before publishing more items.
 */
export const SOURCE_POSTS = {
  ramen: 'EVO Instagram, 26 Nov 2026 (ramen post and caption); 12 Jul 2026 graphic',
  curry: 'EVO Instagram, 15 Nov 2026 (curry post, "Inside the Exotic Curry" graphic)',
  paniPuri: 'EVO Instagram, 19 Nov 2026 (pani puri post and caption)',
  broccolini: 'EVO Instagram, 9 Nov 2026 (broccolini post and caption)',
  biscoff: 'EVO Instagram, 22 Nov 2026 (milk cake post and caption)',
  pizza: 'EVO Instagram, 18 Apr 2026 (Flamma Pizza graphic)',
  drinks: 'EVO Instagram drink graphics, Apr to Sep 2026',
  desserts: 'EVO Instagram dessert graphics, Apr to Sep 2026',
} as const

/** Dishes shown in the homepage explorer. Each has its own real photograph. */
export const explorerDishes: readonly Dish[] = [
  {
    id: 'ramen',
    name: 'Korean-Style Veg Ramen',
    description:
      'Slurp-worthy noodles in a rich, flavourful broth, tossed with fresh vegetables and a hint of Korean-inspired spice.',
    source: SOURCE_POSTS.ramen,
    image: media.dish.ramen,
    alt: 'Korean-style vegetarian ramen in a white bowl with chopsticks, tofu and greens in a red broth.',
  },
  {
    id: 'curry',
    name: 'Exotic Veg Curry',
    description: 'An EVO special.',
    source: SOURCE_POSTS.curry,
    image: media.dish.curry,
    alt: 'Exotic vegetable curry in a blue-rimmed bowl with a tomato-red sauce and fresh coriander.',
  },
  {
    id: 'pani-puri',
    name: 'Quinoa Masala Pani Puri',
    description:
      'Crispy puchkas filled with wholesome quinoa, layered with a medley of masalas and tangy flavours.',
    source: SOURCE_POSTS.paniPuri,
    image: media.dish.paniPuri,
    alt: 'Quinoa masala pani puri on a wooden board, crisp shells topped with pomegranate and herbs.',
  },
  {
    id: 'broccolini',
    name: 'Tandoori Broccolini',
    description: 'Tandoori char, bold harissa and a whole lot of flavour.',
    source: SOURCE_POSTS.broccolini,
    image: media.dish.broccolini,
    alt: 'Tandoori broccolini with harissa sauce and red onion rings on a blue-rimmed plate.',
  },
  {
    id: 'biscoff',
    name: 'Lotus Biscoff Milk Cake',
    description: 'Soft, milk-soaked cake, layered with creamy Biscoff goodness.',
    source: SOURCE_POSTS.biscoff,
    image: media.dish.biscoff,
    alt: 'A slice of Lotus Biscoff milk cake with a biscuit garnish and whipped cream.',
  },
]

/** Menu page content. Items with no description are names only, as EVO published them. */
export const menuCategories: readonly MenuCategory[] = [
  {
    id: 'asian',
    title: 'Asian-inspired',
    intro: 'Noodles, curries and rice dishes from EVO’s kitchen, as shown in its own posts.',
    items: [
      { name: 'Korean-Style Veg Ramen', description: explorerDishes[0].description, source: SOURCE_POSTS.ramen },
      { name: 'Exotic Veg Curry', description: 'An EVO special.', source: SOURCE_POSTS.curry },
      {
        name: 'Yakuza Blue Rice Roll',
        description: 'Crispy asparagus, fresh avocado, cucumber and creamy cheese sauce, wrapped in blue pea rice.',
        source: 'EVO Instagram, 12 Nov 2026 (rice roll post) and graphics',
      },
      { name: 'Tandoori Broccolini', description: explorerDishes[3].description, source: SOURCE_POSTS.broccolini },
      { name: 'Penne alla Rosa (Pink Sauce)', source: 'EVO Instagram pasta graphic, 2026' },
      { name: 'Flying Noodles (Burmese Khao Suey, creamy)', source: 'EVO Instagram noodle graphic, 2026' },
    ],
  },
  {
    id: 'contemporary',
    title: 'Contemporary vegetarian',
    intro: 'Street-food and comfort dishes given an EVO twist.',
    items: [
      { name: 'Quinoa Masala Pani Puri', description: explorerDishes[2].description, source: SOURCE_POSTS.paniPuri },
      {
        name: 'Rajma Chawal Arancini Ball',
        description: 'Crunchy rice balls filled with spiced rajma, a playful desi twist on arancini.',
        source: 'EVO Instagram graphic, 2026',
      },
      { name: 'Cottage Cheese Steak', source: 'EVO Instagram graphic, 2026' },
    ],
  },
  {
    id: 'pizza',
    title: 'Pizza',
    intro: 'Flame-fired, made for sharing.',
    items: [
      { name: 'Flamma Pizza', description: 'A bold take on flame-fired indulgence.', source: SOURCE_POSTS.pizza },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    intro: 'A sweet ending from the dessert list shown on EVO’s posts.',
    items: [
      { name: 'Lotus Biscoff Milk Cake', description: explorerDishes[4].description, source: SOURCE_POSTS.biscoff },
      { name: 'Baklava Cheesecake', source: SOURCE_POSTS.desserts },
      { name: 'No-Bake Salted Chocolate Tart', source: SOURCE_POSTS.desserts },
      { name: 'Ek Nariyal (Ped se Giraa)', source: SOURCE_POSTS.desserts },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    intro: 'Cocktails, mocktails and iced drinks, as named in EVO’s drink graphics.',
    items: [
      {
        name: 'Don Corleone',
        description: 'A bold blend of California grapes, cranberry and apple.',
        source: SOURCE_POSTS.drinks,
      },
      { name: 'Ruby Rush Sangria', description: 'Fruity, bold and impossible to sip slowly.', source: SOURCE_POSTS.drinks },
      { name: 'Neon Blue', description: 'Fresh and zesty.', source: SOURCE_POSTS.drinks },
      {
        name: 'Spicy Guava Merry',
        description: 'Guava juice, tabasco, chat masala, pani puri masala, black salt, lemon juice and ice cubes.',
        source: 'EVO Instagram, 12 Jul 2026 (drink graphic)',
      },
      { name: 'Sunset Pattaya', source: SOURCE_POSTS.drinks },
      { name: 'Cucumber & Lemon Ice Tea', source: SOURCE_POSTS.drinks },
      { name: 'Classic Lemon Ice Tea', source: SOURCE_POSTS.drinks },
    ],
  },
]
