import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ArrowRight,
  Eye,
  Heart,
  ShoppingBag,
  Star as LucideStar,
  Filter,
  Check,
  CheckCircle2,
  X,
  Plus,
  Minus,
  Trash2,
  Mail,
  MessageSquare,
  Send,
  Volume2,
  VolumeX,
  Menu,
  Shield,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

// ==========================================
// 1. TYPES & DATA DEFINITIONS
// ==========================================

export type PageType = 'Home' | 'Story' | 'Offerings' | 'Product' | 'Sanctuary' | 'Contact';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: 'Skincare' | 'Apparel' | 'Jewelry' | 'Cards';
  rating: number;
  reviewsCount: number;
  description: string;
  ritualInstructions: string;
  notes: string[];
  inStock: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OracleCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  mantra: string;
  guidance: string;
  element: 'Aether' | 'Fire' | 'Water' | 'Earth';
}

export interface Belief {
  title: string;
  text: string;
  iconName: string;
}

export interface DailyPractice {
  time: string;
  title: string;
  description: string;
  mantra: string;
  duration: string;
}

// ==========================================
// 2. HIGH-RES CURATED LUXURY IMAGERY
// ==========================================

export const IMAGES = {
  // Main Hero Backgrounds
  HOME_HERO: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop",
  HOME_HERO_ALT: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1920&auto=format&fit=crop",
  
  // Home Sections
  HOME_MEDITATION: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop",
  HOME_PHILOSOPHY: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
  
  // Story Milestones & Timeline
  STORY_HERO: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
  STORY_HALLWAY: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1800&auto=format&fit=crop",
  STORY_SKINCARE: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop",
  STORY_ROBE: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop",
  STORY_BECOMING: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop",
  STORY_RING: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop",
  STORY_WALKING: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=1000&auto=format&fit=crop",
  STORY_ARCHWAY: "https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop",
  
  // Offerings Portals
  OFFER_REBORN: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1200&auto=format&fit=crop",
  OFFER_COACHING: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  OFFER_SKINCARE: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
  
  // Banners & Products
  PRODUCT_HERO: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1800&auto=format&fit=crop",
  SANCTUARY_HERO: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=1800&auto=format&fit=crop",
  
  // Individual Luxury Products (8 Full items)
  PROD_1: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop",
  PROD_2: "https://images.unsplash.com/photo-1608248597359-236b3531b79f?q=80&w=800&auto=format&fit=crop",
  PROD_3: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop",
  PROD_4: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
  PROD_ROBE: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
  PROD_RING: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
  PROD_MIST: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
  PROD_ELIXIR: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
};

