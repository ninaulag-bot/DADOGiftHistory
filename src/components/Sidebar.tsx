import React, { useState, useEffect } from 'react';
import {
  GiftIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  UsersIcon,
  UserIcon,
  BookmarkIcon,
  CalendarDays,
  Sparkles,
  PencilIcon,
  X,
} from 'lucide-react';
import { CustomDropdown } from './ui/CustomDropdown';
/* Sidebar padding: 20px on all sides for each box (profile, nav items). Do not change. */
export type SidebarItem =
  | 'Me'
  | 'My Gifting'
  | 'One big wish'
  | 'Group gifting'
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
/** Account subsection id (profile tabs). Passed from ProfilePage. */
export type ProfileTabId = 'profile' | 'account' | 'address' | 'payment' | 'transactions';

interface SidebarProps {
  activeItem?: SidebarItem;
  onItemClick?: (item: SidebarItem) => void;
  /** For mobile accordion: current account sub-tab when activeItem === 'Me' */
  activeProfileTab?: ProfileTabId;
  /** For mobile accordion: when user picks an Account subsection */
  onProfileTabClick?: (tab: ProfileTabId) => void;
  /** For mobile accordion: Account subsections (Profile, Account Details, etc.) */
  profileTabs?: { id: ProfileTabId; label: string }[];
  /** Mobile/tablet profile header */
  displayName?: string;
  displayInitials?: string;
  countryFlag?: string;
  languageLabel?: string;
  onEditProfileClick?: () => void;
  /** Called when user edits the display name inline; parent should update profile and pass new displayName/displayInitials */
  onDisplayNameChange?: (name: string) => void;
  /** Called when user selects a new country (flag emoji, country name) */
  onCountryChange?: (flag: string, countryName: string) => void;
  /** Called when user selects a new language (code, display name) */
  onLanguageChange?: (code: string, languageName: string) => void;
  /** Called when user taps any Account subsection (mobile) — use to show that section as its own page. Receives the tab id. */
  onProfileSectionClick?: (tab: ProfileTabId) => void;
  /** Called when user taps One Big Wish or Group Gifting (mobile/tablet) — use to show that section as its own page. */
  onGiftingSectionClick?: (item: 'One big wish' | 'Group gifting') => void;
  /** Called when user taps Connections (mobile/tablet) — use to show Connections as its own page. */
  onConnectionsSectionClick?: () => void;
  /** Called when user taps Saved (mobile/tablet) — use to show Saved as its own page. */
  onSavedSectionClick?: () => void;
  /** Called when user taps Events (mobile/tablet) — use to show Events as its own page. */
  onEventsSectionClick?: () => void;
  /** Called when user taps Privacy & Data or Preferences (mobile/tablet) — use to show as its own page. */
  onSettingsSectionClick?: (item: 'Privacy & Data' | 'Preferences') => void;
}

