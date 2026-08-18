import React from 'react';
import { Product } from '../../types';
import { Card3D } from './Card3D';
import { soundSanctuary } from '../../utils/audio';
import { X, Star, Sparkles, Check, ShoppingBag, Heart, Shield, RefreshCw } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 md:p-6 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300"
        onClick={() => {
          soundSanctuary.playChime(432, 1);
          onClose();
        }}
      />

      {/* Modal Container */}
      <div
        id="product-quickview-modal"
        className="relative w-full max-w-4xl bg-[#FAF5EC] text-[#2C2419] rounded-sm shadow-2xl border border-[#C9A24B]/40 overflow-hidden z-10 my-8 animate-in zoom-in-95 duration-300"
      >
        {/* Close Button */}
        <button
          id="close-product-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 backdrop-blur-sm text-[#2C2419] hover:bg-[#C9A24B] hover:text-white transition-all shadow-md"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: 3D interactive image showcase */}
          <div className="p-6 md:p-8 bg-gradient-to-b from-[#F2E8D5] to-[#E9DEC7] flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#C9A24B]/20">
            <Card3D maxTilt={14} className="w-full max-w-sm">
              <div className="relative aspect-square w-full rounded-sm overflow-hidden border border-[#C9A24B]/30 shadow-xl bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop";
                  }}
                />
                <div className="absolute top-3 left-3 bg-[#0A122E]/80 backdrop-blur-sm text-[#E8D08D] text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border border-[#C9A24B]/40">
                  {product.category}
                </div>
              </div>
            </Card3D>

            <p className="mt-4 text-[11px] text-[#2C2419]/60 italic flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#C9A24B]" />
              <span>Hover & tilt image to inspect 3D light refraction</span>
            </p>
          </div>

          {/* Right Column: Ritual Specs & Ordering */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-[#C9A24B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs text-[#2C2419]/70">
                  {product.rating} ({product.reviewsCount} Sovereign Reviews)
                </span>
              </div>

              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1A233D] leading-tight">
                {product.name}
              </h2>
              <p className="text-xs md:text-sm text-[#8F6D23] italic mt-1 font-medium">
                {product.subtitle}
              </p>

              <div className="mt-4 pb-4 border-b border-[#C9A24B]/20 flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-[#2C2419]">
                  ${product.price}
                </span>
                <span className="text-xs text-emerald-800 font-medium px-2 py-0.5 bg-emerald-100 rounded">
                  In Stock & Ready for Blessing
                </span>
              </div>

              <div className="mt-4 space-y-4 text-xs md:text-sm leading-relaxed text-[#2C2419]/80">
                <p>{product.description}</p>

                <div className="p-3.5 bg-[#F0E6D2] border-l-2 border-[#C9A24B] rounded-r">
                  <h4 className="font-serif text-sm font-semibold text-[#1A233D] mb-1 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-[#C9A24B]" />
                    <span>The Sacred Application Ceremony</span>
                  </h4>
                  <p className="text-xs italic text-[#2C2419]/80 leading-normal">
                    "{product.ritualInstructions}"
                  </p>
                </div>

                <div>
                  <h4 className="text-[11px] tracking-widest uppercase text-[#8F6D23] font-semibold mb-2">
                    Key Botanical & Alchemical Actives
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {product.notes.map((note) => (
                      <span
                        key={note}
                        className="text-[11px] bg-white border border-[#C9A24B]/30 px-2.5 py-1 rounded-full text-[#2C2419]/90 font-medium flex items-center gap-1"
                      >
                        <Check size={10} className="text-[#C9A24B]" />
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 pt-4 border-t border-[#C9A24B]/20">
              <div className="flex gap-3">
                <button
                  id="modal-add-to-cart-btn"
                  onClick={() => {
                    soundSanctuary.playChime(528, 2);
                    onAddToCart(product);
                    onClose();
                  }}
                  className="flex-1 btn-gold-shimmer text-[#0A122E] py-3.5 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-md rounded-sm"
                >
                  <ShoppingBag size={15} />
                  <span>Receive Into Your Vessel (${product.price})</span>
                </button>
                <button
                  onClick={() => {
                    soundSanctuary.playChime(639, 1);
                  }}
                  className="p-3 border border-[#C9A24B]/40 rounded-sm hover:bg-white text-[#2C2419]/70 hover:text-[#C9A24B] transition-colors"
                  title="Wishlist"
                >
                  <Heart size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#2C2419]/60 pt-1">
                <div className="flex items-center gap-1.5">
                  <Shield size={12} className="text-[#C9A24B]" />
                  <span>100% Non-Toxic & Sacred Actives</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCw size={12} className="text-[#C9A24B]" />
                  <span>30-Day Energetic Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
