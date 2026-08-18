import React, { useState } from 'react';
import { PageType } from '../../types';
import { Divider, Star, Compass, Sun } from '../common/Icons';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, Mail, MessageSquare, Send, CheckCircle2, PhoneCall } from 'lucide-react';

interface ContactPageProps {
  setPage: (page: PageType) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ setPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Sacred Inquiry & General Questions',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      soundSanctuary.playChime(528, 3);
      setSubmitted(true);
    }
  };

  return (
    <div id="page-contact" className="w-full bg-[#F8F3E9] text-[#2C2419] pt-28 pb-20 overflow-x-hidden">
      {/* Header */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto text-center space-y-6 relative">
        <Star size={20} color="#C9A24B" className="absolute left-4 top-4 hidden md:block animate-pulse" />
        <Star size={20} color="#C9A24B" className="absolute right-4 top-4 hidden md:block animate-pulse" />

        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8F6D23] font-medium border border-[#C9A24B]/30 px-3.5 py-1 rounded-full bg-[#C9A24B]/10">
          <Sparkles size={12} className="text-[#C9A24B]" />
          <span>The Concierge Portal</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl text-[#1A2440] font-normal leading-tight">
          Let's Connect
        </h1>

        <p className="font-serif text-lg md:text-xl text-[#2C2419]/75 italic max-w-xl mx-auto leading-relaxed">
          This is a sacred space. Enter with intention.
          <br />
          Share what is stirring in your heart.
        </p>
      </section>

      {/* Main Form Section */}
      <section className="py-16 px-6 md:px-12 max-w-4xl mx-auto">
        <div
          id="contact-form-container"
          className="p-8 md:p-14 bg-gradient-to-b from-[#101B42] via-[#0A122E] to-[#0A1129] text-[#FAF4E8] rounded-sm shadow-2xl border border-[#C9A24B]/40 relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C9A24B]/10 rounded-full blur-2xl pointer-events-none" />

          {submitted ? (
            <div className="py-16 text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="w-16 h-16 rounded-full bg-[#C9A24B]/20 border border-[#C9A24B] flex items-center justify-center mx-auto text-[#C9A24B]">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="font-serif text-3xl text-[#FAF5EB]">
                Your Message Has Been Received
              </h3>
              <p className="text-sm text-[#EDE6D6]/80 max-w-md mx-auto leading-relaxed italic">
                Thank you, beloved. Your transmission is received with deep reverence and care. Our sanctuary concierge will respond within 24–48 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', topic: 'Sacred Inquiry & General Questions', message: '' });
                }}
                className="text-xs uppercase tracking-widest text-[#E8D08D] border-b border-[#C9A24B] pb-1 hover:text-white transition-colors"
              >
                Send Another Transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                    Your Sacred Name
                  </label>
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="How do you wish to be called?"
                    className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B] placeholder:text-white/30"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                    Your Email Address
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Where may we reach you?"
                    className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B] placeholder:text-white/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                  Subject of Inquiry
                </label>
                <select
                  id="contact-topic-select"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-[#0E1A3D] border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B]"
                >
                  <option value="Sacred Inquiry & General Questions">Sacred Inquiry & General Questions</option>
                  <option value="1:1 Metamorphosis & Private Mentorship">1:1 Metamorphosis & Private Mentorship</option>
                  <option value="Reborn Capsule & Orders Concierge">Reborn Capsule & Orders Concierge</option>
                  <option value="Sacred Partnerships & Press">Sacred Partnerships & Press</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-[#E8D08D] font-medium block">
                  Your Transmission
                </label>
                <textarea
                  id="contact-message-textarea"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="What brings you to this threshold? Share whatever feels raw, true, and alive."
                  className="w-full bg-white/5 border border-[#C9A24B]/40 text-sm text-[#FAF5EB] px-4 py-3.5 rounded-sm focus:outline-none focus:border-[#C9A24B] placeholder:text-white/30 resize-y"
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full btn-gold-shimmer text-[#0A122E] py-4 text-xs font-semibold tracking-widest uppercase rounded-sm shadow-xl flex items-center justify-center gap-2"
              >
                <span>Transmit To Sælig Sanctuary</span>
                <Send size={14} />
              </button>

              <p className="text-center text-xs text-[#EDE6D6]/60 leading-relaxed italic pt-2">
                We honor your privacy with sacred confidence. Your words are held in deep reverence.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Three Contact Pillars */}
      <section className="py-12 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-[#FAF5EC] rounded-sm border border-[#C9A24B]/20 shadow-md space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#0A122E] text-[#C9A24B] flex items-center justify-center mx-auto">
              <Mail size={18} />
            </div>
            <h3 className="font-serif text-2xl text-[#162143]">General Sanctuary</h3>
            <p className="text-xs text-[#2C2419]/70 leading-relaxed">
              Have questions regarding ritual application or order timing?
            </p>
            <p className="text-xs font-semibold text-[#8F6D23] pt-1">Hello@Saelig.com</p>
          </div>

          <div className="p-8 bg-[#FAF5EC] rounded-sm border border-[#C9A24B]/20 shadow-md space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#0A122E] text-[#C9A24B] flex items-center justify-center mx-auto">
              <MessageSquare size={18} />
            </div>
            <h3 className="font-serif text-2xl text-[#162143]">1:1 Mentorship</h3>
            <p className="text-xs text-[#2C2419]/70 leading-relaxed">
              Inquire regarding private transformational immersion containers.
            </p>
            <p className="text-xs font-semibold text-[#8F6D23] pt-1">Coaching@Saelig.com</p>
          </div>

          <div className="p-8 bg-[#FAF5EC] rounded-sm border border-[#C9A24B]/20 shadow-md space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#0A122E] text-[#C9A24B] flex items-center justify-center mx-auto">
              <Sparkles size={18} />
            </div>
            <h3 className="font-serif text-2xl text-[#162143]">Collaborations</h3>
            <p className="text-xs text-[#2C2419]/70 leading-relaxed">
              For aligned artistic collaborations and ceremonial press inquiries.
            </p>
            <p className="text-xs font-semibold text-[#8F6D23] pt-1">Press@Saelig.com</p>
          </div>
        </div>
      </section>

      {/* Quote Band */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-[#0C1638] via-[#14265C] to-[#0C1638] text-center text-[#F7EFDD] border-t border-[#C9A24B]/30 my-8">
        <blockquote className="font-serif text-2xl sm:text-4xl italic max-w-2xl mx-auto leading-relaxed">
          "Your transformation is not a destination.
          <br />
          It is a daily practice of remembering."
        </blockquote>
      </section>
    </div>
  );
};
