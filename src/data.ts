export interface MenuItem {
  id: string;
  name: string;
  price: number;
  emoji: string;
  description: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  angle: number; // For nostalgic film-strip skew rotation
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  rating: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "masala-chai",
    name: "Masala Chai",
    price: 60,
    emoji: "🍵",
    description: "Brewed slow with freshly crushed green cardamom, ginger, and cloves. Served steaming in a rustic clay kulhad.",
    tag: "SIGNATURE",
  },
  {
    id: "palak-chaat",
    name: "Palak Patta Chaat",
    price: 120,
    emoji: "🌿",
    description: "Crispy batter-fried spinach leaves layered with chilled sweetened yogurt, tangy mint and tamarind chutneys.",
    tag: "BESTSELLER",
  },
  {
    id: "veg-thali",
    name: "Vegetarian Thali",
    price: 280,
    emoji: "🥘",
    description: "A comforting home-style platter with dal makhani, seasonal sabzi, hot tandoori roti, and fragrant rice.",
    tag: "LUNCH SPECIAL",
  },
  {
    id: "brownie",
    name: "Chocolate Fudge Brownie",
    price: 180,
    emoji: "🍫",
    description: "Our legendary gooey, rich chocolate fudge brownie, served warm. An art-gallery opening tradition.",
    tag: "LEGENDARY",
  },
  {
    id: "bun-tikki",
    name: "Bun Tikki",
    price: 90,
    emoji: "🫓",
    description: "Crispy spiced potato patty nestled in a toasted, buttered bun with house-made coriander relish.",
    tag: "CLASSIC",
  },
  {
    id: "cafe-latte",
    name: "Café Latte",
    price: 160,
    emoji: "☕",
    description: "Rich espresso pulled from dark-roasted premium Indian Arabica beans, balanced with micro-foamed milk.",
    tag: "BREWED",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    imageUrl: "https://images.unsplash.com/photo-1505904267569-f02eaeb45a4c?auto=format&fit=crop&w=800&q=80",
    title: "Sifting Leaves",
    subtitle: "Dappled light on the terrace",
    angle: -1.5,
  },
  {
    id: "gallery-2",
    imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80",
    title: "The Art Refuge",
    subtitle: "Triveni Kala Sangam galleries",
    angle: 1.2,
  },
  {
    id: "gallery-3",
    imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    title: "Quiet Table",
    subtitle: "Monsoon conversations",
    angle: -1.0,
  },
  {
    id: "gallery-4",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    title: "An Artist's Corner",
    subtitle: "Sketchbooks and steaming cups",
    angle: 1.8,
  },
  {
    id: "gallery-5",
    imageUrl: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=800&q=80",
    title: "Terracotta Vines",
    subtitle: "Where history breathes",
    angle: -0.8,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    quote: "Great cosy place with amazing homely food. Don't miss the legendary Brownie.",
    author: "Google Review",
    rating: "⭐ 4.4",
  },
  {
    id: "review-2",
    quote: "A calm, peaceful place. It's small but designed in an incredibly cozy manner.",
    author: "Dishant B.",
    rating: "⭐ 5.0",
  },
  {
    id: "review-3",
    quote: "Ideal for me-time, soulful conversations, and mental peace inside Delhi's art hub.",
    author: "Surbhi J.",
    rating: "⭐ 4.8",
  },
];
