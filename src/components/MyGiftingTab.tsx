import React, { useState } from 'react';
import {
  Plus,
  Calendar,
  Trash2,
} from 'lucide-react';
import { DeleteConfirmModal } from './DeleteConfirmModal';
type GiftingTab = 'wishes' | 'group-gifts';
type WishSubTab = 'organized' | 'contributed' | 'archived';
interface WishItem {
  id: number;
  name: string;
  currentAmount: number;
  totalAmount: number;
  date: string;
  imageColor: string;
}
const ORGANIZED_WISHES: WishItem[] = [
{
  id: 1,
  name: 'Laptop',
  currentAmount: 0,
  totalAmount: 1233.63,
  date: 'February 11, 2026',
  imageColor: '#E8E0F0'
},
{
  id: 2,
  name: 'Noise-Cancelling Headphones',
  currentAmount: 75.0,
  totalAmount: 349.99,
  date: 'March 5, 2026',
  imageColor: '#E0E8F0'
},
{
  id: 3,
  name: 'Espresso Machine',
  currentAmount: 200.0,
  totalAmount: 599.0,
  date: 'January 28, 2026',
  imageColor: '#F0E8E0'
}];

const CONTRIBUTED_WISHES: WishItem[] = [
{
  id: 4,
  name: 'Standing Desk',
  currentAmount: 150.0,
  totalAmount: 450.0,
  date: 'April 2, 2026',
  imageColor: '#E0F0E8'
}];

const ARCHIVED_WISHES: WishItem[] = [
{
  id: 5,
  name: 'Kindle Paperwhite',
  currentAmount: 139.99,
  totalAmount: 139.99,
  date: 'December 15, 2025',
  imageColor: '#F0E0E8'
}];

function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
function WishCard({
  wish,
  onDelete,
  onClick




}: {wish: WishItem;onDelete?: () => void;onClick?: () => void;}) {
  const progress =
  wish.totalAmount > 0 ?
  Math.min(wish.currentAmount / wish.totalAmount * 100, 100) :
  0;
  return (
    <div
      className="group relative bg-white border border-[#D8CEC1] overflow-hidden cursor-pointer transition-all duration-200 hover:[box-shadow:0_-3px_0_0_#A89582,0_8px_24px_-4px_rgba(0,0,0,0.10)] hover:-translate-y-0.5"
      onClick={onClick}>

      {/* Trash — top right, light blue icon, white circle, show on card hover */}
      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#8CA9C4] hover:text-red-500 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-sm"
          aria-label={`Delete ${wish.name}`}
        >
          <Trash2 className="h-5 w-5" />
        </button>
      )}

      <div
        className="relative aspect-[4/3]"
        style={{
          backgroundColor: wish.imageColor
        }}>

      </div>
      <div className="px-5 pt-6 pb-6">
        <h3 className="text-base font-normal text-[#1C1C28] mb-2">
          {wish.name}
        </h3>
        <div className="flex flex-col gap-1.5 text-sm text-[#5A5A5A] mb-3">
          <span>
            {formatCurrency(wish.currentAmount)} of{' '}
            {formatCurrency(wish.totalAmount)}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#8CA9C4]" />
            {wish.date}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white border-[0.25px] border-[#8CA9C4] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8CA9C4] rounded-full transition-all duration-300"
            style={{
              width: `${Math.max(progress, 1)}%`
            }} />

        </div>
      </div>
    </div>);

}
const giftingTabs: {
  id: GiftingTab;
  label: string;
}[] = [
{
  id: 'wishes',
  label: 'One Big Wish'
},
{
  id: 'group-gifts',
  label: 'Group Gifting'
}];

