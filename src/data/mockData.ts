import { Product, OracleCard, Belief, DailyPractice, OfferingItem } from '../types';

export const IMAGES = {
  // Main Hero Page Image (Updated with a breathtaking, ethereal luxury golden hour aesthetic)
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
  
  // Individual Luxury Products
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

export const OFFERINGS_DATA: OfferingItem[] = [
  {
    id: "offering-cards",
    title: "Reborn Cards & Daily Oracles",
    subtitle: "A Sacred Portal for Evolution",
    description: "A compendium of daily wisdom, designed to guide your evolution through every season. Each card is a mirror, reflecting the sovereign feminine already dwelling within your spirit.",
    image: IMAGES.OFFER_REBORN,
    tag: "NOW AVAILABLE",
    features: [
      "52 Gilded-edge luxury cards on archival linen cardstock",
      "Comprehensive 160-page companion guidebook with rituals",
      "Handmade velvet-lined keepsake talisman box",
      "Includes digital guided meditations for each card element"
    ],
    ritualQuote: "When you pull a card, you are not predicting the future—you are witnessing your deepest truth in real time."
  },
  {
    id: "offering-skincare",
    title: "Ritual Skincare & Vessel Worship",
    subtitle: "Sacraments for the Living Temple",
    description: "Forthcoming luxury formulations where botanical alchemy meets devotional intention. Self-care reimagined as ceremony, curated for those who understand that radiance begins in the stillness within.",
    image: IMAGES.OFFER_SKINCARE,
    tag: "CAPSULE LAUNCHING",
    features: [
      "24K Gold leaf and wild-harvested botanical actives",
      "Infused with crystal frequencies under celestial alignments",
      "100% sustainable biophotonic violet glass vessels",
      "Dermatologically tested & formulated without synthetic fragrances"
    ],
    ritualQuote: "Washing your face is no longer a chore. It is an altar where you return home to yourself."
  },
  {
    id: "offering-coaching",
    title: "Sovereign 1:1 Mentorship & Journeys",
    subtitle: "Intimate Containers for Metamorphosis",
    description: "Private sacred space for women ready to shed generational conditioning, rebuild their self-concept from sovereignty, and embody their highest calling with absolute clarity.",
    image: IMAGES.OFFER_COACHING,
    tag: "LIMITED INTAKE",
    features: [
      "Bi-weekly 90-minute private transformation sessions via Zoom",
      "Direct private voice & text sanctuary access between sessions",
      "Personalized astrological & subconscious blueprint",
      "Complimentary full Sælig ritual product suite gifted upon entry"
    ],
    ritualQuote: "You don't need someone to fix you. You need a trusted sovereign mirror to witness your magnificent rising."
  }
];
