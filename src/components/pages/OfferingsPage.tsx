import React from 'react';
import { PageType, Product } from '../../types';
import { OFFERINGS_DATA, PRODUCTS } from '../../data/mockData';
import { Card3D } from '../common/Card3D';
import { OracleCardWidget } from '../widgets/OracleCardWidget';
import { Divider, Star, SideWave } from '../common/Icons';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

interface OfferingsPageProps {
  setPage: (page: PageType) => void;
  onOpenProduct: (product: Product) => void;
}

export const OfferingsPage: React.FC<OfferingsPageProps> = ({ setPage, onOpenProduct }) => {
  return (
    <div id="page-offerings" className="w-full bg-[#F8F3E9] text-[#2C2419] pt-28 pb-20 overflow-x-hidden">
      {/* Page Header */}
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

      {/* Offerings Main Gallery */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Cards & Skincare */}
          <div className="lg:col-span-6 space-y-16">
            {/* Reborn Cards */}
            <div className="space-y-6">
              <Card3D maxTilt={10}>
                <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white relative">
                  <img
                    src={OFFERINGS_DATA[0].image}
                    alt={OFFERINGS_DATA[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0A122E]/80 backdrop-blur-sm text-[#E8D08D] text-[10px] tracking-widest uppercase px-3 py-1 rounded border border-[#C9A24B]/30">
                    {OFFERINGS_DATA[0].tag}
                  </div>
                </div>
              </Card3D>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1A2440]">
                  {OFFERINGS_DATA[0].title}
                </h2>
                <p className="text-sm text-[#2C2419]/80 leading-relaxed">
                  {OFFERINGS_DATA[0].description}
                </p>

                <ul className="space-y-2 text-xs md:text-sm text-[#2C2419]/85">
                  {OFFERINGS_DATA[0].features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check size={14} className="text-[#C9A24B] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 bg-[#F2E7D5] border-l-2 border-[#C9A24B] rounded-r italic text-xs md:text-sm text-[#8F6D23]">
                  "{OFFERINGS_DATA[0].ritualQuote}"
                </div>

                <div className="pt-2 flex gap-4">
                  <button
                    id="oracle-deck-details-btn"
                    onClick={() => {
                      const cardProduct = PRODUCTS.find((p) => p.category === 'Cards') || PRODUCTS[0];
                      onOpenProduct(cardProduct);
                    }}
                    className="btn-gold-shimmer text-[#0A122E] px-6 py-3 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-md flex items-center gap-2"
                  >
                    <span>Receive The Oracle Deck ($68)</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Skincare Rituals */}
            <div className="space-y-6 pt-8 border-t border-[#C9A24B]/20">
              <Card3D maxTilt={10}>
                <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white relative">
                  <img
                    src={OFFERINGS_DATA[1].image}
                    alt={OFFERINGS_DATA[1].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0A122E]/80 backdrop-blur-sm text-[#E8D08D] text-[10px] tracking-widest uppercase px-3 py-1 rounded border border-[#C9A24B]/30">
                    {OFFERINGS_DATA[1].tag}
                  </div>
                </div>
              </Card3D>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1A2440]">
                  {OFFERINGS_DATA[1].title}
                </h2>
                <p className="text-sm text-[#2C2419]/80 leading-relaxed">
                  {OFFERINGS_DATA[1].description}
                </p>

                <ul className="space-y-2 text-xs md:text-sm text-[#2C2419]/85">
                  {OFFERINGS_DATA[1].features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check size={14} className="text-[#C9A24B] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 bg-[#F2E7D5] border-l-2 border-[#C9A24B] rounded-r italic text-xs md:text-sm text-[#8F6D23]">
                  "{OFFERINGS_DATA[1].ritualQuote}"
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      soundSanctuary.playChime(528, 1);
                      setPage('Product');
                    }}
                    className="border border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A122E] text-[#C9A24B] px-6 py-3 text-xs font-semibold tracking-widest uppercase rounded-sm transition-colors flex items-center gap-2"
                  >
                    <span>View Skincare Formulations</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Coaching & 1:1 Metamorphosis (Staggered offset) */}
          <div className="lg:col-span-6 lg:mt-24 space-y-6">
            <Card3D maxTilt={10}>
              <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white relative">
                <img
                  src={OFFERINGS_DATA[2].image}
                  alt={OFFERINGS_DATA[2].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#0A122E]/80 backdrop-blur-sm text-[#E8D08D] text-[10px] tracking-widest uppercase px-3 py-1 rounded border border-[#C9A24B]/30">
                  {OFFERINGS_DATA[2].tag}
                </div>
              </div>
            </Card3D>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1A2440]">
                {OFFERINGS_DATA[2].title}
              </h2>
              <p className="text-sm text-[#2C2419]/80 leading-relaxed">
                {OFFERINGS_DATA[2].description}
              </p>

              <ul className="space-y-2 text-xs md:text-sm text-[#2C2419]/85">
                {OFFERINGS_DATA[2].features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check size={14} className="text-[#C9A24B] mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-[#F2E7D5] border-l-2 border-[#C9A24B] rounded-r italic text-xs md:text-sm text-[#8F6D23]">
                "{OFFERINGS_DATA[2].ritualQuote}"
              </div>

              <div className="pt-2">
                <button
                  id="apply-coaching-btn"
                  onClick={() => {
                    soundSanctuary.playChime(528, 2);
                    setPage('Contact');
                  }}
                  className="btn-gold-shimmer text-[#0A122E] px-8 py-3.5 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-md inline-flex items-center gap-2"
                >
                  <span>Apply for Private Mentorship</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ================= INTERACTIVE 3D ORACLE PULL ================= */}
      <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <OracleCardWidget />
      </section>

      {/* Bottom Invitation */}
      <section className="py-20 px-6 md:px-12 text-center max-w-3xl mx-auto space-y-6">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440] leading-tight">
          Every offering is an invitation to remember who you have always been.
        </h2>
        <p className="text-sm italic text-[#2C2419]/70">
          Enter with reverence. Step forward in sovereign grace.
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              soundSanctuary.playChime(528, 2);
              setPage('Contact');
            }}
            className="btn-gold-shimmer text-[#0A122E] px-10 py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl"
          >
            Begin Your Journey
          </button>
        </div>
      </section>
    </div>
  );
};
