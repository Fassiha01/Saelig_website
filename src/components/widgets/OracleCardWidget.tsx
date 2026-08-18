import React, { useState } from 'react';
import { ORACLE_CARDS } from '../../data/mockData';
import { OracleCard } from '../../types';
import { Card3D } from '../common/Card3D';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, RefreshCw, Star, Compass } from 'lucide-react';

export const OracleCardWidget: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<OracleCard>(ORACLE_CARDS[0]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  const drawRandomCard = () => {
    soundSanctuary.playChime(639, 2);
    setIsShuffling(true);
    setIsFlipped(false);

    setTimeout(() => {
      const remaining = ORACLE_CARDS.filter((c) => c.id !== selectedCard.id);
      const nextCard = remaining[Math.floor(Math.random() * remaining.length)] || ORACLE_CARDS[0];
      setSelectedCard(nextCard);
      setIsShuffling(false);
      setTimeout(() => {
        soundSanctuary.playChime(528, 2.5);
        setIsFlipped(true);
      }, 300);
    }, 600);
  };

  const handleFlip = () => {
    soundSanctuary.playChime(432, 1.5);
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      id="oracle-interactive-widget"
      className="w-full max-w-4xl mx-auto p-6 md:p-10 rounded-sm bg-gradient-to-b from-[#131F46] via-[#0A122E] to-[#0D193B] text-[#FAF4E8] border border-[#C9A24B]/30 shadow-2xl relative overflow-hidden my-8"
    >
      {/* Decorative stars */}
      <div className="absolute top-4 left-6 text-[#C9A24B]/40 animate-pulse">✦</div>
      <div className="absolute bottom-6 right-8 text-[#C9A24B]/30 animate-pulse">✦</div>

      <div className="text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8D08D] border border-[#C9A24B]/30 px-3 py-1 rounded-full bg-[#C9A24B]/10">
          <Sparkles size={12} className="text-[#C9A24B]" />
          <span>Interactive 3D Portal</span>
        </div>
        <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#FAF4E8]">
          Daily Rebirth Oracle Pull
        </h3>
        <p className="text-xs md:text-sm text-[#EDE6D6]/70 max-w-md mx-auto italic">
          Clear your mind. Hold your inner inquiry in your heart, then tap the card to reveal your sovereign alignment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* 3D Flippable Card Column */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div
            className={`perspective-1000 w-64 h-96 cursor-pointer transition-transform duration-500 ${
              isShuffling ? 'scale-95 rotate-3 opacity-60' : 'scale-100'
            }`}
            onClick={handleFlip}
          >
            <div
              className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
              style={{
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Card Back */}
              <div
                className="absolute inset-0 w-full h-full rounded-md p-4 bg-gradient-to-br from-[#1E2E64] to-[#0A122E] border-2 border-[#C9A24B] shadow-2xl flex flex-col items-center justify-between backface-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="w-full flex justify-between text-[10px] text-[#C9A24B] tracking-widest uppercase">
                  <span>SÆLIG</span>
                  <span>ORACLE</span>
                </div>

                <div className="relative flex flex-col items-center justify-center gap-3">
                  <div className="w-24 h-24 rounded-full border border-[#C9A24B]/40 flex items-center justify-center bg-[#C9A24B]/10 animate-spin" style={{ animationDuration: '40s' }}>
                    <Compass size={48} color="#C9A24B" />
                  </div>
                  <span className="font-serif text-sm text-[#E8D08D] tracking-widest uppercase">
                    Tap To Reveal Truth
                  </span>
                </div>

                <div className="text-[10px] text-[#C9A24B]/60 tracking-widest">
                  PORTAL 528HZ
                </div>
              </div>

              {/* Card Front */}
              <div
                className="absolute inset-0 w-full h-full rounded-md p-6 bg-gradient-to-b from-[#FAF5EC] to-[#EAE0CD] text-[#2C2419] border-2 border-[#C9A24B] shadow-2xl flex flex-col justify-between backface-hidden"
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div>
                  <div className="flex justify-between items-center text-[10px] text-[#8F6D23] font-bold tracking-widest uppercase pb-2 border-b border-[#C9A24B]/30">
                    <span>{selectedCard.number}</span>
                    <span>{selectedCard.element} Element</span>
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[#162143] mt-3 leading-tight">
                    {selectedCard.title}
                  </h4>
                  <p className="text-xs text-[#8F6D23] italic mt-0.5">
                    {selectedCard.subtitle}
                  </p>
                </div>

                <div className="p-3 bg-white/70 rounded border border-[#C9A24B]/20 text-xs italic text-[#2C2419]/90 leading-relaxed">
                  "{selectedCard.mantra}"
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[9px] text-[#C9A24B] tracking-widest uppercase font-semibold">
                  <Star size={10} color="#C9A24B" />
                  <span>Sælig Sovereign Card</span>
                  <Star size={10} color="#C9A24B" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              id="flip-oracle-card-btn"
              onClick={handleFlip}
              className="text-xs tracking-wider uppercase px-4 py-2 border border-[#C9A24B]/50 hover:bg-[#C9A24B]/20 rounded-sm transition-colors text-[#E8D08D]"
            >
              {isFlipped ? 'Show Reverse' : 'Flip to Reveal'}
            </button>
            <button
              id="draw-new-oracle-card-btn"
              onClick={drawRandomCard}
              disabled={isShuffling}
              className="text-xs tracking-wider uppercase px-4 py-2 bg-[#C9A24B] hover:bg-[#E8D08D] text-[#0A122E] font-semibold rounded-sm transition-colors flex items-center gap-1.5"
            >
              <RefreshCw size={12} className={isShuffling ? 'animate-spin' : ''} />
              <span>Shuffle Deck</span>
            </button>
          </div>
        </div>

        {/* Guidance Reading Column */}
        <div className="md:col-span-7 bg-white/5 p-6 md:p-8 rounded-sm border border-[#C9A24B]/20 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#C9A24B] tracking-widest uppercase">
            <Sparkles size={14} />
            <span>Card Synthesis & Ritual Guidance</span>
          </div>

          <h4 className="font-serif text-2xl md:text-3xl text-[#FAF4E8]">
            {selectedCard.title}
          </h4>

          <div className="p-4 bg-[#C9A24B]/10 border-l-2 border-[#C9A24B] rounded-r text-sm italic text-[#F7EFDD] leading-relaxed">
            "{selectedCard.mantra}"
          </div>

          <div className="space-y-2 text-xs md:text-sm text-[#EDE6D6]/80 leading-relaxed">
            <p className="font-medium text-[#E8D08D] uppercase tracking-wider text-xs">
              Daily Application:
            </p>
            <p>{selectedCard.guidance}</p>
          </div>

          <div className="pt-2 text-xs text-[#EDE6D6]/60 border-t border-[#C9A24B]/20 flex items-center justify-between">
            <span>Elemental Resonance: <strong className="text-[#C9A24B]">{selectedCard.element}</strong></span>
            <span className="italic">Deck Card {selectedCard.number} of 52</span>
          </div>
        </div>
      </div>
    </div>
  );
};
