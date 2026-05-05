export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc: string;
  price: number;
  originalPrice: number;
  unit: string;
  category: string;
  badge?: string;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
  isOrganic: boolean;
  farmLocation: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
  image: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Organic Mangoes",
    slug: "mangoes",
    description: "Alphonso, Kesar & more premium varieties",
    icon: "🥭",
    productCount: 12,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80",
  },
  {
    id: "2",
    name: "Fresh Fruits",
    slug: "fruits",
    description: "Seasonal & exotic farm-fresh fruits",
    icon: "🍎",
    productCount: 24,
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&q=80",
  },
  {
    id: "3",
    name: "Spices & Masala",
    slug: "spices",
    description: "Handground, pure single-origin spices",
    icon: "🌶️",
    productCount: 18,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80",
  },
  {
    id: "4",
    name: "Pure Honey",
    slug: "honey",
    description: "Raw, unprocessed forest & farm honey",
    icon: "🍯",
    productCount: 8,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80",
  },
  {
    id: "5",
    name: "Dry Fruits",
    slug: "dryfruits",
    description: "Premium almonds, cashews, walnuts & more",
    icon: "🥜",
    productCount: 15,
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&q=80",
  },
  {
    id: "6",
    name: "Cold-Pressed Oils",
    slug: "oils",
    description: "Wood-pressed coconut, mustard, sesame oils",
    icon: "🫒",
    productCount: 10,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Devgad Alphonso Mango",
    slug: "devgad-alphonso-mango",
    description:
      "Premium GI-tagged Alphonso mangoes from Devgad, Maharashtra. Known as the 'King of Mangoes', these are naturally ripened, chemical-free, and have an unmatched creamy sweetness. Handpicked at peak ripeness from certified organic farms.",
    shortDesc: "GI-tagged, naturally ripened king of mangoes",
    price: 899,
    originalPrice: 1199,
    unit: "1 dozen",
    category: "mangoes",
    badge: "Bestseller",
    rating: 4.8,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Devgad, Maharashtra",
  },
  {
    id: "2",
    name: "Gir Kesar Mango",
    slug: "gir-kesar-mango",
    description:
      "The saffron-hued Kesar mango from Gir, Gujarat. These organic mangoes are celebrated for their rich aroma, vibrant color, and sweet-tangy taste. Carbide-free and farm-fresh.",
    shortDesc: "Saffron-hued organic mangoes from Gujarat",
    price: 749,
    originalPrice: 999,
    unit: "1 dozen",
    category: "mangoes",
    badge: "New Arrival",
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Gir, Gujarat",
  },
  {
    id: "3",
    name: "Kashmir Saffron",
    slug: "kashmir-saffron",
    description:
      "World-renowned GI-tagged Kashmiri Saffron (Kesar). Hand-harvested from the fields of Pampore, Srinagar. Each strand is rich in flavor, color, and aroma. Lab-tested for purity.",
    shortDesc: "Hand-harvested pure Pampore saffron",
    price: 499,
    originalPrice: 699,
    unit: "1 gram",
    category: "spices",
    badge: "Premium",
    rating: 4.9,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Pampore, Kashmir",
  },
  {
    id: "4",
    name: "Wild Forest Honey",
    slug: "wild-forest-honey",
    description:
      "100% raw, unprocessed wild honey collected from the forests of Western Ghats. Rich in enzymes, antioxidants, and natural pollen. Never heated, never blended.",
    shortDesc: "Raw wild honey from Western Ghats",
    price: 449,
    originalPrice: 599,
    unit: "500 ml",
    category: "honey",
    badge: "Organic",
    rating: 4.7,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Western Ghats, Karnataka",
  },
  {
    id: "5",
    name: "Afghan Mamra Almonds",
    slug: "afghan-mamra-almonds",
    description:
      "Premium Mamra almonds sourced directly from Afghanistan. These oil-rich, hand-selected almonds are known for their superior taste and high nutritional value. Perfect for daily consumption.",
    shortDesc: "Premium hand-selected Mamra almonds",
    price: 1299,
    originalPrice: 1599,
    unit: "500 grams",
    category: "dryfruits",
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Afghanistan",
  },
  {
    id: "6",
    name: "Cold-Pressed Coconut Oil",
    slug: "cold-pressed-coconut-oil",
    description:
      "Virgin coconut oil extracted using traditional wood-pressing method. Retains all natural nutrients, aroma, and flavor. Perfect for cooking, hair care, and skin care. No chemicals, no preservatives.",
    shortDesc: "Wood-pressed virgin coconut oil",
    price: 399,
    originalPrice: 499,
    unit: "1 litre",
    category: "oils",
    rating: 4.6,
    reviews: 298,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Kerala",
  },
  {
    id: "7",
    name: "Organic Turmeric Powder",
    slug: "organic-turmeric-powder",
    description:
      "High-curcumin Lakadong turmeric from Meghalaya. Sun-dried and stone-ground to retain maximum potency. Perfect for cooking and golden milk. Contains 7-9% curcumin content.",
    shortDesc: "High-curcumin Lakadong turmeric",
    price: 349,
    originalPrice: 449,
    unit: "250 grams",
    category: "spices",
    badge: "Bestseller",
    rating: 4.8,
    reviews: 445,
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Meghalaya",
  },
  {
    id: "8",
    name: "Organic Pomegranate",
    slug: "organic-pomegranate",
    description:
      "Juicy, ruby-red organic pomegranates from Solapur, Maharashtra. Naturally grown without any chemical pesticides. Rich in antioxidants and vitamins.",
    shortDesc: "Farm-fresh ruby pomegranates",
    price: 299,
    originalPrice: 399,
    unit: "1 kg",
    category: "fruits",
    rating: 4.4,
    reviews: 123,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80",
    inStock: true,
    isOrganic: true,
    farmLocation: "Solapur, Maharashtra",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    avatar: "PS",
    rating: 5,
    text: "The Alphonso mangoes were absolutely divine! Sweet, aromatic, and truly organic. My family loved every bite. Will order again next season!",
  },
  {
    id: 2,
    name: "Rajesh Patel",
    location: "Ahmedabad",
    avatar: "RP",
    rating: 5,
    text: "I've been buying honey from SattvaCart for 6 months now. The wild forest honey is pure and delicious. You can taste the difference from store-bought ones.",
  },
  {
    id: 3,
    name: "Anita Desai",
    location: "Bengaluru",
    avatar: "AD",
    rating: 5,
    text: "The spices are so fresh and aromatic! The turmeric powder is hands-down the best I've ever used. Packaging was eco-friendly too. Love this brand!",
  },
];
