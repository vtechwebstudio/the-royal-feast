/* Structured Menu, Gallery, and Restaurant Data for The Royal Feast */

export const RESTAURANT_INFO = {
  name: 'The Royal Feast',
  tagline: 'Fine Contemporary Dining & Cellar',
  heroHeadline: 'An Extraordinary Dining Experience',
  heroIntro:
    'Seasonal coastal and hearth-fired gastronomy served in an intimate candlelit dining room. Crafted with rare provenance ingredients, classical precision, and unhurried hospitality.',
  addressPlaceholder: '128 Royal Crescent, Mayfair District, Suite 4B (Placeholder Address)',
  phonePlaceholder: '+1 (555) 019-2834 (Placeholder)',
  whatsappNumberDisplay: '+1 (555) 019-2834 (Placeholder Number)',
  whatsappHref:
    'https://wa.me/15550192834?text=Hello%20The%20Royal%20Feast%2C%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation%20(Demo%20Inquiry).',
  emailPlaceholder: 'concierge@theroyalfeast.example (Placeholder)',
  hours: [
    { day: 'Tuesday – Thursday', time: '5:30 PM – 10:30 PM' },
    { day: 'Friday – Saturday', time: '5:00 PM – 11:30 PM' },
    { day: 'Sunday', time: '5:00 PM – 9:30 PM' },
    { day: 'Monday', time: 'Closed' },
  ],
  timeSlots: [
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM',
  ],
};

export const MENU_CATEGORIES = [
  'All',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];

