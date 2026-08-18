import React from 'react';
import { CartItem } from '../../types';
import { soundSanctuary } from '../../utils/audio';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  setPage: (page: 'Home' | 'Story' | 'Offerings' | 'Product' | 'Sanctuary' | 'Contact') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  setPage
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const complimentaryThreshold = 200;
  const isComplimentary = subtotal >= complimentaryThreshold;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => {
          soundSanctuary.playChime(432, 1);
          onClose();
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          id="shopping-bag-drawer"
          className="w-screen max-w-md bg-[#FAF5EC] text-[#2C2419] shadow-2xl flex flex-col justify-between border-l border-[#C9A24B]/30 animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#C9A24B]/20 flex items-center justify-between bg-[#F4EDE0]">
            <div className="flex items-center gap-2.5">
              <Sparkles size={18} className="text-[#C9A24B]" />
              <h2 className="font-serif text-2xl tracking-wide font-normal">Sacred Vessel Bag</h2>
            </div>
            <button
              id="close-cart-btn"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-black/5 text-[#2C2419]/70 hover:text-[#2C2419] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Complimentary Shipping Progress */}
          <div className="px-6 py-3 bg-[#EFE6D6] text-xs flex flex-col gap-1.5 border-b border-[#C9A24B]/15">
            <div className="flex justify-between text-[#2C2419]/80 font-medium">
              <span>{isComplimentary ? 'Complimentary insured luxury shipping unlocked' : `Add $${complimentaryThreshold - subtotal} for complimentary shipping`}</span>
              <span>{Math.min(100, Math.round((subtotal / complimentaryThreshold) * 100))}%</span>
            </div>
            <div className="w-full bg-[#2C2419]/10 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#C9A24B] h-full transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (subtotal / complimentaryThreshold) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#C9A24B]/15">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-16 h-16 rounded-full border border-[#C9A24B]/40 flex items-center justify-center text-[#C9A24B] bg-[#C9A24B]/10">
                  <Sparkles size={24} />
                </div>
                <p className="font-serif text-xl italic text-[#2C2419]/80">Your sanctuary bag is empty.</p>
                <p className="text-xs text-[#2C2419]/60 max-w-xs leading-relaxed">
                  Every offering is an intentional tool crafted to honor your transformation.
                </p>
                <button
                  id="browse-offerings-btn"
                  onClick={() => {
                    onClose();
                    setPage('Product');
                  }}
                  className="mt-2 text-xs tracking-widest uppercase border border-[#C9A24B] px-6 py-2.5 text-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A122E] transition-all font-medium"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="py-4 flex gap-4 items-center">
                  <div className="w-20 h-20 bg-white rounded border border-[#C9A24B]/20 overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-medium truncate text-[#2C2419]">
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-[#2C2419]/60 italic truncate mb-2">
                      {item.product.subtitle}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-[#C9A24B]/30 rounded bg-white">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="p-1 hover:bg-[#F8F3E9] text-[#2C2419]/70"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="p-1 hover:bg-[#F8F3E9] text-[#2C2419]/70"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-serif text-base font-semibold text-[#8F6D23]">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-[#2C2419]/40 hover:text-red-700 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#C9A24B]/20 bg-[#F4EDE0] flex flex-col gap-4">
              <div className="space-y-1.5 text-xs text-[#2C2419]/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-serif text-sm font-semibold text-[#2C2419]">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ritual Packaging & Blessing</span>
                  <span className="text-[#C9A24B] font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span>{isComplimentary ? 'Free' : '$12'}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#C9A24B]/15 flex justify-between items-baseline">
                <span className="font-serif text-lg font-medium">Total Balance</span>
                <span className="font-serif text-2xl font-bold text-[#8F6D23]">
                  ${subtotal + (isComplimentary ? 0 : 12)}
                </span>
              </div>

              <button
                id="checkout-secure-btn"
                onClick={() => {
                  soundSanctuary.playChime(528, 2);
                  alert("Thank you for choosing Sælig. Your sacred order reservation has been initiated.");
                }}
                className="w-full btn-gold-shimmer text-[#0A122E] py-3.5 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-md"
              >
                <span>Proceed to Sacred Checkout</span>
                <ArrowRight size={14} />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#2C2419]/60">
                <ShieldCheck size={14} className="text-[#C9A24B]" />
                <span>256-Bit Encrypted & Discretely Blessed Delivery</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
