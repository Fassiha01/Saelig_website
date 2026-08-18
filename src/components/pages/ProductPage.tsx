import React, { useState } from 'react';
import { PageType, Product } from '../../types';
import { IMAGES, PRODUCTS } from '../../data/mockData';
import { Card3D } from '../common/Card3D';
import { soundSanctuary } from '../../utils/audio';
import { Sparkles, Eye, ShoppingBag, Heart, Star, Filter } from 'lucide-react';

interface ProductPageProps {
  setPage: (page: PageType) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  setPage,
  onOpenProduct,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundSanctuary.playChime(639, 1);
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  // Filter & sort logic
  const filteredProducts = PRODUCTS.filter((prod) => {
    if (selectedCategory === 'All') return true;
    return prod.category === selectedCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default
  });

  const categories = ['All', 'Skincare', 'Apparel', 'Jewelry', 'Cards'];

  const heroQuotes = [
    { title: "The Skincare:", quote: "\"A ritual of return… not about covering up, but glowing from within.\"" },
    { title: "The Rebirth Robe:", quote: "\"What you wear in those first mornings after choosing yourself.\"" },
    { title: "The Becoming Set:", quote: "\"Softness and poise for everyday in-between moments.\"" },
    { title: "The Sælig Ring:", quote: "\"A physical golden anchor that whispers: 'I am becoming.'\"" },
  ];

  return (
    <div id="page-product" className="w-full bg-[#F8F3E9] text-[#2C2419] overflow-x-hidden">
      {/* ================= HERO SECTION (FULL WIDTH) ================= */}
      <section
        id="product-hero-banner"
        className="relative min-h-[85vh] flex items-end justify-start bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(10, 18, 46, 0.3) 0%, rgba(10, 18, 46, 0.75) 100%), url(${IMAGES.PRODUCT_HERO})`,
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 pt-36 relative z-10">
          <div className="midnight-glass p-6 md:p-8 rounded-sm max-w-2xl text-[#FAF5EB] space-y-4 border-l-2 border-[#C9A24B] shadow-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8D08D] font-medium">
              <Sparkles size={13} className="text-[#C9A24B]" />
              <span>Sacred Collection I</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
              The Reborn Capsule
            </h1>

            <div className="space-y-2 pt-2 divide-y divide-white/10">
              {heroQuotes.map((item) => (
                <p key={item.title} className="text-xs md:text-sm text-[#EDE6D6]/90 pt-2 leading-relaxed italic">
                  <strong className="not-italic text-[#E8D08D] font-serif text-sm mr-1">
                    {item.title}
                  </strong>
                  {item.quote}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= COLLECTION GALLERY & FILTERS ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-10 border-b border-[#C9A24B]/30">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`category-filter-${cat.toLowerCase()}`}
                onClick={() => {
                  soundSanctuary.playChime(528, 0.8);
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-300 font-medium ${
                  selectedCategory === cat
                    ? 'bg-[#0A122E] text-[#E8D08D] shadow-md border border-[#C9A24B]'
                    : 'bg-white/80 border border-[#C9A24B]/30 text-[#2C2419]/70 hover:border-[#C9A24B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector & Count */}
          <div className="flex items-center gap-4 text-xs text-[#2C2419]/80 self-end md:self-auto">
            <span>Showing <strong className="text-[#8F6D23]">{sortedProducts.length}</strong> Offerings</span>
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-[#C9A24B]/30">
              <Filter size={12} className="text-[#C9A24B]" />
              <select
                id="product-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs text-[#2C2419] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Alchemies</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Reverence</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3D Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sortedProducts.map((prod) => {
            const isWishlisted = wishlist.includes(prod.id);

            return (
              <Card3D key={prod.id} maxTilt={9} className="h-full">
                <div
                  id={`product-card-${prod.id}`}
                  className="bg-[#FAF5EC] rounded-sm p-4 border border-[#C9A24B]/30 shadow-md flex flex-col justify-between h-full group hover:shadow-xl transition-all"
                >
                  {/* Image Container with Quick View overlay */}
                  <div className="relative aspect-square rounded-sm overflow-hidden bg-gradient-to-b from-[#EAE0CE] to-[#DFD3BE] mb-4">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop";
                      }}
                    />

                    {/* Badge */}
                    {prod.isNewArrival && (
                      <span className="absolute top-2 left-2 bg-[#0A122E]/90 text-[#E8D08D] text-[9px] tracking-widest uppercase px-2 py-0.5 rounded border border-[#C9A24B]/40 font-semibold">
                        NEW ARRIVAL
                      </span>
                    )}

                    {/* Wishlist Heart */}
                    <button
                      onClick={(e) => toggleWishlist(prod.id, e)}
                      className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all ${
                        isWishlisted
                          ? 'bg-red-900/80 text-red-200'
                          : 'bg-white/70 text-[#2C2419]/60 hover:text-red-800'
                      }`}
                      title={isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                    >
                      <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
                    </button>

                    {/* 3D Quick View Action Bar */}
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => onOpenProduct(prod)}
                        className="flex-1 py-2 bg-white/90 hover:bg-[#C9A24B] hover:text-[#0A122E] text-[#2C2419] text-[11px] font-semibold tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        <Eye size={12} />
                        <span>Inspect 3D</span>
                      </button>
                      <button
                        onClick={() => {
                          soundSanctuary.playChime(528, 1.5);
                          onAddToCart(prod);
                        }}
                        className="p-2 bg-[#C9A24B] hover:bg-[#E8D08D] text-[#0A122E] rounded-sm transition-colors shadow-sm"
                        title="Quick Add to Bag"
                      >
                        <ShoppingBag size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 text-[#C9A24B]">
                      <Star size={12} fill="currentColor" />
                      <span className="text-[11px] font-medium text-[#2C2419]/70">
                        {prod.rating} ({prod.reviewsCount})
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-[#162143] truncate">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#8F6D23] italic truncate">
                      {prod.subtitle}
                    </p>

                    <div className="pt-2 flex justify-between items-center border-t border-[#C9A24B]/15">
                      <span className="font-serif text-xl font-bold text-[#2C2419]">
                        ${prod.price}
                      </span>
                      <button
                        onClick={() => onOpenProduct(prod)}
                        className="text-[11px] text-[#8F6D23] hover:text-[#2C2419] uppercase tracking-wider font-semibold underline underline-offset-4"
                      >
                        Ritual Notes
                      </button>
                    </div>
                  </div>
                </div>
              </Card3D>
            );
          })}
        </div>
      </section>
    </div>
  );
};