export const MENU_ITEMS = [
  // Starters
  {
    id: 'starter-scallops',
    category: 'Starters',
    name: 'Pan-Seared Hokkaido Scallops',
    price: '$28',
    badge: "Chef's Signature",
    dietary: 'Gluten-Free',
    description:
      'Golden-seared sea scallops resting in velvety saffron velouté, sea fennel, pickled shallot petals, and a touch of edible gold leaf.',
    image: './assets/images/dish-scallops.jpg',
    fallbackImage: './assets/images/dish-lobster.jpg',
    alt: 'Three pan-seared Hokkaido sea scallops plated on dark charcoal stoneware with saffron velouté and microgreens',
  },
  {
    id: 'starter-tartare',
    category: 'Starters',
    name: 'Hand-Cut Wagyu Tartare',
    price: '$32',
    badge: 'House Classic',
    dietary: 'Contains Egg & Gluten',
    description:
      'Finely diced prime tenderloin folded with smoked shallot emulsion, cured heritage yolk, shaved Périgord truffle, and crisp brioche.',
    image: 'https://images.unsplash.com/photo-1773333155314-cbfb5f6d4dba?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/dish-wagyu.jpg',
    alt: 'Fine-dining plated starter dish served on dark ceramic ware in moody lighting',
  },
  {
    id: 'starter-hearth-tasting',
    category: 'Starters',
    name: 'Charred Heirloom Tasting Plate',
    price: '$24',
    badge: 'Seasonal',
    dietary: 'Vegetarian',
    description:
      'Wood-roasted seasonal roots, whipped aged goat curd, toasted hazelnut dukkah, wildflower honey glaze, and cold-pressed herb oil.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/dish-scallops.jpg',
    alt: 'Artfully arranged seasonal fine-dining starter plated with microgreens and reduction',
  },

  // Main Course
  {
    id: 'main-wagyu',
    category: 'Main Course',
    name: 'A5 Wagyu Tenderloin',
    price: '$78',
    badge: "Chef's Signature",
    dietary: 'Gluten-Free',
    description:
      'Char-grilled center-cut tenderloin paired with glossy aged Bordelaise reduction, velvety parsnip purée, and glazed heirloom carrots.',
    image: './assets/images/dish-wagyu.jpg',
    fallbackImage: './assets/images/dish-lamb.jpg',
    alt: 'Seared A5 Wagyu tenderloin medallion with Bordelaise sauce, parsnip purée, and heirloom carrots on dark stoneware',
  },
  {
    id: 'main-lobster',
    category: 'Main Course',
    name: 'Butter-Poached Maine Lobster',
    price: '$72',
    badge: 'Coastal Reserve',
    dietary: 'Gluten-Free',
    description:
      'Poached whole lobster tail glazed with Champagne beurre blanc, crowned with Oscietra caviar and braised baby fennel.',
    image: './assets/images/dish-lobster.jpg',
    fallbackImage: './assets/images/dish-scallops.jpg',
    alt: 'Butter-poached Maine lobster tail glazed in champagne beurre blanc with caviar and braised fennel',
  },
  {
    id: 'main-lamb',
    category: 'Main Course',
    name: 'Herb-Crusted Rack of Lamb',
    price: '$64',
    badge: 'Hearth Fired',
    dietary: 'Dairy-Free Option',
    description:
      'Pasture-raised lamb roasted over white oak with rosemary crust, smoked aubergine purée, charred black figs, and thyme jus.',
    image: './assets/images/dish-lamb.jpg',
    fallbackImage: './assets/images/dish-wagyu.jpg',
    alt: 'Sliced herb-crusted rack of lamb with smoked aubergine purée, roasted figs, and rosemary jus',
  },

  // Desserts
  {
    id: 'dessert-chocolate',
    category: 'Desserts',
    name: 'Valrhona Dark Chocolate Tart',
    price: '$22',
    badge: 'Patisserie',
    dietary: 'Vegetarian',
    description:
      'Seventy-percent Guanaja ganache set in crisp cocoa sablé, roasted Piedmont hazelnut praline, gold leaf, and espresso gelato.',
    image: 'https://images.unsplash.com/photo-1568169499940-544cfa23bcb4?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/atmosphere-lounge.jpg',
    alt: 'Rich dark chocolate dessert plated elegantly on a matte black ceramic plate',
  },
  {
    id: 'dessert-pastry',
    category: 'Desserts',
    name: 'Saffron & Vanilla Bean Mille-Feuille',
    price: '$20',
    badge: 'Seasonal',
    dietary: 'Vegetarian',
    description:
      'Caramelized puff pastry layered with Madagascar vanilla crème diplomat, cardamom-poached orchard fruit, and warm salted caramel.',
    image: 'https://images.unsplash.com/photo-1620980776848-84ac10194945?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/hero-dining.jpg',
    alt: 'Artisanal French patisserie tartlet with delicate cream and caramelized glaze',
  },

  // Beverages
  {
    id: 'drink-old-fashioned',
    category: 'Beverages',
    name: 'Smoked Reserve Old Fashioned',
    price: '$24',
    badge: 'Signature Cocktail',
    dietary: 'House Bar',
    description:
      'Small-batch bourbon stirred over hand-carved crystal ice with demerara, aromatic walnut bitters, flamed orange peel, and charred oak smoke.',
    image: 'https://images.unsplash.com/photo-1666632814910-daebf04b69b8?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/atmosphere-lounge.jpg',
    alt: 'Amber whiskey Old Fashioned cocktail in a crystal glass with ice sphere and citrus twist in a dark lounge',
  },
  {
    id: 'drink-wine',
    category: 'Beverages',
    name: 'Cellar Bordeaux Pairing (Glass)',
    price: '$30',
    badge: 'Sommelier Selection',
    dietary: 'Vegan',
    description:
      'Single-vineyard Left Bank Cabernet Sauvignon blend decanted tableside; notes of blackcurrant, cedarwood, and velvety cocoa tannins.',
    image: 'https://images.unsplash.com/photo-1775295157584-e7ca9ae4a529?auto=format&fit=crop&w=900&q=80',
    fallbackImage: './assets/images/atmosphere-lounge.jpg',
    alt: 'Deep ruby red wine being poured into a crystal stemware glass at a candlelit table',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-dining-room',
    title: 'The Grand Candlelit Dining Room',
    category: 'Atmosphere',
    caption: 'Intimate tables dressed in cream linen beneath warm amber illumination.',
    image: './assets/images/hero-dining.jpg',
    fallbackImage: './assets/images/atmosphere-lounge.jpg',
    alt: 'Main dining room of The Royal Feast with dark charcoal walls, gold accents, crystal stemware, and candlelit tables',
    wide: true,
  },
  {
    id: 'gal-scallops',
    title: 'Hokkaido Scallops & Saffron',
    category: 'Culinary Art',
    caption: 'Seared to caramel perfection and finished tableside.',
    image: './assets/images/dish-scallops.jpg',
    fallbackImage: './assets/images/dish-lobster.jpg',
    alt: 'Close-up of pan-seared Hokkaido sea scallops on black stoneware with saffron sauce',
    wide: false,
  },
  {
    id: 'gal-wagyu',
    title: 'A5 Wagyu Tenderloin',
    category: 'Hearth & Fire',
    caption: 'Rested over white oak embers with aged Bordelaise.',
    image: './assets/images/dish-wagyu.jpg',
    fallbackImage: './assets/images/dish-lamb.jpg',
    alt: 'A5 Wagyu beef tenderloin plated with parsnip purée and heirloom carrots',
    wide: false,
  },
  {
    id: 'gal-lobster',
    title: 'Butter-Poached Maine Lobster',
    category: 'Coastal Reserve',
    caption: 'Champagne beurre blanc and Oscietra caviar.',
    image: './assets/images/dish-lobster.jpg',
    fallbackImage: './assets/images/dish-scallops.jpg',
    alt: 'Butter-poached Maine lobster tail garnished with caviar on dark slate',
    wide: false,
  },
  {
    id: 'gal-lamb',
    title: 'Herb-Crusted Rack of Lamb',
    category: 'Hearth & Fire',
    caption: 'Smoked aubergine purée and caramelized figs.',
    image: './assets/images/dish-lamb.jpg',
    fallbackImage: './assets/images/dish-wagyu.jpg',
    alt: 'Herb-crusted rack of lamb sliced medium-rare on warm cream porcelain',
    wide: false,
  },
  {
    id: 'gal-lounge',
    title: 'The Velvet Salon & Wine Cellar',
    category: 'Atmosphere',
    caption: 'Over 400 old-world vintages and private tasting seating.',
    image: './assets/images/atmosphere-lounge.jpg',
    fallbackImage: './assets/images/hero-dining.jpg',
    alt: 'Intimate restaurant lounge with backlit wine cellar, velvet armchairs, and brass pendant lamps',
    wide: true,
  },
];
