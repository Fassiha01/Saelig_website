import React, { useState, useEffect } from 'react';
import { soundSanctuary } from '../../utils/audio';
import { Play, Pause, RefreshCw, Wind, Sparkles } from 'lucide-react';

export const BreathworkWidget: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    let timer: number | null = null;
    if (isActive) {
      timer = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // cycle transition
            if (phase === 'Inhale') {
              setPhase('Hold');
              soundSanctuary.playChime(528, 1);
              return 4;
            } else if (phase === 'Hold') {
              setPhase('Exhale');
              soundSanctuary.playChime(432, 1);
              return 6;
            } else if (phase === 'Exhale') {
              setPhase('Rest');
              return 2;
            } else {
              setPhase('Inhale');
              soundSanctuary.playChime(639, 1.2);
              setCyclesCompleted((c) => c + 1);
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, phase]);

  const toggleTimer = () => {
    if (!isActive) {
      soundSanctuary.playChime(528, 2);
      setIsActive(true);
    } else {
      setIsActive(false);
    }
  };

  const resetSession = () => {
    setIsActive(false);
    setPhase('Inhale');
    setSecondsLeft(4);
    setCyclesCompleted(0);
  };

  const getSphereScale = () => {
    if (!isActive) return 'scale-100';
    if (phase === 'Inhale') return 'scale-125 transition-transform duration-[4000ms] ease-out';
    if (phase === 'Hold') return 'scale-125';
    if (phase === 'Exhale') return 'scale-90 transition-transform duration-[6000ms] ease-in';
    return 'scale-95';
  };

  return (
    <div
      id="breathwork-interactive-widget"
      className="w-full max-w-2xl mx-auto my-12 p-8 rounded-sm bg-gradient-to-b from-[#131F46] via-[#0A122E] to-[#0A112B] text-[#FAF4E8] border border-[#C9A24B]/30 shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8D08D] border border-[#C9A24B]/30 px-3 py-1 rounded-full bg-[#C9A24B]/10 mb-4">
        <Wind size={13} className="text-[#C9A24B]" />
        <span>Vessel Breathing Sanctuary</span>
      </div>

      <h3 className="font-serif text-2xl md:text-3xl text-[#FAF4E8] mb-1">
        Sovereign Circadian Breath
      </h3>
      <p className="text-xs text-[#EDE6D6]/70 italic max-w-sm mb-8">
        Sync your nervous system to pure ease. Follow the golden rhythm of expansion and soft release.
      </p>

      {/* Interactive breathing sphere */}
      <div className="relative w-64 h-64 flex items-center justify-center my-4">
        {/* Pulsing Outer Aura */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-tr from-[#C9A24B]/20 via-[#E8D08D]/10 to-transparent blur-xl transition-all duration-1000 ${
            isActive ? 'opacity-80' : 'opacity-30'
          }`}
        />

        {/* Outer Ring */}
        <div className="absolute inset-4 rounded-full border border-[#C9A24B]/30" />
        <div className="absolute inset-8 rounded-full border border-[#C9A24B]/20" />

        {/* Animated Inner Sphere */}
        <div
          className={`w-36 h-36 rounded-full bg-gradient-to-br from-[#E8D08D] via-[#C9A24B] to-[#8F6D23] shadow-[0_0_40px_rgba(201,162,75,0.4)] flex flex-col items-center justify-center text-[#0A122E] z-10 ${getSphereScale()}`}
        >
          <span className="text-[10px] tracking-widest uppercase font-bold text-[#0A122E]/80">
            {isActive ? phase : 'Ready'}
          </span>
          <span className="font-serif text-3xl font-bold my-0.5">
            {isActive ? secondsLeft : '4'}s
          </span>
          <Sparkles size={14} className="text-[#0A122E]/70" />
        </div>
      </div>

      {/* Status Guidance */}
      <div className="my-4 h-8 text-sm italic text-[#E8D08D]">
        {isActive ? (
          <span>
            {phase === 'Inhale' && 'Inhale luminous golden life force into your heart...'}
            {phase === 'Hold' && 'Hold gently in stillness. Acknowledge your wholeness...'}
            {phase === 'Exhale' && 'Release all tension, hurry, and expectations...'}
            {phase === 'Rest' && 'Rest in the quiet presence of your being...'}
          </span>
        ) : (
          <span>Tap Begin to initiate your mindfulness breathing cycle</span>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-4 mt-2">
        <button
          id="breathwork-toggle-btn"
          onClick={toggleTimer}
          className="btn-gold-shimmer text-[#0A122E] px-8 py-3 text-xs font-semibold tracking-widest uppercase rounded-sm flex items-center gap-2 shadow-lg"
        >
          {isActive ? <Pause size={14} /> : <Play size={14} />}
          <span>{isActive ? 'Pause Sanctuary' : 'Begin Breathwork'}</span>
        </button>

        {isActive && (
          <button
            onClick={resetSession}
            className="p-3 border border-[#C9A24B]/40 hover:bg-white/10 rounded-sm text-[#EDE6D6]/80 transition-colors"
            title="Reset"
          >
            <RefreshCw size={14} />
          </button>
        )}
      </div>

      {cyclesCompleted > 0 && (
        <p className="mt-4 text-[11px] text-[#C9A24B] tracking-wider uppercase">
          ✦ {cyclesCompleted} Sacred Breath {cyclesCompleted === 1 ? 'Cycle' : 'Cycles'} Completed ✦
        </p>
      )}
    </div>
  );
};