const COUNTRY_OPTIONS: { flag: string; name: string }[] = [
  { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇦🇺', name: 'Australia' },
  { flag: '🇩🇪', name: 'Germany' },
  { flag: '🇫🇷', name: 'France' },
  { flag: '🇯🇵', name: 'Japan' },
  { flag: '🇮🇳', name: 'India' },
  { flag: '🇧🇷', name: 'Brazil' },
  { flag: '🇲🇽', name: 'Mexico' },
  { flag: '🇪🇸', name: 'Spain' },
  { flag: '🇮🇹', name: 'Italy' },
  { flag: '🇳🇱', name: 'Netherlands' },
  { flag: '🇨🇳', name: 'China' },
  { flag: '🇰🇷', name: 'South Korea' },
];

const LANGUAGE_OPTIONS: { code: string; name: string }[] = [
  { code: 'EN', name: 'English' },
  { code: 'ES', name: 'Spanish' },
  { code: 'FR', name: 'French' },
  { code: 'DE', name: 'German' },
  { code: 'IT', name: 'Italian' },
  { code: 'PT', name: 'Portuguese' },
  { code: 'JA', name: 'Japanese' },
  { code: 'ZH', name: 'Chinese' },
  { code: 'KO', name: 'Korean' },
  { code: 'NL', name: 'Dutch' },
  { code: 'HI', name: 'Hindi' },
  { code: 'AR', name: 'Arabic' },
];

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
type AccordionCategoryId = 'Me' | 'My Gifting' | 'Connections' | 'Saved' | 'Events' | 'Dado Intelligence' | 'Privacy & Preferences';

export function Sidebar({
  activeItem = 'Me',
  onItemClick,
  activeProfileTab,
  onProfileTabClick,
  profileTabs = [],
  displayName = 'Alex Jordan',
  displayInitials = 'AJ',
  countryFlag = '🇺🇸',
  languageLabel = 'EN',
  onEditProfileClick,
  onDisplayNameChange,
  onCountryChange,
  onLanguageChange,
  onProfileSectionClick,
  onGiftingSectionClick,
  onConnectionsSectionClick,
  onSavedSectionClick,
  onEventsSectionClick,
  onSettingsSectionClick,
}: SidebarProps) {
  const accountItem = {
    id: 'Me' as SidebarItem,
    label: 'ACCOUNT',
    icon: <UserIcon className="h-[18px] w-[18px]" strokeWidth={1.5} />
  };

  const [expandedCategory, setExpandedCategory] = useState<AccordionCategoryId | null>('Me');
  const [nameSheetOpen, setNameSheetOpen] = useState(false);
  const [nameSheetValue, setNameSheetValue] = useState(displayName);
  const [countryLangOpen, setCountryLangOpen] = useState(false);

  const activeCategoryId: AccordionCategoryId =
    activeItem === 'Me' ? 'Me' :
    (activeItem === 'My Gifting' || activeItem === 'One big wish' || activeItem === 'Group gifting') ? 'My Gifting' :
    activeItem === 'Connections' ? 'Connections' :
    activeItem === 'Saved' ? 'Saved' :
    activeItem === 'Events' ? 'Events' :
    activeItem === 'Dado Intelligence' ? 'Dado Intelligence' :
    (activeItem === 'Privacy & Data' || activeItem === 'Preferences') ? 'Privacy & Preferences' : 'Me';

  useEffect(() => {
    setExpandedCategory(activeCategoryId);
  }, [activeCategoryId]);

  useEffect(() => {
    if (nameSheetOpen) setNameSheetValue(displayName);
  }, [nameSheetOpen, displayName]);

  useEffect(() => {
    const open = nameSheetOpen || countryLangOpen;
    if (open) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [nameSheetOpen, countryLangOpen]);

  const handleNameSheetSave = () => {
    const trimmed = nameSheetValue.trim();
    if (trimmed && onDisplayNameChange) {
      onDisplayNameChange(trimmed);
    }
    setNameSheetOpen(false);
  };

  const handleCountrySelect = (flag: string, name: string) => {
    onCountryChange?.(flag, name);
  };
  const handleLanguageSelect = (code: string, name: string) => {
    onLanguageChange?.(code, name);
  };

  const accordionCategories: {
    id: AccordionCategoryId;
    label: string;
    icon: React.ReactNode;
    subsections:
      | { type: 'profile'; tab: ProfileTabId; label: string }[]
      | { type: 'sidebar'; item: SidebarItem; label: string }[]
      | { type: 'note'; label: string }[];
  }[] = [
    {
      id: 'Me',
      label: 'Account',
      icon: <UserIcon className="h-5 w-5" strokeWidth={1.5} />,
      subsections: profileTabs.map((t) => ({ type: 'profile' as const, tab: t.id, label: t.label })),
    },
    {
      id: 'My Gifting',
      label: 'Gifting',
      icon: <GiftIcon className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [
        { type: 'sidebar', item: 'One big wish', label: 'One Big Wish' },
        { type: 'sidebar', item: 'Group gifting', label: 'Group Gifting' },
      ],
    },
    {
      id: 'Connections',
      label: 'Connections',
      icon: <UsersIcon className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [{ type: 'sidebar', item: 'Connections', label: 'Connections' }],
    },
    {
      id: 'Saved',
      label: 'Saved',
      icon: <BookmarkIcon className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [],
    },
    {
      id: 'Events',
      label: 'Events',
      icon: <CalendarDays className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [],
    },
    {
      id: 'Dado Intelligence',
      label: 'Dado Intelligence',
      icon: <Sparkles className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [{ type: 'note', label: 'Coming soon' }],
    },
    {
      id: 'Privacy & Preferences',
      label: 'Privacy & Preferences',
      icon: <ShieldIcon className="h-5 w-5" strokeWidth={1.5} />,
      subsections: [
        { type: 'sidebar', item: 'Privacy & Data', label: 'Privacy & Data' },
        { type: 'sidebar', item: 'Preferences', label: 'Preferences' },
      ],
    },
  ];

  const handleAccordionCategoryClick = (categoryId: AccordionCategoryId) => {
    setExpandedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  const handleSubsectionClick = (
    sub:
      | { type: 'profile'; tab: ProfileTabId; label: string }
      | { type: 'sidebar'; item: SidebarItem; label: string }
      | { type: 'note'; label: string }
  ) => {
    if (sub.type === 'profile') {
      onItemClick?.('Me');
      onProfileTabClick?.(sub.tab);
      onProfileSectionClick?.(sub.tab);
    } else if (sub.type === 'sidebar') {
      onItemClick?.(sub.item);
      if (sub.item === 'One big wish' || sub.item === 'Group gifting') {
        onGiftingSectionClick?.(sub.item);
      }
      if (sub.item === 'Privacy & Data' || sub.item === 'Preferences') {
        onSettingsSectionClick?.(sub.item);
      }
    } else {
      // note: non-clickable row
    }
  };

  const isSubsectionActive = (
    sub:
      | { type: 'profile'; tab: ProfileTabId; label: string }
      | { type: 'sidebar'; item: SidebarItem; label: string }
      | { type: 'note'; label: string }
  ) => {
    if (sub.type === 'profile') return activeItem === 'Me' && activeProfileTab === sub.tab;
    if (sub.type === 'note') return false;
    return activeItem === sub.item;
  };

  return (
    <>
      {/* Mobile/tablet: profile header + vertical accordion */}
      <aside className="w-full md:hidden bg-[#FAF9F7] border-b border-[#D8CEC1] max-h-[70vh] overflow-y-auto">
        {/* Profile header: avatar, name (editable), flag/language on right, edit */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-[#D8CEC1]">
          <button
            type="button"
            onClick={() => onItemClick?.('Me')}
            className="flex-shrink-0 h-40 w-40 rounded-full bg-[#8CA9C4] flex items-center justify-center text-white text-lg font-medium leading-none"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            aria-label="Go to account"
          >
            {displayInitials}
          </button>
          <div className="flex-1 min-w-0 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  if (onDisplayNameChange) {
                    setNameSheetValue(displayName);
                    setNameSheetOpen(true);
                  }
                }}
                className="text-left min-w-0 shrink-0"
              >
                <p
                  className="text-xl text-[#1C1C28] leading-tight truncate"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {displayName}
                </p>
              </button>
              {onDisplayNameChange && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNameSheetValue(displayName);
                    setNameSheetOpen(true);
                  }}
                  className="flex-shrink-0 p-1.5 -m-1.5 text-[#8CA9C4] hover:text-[#6B8FA8] transition-colors rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4] focus-visible:ring-offset-2"
                  aria-label="Edit Name"
                >
                  <PencilIcon className="h-5 w-5" strokeWidth={1.5} />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCountryLangOpen(true)}
              className="flex items-center gap-2 flex-shrink-0 py-1 pr-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4] focus-visible:ring-offset-2 rounded-none min-w-0 max-w-full overflow-hidden"
              aria-label="Change country and language"
            >
              <span className="text-sm text-[#5A5A5A] shrink-0" aria-hidden="true">
                {countryFlag}
              </span>
              <span
                className="text-xs text-[#8A8A8A] font-sans uppercase tracking-wider truncate min-w-0"
                style={{ fontFamily: "'Karla', sans-serif" }}
              >
                {languageLabel}
              </span>
            </button>
          </div>
        </div>
        <nav className="font-sans" aria-label="Settings navigation">
          {accordionCategories.map((category) => {
            const isConnections = category.id === 'Connections';
            const isSaved = category.id === 'Saved';
            const isEvents = category.id === 'Events';
            if (isConnections || isSaved || isEvents) {
              return (
                <div
                  key={category.id}
                  className="border-b border-[#D8CEC1] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isConnections) {
                        onItemClick?.('Connections');
                        onConnectionsSectionClick?.();
                      } else if (isSaved) {
                        onItemClick?.('Saved');
                        onSavedSectionClick?.();
                      } else {
                        onItemClick?.('Events');
                        onEventsSectionClick?.();
                      }
                    }}
                    className="w-full flex items-center justify-between gap-3 py-4 px-5 min-h-[56px] text-left transition-colors hover:bg-[#F5F3EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4] focus-visible:ring-offset-2 min-w-0"
                    aria-label={
                      isConnections ? "Go to Connections" : isSaved ? "Go to Saved" : "Go to Events"
                    }
                  >
                    <span className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="text-[#A89582] flex-shrink-0">{category.icon}</span>
                      <span
                        className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1C1C28] truncate min-w-0"
                        style={{ fontFamily: "'Karla', sans-serif" }}
                      >
                        {category.label}
                      </span>
                    </span>
                    <ChevronRightIcon
                      className="h-5 w-5 flex-shrink-0 text-[#A89582]"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </button>
                </div>
              );
            }
            const isExpanded = expandedCategory === category.id;
            return (
              <div
                key={category.id}
                className="border-b border-[#D8CEC1] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => handleAccordionCategoryClick(category.id)}
                  className="w-full flex items-center justify-between gap-3 py-4 px-5 min-h-[56px] text-left transition-colors hover:bg-[#F5F3EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4] focus-visible:ring-offset-2 min-w-0"
                  aria-expanded={isExpanded}
                  aria-controls={`accordion-panel-${category.id}`}
                  id={`accordion-trigger-${category.id}`}
                >
                  <span className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="text-[#A89582] flex-shrink-0">{category.icon}</span>
                    <span
                      className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1C1C28] truncate min-w-0"
                      style={{ fontFamily: "'Karla', sans-serif" }}
                    >
                      {category.label}
                    </span>
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 flex-shrink-0 text-[#A89582] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </button>
                <div
                  id={`accordion-panel-${category.id}`}
                  role="region"
                  aria-labelledby={`accordion-trigger-${category.id}`}
                  hidden={!isExpanded}
                  className="overflow-hidden"
                >
                  <div className="pb-3 pt-0 px-5">
                    {category.subsections.map((sub) => {
                      const isActive = isSubsectionActive(sub);
                      const label = sub.type === 'profile' ? sub.label : sub.label;
                      if (sub.type === 'note') {
                        return (
                          <div
                            key={`note-${category.id}-${sub.label}`}
                            className="w-full flex items-center py-3 pl-8 pr-3 min-h-[44px] text-left rounded-none text-[#8A8A8A]"
                            style={{ fontFamily: "'Karla', sans-serif", fontSize: '14px' }}
                          >
                            {label}
                          </div>
                        );
                      }
                      return (
                        <button
                          key={sub.type === 'profile' ? sub.tab : sub.item}
                          type="button"
                          onClick={() => handleSubsectionClick(sub)}
                          className={`w-full flex items-center py-3 pl-8 pr-3 min-h-[44px] text-left rounded-none transition-colors hover:bg-[#FAF9F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4] focus-visible:ring-inset ${isActive ? 'text-[#8CA9C4] font-medium bg-[#8CA9C4]/10' : 'text-[#5A5A5A]'}`}
                          style={{ fontFamily: "'Karla', sans-serif", fontSize: '14px' }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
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
              {displayInitials}
            </div>
            <div className="flex-1 text-left min-w-0">
              <p
                className="text-lg text-[#1C1C28] leading-tight whitespace-nowrap"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {displayName}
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

      {/* Mobile/tablet: Edit Name bottom sheet */}
      {nameSheetOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setNameSheetOpen(false)}
            aria-hidden
          />
          <div
            className="absolute bottom-0 left-0 right-0 bg-[#FAF9F7] border-t border-[#D8CEC1] rounded-t-none shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-6 pt-12 pb-10 safe-area-pb"
            role="dialog"
            aria-modal="true"
            aria-labelledby="name-sheet-title"
          >
            <h2
              id="name-sheet-title"
              className="text-lg text-[#1C1C28] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Edit Name
            </h2>
            <input
              type="text"
              value={nameSheetValue}
              onChange={(e) => setNameSheetValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameSheetSave();
              }}
              placeholder="Your name"
              className="w-full py-3 pl-6 pr-4 border border-[#D8CEC1] bg-white text-[#1C1C28] text-base focus:outline-none focus:border-[#8CA9C4] rounded-none mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              autoFocus
            />
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setNameSheetOpen(false)}
                className="flex-1 py-3 px-4 text-[#7D6E5C] font-sans text-sm font-medium uppercase tracking-wider hover:bg-[#F5F3EF] transition-colors rounded-none"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleNameSheetSave}
                className="flex-1 py-3 px-4 bg-[#1A2530] text-white font-sans text-sm font-medium uppercase tracking-wider hover:bg-[#2d3238] transition-colors rounded-none"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile/tablet: Country & language popup */}
      {countryLangOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setCountryLangOpen(false)}
            aria-hidden
          />
          <div
            className="absolute left-0 right-0 bottom-0 min-h-[60vh] max-h-[78vh] overflow-hidden flex flex-col bg-[#FAF9F7] border-t border-[#D8CEC1] rounded-t-none shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="country-lang-title"
          >
            <div className="flex items-center justify-between px-5 py-6 border-b border-[#D8CEC1] flex-shrink-0">
              <h2
                id="country-lang-title"
                className="text-lg text-[#1C1C28]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Country & language
              </h2>
              <button
                type="button"
                onClick={() => setCountryLangOpen(false)}
                className="p-2 -m-2 text-[#5A5A5A] hover:text-[#1C1C28] rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA9C4]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 min-h-0 px-5 pt-5 pb-6">
              <div className="mb-4">
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#5A5A5A] mb-1.5">
                  Country
                </label>
                <CustomDropdown
                  value={countryFlag}
                  onChange={(v) => {
                    const c = COUNTRY_OPTIONS.find((x) => x.flag === v);
                    if (c) handleCountrySelect(c.flag, c.name);
                  }}
                  options={COUNTRY_OPTIONS.map((c) => ({ value: c.flag, label: c.name, flag: c.flag }))}
                  placeholder="Select a country"
                />
              </div>
              <div className="mt-6">
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#5A5A5A] mb-1.5">
                  Language
                </label>
                <CustomDropdown
                  value={languageLabel}
                  onChange={(v) => {
                    const l = LANGUAGE_OPTIONS.find((x) => x.code === v);
                    if (l) handleLanguageSelect(l.code, l.name);
                  }}
                  options={LANGUAGE_OPTIONS.map((l) => ({ value: l.code, label: l.name }))}
                  placeholder="Select a language"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>);

}