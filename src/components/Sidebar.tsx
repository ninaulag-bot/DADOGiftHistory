import React from 'react';
import {
  GiftIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  ChevronRightIcon,
  UsersIcon,
  UserIcon,
  BookmarkIcon,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
/* Sidebar padding: 20px on all sides for each box (profile, nav items). Do not change. */
export type SidebarItem =
  | 'Me'
  | 'My Gifting'
  | 'Connections'
  | 'Saved'
  | 'Events'
  | 'Dado Intelligence'
  | 'Privacy & Data'
  | 'Preferences';
interface NavSection {
  items: {
    id: SidebarItem;
    label: string;
    icon: React.ReactNode;
  }[];
}
const mainNav: NavSection = {
  items: [
  {
    id: 'My Gifting',
    label: 'MY GIFTING',
    icon: <GiftIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  {
    id: 'Connections',
    label: 'CONNECTIONS',
    icon: <UsersIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  {
    id: 'Saved',
    label: 'SAVED',
    icon: <BookmarkIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  {
    id: 'Events',
    label: 'EVENTS',
    icon: <CalendarDays className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  {
    id: 'Dado Intelligence',
    label: 'DADO INTELLIGENCE',
    icon: <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.5} />
  }
  ]

};
const accountNav: NavSection = {
  items: [
  {
    id: 'Privacy & Data',
    label: 'PRIVACY & DATA',
    icon: <ShieldIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  {
    id: 'Preferences',
    label: 'PREFERENCES',
    icon:
    <SlidersHorizontalIcon
      className="h-[18px] w-[18px]"
      strokeWidth={1.5} />


  }]

};
interface SidebarProps {
  activeItem?: SidebarItem;
  onItemClick?: (item: SidebarItem) => void;
}
function NavItem({
  id,
  label,
  icon,
  isActive,
  isSmall,
  isSpecial,
  isAccount,
  onClick
}: {id: SidebarItem;label: string;icon: React.ReactNode;isActive: boolean;isSmall?: boolean;isSpecial?: boolean;isAccount?: boolean;onClick: () => void;}) {
  return (
    <button
      onClick={onClick}
      style={{ padding: '20px' }}
      className={`
        w-full text-left flex items-center gap-[16px] transition-colors relative font-sans font-semibold uppercase tracking-[0.2em] text-[12px] leading-[2]
        ${isActive ? 'border-l-4 border-l-[#8CA9C4] bg-[#FAF9F7]' : ''}
        ${isActive ? 'text-[#8CA9C4]' : isSpecial ? 'text-[#1C1C28] hover:bg-[#FAF9F7]' : 'text-[#A89582] hover:text-[#8CA9C4] hover:bg-[#FAF9F7]'}
      `}>

      <span
        className={`flex-shrink-0 ${isActive ? 'text-[#8CA9C4]' : isSpecial ? 'text-[#A89582]' : 'text-[#A89582]'}`}>
        {icon}
      </span>
      <span className="flex-1 whitespace-nowrap">
        {label}
      </span>
      <ChevronRightIcon
        className={`h-3.5 w-3.5 flex-shrink-0 ${isActive ? 'text-[#8CA9C4]' : 'text-[#A89582]'}`} />

    </button>);

}
export function Sidebar({ activeItem = 'Me', onItemClick }: SidebarProps) {
  const allItems = [
  ...mainNav.items,
  {
    id: 'Me' as SidebarItem,
    label: 'ACCOUNT',
    icon: <UserIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  },
  ...accountNav.items];

  return (
    <>
      {/* Mobile: horizontal scroll — square tiles, bigger icons, more spacing */}
      <aside className="w-full md:hidden bg-[#FAF9F7]">
        <nav className="flex overflow-x-auto scrollbar-hide px-4 py-4 font-sans gap-6">
          {allItems.map((item) => {
            const isActive = item.id === activeItem;
            return (
              <button
                key={item.id}
                onClick={() => onItemClick?.(item.id)}
                className={`
                  flex-shrink-0 flex flex-col items-center justify-center gap-2
                  w-20 h-20 rounded-none text-[9px] font-semibold tracking-[0.1em] transition-colors
                  border-2 border-[#D8CEC1]/60
                  ${isActive ? 'text-[#8CA9C4] border-[#8CA9C4] bg-[#8CA9C4]/10' : 'text-[#A89582] border-[#D8CEC1]/60 bg-white/60'}
                `}
              >
                <span
                  className={`flex items-center justify-center w-14 h-14 shrink-0 [&>svg]:size-12 ${isActive ? 'text-[#8CA9C4]' : 'text-[#A89582]'}`}
                >
                  {item.icon}
                </span>
                <span className="whitespace-nowrap leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Desktop: full sidebar */}
      <aside className="hidden md:flex flex-col flex-shrink-0 w-72 bg-[#FAF9F7]" style={{ padding: '20px' }}>
        {/* User profile row — 20px padding on all sides */}
        <div className="border-b border-[#D8CEC1]" style={{ padding: '20px' }}>
          <button
            onClick={() => onItemClick?.('Me')}
            className="w-full flex items-center gap-3 group font-sans">

            <div
              className="h-[50px] w-[50px] rounded-full bg-[#8CA9C4] flex items-center justify-center text-white text-base font-medium flex-shrink-0"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              AJ
            </div>
            <div className="flex-1 text-left min-w-0">
              <p
                className="text-lg text-[#1C1C28] leading-tight whitespace-nowrap"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Alex Jordan
              </p>
              <p className="font-sans font-medium uppercase tracking-[0.14em] text-[12px] text-[#1C1C28] mt-0.5">
                @alexjordan
              </p>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-[#A89582] flex-shrink-0 group-hover:text-[#8CA9C4] transition-colors" />
          </button>
        </div>

        {/* Main nav */}
        <nav className="flex-1 overflow-y-auto py-2 font-sans">
          <div className="py-1">
            {mainNav.items.map((item) =>
            <NavItem
              key={item.id}
              {...item}
              isActive={item.id === activeItem}
              onClick={() => onItemClick?.(item.id)} />

            )}
          </div>
          <div className="mx-8 my-2 h-px bg-[#D8CEC1]" />
          <div className="py-1">
            <NavItem
              id="Me"
              label="ACCOUNT"
              icon={
              <UserIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              }
              isActive={activeItem === 'Me'}
              isSmall
              isAccount
              onClick={() => onItemClick?.('Me')} />

          </div>
          <div className="mx-8 my-2 h-px bg-[#D8CEC1]" />
          <div className="py-1">
            {accountNav.items.map((item) =>
            <NavItem
              key={item.id}
              {...item}
              isActive={item.id === activeItem}
              isSmall
              onClick={() => onItemClick?.(item.id)} />

            )}
          </div>
        </nav>
      </aside>
    </>);

}