export function MyGiftingTab({ onNavigateToDashboard }: { onNavigateToDashboard?: () => void } = {}) {
  const [activeTab, setActiveTab] = useState<GiftingTab>('wishes');
  const [wishSubTab, setWishSubTab] = useState<WishSubTab>('organized');
  const [organizedWishes, setOrganizedWishes] =
  useState<WishItem[]>(ORGANIZED_WISHES);
  const [contributedWishes, setContributedWishes] =
  useState<WishItem[]>(CONTRIBUTED_WISHES);
  const [archivedWishes, setArchivedWishes] =
  useState<WishItem[]>(ARCHIVED_WISHES);
  const [deleteWishId, setDeleteWishId] = useState<number | null>(null);
  const [deleteWishName, setDeleteWishName] = useState('');
  const handleDeleteWish = () => {
    if (deleteWishId === null) return;
    setOrganizedWishes(organizedWishes.filter((w) => w.id !== deleteWishId));
    setContributedWishes(contributedWishes.filter((w) => w.id !== deleteWishId));
    setArchivedWishes(archivedWishes.filter((w) => w.id !== deleteWishId));
    setDeleteWishId(null);
    setDeleteWishName('');
  };
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif"
          }}
          className="text-lg sm:text-xl font-medium text-[#1C1C28]">

          My Gifting
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">Where your gifting lives</p>
      </div>

      {/* Top Tabs */}
      <div className="flex space-x-4 sm:space-x-8 border-b border-[#D8CEC1] mb-0 overflow-x-auto scrollbar-hide pt-4">
        {giftingTabs.map((tab) =>
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`profile-tab relative px-10 py-5 font-normal transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-[var(--Text-eyebrow-label-2,#8CA9C4)] border-b-2 border-[var(--Text-eyebrow-label-2,#8CA9C4)]' : 'text-[var(--taupe,#A89582)] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}>

            {tab.label}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="mt-6 min-h-[400px]">
        {activeTab === 'wishes' &&
        <div>
            {/* Sub-tabs row */}
            <div className="flex items-center justify-between mb-16 gap-4">
              <div className="inline-flex items-center flex-wrap sm:flex-nowrap border border-[#D8CEC1] rounded-none p-1 gap-1 bg-[#F5F3EF] h-[40px]">
                <button
                  onClick={() => setWishSubTab('organized')}
                  className={`profile-tab px-5 h-full flex items-center uppercase tracking-[2px] transition-colors rounded-none ${wishSubTab === 'organized' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                  My Wishes
                </button>
                <button
                  onClick={() => setWishSubTab('contributed')}
                  className={`profile-tab px-5 h-full flex items-center uppercase tracking-[2px] transition-colors rounded-none ${wishSubTab === 'contributed' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                  Contributing
                </button>
                <button
                  onClick={() => setWishSubTab('archived')}
                  className={`profile-tab px-5 h-full flex items-center uppercase tracking-[2px] transition-colors rounded-sm ${wishSubTab === 'archived' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                  Fulfilled
                </button>
              </div>
              <button
              className="profile-tab flex items-center justify-center gap-1.5 h-[40px] px-3 border border-[#D8CEC1] font-normal uppercase tracking-[2px] text-[#8A8A8A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors bg-transparent rounded-none">

                <Plus className="h-3 w-3" />
                Create a Wish
              </button>
            </div>

            {/* Wish cards */}
            {(() => {
            const wishes =
            wishSubTab === 'organized' ?
            organizedWishes :
            wishSubTab === 'contributed' ?
            contributedWishes :
            archivedWishes;
            return wishes.length > 0 ?
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishes.map((wish) =>
              <WishCard
                key={wish.id}
                wish={wish}
                onClick={() => onNavigateToDashboard?.()}
                onDelete={() => {
                  setDeleteWishId(wish.id);
                  setDeleteWishName(wish.name);
                }} />

              )}
                </div> :

            <div className="flex flex-col items-center justify-center py-16 text-center">
                  <p className="text-sm text-[#8A8A8A]">No wishes here yet</p>
                  <p className="text-xs text-[#C4C0B8] mt-1">
                    Create a wish to get started
                  </p>
                </div>;

          })()}

</div>
        }

        {activeTab === 'group-gifts' && (
          <div className="w-full rounded-none border border-[#D8CEC1] bg-[#E9EEF4] py-16 sm:py-20 px-10 sm:px-14 text-center min-h-[320px] flex flex-col items-center justify-center">
            <h3
              className="text-lg sm:text-xl font-normal italic text-[#1C1C28] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Coming Soon
            </h3>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-xl">
              Group Gifting will let you chip in with others and organize shared gifts. Check back later.
            </p>
          </div>
        )}
      </div>

      <DeleteConfirmModal
        isOpen={deleteWishId !== null}
        itemName={deleteWishName}
        itemType="Wish"
        onCancel={() => {
          setDeleteWishId(null);
          setDeleteWishName('');
        }}
        onConfirm={handleDeleteWish} />

    </div>);

}