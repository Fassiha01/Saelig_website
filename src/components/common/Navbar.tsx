import React, { useState, useEffect } from 'react';
import { PageType } from '../../types';
import { Logo, Star } from './Icons';
import { soundSanctuary } from '../../utils/audio';
import { Volume2, VolumeX, ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  page: PageType;
  setPage: (page: PageType) => void;
  dark?: boolean;
  cartCount: number;
  openCart: () => void;
}

const NAV_ITEMS: PageType[] = ['Home', 'Story', 'Offerings', 'Product', 'Sanctuary', 'Contact'];

export const Navbar: React.FC<NavbarProps> = ({
  page,
  setPage,
  dark = false,
  cartCount,
  openCart
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    soundSanctuary.toggleAmbientDrone((playing) => {
      setIsPlayingAudio(playing);
    });
  };

  const navItemClass = (item: PageType) => {
    const isActive = page === item;
    const baseColor = dark && !scrolled ? 'text-[#EDE6D6]/80 hover:text-white' : 'text-[#3E3527]/80 hover:text-[#C9A24B]';
    return `relative py-1 text-sm tracking-widest uppercase transition-all duration-300 font-medium ${
      isActive ? 'text-[#C9A24B] font-semibold' : baseColor
    }`;
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F8F3E9]/95 dark:bg-[#0A122E]/95 backdrop-blur-md shadow-md py-3 border-b border-[#C9A24B]/20'
          : dark
          ? 'bg-gradient-to-b from-black/60 to-transparent py-5'
          : 'bg-[#F8F3E9]/80 backdrop-blur-sm py-5'
      }`}
    >
      <div className="w-full px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Navigation links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 flex-1 justify-start">
          {NAV_ITEMS.slice(0, 3).map((item) => (
            <button
              id={`nav-link-${item.toLowerCase()}`}
              key={item}
              onClick={() => {
                soundSanctuary.playChime(528, 1.2);
                setPage(item);
              }}
              className={navItemClass(item)}
            >
              {item}
              {page === item && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C9A24B] transform origin-left transition-transform duration-300" />
              )}
            </button>
          ))}
        </nav>

        {/* Center Brand Logo */}
        <div className="flex-shrink-0 flex justify-center py-1">
          <button
            id="brand-logo-btn"
            onClick={() => {
              soundSanctuary.playChime(432, 2);
              setPage('Home');
            }}
            className="group cursor-pointer focus:outline-none"
          >
            <Logo dark={dark && !scrolled} />
          </button>
        </div>

        {/* Right Navigation links (Desktop) & Actions */}
        <div className="flex items-center gap-6 flex-1 justify-end">
          <nav className="hidden lg:flex items-center gap-8 mr-2">
            {NAV_ITEMS.slice(3).map((item) => (
              <button
                id={`nav-link-${item.toLowerCase()}`}
                key={item}
                onClick={() => {
                  soundSanctuary.playChime(528, 1.2);
                  setPage(item);
                }}
                className={navItemClass(item)}
              >
                {item}
                {page === item && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C9A24B] transform origin-left transition-transform duration-300" />
                )}
              </button>
            ))}
          </nav>

          {/* Ambient Sound Sanctuary Toggle */}
          <button
            id="ambient-sound-toggle-btn"
            onClick={toggleSound}
            title={isPlayingAudio ? "Mute Ambient Sanctuary Tone" : "Play 432Hz Meditation Ambient Sound"}
            className={`relative p-2.5 rounded-full border transition-all duration-300 ${
              isPlayingAudio
                ? 'border-[#C9A24B] bg-[#C9A24B]/20 text-[#C9A24B] shadow-[0_0_15px_rgba(201,162,75,0.4)]'
                : dark && !scrolled
                ? 'border-white/20 text-white/80 hover:border-[#C9A24B] hover:text-[#C9A24B]'
                : 'border-[#2C2419]/20 text-[#2C2419]/80 hover:border-[#C9A24B] hover:text-[#C9A24B]'
            }`}
          >
            {isPlayingAudio ? <Volume2 size={16} className="animate-pulse" /> : <VolumeX size={16} />}
            {isPlayingAudio && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A24B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C9A24B]"></span>
              </span>
            )}
          </button>

          {/* Shopping Bag Drawer Trigger */}
          <button
            id="cart-drawer-open-btn"
            onClick={() => {
              soundSanctuary.playChime(639, 1.5);
              openCart();
            }}
            className={`relative p-2.5 rounded-full border transition-all duration-300 ${
              dark && !scrolled
                ? 'border-white/20 text-white/80 hover:border-[#C9A24B] hover:text-[#C9A24B]'
                : 'border-[#2C2419]/20 text-[#2C2419]/80 hover:border-[#C9A24B] hover:text-[#C9A24B]'
            }`}
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C9A24B] text-[#0A122E] text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded border transition-colors ${
              dark && !scrolled ? 'border-white/30 text-white' : 'border-[#2C2419]/30 text-[#2C2419]'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div
          id="mobile-menu-dropdown"
          className="lg:hidden absolute top-full left-0 right-0 bg-[#F8F3E9] dark:bg-[#0A122E] border-b border-[#C9A24B]/30 shadow-2xl px-8 py-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-300"
        >
          {NAV_ITEMS.map((item) => (
            <button
              id={`mobile-nav-link-${item.toLowerCase()}`}
              key={item}
              onClick={() => {
                soundSanctuary.playChime(528, 1);
                setPage(item);
                setMenuOpen(false);
              }}
              className={`text-left py-2.5 text-base tracking-widest uppercase border-b border-[#C9A24B]/10 flex items-center justify-between ${
                page === item ? 'text-[#C9A24B] font-bold' : 'text-[#2C2419] dark:text-[#EDE6D6]'
              }`}
            >
              <span>{item}</span>
              {page === item && <Star size={14} color="#C9A24B" />}
            </button>
          ))}
          <div className="pt-2 flex items-center justify-between text-xs text-[#2C2419]/60 dark:text-white/60">
            <span>Sovereign Rituals & Care</span>
            <button
              onClick={() => {
                toggleSound();
              }}
              className="text-[#C9A24B] underline"
            >
              {isPlayingAudio ? "Mute Ambient Sound" : "Play Ambient Sound"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
