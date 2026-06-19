import { FoodItem, FoodEvent, UploadedAsset } from './types';

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  {
    id: 'food_1',
    name: 'Shahi Kesar Mango Lassi',
    description: 'Creamy yogurt slow-churned with organic Alphonso mango pulp, flavored with green cardamom and premium Kashmiri saffron strands.',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1546173159-315804a5724a?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    category: 'Drinks',
    prepTime: '5-7 min',
    tags: ['Organic', 'Saffron Infused', 'Gluten Free']
  },
  {
    id: 'food_2',
    name: 'Artisan Dahi Puri Chaat Trio',
    description: 'Crispy semolina shells hand-stuffed with seasoned potatoes, boiled chickpeas, sweetened yogurt, raw mango salsa, and dynamic mint-tamarind elixirs.',
    price: 11.00,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    category: 'Starters',
    prepTime: '10-12 min',
    tags: ['Street Food Redesigned', 'Vegetarian']
  },
  {
    id: 'food_3',
    name: 'Organic Jackfruit Dum Biryani Bowl',
    description: 'Fragrant long-grain Basmati rice layered with tender charcoal-smoked jackfruit, caramelized onions, house rosewater, and refreshing mint raita.',
    price: 16.50,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    category: 'Thalis',
    prepTime: '15-20 min',
    tags: ['Smoked', 'Vegan Optional', 'Royal Recipe']
  },
  {
    id: 'food_4',
    name: 'Silk-Route Dal Makhani & Laccha Paratha',
    description: 'Slow-simmered black lentils cooked overnight on clay ovens with house-churned white butter, organic ginger, served with a flaky whole-wheat paratha.',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    category: 'Mains',
    prepTime: '12-15 min',
    tags: ['Slow Cooked', 'Comfort Food']
  },
  {
    id: 'food_5',
    name: 'Tandoori Truffle Malai Paneer',
    description: 'Premium organic cottage cheese cubes marinated in heavy cream, hung curd, fresh white pepper, and hints of white truffle, charred to precision.',
    price: 17.50,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    category: 'Mains',
    prepTime: '15-22 min',
    tags: ['Truffle Fragrant', 'High Protein']
  },
  {
    id: 'food_6',
    name: 'Konkan Coast Fish Curry Thali',
    description: 'Fresh local sea bass simmered in red-hot Byadgi chilies, raw tamarind pulp, and fresh coconut milk extract. Served with steamed red Matta rice.',
    price: 21.00,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    category: 'Thalis',
    prepTime: '18-25 min',
    tags: ['Spicy Coastal', 'Signature Delicacy']
  },
  {
    id: 'food_7',
    name: 'Handcrafted Masala Chai Shot',
    description: 'Single-estate Assam black tea leaves boiled with fresh ginger root, crushed green cardamom, cloves, sweet fennel, and organic dairy-free oat milk.',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    category: 'Drinks',
    prepTime: '5-8 min',
    tags: ['Single Estate', 'Vegan Cooking']
  },
  {
    id: 'food_8',
    name: 'Crispy Roasted Beetroot Tikki Duo',
    description: 'A delicate starter pairing beetroot patties, roasted poppy seeds, crispy quinoa shell coating, and a zesty mint cilantro emulsion.',
    price: 9.50,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    category: 'Starters',
    prepTime: '8-12 min',
    tags: ['Healthy Starters', 'Quinoa Rich']
  },
  {
    id: 'food_9',
    name: 'Amritsari Paneer Tikka Pods',
    description: 'Cottage cheese segments marinated in yellow mustard oil, freshly ground carom seeds, and yogurt roasted dry in our intense clay heat chambers.',
    price: 11.50,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    category: 'Starters',
    prepTime: '10-15 min',
    tags: ['Clay Oven Grilled', 'Spicy']
  }
];

export const INITIAL_EVENTS: FoodEvent[] = [
  {
    id: 'event_1',
    title: 'Flavors of Oudh: Slow-Cooking Masterclass',
    description: 'Delve into Lucknowi handi-cooking and Awadhi royal UX dynamics. Master spice-blooming ratios with native star anise, mace, and rose leaf distillates.',
    date: 'Wednesday, June 24',
    time: '6:30 PM - 9:30 PM',
    location: 'Studio Bloom Culinary Lab',
    attendeesCount: 38,
    capacity: 45,
    coverImage: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80',
    tag: 'Design & Taste',
    isRegistered: false
  },
  {
    id: 'event_2',
    title: 'The Great Indian Street Chaat Lab',
    description: 'A hands-on workshop balancing five core sensory tastes (sweet, sour, spicy, salty, umami) using authentic pan-Indian chutneys, raw mangoes, and puffed elements.',
    date: 'Saturday, June 27',
    time: '4:00 PM - 6:30 PM',
    location: 'Open Pavilion Greenhouse',
    attendeesCount: 22,
    capacity: 25,
    coverImage: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&w=800&q=80',
    tag: 'Hands-on Cooking',
    isRegistered: false
  },
  {
    id: 'event_3',
    title: 'Sitar & Spice: Ambient Sensory Dinner Pop-Up',
    description: 'An acoustic 7-course modern Indian degustation soundtracked by live classical sitar and high-fidelity spatial binaural design beats, aiding digestion and relaxation.',
    date: 'Friday, July 03',
    time: '7:30 PM - 11:00 PM',
    location: 'The Brick archway, Sector 12',
    attendeesCount: 178,
    capacity: 200,
    coverImage: 'https://images.unsplash.com/photo-1585938338392-50a59920217b?auto=format&fit=crop&w=800&q=80',
    tag: 'Social Experience',
    isRegistered: false
  }
];

export const INITIAL_ASSETS: UploadedAsset[] = [
  {
    id: 'asset_1',
    name: 'indian_fusion_degustation_menu.xlsx',
    size: '1.2 MB',
    type: 'application/vnd.ms-excel',
    progress: 100,
    status: 'completed',
    role: 'menu_spreadsheet',
    timestamp: '2026-06-18 11:24'
  },
  {
    id: 'asset_2',
    name: 'chaat_station_layout_redesign.sketch',
    size: '8.4 MB',
    type: 'application/octet-stream',
    progress: 100,
    status: 'completed',
    role: 'feedback_sketch',
    timestamp: '2026-06-18 15:45'
  }
];
