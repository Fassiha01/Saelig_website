import React from 'react';
import { PageType } from '../../types';
import { IMAGES, BELIEFS } from '../../data/mockData';
import { Card3D } from '../common/Card3D';
import { SideWave, FlowWave, Divider, Star } from '../common/Icons';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, ArrowRight } from 'lucide-react';

interface StoryPageProps {
  setPage: (page: PageType) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ setPage }) => {
  const capsuleTimeline = [
    {
      title: "The Skincare",
      tag: "INNER LUMINESCENCE",
      text: "The Skincare is designed to help you glow from within. It's not about covering up; it's about feeling deeply radiant in your own skin again, even on the hardest and most vulnerable days.",
      img: IMAGES.STORY_SKINCARE,
      side: "right" as const
    },
    {
      title: "The Rebirth Robe",
      tag: "THE MORNING THRESHOLD",
      text: "The Rebirth Robe is what you wear in those first mornings — the ones after the tears, or the deep breaths, or the quiet decision to finally choose yourself above external validation.",
      img: IMAGES.STORY_ROBE,
      side: "left" as const
    },
    {
      title: "The Becoming Set",
      tag: "EFFORTLESS SOFTNESS",
      text: "The Becoming Set is for those everyday in-between moments — school drop-offs, studio visits, grocery runs — where you want to feel soft, beautiful, and grounded, even if you're not fully 'healed' yet.",
      img: IMAGES.STORY_BECOMING,
      side: "right" as const
    },
    {
      title: "The Sælig Ring",
      tag: "ANCHOR OF AUTHORITIES",
      text: "The Sælig Ring is a physical golden reminder worn upon your hand that whispers: 'I am becoming.' A sovereign seal of your commitment to yourself.",
      img: IMAGES.STORY_RING,
      side: "left" as const
    },
  ];

  return (
    <div id="page-story" className="w-full bg-[#F8F3E9] text-[#2C2419] pt-28 pb-20 overflow-x-hidden">
      {/* Header Introduction */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
          <Sparkles size={12} className="text-[#C9A24B]" />
          <span>The Genesis Transmission</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1A2440] font-normal leading-tight">
          The Story Behind Sælig
        </h1>

        <blockquote className="font-serif text-lg md:text-2xl text-[#2C2419]/80 italic max-w-2xl mx-auto leading-relaxed border-y border-[#C9A24B]/30 py-6">
          "For the first time in a long time, I feel something again. Not just hope — but meaning. Not just survival — but desire. A spark that had almost burned out is starting to glow again."
        </blockquote>
      </section>

      {/* Narrative Section: Inside & Out */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A2440]">
              I'm in the Process Inside and Out.
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-[#2C2419]/85">
              <p>
                Healing my skin. Taking my supplements. Changing how I speak to myself when no one else is listening. Washing my face like it's a sacred ritual, not a rushed evening chore.
              </p>
              <p>
                After years of overgiving. After being tired to the bone. After pouring everything into everyone else and wondering why my own well ran completely dry.
              </p>
              <p>
                I had a dream once to create clothing. And I loved the idea, but deep down, I wasn't lit up by it. Now I know why. Because <em>this</em> was the dream I was meant to chase. Not just surface style, but sacred substance. Not just fashion, but deep cellular healing. Not just products, but a golden path back to myself.
              </p>
              <p className="font-serif text-lg italic text-[#8F6D23]">
                If you're healing, you're not alone. If you're glowing quietly, I see you. This is for every woman in her becoming. This is Sælig.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <SideWave height={280} style={{ right: '-24px', top: '10%' }} flip />
            <Card3D maxTilt={10}>
              <div className="aspect-[4/5] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white">
                <img
                  src={IMAGES.STORY_HERO}
                  alt="Woman walking in sovereign light"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop";
                  }}
                />
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* Architectural Temple Gallery Banner (Full Width) */}
      <section className="my-10 w-full overflow-hidden relative">
        <div className="aspect-[21/9] max-h-[500px] w-full relative">
          <img
            src={IMAGES.STORY_HALLWAY}
            alt="Sacred Sanctuary Pillars"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1800&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A122E]/80 via-transparent to-transparent flex items-end p-8 md:p-16">
            <p className="font-serif text-xl sm:text-3xl text-[#FAF5EB] italic max-w-xl">
              "A space created for those who understand that rebirth requires a quiet, honored container."
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* Capsule Timeline */}
      <section className="py-16 px-6 md:px-12 max-w-6xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440]">
            The Intention Behind the First Capsule
          </h2>
          <p className="text-sm md:text-base text-[#2C2419]/75 leading-relaxed">
            This first collection is more than tangible objects — it is a physical reflection of a woman in sacred transition. Each piece supports you during the in-between moments where you have outgrown the old, yet are gently unfurling into the new.
          </p>
        </div>

        {/* Center Golden Line */}
        <div className="hidden md:block absolute left-1/2 top-48 bottom-24 w-[1px] bg-[#C9A24B]/40 transform -translate-x-1/2" />

        <div className="space-y-16 md:space-y-24 relative">
          {capsuleTimeline.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                item.side === 'left' ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative">
                <Card3D maxTilt={10}>
                  <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop";
                      }}
                    />
                  </div>
                </Card3D>
              </div>

              {/* Timeline Center Node (Desktop) */}
              <div className="hidden md:flex items-center justify-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-[#0A122E] border-2 border-[#C9A24B] flex items-center justify-center text-[#C9A24B]">
                  <Star size={12} color="#C9A24B" />
                </div>
              </div>

              {/* Text Side */}
              <div
                className={`w-full md:w-1/2 space-y-3 ${
                  item.side === 'left' ? 'md:text-right' : 'md:text-left'
                }`}
              >
                <span className="text-[10px] tracking-widest uppercase text-[#8F6D23] font-bold">
                  {item.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A2440]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#2C2419]/80 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* What We Believe */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs uppercase tracking-widest text-[#8F6D23] font-medium">
              Sovereign Tenets
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440]">
              What We Believe
            </h2>
            <p className="text-sm italic text-[#2C2419]/70">
              Guideposts to reclaiming, honoring, and embodying your true, whole self without compromise.
            </p>

            <Card3D maxTilt={10}>
              <div className="aspect-[4/5] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white mt-6">
                <img
                  src={IMAGES.STORY_WALKING}
                  alt="Woman in golden hour light"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=1000&auto=format&fit=crop";
                  }}
                />
              </div>
            </Card3D>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {BELIEFS.map((b, i) => (
              <div
                key={b.title}
                className="p-6 bg-[#F1E7D6] rounded-sm border border-[#C9A24B]/20 space-y-2 hover:border-[#C9A24B] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif text-base font-bold text-[#8F6D23]">
                    0{i + 1}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1A2440] font-medium">
                    {b.title}
                  </h3>
                </div>
                <p className="text-sm text-[#2C2419]/80 leading-relaxed pl-8">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Woman We Serve Declaration */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto bg-[#F2E8D7] rounded-sm border border-[#C9A24B]/30 my-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <Card3D maxTilt={10}>
              <div className="aspect-[4/5] rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-2xl bg-white">
                <img
                  src={IMAGES.STORY_ARCHWAY}
                  alt="Woman in sacred archway"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop";
                  }}
                />
              </div>
            </Card3D>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A2440]">
              The Woman We Serve
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-[#2C2419]/85">
              <p>
                She is not defined by the limitations of age, the labels of her profession, or the shifting tides of external circumstance. She has transcended the need for a curated identity and no longer seeks validation from a world she has outgrown.
              </p>
              <p>
                Instead, she is defined by an unwavering willingness to face herself without flinching, to stand in the center of her own truth, even when the silence is deafening.
              </p>
              <p>
                She has walked through the fires of transformation whether chosen or thrust upon her, and emerged with her essence intact. She seeks depth over distraction, presence over performance, inner knowing over external applause.
              </p>
              <p className="font-serif text-lg italic text-[#8F6D23] pt-2">
                She is you. She is us. She is the breathing, luminous embodiment of the collective feminine spirit that has finally decided to stop waiting.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  soundSanctuary.playChime(528, 2);
                  setPage('Offerings');
                }}
                className="btn-gold-shimmer text-[#0A122E] px-8 py-3.5 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-md inline-flex items-center gap-2"
              >
                <span>Step Into The Offerings</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
