// Static data layer for DAPEM multi-vendor marketplace

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  imageUrl?: string;
  category: 'Food' | 'Snacks' | 'Drinks';
  stock: number;
  popular?: boolean;
};

export type Vendor = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cover: string;
  logoEmoji: string;
  cuisine: string;
  category: string;
  rating: number;
  deliveryMin: number;
  deliveryMax: number;
  priceRange: string;
  open: boolean;
  hours: string;
  location: string;
  products: Product[];
};

const n = (price: number, stock = 50) => ({ price, stock });

export const vendors: Vendor[] = [
  {
    id: 'naja-kitchen',
    name: "Naija Kitchen",
    tagline: "Authentic Nigerian Flavours",
    description: "From mama's Jollof rice to fresh Pounded yam — we bring the real taste of Nigeria straight to your door. Hot, fresh, and delivered with love.",
    cover: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 50%, #fbbf24 100%)',
    logoEmoji: '🍛',
    cuisine: 'Nigerian',
    category: 'Restaurant',
    rating: 4.9,
    deliveryMin: 25,
    deliveryMax: 40,
    priceRange: '₦₦',
    open: true,
    hours: '10:00 AM – 11:00 PM',
    location: 'Campus Plaza, Hall C',
    products: [
      { id: 'nk-1', name: 'Jollof Rice', description: 'Classic smoky party Jollof rice with rich tomato base', emoji: '🍚', category: 'Food', popular: true, ...n(1200, 45) },
      { id: 'nk-2', name: 'Fried Rice', description: 'Colourful Nigerian fried rice with mixed veggies', emoji: '🍚', category: 'Food', ...n(1300, 30) },
      { id: 'nk-3', name: 'White Rice', description: 'Soft plain white rice, great with any stew or sauce', emoji: '🍚', category: 'Food', ...n(800, 60) },
      { id: 'nk-4', name: 'Rice and Beans', description: 'The beloved Nigerian combo — rice cooked with honey beans', emoji: '🫘', category: 'Food', popular: true, ...n(1000, 40) },
      { id: 'nk-5', name: 'Mashed Beans', description: 'Smooth beans cooked down and mashed Nigerian style', emoji: '🫘', category: 'Food', ...n(900, 25) },
      { id: 'nk-6', name: 'Jollof Beans', description: 'Spiced beans cooked in tomato stew — hearty and filling', emoji: '🍲', category: 'Food', ...n(950, 20) },
      { id: 'nk-7', name: 'Jollof Spaghetti', description: 'Nigerian-style spaghetti in rich tomato sauce', emoji: '🍝', category: 'Food', popular: true, ...n(1100, 35) },
      { id: 'nk-8', name: 'White Spaghetti', description: 'Plain spaghetti, perfect with stew or sauce on the side', emoji: '🍝', category: 'Food', ...n(900, 50) },
      { id: 'nk-9', name: 'Pounded Yam & Egusi', description: 'Traditional pounded yam served with rich egusi soup', emoji: '🍲', category: 'Food', popular: true, ...n(2500, 15) },
      { id: 'nk-10', name: 'Egg Roll', description: 'Crispy pastry with soft egg filling', emoji: '🥚', category: 'Snacks', ...n(500, 80) },
      { id: 'nk-11', name: 'Hollandia Yogurt', description: 'Chilled creamy yogurt — refreshing and healthy', emoji: '🥛', category: 'Drinks', ...n(800, 100) },
      { id: 'nk-12', name: 'Moi Moi', description: 'Steamed bean pudding — protein packed & delicious', emoji: '🫘', category: 'Snacks', ...n(600, 40) },
    ],
  },
  {
    id: 'suya-den',
    name: "Suya Den",
    tagline: "Smoky. Spicy. Unforgettable.",
    description: "Campus-famous grilled meat and spicy snacks, marinated in traditional yaji spice and grilled to smoky perfection.",
    cover: 'linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #f97316 100%)',
    logoEmoji: '🍢',
    cuisine: 'Grills & BBQ',
    category: 'Food Vendor',
    rating: 4.8,
    deliveryMin: 15,
    deliveryMax: 30,
    priceRange: '₦',
    open: true,
    hours: '4:00 PM – 12:00 AM',
    location: 'Open Ground, Zone B',
    products: [
      { id: 'sd-1', name: 'Beef Suya', description: 'Thinly sliced beef marinated in yaji, char-grilled', emoji: '🥩', category: 'Food', popular: true, ...n(1500, 30) },
      { id: 'sd-2', name: 'Chicken Suya', description: 'Tender chicken strips with spicy peanut coating', emoji: '🍗', category: 'Food', popular: true, ...n(1400, 40) },
      { id: 'sd-3', name: 'Kilishi', description: 'Dried spicy beef jerky — the original Nigerian protein bar', emoji: '🥓', category: 'Snacks', ...n(1000, 50) },
      { id: 'sd-4', name: 'Chin Chin', description: 'Crunchy fried dough snacks, lightly spiced', emoji: '🍪', category: 'Snacks', ...n(600, 60) },
      { id: 'sd-5', name: 'Zobo Drink', description: 'Chilled hibiscus drink with ginger & pineapple', emoji: '🍹', category: 'Drinks', popular: true, ...n(700, 80) },
      { id: 'sd-6', name: 'Tiger Nut Juice', description: 'Creamy sweet tiger nut milk — organic & rich', emoji: '🥤', category: 'Drinks', ...n(900, 40) },
    ],
  },
  {
    id: 'buka-bites',
    name: "Buka Bites",
    tagline: "Quick bites. Big flavors.",
    description: "The most popular snack spot on campus — freshly made pastries, shawarma, and quick meals ready in minutes.",
    cover: 'linear-gradient(135deg, #78350f 0%, #d97706 50%, #fcd34d 100%)',
    logoEmoji: '🥪',
    cuisine: 'Fast Food',
    category: 'Snack Vendor',
    rating: 4.7,
    deliveryMin: 10,
    deliveryMax: 20,
    priceRange: '₦',
    open: true,
    hours: '8:00 AM – 10:00 PM',
    location: 'Student Union Building',
    products: [
      { id: 'bb-1', name: 'Shawarma (Chicken)', description: 'Grilled chicken wrap with veggies & garlic sauce', emoji: '🌯', category: 'Food', popular: true, ...n(1800, 45) },
      { id: 'bb-2', name: 'Shawarma (Beef)', description: 'Seasoned beef shawarma loaded with fresh veg', emoji: '🌯', category: 'Food', ...n(2000, 30) },
      { id: 'bb-3', name: 'Meat Pie', description: 'Golden pastry packed with minced beef & potatoes', emoji: '🥧', category: 'Snacks', popular: true, ...n(700, 100) },
      { id: 'bb-4', name: 'Chicken Pie', description: 'Flaky pastry shell with creamy chicken filling', emoji: '🥟', category: 'Snacks', ...n(800, 90) },
      { id: 'bb-5', name: 'Fish Roll', description: 'Savoury fish-filled pastry roll', emoji: '🐟', category: 'Snacks', ...n(750, 40) },
      { id: 'bb-6', name: 'Doughnut', description: 'Fluffy glazed doughnuts — fresh every morning', emoji: '🍩', category: 'Snacks', ...n(400, 120) },
      { id: 'bb-7', name: 'Coca-Cola (50cl)', description: 'Chilled classic cola — the perfect pairing', emoji: '🥤', category: 'Drinks', ...n(500, 200) },
      { id: 'bb-8', name: 'Fanta Orange', description: 'Bubbly orange soda, ice-cold', emoji: '🧃', category: 'Drinks', ...n(500, 150) },
      { id: 'bb-9', name: 'Bottled Water', description: '75cl chilled spring water', emoji: '💧', category: 'Drinks', ...n(250, 300) },
    ],
  },
  {
    id: 'bubble-tea-lab',
    name: "Bubble Tea Lab",
    tagline: "Sip. Smile. Repeat.",
    description: "Campus-favourite bubble tea, smoothies, and specialty coffee. Pick your toppings, sweetness, and ice level.",
    cover: 'linear-gradient(135deg, #831843 0%, #ec4899 50%, #fbcfe8 100%)',
    logoEmoji: '🧋',
    cuisine: 'Beverages',
    category: 'Beverage Vendor',
    rating: 4.6,
    deliveryMin: 10,
    deliveryMax: 25,
    priceRange: '₦',
    open: true,
    hours: '9:00 AM – 9:00 PM',
    location: 'Faculty of Sciences',
    products: [
      { id: 'btl-1', name: 'Classic Milk Tea', description: 'Ceylon black tea with creamy milk & pearls', emoji: '🧋', category: 'Drinks', popular: true, ...n(1200, 80) },
      { id: 'btl-2', name: 'Taro Bubble Tea', description: 'Creamy purple taro — smooth, sweet, iconic', emoji: '🧋', category: 'Drinks', ...n(1300, 60) },
      { id: 'btl-3', name: 'Mango Smoothie', description: 'Fresh mango blended with yogurt & honey', emoji: '🥭', category: 'Drinks', popular: true, ...n(1500, 50) },
      { id: 'btl-4', name: 'Berry Blast', description: 'Strawberry, blueberry & banana smoothie', emoji: '🫐', category: 'Drinks', ...n(1400, 45) },
      { id: 'btl-5', name: 'Latte Coffee', description: 'Espresso with steamed milk — classic café latte', emoji: '☕', category: 'Drinks', ...n(1100, 70) },
      { id: 'btl-6', name: 'Iced Mocha', description: 'Chocolate & espresso over ice — indulgent', emoji: '🍫', category: 'Drinks', ...n(1250, 65) },
    ],
  },
  {
    id: 'green-bowl',
    name: "Green Bowl",
    tagline: "Eat fresh. Feel fresh.",
    description: "Healthy bowls, salads, and plant-based meals for students who want clean fuel for busy study days.",
    cover: 'linear-gradient(135deg, #14532d 0%, #16a34a 50%, #bbf7d0 100%)',
    logoEmoji: '🥗',
    cuisine: 'Healthy & Vegan',
    category: 'Restaurant',
    rating: 4.7,
    deliveryMin: 20,
    deliveryMax: 35,
    priceRange: '₦₦',
    open: false,
    hours: '11:00 AM – 8:00 PM',
    location: 'Library Annex',
    products: [
      { id: 'gb-1', name: 'Rainbow Bowl', description: 'Quinoa, chickpeas, avocado, roasted veg & tahini', emoji: '🥗', category: 'Food', popular: true, ...n(2200, 20) },
      { id: 'gb-2', name: 'Caesar Salad', description: 'Crisp romaine, parmesan, croutons & caesar dressing', emoji: '🥬', category: 'Food', ...n(1800, 25) },
      { id: 'gb-3', name: 'Fruit Parfait', description: 'Layered yogurt, granola, and seasonal fresh fruit', emoji: '🍓', category: 'Snacks', ...n(1200, 30) },
      { id: 'gb-4', name: 'Green Smoothie', description: 'Spinach, banana, mango, and ginger — pure energy', emoji: '🥬', category: 'Drinks', ...n(1100, 40) },
      { id: 'gb-5', name: 'Avocado Toast', description: 'Sourdough with smashed avocado, chili, lemon', emoji: '🥑', category: 'Snacks', ...n(1500, 35) },
    ],
  },
  {
    id: 'campus-pizza',
    name: "Campus Pizza",
    tagline: "Hot. Fast. Student-priced.",
    description: "Hand-stretched pizzas, calzones, and wings — baked fresh and delivered hot to your dorm or lecture hall.",
    cover: 'linear-gradient(135deg, #450a0a 0%, #b91c1c 50%, #fbbf24 100%)',
    logoEmoji: '🍕',
    cuisine: 'Italian',
    category: 'Restaurant',
    rating: 4.8,
    deliveryMin: 30,
    deliveryMax: 45,
    priceRange: '₦₦',
    open: true,
    hours: '12:00 PM – 1:00 AM',
    location: 'Main Gate Plaza',
    products: [
      { id: 'cp-1', name: 'Margherita', description: 'Tomato base, mozzarella & fresh basil', emoji: '🍕', category: 'Food', popular: true, ...n(2500, 30) },
      { id: 'cp-2', name: 'Pepperoni Pizza', description: 'Loaded with pepperoni and melty cheese', emoji: '🍕', category: 'Food', popular: true, ...n(3000, 35) },
      { id: 'cp-3', name: 'BBQ Chicken', description: 'BBQ base, grilled chicken, red onion & cilantro', emoji: '🍗', category: 'Food', ...n(3200, 25) },
      { id: 'cp-4', name: 'Veggie Supreme', description: 'Peppers, olives, onions, mushrooms & tomatoes', emoji: '🫑', category: 'Food', ...n(2700, 20) },
      { id: 'cp-5', name: 'Hot Wings (6pc)', description: 'Spicy buffalo wings with blue cheese dip', emoji: '🍗', category: 'Snacks', ...n(1800, 50) },
      { id: 'cp-6', name: 'Garlic Bread', description: 'Toasted bread with garlic butter & parsley', emoji: '🥖', category: 'Snacks', ...n(800, 60) },
      { id: 'cp-7', name: 'Sprite (50cl)', description: 'Lemon-lime soda, ice-cold', emoji: '🥤', category: 'Drinks', ...n(500, 200) },
    ],
  },
];

export const findVendorById = (id: string) => vendors.find(v => v.id === id);
export const findProductById = (id: string) => {
  for (const v of vendors) {
    const p = v.products.find(pr => pr.id === id);
    if (p) return { product: p, vendor: v };
  }
  return null;
};
