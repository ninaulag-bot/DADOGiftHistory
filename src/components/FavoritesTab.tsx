import React, { useEffect, useState, useRef } from 'react';
import {
  Search,
  Trash2,
  Bookmark,
  Star,
  Users,
  X,
  ArrowUpDown } from
'lucide-react';
import { Select } from './ui/Select';
import { DeleteConfirmModal } from './DeleteConfirmModal';
type FavSortOption = 'alphabetical' | 'price-low-high';
type SavedCategory = 'all' | 'for-me' | 'for-gifting';
const mockFavorites = [
{
  id: 1,
  brand: 'AESOP',
  name: 'Aromatique Hand Balm',
  price: 39.0,
  category: 'for-me' as const
},
{
  id: 2,
  brand: 'LE LABO',
  name: 'Santal 33 Eau de Parfum',
  price: 310.0,
  category: 'for-me' as const
},
{
  id: 3,
  brand: 'DIPTYQUE',
  name: 'Baies Candle',
  price: 72.0,
  category: 'for-gifting' as const
},
{
  id: 4,
  brand: 'BYREDO',
  name: 'Gypsy Water Perfume',
  price: 195.0,
  category: 'for-me' as const
},
{
  id: 5,
  brand: 'HERMÈS',
  name: 'Calvi Card Holder',
  price: 350.0,
  category: 'for-gifting' as const
},
{
  id: 6,
  brand: 'MAISON MARGIELA',
  name: 'Replica Jazz Club',
  price: 135.0,
  category: 'for-gifting' as const
}];