export const PRODUCTS: Product[] = [
  {
    id: "slg-01",
    name: "The Rebirth Elixir",
    subtitle: "Sacred Radiance Restorative Serum",
    price: 135,
    image: IMAGES.PROD_1,
    category: "Skincare",
    rating: 4.9,
    reviewsCount: 48,
    description: "Formulated with 24k gold leaf, cold-pressed rosehip seed oil, and wild blue tansy. A transformative ceremony in a single golden droplet that nourishes and awakens your vessel.",
    ritualInstructions: "Warm 3 drops between your palms. Inhale deeply for three cycles of breath, placing both hands over your heart before gently pressing into face and decolletage.",
    notes: ["24K Gold Leaf", "Blue Tansy", "Rosehip Seed", "Bakuchiol", "Frankincense"],
    inStock: true,
    isNewArrival: true
  },
  {
    id: "slg-02",
    name: "Aetherial Cleansing Balm",
    subtitle: "Melt & Return Ritual Oil",
    price: 88,
    image: IMAGES.PROD_2,
    category: "Skincare",
    rating: 5.0,
    reviewsCount: 32,
    description: "Transforms from silk cream to golden nectar on contact with warm skin. Dissolves the day's heaviness while respecting your natural protective lipid barrier.",
    ritualInstructions: "Massage into dry skin in upward, slow circles. Allow the soothing botanical warmth to soften any tension held in the jaw and forehead.",
    notes: ["Camellia Seed", "Marshmallow Root", "Roman Chamomile", "Jojoba"],
    inStock: true,
    isNewArrival: true
  },
  {
    id: "slg-03",
    name: "The Rebirth Robe",
    subtitle: "100% Organic Mulberry Silk",
    price: 320,
    image: IMAGES.STORY_ROBE,
    category: "Apparel",
    rating: 4.8,
    reviewsCount: 29,
    description: "What you drape over your shoulders in the quiet first moments of morning. Crafted from heavy-weight 22 momme mulberry silk with hand-finished French seams.",
    ritualInstructions: "Wear during your daily morning pause or evening reflection. An intentional embrace of sovereign comfort.",
    notes: ["100% Organic Mulberry Silk", "OEKO-TEX Certified", "Gold Thread Inlay", "Bespoke Cut"],
    inStock: true,
    isNewArrival: true
  },
  {
    id: "slg-04",
    name: "The Sælig Sovereign Ring",
    subtitle: "Hand-Sculpted 18k Solid Vermeil",
    price: 240,
    image: IMAGES.STORY_RING,
    category: "Jewelry",
    rating: 4.9,
    reviewsCount: 56,
    description: "A tangible golden reminder worn upon your hand that whispers: 'I am becoming.' Engraved on the inner band with the sacred Sælig celestial constellation.",
    ritualInstructions: "Place on your right hand each morning to anchor your intent of inner authority and grace.",
    notes: ["18k Solid Gold Vermeil", "Recycled Silver Core", "Ethically Sourced", "Micro-Engraved"],
    inStock: true,
    isNewArrival: true
  },
  {
    id: "slg-05",
    name: "Reborn Oracle Cards",
    subtitle: "52-Card Portal to Inner Truth",
    price: 68,
    image: IMAGES.OFFER_REBORN,
    category: "Cards",
    rating: 5.0,
    reviewsCount: 112,
    description: "A gilded edge heirloom deck accompanied by a 160-page companion grimoire of mantras, astrological reflections, and sovereign invocations.",
    ritualInstructions: "Shuffle while holding your inquiry in your mind. Draw a single morning card to illuminate your subconscious guidance.",
    notes: ["Heavy Linen Cardstock", "Matte Gold Foil Edges", "Hardcover Guidebook", "Custom Silk Box"],
    inStock: true,
    isNewArrival: true
  },
  {
    id: "slg-06",
    name: "The Becoming Loungewear Set",
    subtitle: "Cashmere & Modal Knit Capsule",
    price: 280,
    image: IMAGES.STORY_BECOMING,
    category: "Apparel",
    rating: 4.9,
    reviewsCount: 41,
    description: "Designed for the in-between everyday moments—school drop-offs, studio visits, and quiet tea rituals. Soft, breathable, and gracefully tailored.",
    ritualInstructions: "Gentle cold water handwash. Drapes naturally over the silhouette for effortless poise.",
    notes: ["Grade-A Cashmere", "Micro-Modal", "Ribbed Cuffs", "Flattering Drape"],
    inStock: true,
    isNewArrival: false
  },
  {
    id: "slg-07",
    name: "Sacred Moon Mist",
    subtitle: "Rosewater & Amethyst Aura Hydrosol",
    price: 62,
    image: IMAGES.PROD_MIST,
    category: "Skincare",
    rating: 4.7,
    reviewsCount: 39,
    description: "Distilled from first-bloom Bulgarian damask roses infused under full moon light with raw amethyst crystals. Balances energetic frequency and skin hydration.",
    ritualInstructions: "Mist generously overhead before meditation or anytime during your workday to reset your sanctuary.",
    notes: ["Organic Rose Damascena", "Amethyst Gem Essence", "Silver Needle Tea", "Aloe Leaf"],
    inStock: true,
    isNewArrival: false
  },
  {
    id: "slg-08",
    name: "Nocturnal Renewal Nectar",
    subtitle: "Overnight Cellular Transformation Concentrate",
    price: 145,
    image: IMAGES.PROD_ELIXIR,
    category: "Skincare",
    rating: 5.0,
    reviewsCount: 64,
    description: "A decadent nocturnal elixir that works in tandem with the circadian rhythm to restore elasticity, reduce oxidative stress, and awaken your luminous skin.",
    ritualInstructions: "Apply 4 drops to clean skin before sleep. Breathe in the grounding aroma of sacred sandalwood and vetiver.",
    notes: ["Phyto-Retinol Bakuchiol", "Squalane", "Prickly Pear Seed", "Royal Sandalwood"],
    inStock: true,
    isNewArrival: false
  }
];

export const ORACLE_CARDS: OracleCard[] = [
  {
    id: "card-01",
    number: "01",
    title: "The Sovereign Return",
    subtitle: "Reclaiming Your Center",
    mantra: "I am not building myself from nothing. I am remembering who I was before the world told me who to be.",
    guidance: "You have spent enough time asking for permission. Today, step into the center of your own room. Your power does not require validation.",
    element: "Aether"
  },
  {
    id: "card-02",
    number: "02",
    title: "Cycles of the Serpent",
    subtitle: "Honoring the Molting Process",
    mantra: "Shedding is not loss; it is the holy release of what can no longer hold my expanding light.",
    guidance: "Do not mourn the version of yourself you have outgrown. Give thanks to the old armor for keeping you safe, and let it fall away.",
    element: "Fire"
  },
  {
    id: "card-03",
    number: "03",
    title: "The Sacred Overflow",
    subtitle: "Abundance Through Presence",
    mantra: "My worth is inherent and infinite. I create from overflow, never depletion.",
    guidance: "When you pour from an empty vessel, you cultivate resentment. Fill your own well first with stillness, beauty, and nourishing rest.",
    element: "Water"
  },
  {
    id: "card-04",
    number: "04",
    title: "Inner Sanctum",
    subtitle: "Trusting the Quiet Knowing",
    mantra: "The quiet voice inside of me is older and wiser than any noise outside.",
    guidance: "Turn down the volume of the collective. Close your eyes, place a hand upon your heart, and ask: What is truly true for me right now?",
    element: "Earth"
  },
  {
    id: "card-05",
    number: "05",
    title: "The Golden Thread",
    subtitle: "Divine Timing & Grace",
    mantra: "Everything that was delayed was protecting me. Everything that arrived was preparing me.",
    guidance: "Release the urge to force the timeline. The universe weaves with golden precision. Rest in the certainty of your unfolding.",
    element: "Aether"
  }
];

