import React from 'react';
import { Heart } from 'lucide-react';
export function WishlistsTab() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif"
          }}
          className="text-lg sm:text-xl font-medium text-[#1C1C28]">

          Wishlists
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Your wishlists, saved and shared
        </p>
      </div>

      {/* Coming Soon */}
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#E8E4DE] flex items-center justify-center mb-6">
          <Heart className="h-7 w-7 text-[#C4C0B8]" />
        </div>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif"
          }}
          className="text-2xl text-[#1C1C28] mb-2">

          Coming Soon
        </h3>
        <p className="text-sm text-[#8A8A8A] max-w-sm">
          We're working on something special. Wishlists will be available soon —
          stay tuned!
        </p>
      </div>
    </div>);

}