export function FavoritesTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<FavSortOption>('alphabetical');
  const [activeCategory, setActiveCategory] = useState<SavedCategory>('all');
  const [favorites, setFavorites] = useState(mockFavorites);
  const [deleteFavId, setDeleteFavId] = useState<number | null>(null);
  const [deleteFavName, setDeleteFavName] = useState('');
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
      setSortOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);
  const categoryLabels: Record<SavedCategory, string> = {
    all: 'All Saved',
    'for-me': 'For Me',
    'for-gifting': 'For Gifting'
  };
  const sortLabels: Record<FavSortOption, string> = {
    alphabetical: 'A → Z',
    'price-low-high': 'Price: Low → High'
  };
  const filtered = favorites.
  filter(
    (f) =>
    (activeCategory === 'all' || f.category === activeCategory) && (
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.brand.toLowerCase().includes(searchQuery.toLowerCase()))
  ).
  sort((a, b) => {
    if (sortOption === 'alphabetical') return a.name.localeCompare(b.name);
    if (sortOption === 'price-low-high') return a.price - b.price;
    return 0;
  });

  return (
    <div>
      {/* Top bar: search only — above header */}
      <div className="flex items-end gap-4 mb-6 border-b border-[#D8CEC1] pb-5">
        {/* Search — minimal underline style */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[#8CA9C4]" />
          <input
            type="text"
            placeholder="Search saved items…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-6 pr-2 py-1.5 bg-transparent border-b border-[#D8CEC1] text-sm text-[#1C1C28] placeholder:text-[#A89582] placeholder:tracking-[0.05em] focus:outline-none focus:border-[#1C1C28] transition-colors" />

        </div>
      </div>

      {/* Header */}
      <div className="mb-4">
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif"
          }}
          className="text-lg sm:text-xl font-medium text-[#1C1C28]">

          Saved
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Items and wishlists you've saved
        </p>
      </div>

      {/* Tabs + Sort row — match Connections: beige line under full row, A–Z button style */}
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap border-b border-[#D8CEC1] pb-0">
        <div className="flex gap-5 sm:gap-10 overflow-x-auto scrollbar-hide pt-4 flex-1 min-w-0">
          {(['all', 'for-me', 'for-gifting'] as SavedCategory[]).map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`profile-tab relative px-10 py-5 font-normal transition-colors whitespace-nowrap ${activeCategory === cat ? 'text-[var(--Text-eyebrow-label-2,#8CA9C4)] border-b-2 border-[var(--Text-eyebrow-label-2,#8CA9C4)]' : 'text-[var(--taupe,#A89582)] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}>

              {categoryLabels[cat]}
            </button>
          )}
        </div>

        {/* Sort button — match Connections A–Z button */}
        <div className="relative" ref={sortRef}>
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#D8CEC1] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A5A5A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors"
            style={{
              fontFamily: "'Karla', sans-serif"
            }}>

            <ArrowUpDown className="h-3 w-3 text-[#8CA9C4] flex-shrink-0" />
            {sortOption === 'price-low-high' ? (
              <span className="text-left inline-block">
                <span className="block leading-tight">Price</span>
                <span className="block leading-tight">Low to high</span>
              </span>
            ) : (
              sortLabels[sortOption]
            )}
          </button>
          {sortOpen &&
          <div className="absolute left-0 top-full mt-1 w-full min-w-0 bg-white border border-[#D8CEC1] shadow-lg z-20">
              {(['alphabetical', 'price-low-high'] as FavSortOption[]).map(
              (opt) =>
              <button
                key={opt}
                onClick={() => {
                  setSortOption(opt);
                  setSortOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${sortOption === opt ? 'bg-[#1C1C28] text-white' : 'text-[#5A5A5A] hover:bg-[#F5F2EE] hover:text-[#1C1C28]'}`}
                style={{
                  fontFamily: "'Karla', sans-serif"
                }}>

                    {opt === 'price-low-high' ? (
                      <span className="inline-block">
                        <span className="block leading-tight">Price</span>
                        <span className="block leading-tight">Low to high</span>
                      </span>
                    ) : (
                      sortLabels[opt]
                    )}
                  </button>

            )}
            </div>
          }
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {/* Count */}
        <p className="text-sm text-[#8A8A8A] mb-6">
          {filtered.length} saved items
        </p>

        {/* Product Grid — same config as One Big Wish cards: image top, brand/item/price on bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((item) =>
          <div
            key={item.id}
            className="group bg-white border border-[#D8CEC1] overflow-visible cursor-pointer transition-all duration-200 hover:[box-shadow:0_-3px_0_0_#A89582,0_8px_24px_-4px_rgba(0,0,0,0.10)] hover:-translate-y-0.5 relative"
            onClick={() => setExpandedItemId(item.id)}>

              {/* Trash — top right, light blue icon, white circle, show on card hover */}
              <button
              onClick={(e) => {
                e.stopPropagation();
                setDeleteFavId(item.id);
                setDeleteFavName(`${item.brand} ${item.name}`);
              }}
              className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#8CA9C4] hover:text-red-500 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-sm"
              aria-label={`Delete ${item.name}`}>
                <Trash2 className="h-5 w-5" />
              </button>

              {/* Bookmark, Star, Users — left side, white circle + light blue/taupe, show on card hover */}
              <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="relative">
                  <button onClick={(e) => e.stopPropagation()} className="peer w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#8CA9C4] hover:text-[#6B8FA8] transition-colors shadow-sm" aria-label="Add to Wishlist">
                    <Bookmark className="h-5 w-5" />
                  </button>
                  <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-3 py-1.5 bg-[#212936] text-white text-[10px] rounded whitespace-nowrap opacity-0 peer-hover:opacity-100 transition-opacity duration-150 pointer-events-none shadow-md z-30">Add to Wishlist</span>
                </div>
                <div className="relative">
                  <button onClick={(e) => e.stopPropagation()} className="peer w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#A89582] hover:text-[#8A7A6B] transition-colors shadow-sm" aria-label="Create a One Big Wish">
                    <Star className="h-5 w-5" />
                  </button>
                  <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-3 py-1.5 bg-[#212936] text-white text-[10px] rounded whitespace-nowrap opacity-0 peer-hover:opacity-100 transition-opacity duration-150 pointer-events-none shadow-md z-30">Create a One Big Wish</span>
                </div>
                <div className="relative">
                  <button onClick={(e) => e.stopPropagation()} className="peer w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#8CA9C4] hover:text-[#6B8FA8] transition-colors shadow-sm" aria-label="Add to Group Gift">
                    <Users className="h-5 w-5" />
                  </button>
                  <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-3 py-1.5 bg-[#212936] text-white text-[10px] rounded whitespace-nowrap opacity-0 peer-hover:opacity-100 transition-opacity duration-150 pointer-events-none shadow-md z-30">Add to Group Gift</span>
                </div>
              </div>

              {/* Image area — same aspect as One Big Wish */}
              <div className="relative aspect-[4/3] bg-[#E8E4DE]">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: `repeating-conic-gradient(#C4C0B8 0% 25%, transparent 0% 50%)`,
                    backgroundSize: '20px 20px'
                  }}
                />
              </div>

              {/* Bottom: brand, item, price only */}
              <div className="px-5 pt-6 pb-6">
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#8A8A8A] font-medium mb-1.5">
                  {item.brand}
                </p>
                <h3 className="text-base font-normal text-[#1C1C28] mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-[#5A5A5A]">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Item Detail Popup */}
      {expandedItemId !== null &&
      (() => {
        const item = favorites.find((f) => f.id === expandedItemId);
        if (!item) return null;
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
            onClick={() => setExpandedItemId(null)}>

              <div
              className="relative bg-[#FAF8F5] border border-[#D8CEC1] rounded-none shadow-2xl w-full max-w-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}>

                <button
                type="button"
                onClick={() => setExpandedItemId(null)}
                className="saved-popup-close absolute top-4 right-4 p-1 text-[#8A8A8A] hover:text-[#1C1C28] transition-colors z-10 bg-transparent outline-none focus:outline-none focus:ring-0"
                  >
                  <X className="h-5 w-5" />
                </button>
                <div className="h-72 sm:h-80 bg-[#E8E4DE] relative">
                  <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `repeating-conic-gradient(#C4C0B8 0% 25%, transparent 0% 50%)`,
                    backgroundSize: '20px 20px',
                    opacity: 0.4
                  }} />

                </div>
                <div className="p-5 pt-6 space-y-5">
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-[#8A8A8A] font-medium mb-1">
                      {item.brand}
                    </p>
                    <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif"
                    }}
                    className="text-xl text-[#1C1C28] mb-1">

                      {item.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#1C1C28]">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex gap-4 flex-wrap">
                    <button className="flex items-center gap-2.5 px-4 py-2 text-sm font-normal text-[#8CA9C4] border-0 rounded hover:bg-[#8CA9C4]/10 transition-colors">
                      <Bookmark className="h-5 w-5" /> Add to Wishlist
                    </button>
                    <button className="flex items-center gap-2.5 px-4 py-2 text-sm font-normal text-[#A89582] border-0 rounded hover:bg-[#A89582]/10 transition-colors">
                      <Star className="h-5 w-5" /> One Big Wish
                    </button>
                    <button className="flex items-center gap-2.5 px-4 py-2 text-sm font-normal text-[#8CA9C4] border-0 rounded hover:bg-[#8CA9C4]/10 transition-colors">
                      <Users className="h-5 w-5" /> Group Gift
                    </button>
                  </div>
                </div>
                <div className="px-5 pb-6 pt-10 border-t border-[#D8CEC1] flex items-center justify-between">
                  <button
                  type="button"
                  onClick={() => {
                    setExpandedItemId(null);
                    setDeleteFavId(item.id);
                    setDeleteFavName(`${item.brand} ${item.name}`);
                  }}
                  className="text-xs font-medium text-red-400 hover:text-red-600 transition-colors uppercase tracking-[0.1em] border-0 bg-transparent outline-none focus:outline-none focus:ring-0">

                    Remove
                  </button>
                  <button
                  type="button"
                  onClick={() => setExpandedItemId(null)}
                  className="text-xs font-medium text-[#1A2530] hover:text-[#1A2530]/80 transition-colors uppercase tracking-[0.1em] border-0 bg-transparent outline-none focus:outline-none focus:ring-0">

                    Close
                  </button>
                </div>
              </div>
            </div>);

      })()}

      <DeleteConfirmModal
        isOpen={deleteFavId !== null}
        itemName={deleteFavName}
        itemType="Saved Item"
        onCancel={() => {
          setDeleteFavId(null);
          setDeleteFavName('');
        }}
        onConfirm={() => {
          setFavorites(favorites.filter((f) => f.id !== deleteFavId));
          setDeleteFavId(null);
          setDeleteFavName('');
        }} />

    </div>);

}