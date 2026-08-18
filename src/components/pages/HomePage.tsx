import React, { useState } from 'react';
import { PageType, Product } from '../../types';
import { IMAGES, PRODUCTS } from '../../data/mockData';
import { Card3D } from '../common/Card3D';
import { SideWave, FlowWave, Divider, Star, Sun } from '../common/Icons';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, ArrowRight, Eye, Heart, Image as ImageIcon } from 'lucide-react';

interface HomePageProps {
  setPage: (page: PageType) => void;
  onOpenProduct: (product: Product) => void;
}

const HERO_ATMOSPHERES = [
  {
    name: "Golden Awakening",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop",
    quote: "She is the woman who has walked through the fire and emerged luminous."
  },
  {
    name: "Luminous Rebirth",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1920&auto=format&fit=crop",
    quote: "She knows her worth is not earned, it is inherent. She creates from overflow."
  },
  {
    name: "Sacred Stillness",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop",
    quote: "This is not about becoming someone new. It is about remembering who you are."
  }
];

export const HomePage: React.FC<HomePageProps> = ({ setPage, onOpenProduct }) => {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  const featuredOfferings = [
    {
      title: "Reborn Cards",
      text: "Sacred guidance for your journey of rebirth. Each card a portal to deeper inner wisdom.",
      img: IMAGES.OFFER_REBORN,
      tag: "ORACLE DECK",
      action: () => setPage('Offerings')
    },
    {
      title: "Sovereign Coaching",
      text: "One-on-one sacred containers for women ready to shed, rebuild, and rise into wholeness.",
      img: IMAGES.OFFER_COACHING,
      tag: "1:1 MENTORSHIP",
      action: () => setPage('Offerings')
    },
    {
      title: "Ritual Skincare",
      text: "Luxury 24k gold formulations to honor your vessel. Self-care reimagined as daily ceremony.",
      img: IMAGES.OFFER_SKINCARE,
      tag: "BOTANICAL ALCHEMY",
      action: () => setPage('Product')
    },
  ];

  return (
    <div id="page-home" className="w-full bg-[#F8F3E9] text-[#2C2419] overflow-x-hidden">
      {/* ================= HERO SECTION (FULL WIDTH) ================= */}
      <section
        id="home-hero-section"
        className="relative min-h-[95vh] flex items-center justify-start bg-cover bg-center overflow-hidden transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(10, 18, 46, 0.40) 0%, rgba(10, 18, 46, 0.75) 100%), url(${HERO_ATMOSPHERES[activeHeroIdx].image})`,
        }}
      >
        {/* Ambient celestial lights */}
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-[#C9A24B]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#27448F]/25 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative Wave in Hero */}
        <SideWave height={340} color="#E8D08D" style={{ right: '4%', top: '20%' }} />

        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-36 pb-20 relative z-10">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full midnight-glass border-[#C9A24B]/40 text-[#E8D08D] text-xs uppercase tracking-widest font-medium">
              <Star size={12} color="#C9A24B" />
              <span>Sacred Vessels · Transformational Arts</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#FAF5EB] tracking-wide leading-[1.06]">
              The Reborn <br />
              <span className="italic text-[#E8D08D] font-light">Woman</span>
            </h1>

            <div className="midnight-glass p-6 md:p-8 rounded-sm text-[#FAF5EB]/90 space-y-4 max-w-xl text-sm md:text-base leading-relaxed italic border-l-2 border-[#C9A24B]">
              <p>
                {HERO_ATMOSPHERES[activeHeroIdx].quote} She knows her worth is not earned, it is inherent. She creates from overflow, never depletion.
              </p>
              <p className="not-italic text-xs tracking-wider uppercase text-[#E8D08D] font-semibold pt-1">
                This is not about becoming someone new. It is about remembering who you have always been.
              </p>
            </div>

            {/* Atmosphere selection tabs */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[#E8D08D]/70 font-semibold mr-1 flex items-center gap-1">
                <Sparkles size={11} className="text-[#C9A24B]" />
                Atmosphere:
              </span>
              {HERO_ATMOSPHERES.map((atm, i) => (
                <button
                  key={atm.name}
                  onClick={() => {
                    soundSanctuary.playChime(528 + i * 50, 1.2);
                    setActiveHeroIdx(i);
                  }}
                  className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
                    activeHeroIdx === i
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
                id="hero-begin-here-btn"
                onClick={() => {
                  soundSanctuary.playChime(528, 2);
                  setPage('Product');
                }}
                className="btn-gold-shimmer text-[#0A122E] px-8 py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl flex items-center gap-2"
              >
                <span>Enter The Collection</span>
                <ArrowRight size={15} />
              </button>

              <button
                id="hero-read-story-btn"
                onClick={() => {
                  soundSanctuary.playChime(432, 1.5);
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

      {/* ================= TESTIMONIAL & EMBODIMENT ================= */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <SideWave height={240} style={{ left: '-28px', top: '10%' }} />
            <Card3D maxTilt={10}>
              <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white">
                <img
                  src={IMAGES.HOME_MEDITATION}
                  alt="Sovereign Meditation"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop";
                  }}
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

      {/* ================= PHILOSOPHY SECTION ================= */}
      <section className="relative py-12 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        {/* Flow Wave Background */}
        <FlowWave width={540} height={400} style={{ right: '-5%', top: '30%', zIndex: 0 }} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <SideWave height={280} style={{ left: '-30px', top: '5%' }} />
            <Card3D maxTilt={12}>
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white">
                <img
                  src={IMAGES.HOME_PHILOSOPHY}
                  alt="Woman in contemplation"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop";
                  }}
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
                <em className="text-[#8F6D23] font-serif font-medium">Sælig</em> is Old English for "blessed" or "prosperous" — a word rooted in the ancient understanding of life as a sacred cycle of death and rebirth, and in the quiet wisdom that emerges when both are honored with reverence.
              </p>
              <p>
                It speaks to a state of being that is not chased, earned, or proven, but remembered — an effortless return to what has always resided within your spirit.
              </p>
              <p>
                This is a space created for women who are done performing. Done shrinking themselves to fit into rooms that cannot hold their expansion. Done waiting for permission to take up space, choose themselves, and live fully in their sovereign truth.
              </p>
              <p className="font-serif text-base italic text-[#1A2440] pt-1">
                Here, power is reclaimed gently. Beauty is intentional. And becoming is honored as a sacred ceremony, not a hurried destination.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  soundSanctuary.playChime(528, 1);
                  setPage('Sanctuary');
                }}
                className="text-xs tracking-widest uppercase border-b-2 border-[#C9A24B] pb-1 text-[#2C2419] hover:text-[#C9A24B] transition-colors font-semibold inline-flex items-center gap-2"
              >
                <span>Read The Sanctuary Guideposts</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ================= SACRED TOOLS SHOWCASE ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440]">
            Sacred Tools for Your Transformation
          </h2>
          <p className="text-sm md:text-base text-[#2C2419]/70 italic">
            Each offering is an intentional catalyst crafted to support you during the quiet in-between moments of metamorphosis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredOfferings.map((card) => (
            <Card3D key={card.title} maxTilt={10} className="h-full">
              <div
                className="h-[420px] rounded-sm overflow-hidden relative p-8 flex flex-col justify-between shadow-xl border border-[#C9A24B]/30 group cursor-pointer"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(10, 18, 46, 0.2) 0%, rgba(10, 18, 46, 0.85) 100%), url(${card.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                onClick={card.action}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-widest uppercase px-3 py-1 bg-[#0A122E]/80 backdrop-blur-sm text-[#E8D08D] rounded border border-[#C9A24B]/30">
                    {card.tag}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#C9A24B] group-hover:text-[#0A122E] transition-all">
                    <ArrowRight size={14} />
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#FAF5EB]">
                    {card.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#EDE6D6]/80 leading-relaxed">
                    {card.text}
                  </p>
                  <div className="pt-2 text-[11px] text-[#E8D08D] font-medium tracking-wider uppercase flex items-center gap-1">
                    <span>Explore Offering</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            id="home-explore-offerings-btn"
            onClick={() => {
              soundSanctuary.playChime(639, 1.5);
              setPage('Offerings');
            }}
            className="border border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A122E] text-[#C9A24B] px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm"
          >
            View All Sacred Offerings
          </button>
        </div>
      </section>

      {/* ================= CURATED NEW ARRIVALS PREVIEW ================= */}
      <section className="py-16 bg-[#F1E8D8] px-6 md:px-12 border-y border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#8F6D23] font-medium mb-1">
                The First Capsule
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A2440]">
                Featured Sacraments & Adornments
              </h2>
            </div>
            <button
              onClick={() => setPage('Product')}
              className="text-xs tracking-widest uppercase text-[#8F6D23] hover:text-[#2C2419] font-semibold flex items-center gap-1.5"
            >
              <span>View Full 12-Piece Collection</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map((prod) => (
              <Card3D key={prod.id} maxTilt={8} className="h-full">
                <div className="bg-[#FAF5EC] p-4 rounded-sm border border-[#C9A24B]/20 flex flex-col justify-between h-full shadow-md group">
                  <div className="relative aspect-square rounded-sm overflow-hidden bg-[#ECE1CD] mb-4">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop";
                      }}
                    />
                    <button
                      onClick={() => onOpenProduct(prod)}
                      className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs tracking-widest uppercase font-medium"
                    >
                      <Eye size={14} />
                      <span>Inspect 3D Ritual</span>
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-serif text-lg font-medium text-[#1C2644] truncate">
                        {prod.name}
                      </h3>
                      <span className="font-serif font-bold text-sm text-[#8F6D23]">
                        ${prod.price}
                      </span>
                    </div>
                    <p className="text-xs text-[#2C2419]/60 italic truncate">
                      {prod.subtitle}
                    </p>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ASCENSION (ARE YOU READY) ================= */}
      <section className="py-24 px-6 md:px-12 text-center max-w-4xl mx-auto space-y-8">
        <Sun size={76} color="#C9A24B" className="mx-auto opacity-90 animate-spin" style={{ animationDuration: '36s' }} />

        <div className="space-y-3">
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1A2440]">
            Are You Ready?
          </h2>
          <p className="font-serif text-lg md:text-2xl text-[#2C2419]/80 italic max-w-xl mx-auto leading-relaxed">
            To step into the life you were always meant to live.
            <br />
            To honor the woman you are becoming.
          </p>
        </div>

        <div>
          <button
            id="home-bottom-cta-btn"
            onClick={() => {
              soundSanctuary.playChime(528, 2.5);
              setPage('Contact');
            }}
            className="btn-gold-shimmer text-[#0A122E] px-10 py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl"
          >
            Begin Your Sacred Ceremony
          </button>
        </div>
      </section>
    </div>
  );
};
