import React, { useState } from 'react';
import {
  Plus,
  Calendar,
  Trash2,
} from 'lucide-react';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { CustomDropdown } from './ui/CustomDropdown';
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
  onClick,
  compact,
}: {wish: WishItem;onDelete?: () => void;onClick?: () => void;compact?: boolean;}) {
  const progress =
  wish.totalAmount > 0 ?
  Math.min(wish.currentAmount / wish.totalAmount * 100, 100) :
  0;
  return (
    <div
      className="group relative bg-white border border-[#D8CEC1] overflow-hidden cursor-pointer transition-all duration-200 hover:[box-shadow:0_-3px_0_0_#8CA9C4,0_8px_24px_-4px_rgba(0,0,0,0.10)] hover:-translate-y-0.5"
      onClick={onClick}>

      {/* Trash — top right */}
      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className={`absolute z-10 rounded-full bg-white flex items-center justify-center text-[#8CA9C4] hover:text-red-500 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-sm ${compact ? 'top-2 right-2 w-7 h-7' : 'top-3 right-3 w-9 h-9'}`}
          aria-label={`Delete ${wish.name}`}
        >
          <Trash2 className={compact ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
        </button>
      )}

      {/* Picture: full width of card, shorter height when compact */}
      <div
        className={`relative w-full ${compact ? 'aspect-[4/2.5]' : 'aspect-[4/3]'}`}
        style={{
          backgroundColor: wish.imageColor
        }} />

      <div className={compact ? 'px-5 sm:px-6 pt-5 pb-5 sm:pt-6 sm:pb-6' : 'px-5 pt-6 pb-6'}>
        <h3 className={compact ? 'text-base font-normal text-[#1C1C28] mb-2' : 'text-base font-normal text-[#1C1C28] mb-2'}>
          {wish.name}
        </h3>
        <div className={`flex flex-col text-[#5A5A5A] ${compact ? 'gap-1.5 text-sm mb-3' : 'gap-1.5 text-sm mb-3'}`}>
          <span>
            {formatCurrency(wish.currentAmount)} of {formatCurrency(wish.totalAmount)}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className={`${compact ? 'h-3.5 w-3.5' : 'h-3.5 w-3.5'} text-[#8CA9C4]`} />
            {wish.date}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white border-[0.25px] border-[#8CA9C4] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8CA9C4] rounded-full transition-all duration-300"
            style={{ width: `${Math.max(progress, 1)}%` }}
          />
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

export function MyGiftingTab({
  onNavigateToDashboard,
  hideTopTabs,
  forceTab,
}: {
  onNavigateToDashboard?: () => void;
  /** Mobile/tablet only: hide the Wishes | Group Gifts tab row and show only one section */
  hideTopTabs?: boolean;
  /** When set with hideTopTabs, show only this tab's content */
  forceTab?: GiftingTab;
} = {}) {
  const [activeTab, setActiveTab] = useState<GiftingTab>(forceTab ?? 'wishes');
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
  const effectiveTab = forceTab ?? activeTab;
  return (
    <div>
      {/* Top Tabs — hidden on mobile/tablet when used as standalone One Big Wish or Group Gifting */}
      {!hideTopTabs && (
        <div className="flex space-x-4 sm:space-x-8 border-b border-[#D8CEC1] mb-0 overflow-x-auto scrollbar-hide pt-4">
          {giftingTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`profile-tab relative px-10 py-5 font-normal transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-[var(--Text-eyebrow-label-2,#8CA9C4)] border-b-2 border-[var(--Text-eyebrow-label-2,#8CA9C4)]' : 'text-[var(--taupe,#A89582)] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className={hideTopTabs ? 'mt-0 min-h-[400px]' : 'mt-6 min-h-[400px]'}>
        {effectiveTab === 'wishes' &&
        <div>
            {/* Sub-tabs row — same width as cards on mobile/tablet One Big Wish */}
            <div className={hideTopTabs ? 'max-w-sm sm:max-w-md md:max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 md:mb-16' : 'mb-16'}>
              <div className={`flex items-center flex-nowrap ${hideTopTabs ? 'gap-1.5 sm:gap-2' : 'gap-2 sm:gap-4 justify-between'}`}>
                {hideTopTabs ? (
                  <div className="min-w-0 flex-1">
                    <CustomDropdown
                      value={wishSubTab}
                      onChange={(v) => setWishSubTab(v as WishSubTab)}
                      options={[
                        { value: 'organized', label: 'My Wishes' },
                        { value: 'contributed', label: 'Contributing' },
                        { value: 'archived', label: 'Fulfilled' },
                      ]}
                      placeholder="Filter"
                      className="[&_button]:uppercase [&_button]:text-[10px] [&_button]:sm:text-[10px] [&_button]:tracking-[0.5px] [&_button]:sm:tracking-[1px] [&_button]:font-normal [&_button]:h-[30px] [&_button]:sm:h-[32px]"
                    />
                  </div>
                ) : (
                  <div className="inline-flex items-center border border-[#D8CEC1] rounded-none p-0.5 sm:p-1 gap-0.5 sm:gap-1 bg-[#F5F3EF] min-w-0 flex-1 flex-wrap sm:flex-nowrap h-[36px] sm:h-[40px]">
                    <button
                      onClick={() => setWishSubTab('organized')}
                      className={`profile-tab h-full flex items-center uppercase transition-colors rounded-none flex-shrink-0 px-3 sm:px-5 text-xs sm:text-[12px] tracking-[1.5px] sm:tracking-[2px] ${wishSubTab === 'organized' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                      My Wishes
                    </button>
                    <button
                      onClick={() => setWishSubTab('contributed')}
                      className={`profile-tab h-full flex items-center uppercase transition-colors rounded-none flex-shrink-0 px-3 sm:px-5 text-xs sm:text-[12px] tracking-[1.5px] sm:tracking-[2px] ${wishSubTab === 'contributed' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                      Contributing
                    </button>
                    <button
                      onClick={() => setWishSubTab('archived')}
                      className={`profile-tab h-full flex items-center uppercase transition-colors rounded-sm flex-shrink-0 px-3 sm:px-5 text-xs sm:text-[12px] tracking-[1.5px] sm:tracking-[2px] ${wishSubTab === 'archived' ? 'bg-[#1A2530] text-white font-medium shadow-sm border border-[#1A2530]' : 'bg-transparent text-[#8A8A8A] hover:text-[#1C1C28] font-normal'}`}>
                      Fulfilled
                    </button>
                  </div>
                )}
                <button
                  className={`profile-tab flex items-center justify-center gap-0.5 sm:gap-1 flex-shrink-0 border border-[#D8CEC1] font-normal uppercase text-[#8A8A8A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors bg-transparent rounded-none ${hideTopTabs ? 'h-[30px] sm:h-[32px] px-1.5 sm:px-2 text-[8px] sm:text-[9px] tracking-[0.5px] sm:tracking-[1px]' : 'h-[36px] sm:h-[40px] px-2.5 sm:px-3 text-xs sm:text-[12px] tracking-[1.5px] sm:tracking-[2px]'}`}>
                  <Plus className={hideTopTabs ? 'h-2.5 w-2.5 sm:h-3 sm:w-3' : 'h-3 w-3'} />
                  Create a Wish
                </button>
              </div>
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
            <div className={`grid ${hideTopTabs ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 max-w-sm sm:max-w-md md:max-w-lg mx-auto lg:mx-0' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
                  {wishes.map((wish) =>
              <WishCard
                key={wish.id}
                wish={wish}
                compact={hideTopTabs}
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

        {effectiveTab === 'group-gifts' && (
          <div
            className={`w-full rounded-none border-0 bg-[#E9EEF4] px-10 sm:px-14 text-center flex flex-col items-center justify-center ${
              hideTopTabs
                ? 'min-h-[100dvh] -mt-5 -mb-5 sm:-mt-6 sm:-mb-6 pt-[5.25rem] pb-[5.25rem] sm:pt-[6.5rem] sm:pb-[6.5rem]'
                : 'min-h-[400px] py-16 sm:py-20'
            }`}
          >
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