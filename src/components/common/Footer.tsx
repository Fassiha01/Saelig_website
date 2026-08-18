import React, { useState } from 'react';
import { PageType } from '../../types';
import { Logo, Sun, Compass } from './Icons';
import { soundSanctuary } from '../../utils/audio';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  setPage: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setPage }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      soundSanctuary.playChime(528, 2.5);
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer
      id="main-footer"
      className="relative bg-gradient-to-b from-[#080E24] via-[#0D1838] to-[#060B1C] text-[#FAF4E8] pt-20 pb-10 border-t border-[#C9A24B]/30 overflow-hidden"
    >
      {/* Background celestial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C9A24B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#1D326A]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-[#C9A24B]/20">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <Logo dark />
            <p className="text-sm text-[#EDE6D6]/80 leading-relaxed max-w-sm">
              A sacred sanctuary for the woman who is awakening to her power, her truth, and the life she was always destined to inhabit with sovereign grace.
            </p>
            <div className="pt-2 flex items-center gap-6">
              <Sun size={68} color="#C9A24B" className="opacity-90 animate-spin" style={{ animationDuration: '48s' }} />
              <div className="text-xs italic text-[#E8D08D] max-w-[170px] leading-snug">
                "She creates from overflow, not depletion."
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-medium text-[#C9A24B] tracking-wider uppercase">
              Sanctuary
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(['Home', 'Story', 'Offerings', 'Product', 'Sanctuary', 'Contact'] as PageType[]).map((p) => (
                <li key={p}>
                  <button
                    id={`footer-link-${p.toLowerCase()}`}
                    onClick={() => {
                      soundSanctuary.playChime(528, 1);
                      setPage(p);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[#EDE6D6]/70 hover:text-[#C9A24B] hover:translate-x-1 transition-all duration-200"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Offerings & Chapters */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-medium text-[#C9A24B] tracking-wider uppercase">
              Sacraments
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EDE6D6]/70">
              <li>
                <button
                  onClick={() => {
                    setPage('Offerings');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  Reborn Oracle Deck
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setPage('Product');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  Ritual Skincare Nectars
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setPage('Offerings');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  1:1 Metamorphosis
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setPage('Sanctuary');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A24B] transition-colors"
                >
                  Daily Breathwork
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter / Circle */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <Compass size={40} color="#C9A24B" />
              <h3 className="font-serif text-xl text-[#C9A24B]">
                The Sælig Letter
              </h3>
            </div>
            <p className="text-xs text-[#EDE6D6]/80 leading-relaxed">
              Receive monthly celestial reflections, private ritual drops, and philosophical transmissions written for the Reborn Woman.
            </p>

            {subscribed ? (
              <div className="p-4 bg-[#C9A24B]/15 border border-[#C9A24B]/40 rounded-sm flex items-center gap-3 text-xs text-[#E8D08D] animate-in fade-in">
                <CheckCircle2 size={18} className="text-[#C9A24B] flex-shrink-0" />
                <span>You are welcomed into the circle. Our next dispatch will arrive under the new moon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  id="footer-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your sacred email..."
                  required
                  className="flex-1 bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF4E8] px-4 py-2.5 rounded-sm focus:outline-none focus:border-[#C9A24B] placeholder:text-white/40"
                />
                <button
                  id="footer-subscribe-btn"
                  type="submit"
                  className="btn-gold-shimmer text-[#0A122E] px-4 py-2.5 rounded-sm font-medium text-xs tracking-wider flex items-center justify-center"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            <div className="text-[11px] text-[#EDE6D6]/50">
              Discreet, intentional, and never saturated with noise.
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE6D6]/60">
          <div>
            © {new Date().getFullYear()} Sælig Inc. All Sovereign Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => alert("Privacy policy: Your data is held with sacred confidentiality.")}
              className="hover:text-[#C9A24B] transition-colors"
            >
              Privacy Sanctuary
            </button>
            <button
              onClick={() => alert("Terms: Mutual reverence and intention.")}
              className="hover:text-[#C9A24B] transition-colors"
            >
              Terms of Ceremony
            </button>
            <button
              onClick={() => {
                setPage('Contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#C9A24B] transition-colors"
            >
              Concierge
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