export const BELIEFS: Belief[] = [
  {
    title: "Cycles of Death & Rebirth",
    text: "Growth is not linear. It is the shedding of old skins, the dying of former selves, and the triumphant emergence of what was always beneath.",
    iconName: "Moon"
  },
  {
    title: "Becoming Through Remembering",
    text: "You are not building yourself from nothing. You are excavating what was buried, polishing what was dulled, and returning to your original sovereign form.",
    iconName: "Sun"
  },
  {
    title: "Inner Authority",
    text: "No external force can grant you permission to be whole. That power has always been yours, residing quietly in your sacred intuition.",
    iconName: "Compass"
  },
  {
    title: "The Sacred in the Ordinary",
    text: "Reverence is not reserved for grand temples. It exists in your morning ritual, your evening reflection, and the tenderness with which you treat your body.",
    iconName: "Star"
  }
];

export const DAILY_PRACTICES: DailyPractice[] = [
  {
    time: "Morning",
    title: "The Threshold of Stillness",
    description: "Begin your day with intention. Before reaching for the digital world or tending to others, pause. Place your hand on your heart. Take three deep diaphragmatic breaths and ask: 'What does my soul require of me today?'",
    mantra: "I wake in reverence. My vessel is holy and my day unfolds in divine ease.",
    duration: "5 - 10 Minutes"
  },
  {
    time: "Midday",
    title: "The Sacred Recalibration",
    description: "Create an intentional pause amidst productivity. Step away from your screens, stretch your spine, hydrate with conscious awareness, and mist your aura. Remind yourself that you are a living organism, not an output machine.",
    mantra: "I am grounded in my power. Nothing outside of me can disturb my inner calm.",
    duration: "3 - 5 Minutes"
  },
  {
    time: "Evening",
    title: "The Release & Return",
    description: "Close your waking cycle with deep gratitude. Cleanse your skin as an act of devotional worship, release the energetic cords of the day, and acknowledge one moment where you felt deeply alive.",
    mantra: "I release all that was. I surrender to sacred rest. Tomorrow I rise reborn.",
    duration: "10 - 15 Minutes"
  }
];

// ==========================================
// 3. AUDIO UTILITY (WEB AUDIO API)
// ==========================================

class AudioSanctuaryManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playChime(freq = 528, duration = 2.5) {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, this.ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }
}

export const sound = new AudioSanctuaryManager();

// ==========================================
// 4. 3D CARD TILT COMPONENT
// ==========================================

