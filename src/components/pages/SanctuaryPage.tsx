import React from 'react';
import { PageType } from '../../types';
import { DAILY_PRACTICES } from '../../data/mockData';
import { BreathworkWidget } from '../widgets/BreathworkWidget';
import { Divider, Moon, Star, Compass, Sun } from '../common/Icons';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, Heart, Wind, Shield } from 'lucide-react';

interface SanctuaryPageProps {
  setPage: (page: PageType) => void;
}

export const SanctuaryPage: React.FC<SanctuaryPageProps> = ({ setPage }) => {
  const guideposts = [
    {
      num: "01",
      title: "You Are Not Broken",
      text: "The societal narrative that you need to be constantly repaired is a lie. You are not a problem to be solved or an unfinished project. You are a woman in the sacred process of remembering your origin.",
    },
    {
      num: "02",
      title: "Transformation Is a Sacred Spiral",
      text: "Growth is not a relentless upward trajectory. There will be days when you feel luminous, and days when you must rest in the dark soil of the void. Both are holy.",
    },
    {
      num: "03",
      title: "Your Intuition Is Supreme Authority",
      text: "No guru, institution, or algorithm knows what your vessel requires better than you do. The work is not to seek outside approval, but to quiet the noise and listen to the ancient whispers within.",
    },
    {
      num: "04",
      title: "Rest Is Holy Rebellion",
      text: "In an exhausted world that glorifies frantic extraction, resting without guilt is an act of supreme sovereignty. You do not earn your right to exist through labor.",
    },
    {
      num: "05",
      title: "Creation Arises from Overflow",
      text: "When you create from depletion, you breed resentment. When you nurture your own vessel first, whatever flows from your hands is infused with radiant abundance.",
    },
    {
      num: "06",
      title: "The Return to Being",
      text: "You don't need to be fixed or modified. You need to be witnessed in your full, unfiltered truth and held in unconditional reverence.",
    },
  ];

  return (
    <div id="page-sanctuary" className="w-full bg-[#F8F3E9] text-[#2C2419] pt-28 pb-20 overflow-x-hidden">
      {/* Sanctuary Header */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
          <Moon size={14} color="#C9A24B" />
          <span>The Sovereign Inner Sanctum</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
          The Sanctuary
        </h1>

        <p className="font-serif text-lg md:text-xl text-[#2C2419]/75 italic max-w-2xl mx-auto leading-relaxed">
          A dedicated sanctuary for the philosophy, daily mindfulness practices, and timeless truths that anchor the Reborn Woman.
        </p>
      </section>

      <Divider />

      {/* Numbered Guideposts (01 - 06) */}
      <section className="py-12 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {guideposts.map((g) => (
            <div
              key={g.num}
              className="p-8 bg-[#FAF5EC] rounded-sm border border-[#C9A24B]/25 shadow-md flex gap-6 hover:border-[#C9A24B] transition-all"
            >
              <span className="font-serif text-3xl font-bold text-[#C9A24B] opacity-80 flex-shrink-0">
                {g.num}
              </span>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-[#162143] font-medium">
                  {g.title}
                </h3>
                <p className="text-xs md:text-sm text-[#2C2419]/80 leading-relaxed">
                  {g.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ================= INTERACTIVE BREATHWORK SPHERE ================= */}
      <section className="py-8 px-6 md:px-12 max-w-7xl mx-auto">
        <BreathworkWidget />
      </section>

      {/* ================= THE DAILY PRACTICE CONTAINER ================= */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-[#0A122E] via-[#0E1B42] to-[#0A122E] text-[#FAF4E8] my-12 border-y border-[#C9A24B]/30">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FAF4E8]">
              The Daily Circadian Practice
            </h2>
            <p className="text-xs md:text-sm text-[#EDE6D6]/70 italic max-w-md mx-auto">
              Three sacred thresholds to ground your spirit as the sun moves across your sky.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DAILY_PRACTICES.map((dp) => (
              <div
                key={dp.time}
                className="p-6 md:p-8 rounded-sm bg-white/5 border border-[#C9A24B]/20 space-y-4 hover:border-[#C9A24B]/60 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs tracking-widest uppercase text-[#C9A24B] font-semibold border-b border-[#C9A24B]/20 pb-2">
                    <span>{dp.time}</span>
                    <span className="text-[11px] text-white/50">{dp.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#F7EFDD]">
                    {dp.title}
                  </h3>

                  <p className="text-xs md:text-sm text-[#EDE6D6]/80 leading-relaxed">
                    {dp.description}
                  </p>
                </div>

                <div className="p-3 bg-[#C9A24B]/10 rounded border-l-2 border-[#C9A24B] text-xs italic text-[#E8D08D] leading-relaxed">
                  "{dp.mantra}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= A MEDITATION TRANSMISSION ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 text-center max-w-xl mx-auto space-y-6">
        <div className="w-12 h-12 rounded-full border border-[#C9A24B] flex items-center justify-center mx-auto text-[#C9A24B]">
          <Heart size={20} />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl text-[#1A2440]">
          A Meditation of Return
        </h2>

        <div className="font-serif text-base md:text-xl italic text-[#2C2419]/85 leading-loose space-y-3 bg-[#F2E8D7] p-8 md:p-12 rounded-sm border border-[#C9A24B]/30 shadow-md">
          <p>Close your eyes.</p>
          <p>
            Place one hand on your heart.
            <br />
            One hand on your belly.
          </p>
          <p>
            Breathe deeply.
            <br />
            Feel the rhythmic rise and fall of your chest.
            <br />
            The quiet expansion and soft contraction.
          </p>
          <p>
            You are not who you were yesterday.
            <br />
            You are not who you will be tomorrow.
          </p>
          <p>
            You are here.
            <br />
            You are becoming.
          </p>
          <p className="font-bold text-[#8F6D23] pt-2">And that is holy enough.</p>
        </div>
      </section>

      {/* ================= QUOTE BAND ================= */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-[#0C1638] via-[#14265C] to-[#0C1638] text-center text-[#F7EFDD] border-t border-[#C9A24B]/30">
        <blockquote className="font-serif text-2xl sm:text-4xl italic max-w-2xl mx-auto leading-relaxed">
          "This is your sanctuary.
          <br />
          You are safe to unfurl here."
        </blockquote>
      </section>
    </div>
  );
};