export const Card3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}> = ({ children, className = '', maxTilt = 12 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ transform, transformStyle: 'preserve-3d' }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-sm transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 235, 180, 0.45), transparent 70%)`,
          opacity: glare.opacity,
          mixBlendMode: 'overlay',
        }}
      />
    </div>
  );
};

// ==========================================
// 5. SVG GEOMETRIC ASSETS
// ==========================================

export const Star: React.FC<{ size?: number; color?: string; className?: string }> = ({
  size = 24,
  color = "#C9A24B",
  className = ""
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
      fill={color}
    />
  </svg>
);

export const Sun: React.FC<{ size?: number; color?: string; className?: string; style?: React.CSSProperties }> = ({
  size = 64,
  color = "#C9A24B",
  className = "",
  style = {}
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} style={style}>
    <circle cx="32" cy="32" r="14" stroke={color} strokeWidth="1.5" />
    <circle cx="32" cy="32" r="8" fill={color} fillOpacity="0.3" />
    <circle cx="32" cy="32" r="3" fill={color} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <line
        key={i}
        x1="32"
        y1="6"
        x2="32"
        y2="12"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        transform={`rotate(${angle} 32 32)`}
      />
    ))}
  </svg>
);

export const Divider: React.FC<{ color?: string }> = ({ color = "#C9A24B" }) => (
  <div className="flex items-center justify-center gap-4 py-8 w-full max-w-xl mx-auto opacity-70">
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent" />
    <Star size={14} color={color} />
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent" />
  </div>
);

// ==========================================
// 6. MAIN APPLICATION ENTRY POINT
// ==========================================

export default function App() {
  const [page, setPage] = useState<PageType>('Home');
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[4], quantity: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  // Oracle Deck Widget State
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Breathwork Widget State
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [breathCount, setBreathCount] = useState(4);
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  // Contact Form State
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    topic: 'Sacred Inquiry & General Questions',
    message: ''
  });

  // Product Filter State
  const [productCategory, setProductCategory] = useState('All');
  const [productSort, setProductSort] = useState('featured');
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [page]);

  // Breathwork cycle timer
  useEffect(() => {
    if (!isBreathingActive) return;
    let timer: NodeJS.Timeout;
    if (breathPhase === 'Inhale') {
      sound.playChime(432, 4);
      timer = setTimeout(() => {
        setBreathPhase('Hold');
        setBreathCount(7);
      }, 4000);
    } else if (breathPhase === 'Hold') {
      timer = setTimeout(() => {
        setBreathPhase('Exhale');
        setBreathCount(8);
      }, 7000);
    } else if (breathPhase === 'Exhale') {
      sound.playChime(528, 5);
      timer = setTimeout(() => {
        setBreathPhase('Inhale');
        setBreathCount(4);
      }, 8000);
    }
    return () => clearTimeout(timer);
  }, [breathPhase, isBreathingActive]);

  const handleAddToCart = (product: Product) => {
    sound.playChime(528, 1.5);
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isDarkHero = page === 'Home' || page === 'Product';

  const heroAtmospheres = [
    {
      name: "Golden Awakening",
      image: IMAGES.HOME_HERO,
      quote: "She is the woman who has walked through the fire and emerged luminous."
    },
    {
      name: "Luminous Rebirth",
      image: IMAGES.HOME_HERO_ALT,
      quote: "She knows her worth is not earned, it is inherent. She creates from overflow."
    },
    {
      name: "Sacred Stillness",
      image: IMAGES.HOME_PHILOSOPHY,
      quote: "This is not about becoming someone new. It is about remembering who you are."
    }
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    if (productCategory === 'All') return true;
    return p.category === productCategory;
  }).sort((a, b) => {
    if (productSort === 'price-low') return a.price - b.price;
    if (productSort === 'price-high') return b.price - a.price;
    if (productSort === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3E9] text-[#2C2419] font-sans antialiased selection:bg-[#C9A24B] selection:text-[#0A122E]">
      {/* ================= HEADER / NAVBAR ================= */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isDarkHero
            ? 'bg-[#0A122E]/85 backdrop-blur-md text-[#FAF5EB] border-b border-[#C9A24B]/30'
            : 'bg-[#F8F3E9]/90 backdrop-blur-md text-[#2C2419] border-b border-[#C9A24B]/20'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => {
              sound.playChime(432, 1);
              setPage('Home');
            }}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-full border border-[#C9A24B] flex items-center justify-center text-[#C9A24B] group-hover:rotate-45 transition-transform duration-500">
              <Star size={16} />
            </div>
            <div>
              <span className="font-serif text-2xl tracking-[0.25em] font-medium block leading-none">
                SÆLIG
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A24B] block pt-1">
                The Reborn Woman
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium">
            {(['Home', 'Story', 'Offerings', 'Product', 'Sanctuary', 'Contact'] as PageType[]).map((item) => (
              <button
                key={item}
                onClick={() => {
                  sound.playChime(528, 1);
                  setPage(item);
                }}
                className={`transition-colors duration-200 relative py-1 ${
                  page === item
                    ? 'text-[#E8D08D] font-bold border-b-2 border-[#C9A24B]'
                    : isDarkHero
                    ? 'text-white/80 hover:text-[#E8D08D]'
                    : 'text-[#2C2419]/80 hover:text-[#8F6D23]'
                }`}
              >
                {item === 'Product' ? 'Collection' : item}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4">
            {/* Audio Toggle */}
            <button
              onClick={() => {
                const muted = sound.toggleMute();
                setIsMuted(muted);
              }}
              className="p-2 rounded-full hover:bg-white/10 text-[#C9A24B] transition-colors"
              title={isMuted ? "Unmute Sanctuary Sound" : "Mute Sound"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => {
                sound.playChime(528, 1);
                setIsCartOpen(true);
              }}
              className="relative p-2 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <ShoppingBag size={20} className="text-[#C9A24B]" />
              {totalCartCount > 0 && (
                <span className="bg-[#C9A24B] text-[#0A122E] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded hover:bg-white/10"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A122E] border-b border-[#C9A24B]/30 px-6 py-6 space-y-4 text-center">
            {(['Home', 'Story', 'Offerings', 'Product', 'Sanctuary', 'Contact'] as PageType[]).map((item) => (
              <button
                key={item}
                onClick={() => {
                  setPage(item);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full py-2 text-sm uppercase tracking-widest ${
                  page === item ? 'text-[#E8D08D] font-bold' : 'text-white/80'
                }`}
              >
                {item === 'Product' ? 'Collection' : item}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 w-full">
        {/* ================= PAGE: HOME ================= */}
        {page === 'Home' && (
          <div className="w-full">
            {/* HERO SECTION */}
            <section
              className="relative min-h-[95vh] flex items-center justify-start bg-cover bg-center overflow-hidden transition-all duration-1000"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(10, 18, 46, 0.40) 0%, rgba(10, 18, 46, 0.75) 100%), url(${heroAtmospheres[heroIndex].image})`,
              }}
            >
              <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-36 pb-20 relative z-10">
                <div className="max-w-2xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A122E]/80 backdrop-blur-md border border-[#C9A24B]/40 text-[#E8D08D] text-xs uppercase tracking-widest font-medium">
                    <Star size={12} />
                    <span>Sacred Vessels · Transformational Arts</span>
                  </div>

                  <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#FAF5EB] tracking-wide leading-[1.06]">
                    The Reborn <br />
                    <span className="italic text-[#E8D08D] font-light">Woman</span>
                  </h1>

                  <div className="p-6 md:p-8 rounded-sm bg-[#0A122E]/70 backdrop-blur-md border-l-2 border-[#C9A24B] text-[#FAF5EB]/90 space-y-4 max-w-xl text-sm md:text-base leading-relaxed italic shadow-2xl">
                    <p>
                      {heroAtmospheres[heroIndex].quote} She knows her worth is not earned, it is inherent. She creates from overflow, never depletion.
                    </p>
                    <p className="not-italic text-xs tracking-wider uppercase text-[#E8D08D] font-semibold pt-1">
                      This is not about becoming someone new. It is about remembering who you have always been.
                    </p>
                  </div>

                  {/* Atmosphere Mood Selector */}
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-[11px] uppercase tracking-widest text-[#E8D08D]/70 font-semibold mr-1 flex items-center gap-1">
                      <Sparkles size={11} className="text-[#C9A24B]" />
                      Atmosphere:
                    </span>
                    {heroAtmospheres.map((atm, i) => (
                      <button
                        key={atm.name}
                        onClick={() => {
                          sound.playChime(528 + i * 50, 1.2);
                          setHeroIndex(i);
                        }}
                        className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
                          heroIndex === i
                            ? 'bg-[#C9A24B] text-[#0A122E] border-[#C9A24B] font-semibold shadow-md'
                            : 'bg-black/30 text-white/70 border-white/20 hover:border-[#C9A24B] hover:text-white'
                        }`}
                      >
                        {atm.name}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <button
                      onClick={() => {
                        sound.playChime(528, 2);
                        setPage('Product');
                      }}
                      className="bg-gradient-to-r from-[#D8B45E] via-[#E8D08D] to-[#C9A24B] text-[#0A122E] px-8 py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl flex items-center gap-2 hover:scale-[1.02] transition-transform"
                    >
                      <span>Enter The Collection</span>
                      <ArrowRight size={15} />
                    </button>

                    <button
                      onClick={() => {
                        sound.playChime(432, 1.5);
                        setPage('Story');
                      }}
                      className="px-7 py-4 text-xs tracking-widest uppercase border border-[#E8D08D]/60 hover:bg-white/10 text-[#FAF5EB] rounded-sm transition-all font-medium"
                    >
                      Discover The Story
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* TESTIMONIAL / EMBODIMENT */}
            <section className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-5">
                  <Card3D maxTilt={10}>
                    <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white">
                      <img
                        src={IMAGES.HOME_MEDITATION}
                        alt="Sovereign Meditation"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Card3D>
                </div>
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex w-12 h-12 rounded-full bg-[#0A122E] text-[#C9A24B] items-center justify-center font-serif text-3xl shadow-md">
                    “
                  </div>
                  <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl italic text-[#1C2644] leading-snug">
                    The Sælig experience beautifully captures luxury and sovereign empowerment. Elegant, intuitive, and transformative — it gently anchors you back into your center.
                  </blockquote>
                  <div className="pt-2 flex items-center gap-3">
                    <div className="w-8 h-[1px] bg-[#C9A24B]" />
                    <p className="text-xs uppercase tracking-widest text-[#2C2419]/70 font-semibold">
                      Jenny Wilson · Sovereign Circle Member
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <Divider />

            {/* PHILOSOPHY SECTION */}
            <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <Card3D maxTilt={12}>
                    <div className="aspect-[3/4] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white">
                      <img
                        src={IMAGES.HOME_PHILOSOPHY}
                        alt="Woman in contemplation"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </Card3D>
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium">
                    <Sparkles size={13} className="text-[#C9A24B]" />
                    <span>Ancient Roots · Modern Sovereignty</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440] font-normal leading-tight">
                    The Sælig Philosophy
                  </h2>
                  <div className="space-y-4 text-sm md:text-base leading-relaxed text-[#2C2419]/85">
                    <p>
                      <em className="text-[#8F6D23] font-serif font-medium">Sælig</em> is Old English for "blessed" or "prosperous" — a word rooted in the ancient understanding of life as a sacred cycle of death and rebirth.
                    </p>
                    <p>
                      It speaks to a state of being that is not chased, earned, or proven, but remembered — an effortless return to what has always resided within your spirit.
                    </p>
                    <p>
                      This is a space created for women who are done performing. Done waiting for permission to take up space and live fully in their sovereign truth.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => setPage('Sanctuary')}
                      className="text-xs tracking-widest uppercase border-b-2 border-[#C9A24B] pb-1 text-[#2C2419] hover:text-[#C9A24B] transition-colors font-semibold inline-flex items-center gap-2"
                    >
                      <span>Read The Sanctuary Guideposts</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: STORY ================= */}
        {page === 'Story' && (
          <div className="w-full pt-28 pb-20">
            <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
                <Sparkles size={12} className="text-[#C9A24B]" />
                <span>The Genesis Transmission</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
                The Story Behind Sælig
              </h1>
              <blockquote className="font-serif text-lg md:text-2xl text-[#2C2419]/80 italic max-w-2xl mx-auto leading-relaxed border-y border-[#C9A24B]/30 py-6">
                "For the first time in a long time, I feel something again. Not just hope — but meaning. Not just survival — but desire. A spark that had almost burned out is starting to glow again."
              </blockquote>
            </section>

            {/* Story Milestones */}
            <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1A2440]">
                    I'm in the Process Inside and Out.
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-[#2C2419]/85">
                    Healing my skin. Taking my supplements. Changing how I speak to myself when no one else is listening. Washing my face like it's a sacred ritual, not a rushed evening chore.
                  </p>
                  <p className="text-sm md:text-base leading-relaxed text-[#2C2419]/85">
                    After years of overgiving and being tired to the bone, I created this space for every woman in her becoming.
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <Card3D maxTilt={10}>
                    <div className="aspect-[4/5] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white">
                      <img src={IMAGES.STORY_HERO} alt="Woman walking" className="w-full h-full object-cover" />
                    </div>
                  </Card3D>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: OFFERINGS ================= */}
        {page === 'Offerings' && (
          <div className="w-full pt-28 pb-20">
            <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
                <Sparkles size={12} className="text-[#C9A24B]" />
                <span>Sacred Sacraments & Portals</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
                Offerings & Initiations
              </h1>
              <p className="font-serif text-lg md:text-xl text-[#2C2419]/75 italic max-w-2xl mx-auto leading-relaxed">
                Sacred rituals and intentional experiences designed to illuminate your path toward sovereign feminine embodiment.
              </p>
            </section>

            {/* Interactive 3D Oracle Pull */}
            <section className="py-16 px-6 md:px-12 max-w-5xl mx-auto">
              <div className="p-8 md:p-12 bg-gradient-to-b from-[#101B42] via-[#0A122E] to-[#0A1129] text-[#FAF4E8] rounded-sm shadow-2xl border border-[#C9A24B]/40 text-center space-y-8">
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E8D08D]">
                  Daily Reborn Oracle Pull
                </h3>
                <p className="text-xs text-[#EDE6D6]/70 uppercase tracking-widest">
                  Card {ORACLE_CARDS[activeCardIndex].number} of 52 · {ORACLE_CARDS[activeCardIndex].element} Element
                </p>

                <div className="flex justify-center my-6">
                  <div
                    onClick={() => {
                      sound.playChime(639, 2);
                      setIsCardFlipped(!isCardFlipped);
                    }}
                    className="w-72 h-96 cursor-pointer rounded-sm border-2 border-[#C9A24B] p-6 flex flex-col justify-between bg-[#13224F] shadow-2xl transition-transform duration-500 hover:scale-105"
                  >
                    <div>
                      <Star size={24} className="mx-auto text-[#C9A24B]" />
                      <h4 className="font-serif text-xl text-[#FAF5EB] mt-4 font-semibold">
                        {ORACLE_CARDS[activeCardIndex].title}
                      </h4>
                      <p className="text-xs text-[#E8D08D] italic">
                        {ORACLE_CARDS[activeCardIndex].subtitle}
                      </p>
                    </div>
                    <blockquote className="text-xs text-[#EDE6D6]/90 italic leading-relaxed">
                      "{ORACLE_CARDS[activeCardIndex].mantra}"
                    </blockquote>
                    <p className="text-[10px] text-[#C9A24B] uppercase tracking-widest">
                      Click to Flip / Draw Next
                    </p>
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => {
                      sound.playChime(528, 1.5);
                      setActiveCardIndex((prev) => (prev + 1) % ORACLE_CARDS.length);
                    }}
                    className="bg-[#C9A24B] text-[#0A122E] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-sm"
                  >
                    Draw Another Sacred Card
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: PRODUCT (COLLECTION) ================= */}
        {page === 'Product' && (
          <div className="w-full">
            <section
              className="relative min-h-[80vh] flex items-end justify-start bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(10, 18, 46, 0.3) 0%, rgba(10, 18, 46, 0.8) 100%), url(${IMAGES.PRODUCT_HERO})`,
              }}
            >
              <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 pt-36 relative z-10">
                <div className="p-6 md:p-8 rounded-sm max-w-2xl bg-[#0A122E]/85 backdrop-blur-md text-[#FAF5EB] space-y-3 border-l-2 border-[#C9A24B] shadow-2xl">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8D08D] font-medium">
                    <Sparkles size={13} className="text-[#C9A24B]" />
                    <span>Sacred Collection I</span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
                    The Reborn Capsule
                  </h1>
                  <p className="text-xs md:text-sm text-[#EDE6D6]/90 italic">
                    A curated suite of 8 sacraments, jewelry anchors, silk robes, and oracle decks crafted for your daily ceremony.
                  </p>
                </div>
              </div>
            </section>

            {/* Filter and Products Grid */}
            <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-10 border-b border-[#C9A24B]/30">
                <div className="flex flex-wrap gap-2">
                  {['All', 'Skincare', 'Apparel', 'Jewelry', 'Cards'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        sound.playChime(528, 0.8);
                        setProductCategory(cat);
                      }}
                      className={`px-4 py-2 text-xs uppercase tracking-widest rounded-full font-medium transition-all ${
                        productCategory === cat
                          ? 'bg-[#0A122E] text-[#E8D08D] shadow-md border border-[#C9A24B]'
                          : 'bg-white/80 border border-[#C9A24B]/30 text-[#2C2419]/70 hover:border-[#C9A24B]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs text-[#2C2419]/80">
                  <span>Showing <strong className="text-[#8F6D23]">{filteredProducts.length}</strong> Offerings</span>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-[#C9A24B]/30">
                    <Filter size={12} className="text-[#C9A24B]" />
                    <select
                      value={productSort}
                      onChange={(e) => setProductSort(e.target.value)}
                      className="bg-transparent text-xs text-[#2C2419] focus:outline-none cursor-pointer"
                    >
                      <option value="featured">Featured Alchemies</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Reverence</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 8 Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((prod) => (
                  <Card3D key={prod.id} maxTilt={9} className="h-full">
                    <div className="bg-[#FAF5EC] rounded-sm p-4 border border-[#C9A24B]/30 shadow-md flex flex-col justify-between h-full group hover:shadow-xl transition-all">
                      <div className="relative aspect-square rounded-sm overflow-hidden bg-[#DFD3BE] mb-4">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {prod.isNewArrival && (
                          <span className="absolute top-2 left-2 bg-[#0A122E]/90 text-[#E8D08D] text-[9px] tracking-widest uppercase px-2 py-0.5 rounded border border-[#C9A24B]/40 font-semibold">
                            NEW ARRIVAL
                          </span>
                        )}
                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => setSelectedProduct(prod)}
                            className="flex-1 py-2 bg-white/90 hover:bg-[#C9A24B] hover:text-[#0A122E] text-[#2C2419] text-[11px] font-semibold tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Eye size={12} />
                            <span>Quick View</span>
                          </button>
                          <button
                            onClick={() => handleAddToCart(prod)}
                            className="p-2 bg-[#C9A24B] hover:bg-[#E8D08D] text-[#0A122E] rounded-sm"
                            title="Add to Bag"
                          >
                            <ShoppingBag size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1 text-[#C9A24B]">
                          <Star size={12} />
                          <span className="text-[11px] font-medium text-[#2C2419]/70">
                            {prod.rating} ({prod.reviewsCount})
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-[#162143] truncate">
                          {prod.name}
                        </h3>
                        <p className="text-xs text-[#8F6D23] italic truncate">
                          {prod.subtitle}
                        </p>
                        <div className="pt-2 flex justify-between items-center border-t border-[#C9A24B]/15">
                          <span className="font-serif text-xl font-bold text-[#2C2419]">
                            ${prod.price}
                          </span>
                          <button
                            onClick={() => setSelectedProduct(prod)}
                            className="text-[11px] text-[#8F6D23] uppercase tracking-wider font-semibold underline underline-offset-4"
                          >
                            Ritual Notes
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card3D>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: SANCTUARY ================= */}
        {page === 'Sanctuary' && (
          <div className="w-full pt-28 pb-20">
            <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
                <Sparkles size={12} className="text-[#C9A24B]" />
                <span>The Inner Chamber</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
                The Daily Sanctuary
              </h1>
              <p className="font-serif text-lg md:text-xl text-[#2C2419]/75 italic max-w-2xl mx-auto leading-relaxed">
                Step into stillness. Breathe with the rhythm of the cosmos and calibrate your nervous system.
              </p>
            </section>

            {/* Interactive Breathwork Chamber */}
            <section className="py-16 px-6 md:px-12 max-w-3xl mx-auto text-center">
              <div className="p-10 bg-gradient-to-b from-[#101B42] to-[#0A122E] text-[#FAF5EB] rounded-sm border border-[#C9A24B]/40 shadow-2xl space-y-8">
                <h3 className="font-serif text-3xl text-[#E8D08D]">
                  4-7-8 Harmonic Breathwork
                </h3>
                <p className="text-xs text-[#EDE6D6]/70 max-w-md mx-auto italic">
                  Synchronize your nervous system with harmonic sine frequencies.
                </p>

                <div className="relative w-48 h-48 mx-auto flex items-center justify-center my-6">
                  <div
                    className={`absolute inset-0 rounded-full border-2 border-[#C9A24B] transition-all duration-1000 ${
                      isBreathingActive
                        ? breathPhase === 'Inhale'
                          ? 'scale-125 bg-[#C9A24B]/20 blur-sm'
                          : breathPhase === 'Hold'
                          ? 'scale-125 bg-[#C9A24B]/30'
                          : 'scale-90 bg-transparent'
                        : 'scale-100'
                    }`}
                  />
                  <div className="relative z-10 text-center">
                    <p className="font-serif text-2xl font-bold text-[#E8D08D]">
                      {isBreathingActive ? breathPhase : 'Ready'}
                    </p>
                    <p className="text-xs text-[#EDE6D6]/60 uppercase tracking-widest">
                      {isBreathingActive ? `${breathCount}s` : 'Tap to Start'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsBreathingActive(!isBreathingActive);
                    if (!isBreathingActive) {
                      setBreathPhase('Inhale');
                      setBreathCount(4);
                    }
                  }}
                  className="bg-[#C9A24B] text-[#0A122E] px-8 py-3 text-xs font-semibold uppercase tracking-widest rounded-sm shadow-md"
                >
                  {isBreathingActive ? 'Pause Breathwork' : 'Begin Sacred Breathing'}
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ================= PAGE: CONTACT ================= */}
        {page === 'Contact' && (
          <div className="w-full pt-28 pb-20">
            <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
                <Sparkles size={12} className="text-[#C9A24B]" />
                <span>The Concierge Portal</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
                Let's Connect
              </h1>
              <p className="font-serif text-lg md:text-xl text-[#2C2419]/75 italic max-w-xl mx-auto leading-relaxed">
                This is a sacred space. Share what is stirring in your heart.
              </p>
            </section>

            <section className="py-16 px-6 md:px-12 max-w-4xl mx-auto">
              <div className="p-8 md:p-14 bg-gradient-to-b from-[#101B42] via-[#0A122E] to-[#0A1129] text-[#FAF4E8] rounded-sm shadow-2xl border border-[#C9A24B]/40">
                {contactSubmitted ? (
                  <div className="py-16 text-center space-y-6">
                    <CheckCircle2 size={48} className="mx-auto text-[#C9A24B]" />
                    <h3 className="font-serif text-3xl text-[#FAF5EB]">
                      Your Message Has Been Received
                    </h3>
                    <p className="text-sm text-[#EDE6D6]/80 max-w-md mx-auto italic">
                      Thank you, beloved. Our sanctuary concierge will respond within 24–48 hours.
                    </p>
                    <button
                      onClick={() => setContactSubmitted(false)}
                      className="text-xs uppercase tracking-widest text-[#E8D08D] border-b border-[#C9A24B] pb-1"
                    >
                      Send Another Transmission
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sound.playChime(528, 3);
                      setContactSubmitted(true);
                    }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                          Your Sacred Name
                        </label>
                        <input
                          type="text"
                          required
                          value={contactData.name}
                          onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                          className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B]"
                          placeholder="How do you wish to be called?"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                          Your Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={contactData.email}
                          onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                          className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B]"
                          placeholder="Where may we reach you?"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                        Your Transmission
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={contactData.message}
                        onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                        className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B]"
                        placeholder="What brings you to this threshold?"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#C9A24B] hover:bg-[#E8D08D] text-[#0A122E] py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl flex items-center justify-center gap-2"
                    >
                      <span>Transmit To Sælig Sanctuary</span>
                      <Send size={14} />
                    </button>
                  </form>
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0A122E] text-[#FAF5EB] pt-16 pb-12 border-t border-[#C9A24B]/30">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <span className="font-serif text-2xl tracking-[0.2em]">SÆLIG</span>
            <p className="text-xs text-[#EDE6D6]/70 leading-relaxed italic">
              A luxury transformational brand sanctuary for the woman in her becoming.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#E8D08D] font-semibold">Explore</h4>
            <div className="space-y-2 text-xs text-[#EDE6D6]/80 flex flex-col">
              <button onClick={() => setPage('Home')} className="hover:text-[#E8D08D] text-left">Home</button>
              <button onClick={() => setPage('Story')} className="hover:text-[#E8D08D] text-left">The Story</button>
              <button onClick={() => setPage('Offerings')} className="hover:text-[#E8D08D] text-left">Sacred Offerings</button>
              <button onClick={() => setPage('Product')} className="hover:text-[#E8D08D] text-left">The Capsule</button>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#E8D08D] font-semibold">Sanctuary</h4>
            <div className="space-y-2 text-xs text-[#EDE6D6]/80 flex flex-col">
              <button onClick={() => setPage('Sanctuary')} className="hover:text-[#E8D08D] text-left">Daily Breathwork</button>
              <button onClick={() => setPage('Offerings')} className="hover:text-[#E8D08D] text-left">Oracle Deck</button>
              <button onClick={() => setPage('Contact')} className="hover:text-[#E8D08D] text-left">1:1 Mentorship</button>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#E8D08D] font-semibold">Transmission</h4>
            <p className="text-xs text-[#EDE6D6]/70 leading-relaxed">
              Receive quiet whispers and ceremonial drops in your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="bg-white/10 border border-[#C9A24B]/30 px-3 py-2 text-xs rounded text-white focus:outline-none w-full"
              />
              <button
                onClick={() => sound.playChime(528, 1.5)}
                className="bg-[#C9A24B] text-[#0A122E] px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded"
              >
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#EDE6D6]/50 gap-4">
          <p>© {new Date().getFullYear()} SÆLIG Sanctuary. All Rights Reserved.</p>
          <p className="italic">"You are not building yourself from nothing. You are remembering."</p>
        </div>
      </footer>

      {/* ================= CART DRAWER ================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#FAF5EC] text-[#2C2419] shadow-2xl flex flex-col justify-between border-l border-[#C9A24B]/30">
              <div className="p-6 border-b border-[#C9A24B]/20 flex items-center justify-between bg-[#F4EDE0]">
                <div className="flex items-center gap-2.5">
                  <Sparkles size={18} className="text-[#C9A24B]" />
                  <h2 className="font-serif text-2xl tracking-wide font-normal">Sacred Vessel Bag</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-1.5 hover:bg-black/5 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#C9A24B]/15">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <p className="font-serif text-xl italic">Your vessel bag is empty.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="py-4 flex gap-4 items-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded border border-[#C9A24B]/20"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-base font-medium truncate">{item.product.name}</h4>
                        <p className="text-xs text-[#8F6D23]">${item.product.price} each</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.product.id, -1)}
                            className="p-1 border rounded"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.product.id, 1)}
                            className="p-1 border rounded"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                      <button onClick={() => handleRemoveFromCart(item.product.id)}>
                        <Trash2 size={16} className="text-red-700/60 hover:text-red-800" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-[#F4EDE0] border-t border-[#C9A24B]/20 space-y-4">
                  <div className="flex justify-between font-serif text-xl font-bold">
                    <span>Total Balance</span>
                    <span className="text-[#8F6D23]">${cartSubtotal}</span>
                  </div>
                  <button
                    onClick={() => {
                      sound.playChime(528, 2);
                      alert("Thank you for choosing Sælig. Your sacred reservation is confirmed.");
                    }}
                    className="w-full bg-[#C9A24B] hover:bg-[#E8D08D] text-[#0A122E] py-3.5 text-xs font-semibold tracking-widest uppercase rounded shadow-md"
                  >
                    Proceed to Sacred Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= PRODUCT QUICK VIEW MODAL ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
          <div className="relative w-full max-w-3xl bg-[#FAF5EC] rounded-sm shadow-2xl border border-[#C9A24B]/40 overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80"
            >
              <X size={18} />
            </button>
            <div className="p-6 bg-[#F2E8D5] flex items-center justify-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full aspect-square object-cover rounded shadow-md border border-[#C9A24B]/30"
              />
            </div>
            <div className="p-6 space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1A233D]">{selectedProduct.name}</h3>
                <p className="text-xs text-[#8F6D23] italic">{selectedProduct.subtitle}</p>
                <p className="font-serif text-2xl font-bold text-[#2C2419] mt-2">${selectedProduct.price}</p>
                <p className="text-xs text-[#2C2419]/80 mt-3 leading-relaxed">{selectedProduct.description}</p>
                <div className="mt-4 p-3 bg-[#F0E6D2] border-l-2 border-[#C9A24B] rounded-r">
                  <p className="text-xs italic text-[#2C2419]/80">"{selectedProduct.ritualInstructions}"</p>
                </div>
              </div>
              <button
                onClick={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="w-full bg-[#C9A24B] text-[#0A122E] py-3 text-xs uppercase tracking-widest font-semibold rounded shadow-md"
              >
                Add to Vessel Bag (${selectedProduct.price})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
