import React, { useEffect, useState, useRef } from 'react';
import { X, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
// --- Types ---
interface EmailEntry {
  id: string;
  email: string;
  type: string;
}
interface PhoneEntry {
  id: string;
  phone: string;
  type: string;
  countryCode?: string;
}
interface AddressEntry {
  id: string;
  fullName: string;
  street: string;
  apartment: string;
  addressLine3: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  addressType: string;
}
interface CustomDate {
  id: string;
  label: string;
  date: string;
}
interface ChildEntry {
  id: string;
  name: string;
  birthday: string;
}
interface PetEntry {
  id: string;
  name: string;
  type: string;
  birthday: string;
}
interface WishlistLink {
  id: string;
  label: string;
  url: string;
}
interface CustomFamilyEntry {
  id: string;
  label: string;
  name: string;
  birthday: string;
}
export interface ConnectionFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  nickname: string;
  pronouns: string;
  relationship: string;
  company: string;
  emails: EmailEntry[];
  phones: PhoneEntry[];
  addresses: AddressEntry[];
  birthday: string;
  anniversary: string;
  customDates: CustomDate[];
  spouseName: string;
  children: ChildEntry[];
  pets: PetEntry[];
  customFamily: CustomFamilyEntry[];
  clothingSize: string;
  shoeSize: string;
  ringSize: string;
  favoriteColors: string;
  stylePreferences: string;
  favoriteBrands: string;
  hobbies: string;
  allergies: string;
  additionalNotes: string;
  giftIdeas: string;
  instagram: string;
  linkedin: string;
  amazonWishlist: string;
  otherWishlists: string;
  wishlistLinks: WishlistLink[];
}
interface ConnectionFormProps {
  mode: 'edit' | 'add';
  initialData?: Partial<ConnectionFormData>;
  onSave: (data: ConnectionFormData) => void;
  onDelete?: () => void;
  onCancel: () => void;
}
function uid(): string {
  return Math.random().toString(36).substr(2, 9);
}
const EMPTY_FORM: ConnectionFormData = {
  firstName: '',
  middleName: '',
  lastName: '',
  nickname: '',
  pronouns: '',
  relationship: '',
  company: '',
  emails: [
  {
    id: uid(),
    email: '',
    type: 'Personal'
  }],

  phones: [
  {
    id: uid(),
    phone: '',
    type: 'Mobile',
    countryCode: '+1'
  }],

  addresses: [],
  birthday: '',
  anniversary: '',
  customDates: [],
  spouseName: '',
  children: [],
  pets: [],
  customFamily: [
  {
    id: uid(),
    label: 'Spouse / Partner',
    name: 'Michael Chen',
    birthday: ''
  }],

  clothingSize: '',
  shoeSize: '',
  ringSize: '',
  favoriteColors: '',
  stylePreferences: '',
  favoriteBrands: '',
  hobbies: '',
  allergies: '',
  additionalNotes: '',
  giftIdeas: '',
  instagram: '',
  linkedin: '',
  amazonWishlist: '',
  otherWishlists: '',
  wishlistLinks: []
};
const COUNTRIES = [
'United States',
'United Kingdom',
'Canada',
'Australia',
'Germany',
'France',
'Italy',
'Spain',
'Netherlands',
'Switzerland',
'Sweden',
'Norway',
'Denmark',
'Belgium',
'Austria',
'Ireland',
'Portugal',
'Japan',
'South Korea',
'China',
'Singapore',
'Hong Kong',
'India',
'United Arab Emirates',
'Saudi Arabia',
'Israel',
'South Africa',
'Brazil',
'Mexico',
'Argentina',
'Colombia',
'New Zealand',
'Philippines',
'Thailand',
'Vietnam',
'Indonesia',
'Malaysia',
'Turkey',
'Poland',
'Czech Republic',
'Greece',
'Romania',
'Hungary',
'Other'];

const PHONE_CODES = [
{ code: '+1', label: 'US & CA (+1)', flag: '🇺🇸' },
{ code: '+44', label: 'UK (+44)', flag: '🇬🇧' },
{ code: '+61', label: 'AU (+61)', flag: '🇦🇺' },
{ code: '+49', label: 'DE (+49)', flag: '🇩🇪' },
{ code: '+33', label: 'FR (+33)', flag: '🇫🇷' },
{ code: '+39', label: 'IT (+39)', flag: '🇮🇹' },
{ code: '+34', label: 'ES (+34)', flag: '🇪🇸' },
{ code: '+81', label: 'JP (+81)', flag: '🇯🇵' },
{ code: '+82', label: 'KR (+82)', flag: '🇰🇷' },
{ code: '+86', label: 'CN (+86)', flag: '🇨🇳' },
{ code: '+91', label: 'IN (+91)', flag: '🇮🇳' },
{ code: '+55', label: 'BR (+55)', flag: '🇧🇷' },
{ code: '+52', label: 'MX (+52)', flag: '🇲🇽' },
{ code: '+971', label: 'UAE (+971)', flag: '🇦🇪' },
{ code: '+65', label: 'SG (+65)', flag: '🇸🇬' },
{ code: '+852', label: 'HK (+852)', flag: '🇭🇰' },
{ code: '+64', label: 'NZ (+64)', flag: '🇳🇿' },
{ code: '+46', label: 'SE (+46)', flag: '🇸🇪' },
{ code: '+47', label: 'NO (+47)', flag: '🇳🇴' },
{ code: '+45', label: 'DK (+45)', flag: '🇩🇰' },
{ code: '+41', label: 'CH (+41)', flag: '🇨🇭' },
{ code: '+31', label: 'NL (+31)', flag: '🇳🇱' },
{ code: '+32', label: 'BE (+32)', flag: '🇧🇪' },
{ code: '+43', label: 'AT (+43)', flag: '🇦🇹' },
{ code: '+353', label: 'IE (+353)', flag: '🇮🇪' },
{ code: '+351', label: 'PT (+351)', flag: '🇵🇹' },
{ code: '+972', label: 'IL (+972)', flag: '🇮🇱' },
{ code: '+27', label: 'ZA (+27)', flag: '🇿🇦' },
{ code: '+54', label: 'AR (+54)', flag: '🇦🇷' },
{ code: '+57', label: 'CO (+57)', flag: '🇨🇴' },
{ code: '+63', label: 'PH (+63)', flag: '🇵🇭' },
{ code: '+66', label: 'TH (+66)', flag: '🇹🇭' },
{ code: '+84', label: 'VN (+84)', flag: '🇻🇳' },
{ code: '+62', label: 'ID (+62)', flag: '🇮🇩' },
{ code: '+60', label: 'MY (+60)', flag: '🇲🇾' },
{ code: '+90', label: 'TR (+90)', flag: '🇹🇷' },
{ code: '+48', label: 'PL (+48)', flag: '🇵🇱' },
{ code: '+420', label: 'CZ (+420)', flag: '🇨🇿' },
{ code: '+30', label: 'GR (+30)', flag: '🇬🇷' }
];

const LUXURY_BRANDS = [
'Hermès',
'Louis Vuitton',
'Chanel',
'Gucci',
'Prada',
'Dior',
'Burberry',
'Cartier',
'Tiffany & Co.',
'Rolex',
'Valentino',
'Balenciaga',
'Bottega Veneta',
'Saint Laurent',
'Fendi',
'Givenchy',
'Celine',
'Loewe',
'Tom Ford',
'Versace',
'Moncler',
'Brunello Cucinelli',
'Loro Piana',
'Max Mara',
'Jimmy Choo',
'Manolo Blahnik',
'Christian Louboutin',
'David Yurman',
'Van Cleef & Arpels',
'Bvlgari',
'Omega',
'Tag Heuer',
'Montblanc',
'Ralph Lauren',
'Coach',
'Kate Spade',
'Michael Kors',
'Tory Burch',
'Anthropologie',
'Free People'];

const STYLE_OPTIONS = [
'Minimalist',
'Classic',
'Bohemian',
'Preppy',
'Streetwear',
'Vintage',
'Romantic',
'Edgy',
'Athleisure',
'Coastal',
'Glamorous',
'Eclectic',
'Scandinavian',
'Rustic',
'Modern',
'Cottagecore',
'Dark Academia',
'Old Money',
'Quiet Luxury',
'Maximalist',
'Artsy',
'Sporty',
'Western',
'Grunge'];

// --- Helpers ---
const profileInputClass = 'rounded-none h-[48px] py-3 border-[0.5px]';
function CustomDropdown({
  value,
  onChange,
  options,
  placeholder
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; flag?: string }[];
  placeholder: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const selected = options.find((o) => o.value === value);
  const displayValue = selected ? (selected.flag ? `${selected.flag} ${selected.label}` : selected.label) : placeholder;
  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 h-[48px] pl-3 pr-3 py-3 text-left text-sm font-sans text-black bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none"
      >
        <span className={`truncate ${value ? '' : 'text-gray-500'}`}>{displayValue}</span>
        <span className="flex items-center justify-center shrink-0 text-[#8CA9C4]" aria-hidden>
          {isOpen ? <ChevronUp className="h-5 w-5" strokeWidth={2} /> : <ChevronDown className="h-5 w-5" strokeWidth={2} />}
        </span>
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-[100] mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 h-[48px] text-left text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors"
            >
              {opt.flag && <span className="shrink-0">{opt.flag}</span>}
              <span className="truncate">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function SectionHeader({
  children,
  isOpen,
  onToggle




}: {children: React.ReactNode;isOpen?: boolean;onToggle?: () => void;}) {
  const isCollapsible = typeof isOpen !== 'undefined' && onToggle;
  return (
    <div className="mt-24 first:mt-0 mb-14">
      {isCollapsible ?
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between py-1 -my-1 cursor-pointer hover:opacity-80 transition-opacity text-left">

          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-base font-normal text-black capitalize">
            {children}
          </h3>
          <ChevronDown
          className={`h-4 w-4 text-[#8CA9C4] transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />

        </button> :

      <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-base font-semibold text-black mb-2 capitalize">
          {children}
        </h3>
      }
      <div className="h-px bg-[#D8CEC1] mt-2 mb-4" />
    </div>);

}
function FieldLabel({
  children,
  required



}: {children: React.ReactNode;required?: boolean;}) {
  return (
    <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2 block">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>);

}
function DashedAddButton({
  onClick,
  children,
  variant = 'dashed',
  size = 'default'
}: {onClick: () => void;children: React.ReactNode;variant?: 'dashed' | 'solid';size?: 'default' | 'sm';}) {
  const isSolid = variant === 'solid';
  const isSm = size === 'sm';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center rounded-none font-sans font-normal uppercase tracking-[2px] transition-colors ${isSolid ? 'border-[0.5px] border-[#A89582] text-[#A89582] hover:bg-[#F5F2EE]' : 'border border-dashed border-[#D8CEC1] text-[#5A5A5A] hover:bg-[#F5F2EE] hover:border-[#8CA9C4]'} ${isSm ? 'px-[24px] py-[8px] text-[12px]' : 'px-[32px] py-[10px] text-[14px]'}`}>

      {children}
    </button>);

}
function ContactBlock({ children }: {children: React.ReactNode;}) {
  return (
    <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-4">
      {children}
    </div>);

}
function RemoveButton({ onClick }: {onClick: () => void;}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-red-600 text-xs font-bold uppercase tracking-[0.15em] py-2 px-3 hover:text-red-700 transition-colors min-h-[40px] flex items-center justify-center">

      Remove
    </button>);

}
function TagChip({ label, onRemove }: {label: string;onRemove: () => void;}) {
  return (
    <span className="inline-flex items-center gap-1 bg-[#E8E4DD] text-black text-xs font-medium px-2.5 py-1 rounded-full">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="text-[#8A8A8A] hover:text-black transition-colors">

        <X className="h-3 w-3" />
      </button>
    </span>);

}
function MultiSelectField({
  label,
  options,
  selected,
  onChange,
  allowCustom,
  customPlaceholder
}: {label: string;options: string[];selected: string[];onChange: (values: string[]) => void;allowCustom?: boolean;customPlaceholder?: string;}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customValue, setCustomValue] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
        setShowCustomInput(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const addValue = (val: string) => {
    if (val && !selected.includes(val)) {
      onChange([...selected, val]);
    }
  };
  const removeValue = (val: string) => {
    onChange(selected.filter((s) => s !== val));
  };
  const handleCustomSubmit = () => {
    if (customValue.trim()) {
      addValue(customValue.trim());
      setCustomValue('');
      setShowCustomInput(false);
    }
  };
  const availableOptions = options.filter((o) => !selected.includes(o));
  const displayText = selected.length === 0 ? `Select ${label.toLowerCase()}...` : selected.join(', ');
  return (
    <div ref={ref} className="relative w-full">
      <FieldLabel>{label}</FieldLabel>
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 h-[48px] pl-3 pr-3 py-3 text-left text-sm font-sans text-black bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none mt-2">
        <span className={`truncate ${selected.length > 0 ? '' : 'text-gray-500'}`}>{displayText}</span>
        <span className="flex items-center justify-center shrink-0 text-[#8CA9C4]" aria-hidden>
          {isOpen ? <ChevronUp className="h-5 w-5" strokeWidth={2} /> : <ChevronDown className="h-5 w-5" strokeWidth={2} />}
        </span>
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-[100] mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain">
          {availableOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => addValue(opt)}
              className="w-full flex items-center gap-2 px-3 h-[48px] text-left text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors">
              <span className="truncate">{opt}</span>
            </button>
          ))}
          {allowCustom && (
            <button
              type="button"
              onClick={() => {
                setShowCustomInput(true);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 h-[48px] text-left text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors border-t border-[#D8CEC1]">
              <span>+ Other</span>
            </button>
          )}
        </div>
      )}
      {showCustomInput && (
        <div className="flex items-center gap-5 mt-2">
          <Input
            className={profileInputClass}
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            placeholder={customPlaceholder || 'Type custom value...'}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleCustomSubmit();
              }
            }} />
          <button
            type="button"
            onClick={handleCustomSubmit}
            className="text-xs font-bold uppercase tracking-[0.1em] text-[#A89582] hover:text-[#8CA9C4] transition-colors whitespace-nowrap">
            Add
          </button>
          <button
            type="button"
            onClick={() => {
              setShowCustomInput(false);
              setCustomValue('');
            }}
            className="text-xs text-[#8A8A8A] hover:text-black transition-colors">
            Cancel
          </button>
        </div>
      )}
      </div>
  );
}
const DATE_LABEL_OPTIONS = [
'Anniversary',
'Wedding Anniversary',
'Dating Anniversary',
'Gotcha Day',
'Graduation',
'Move-in Day',
'First Date',
'Engagement',
'Retirement',
'Memorial'];

function AutocompleteLabelInput({
  value,
  onChange,
  placeholder




}: {value: string;onChange: (value: string) => void;placeholder?: string;}) {
  const [isFocused, setIsFocused] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const filtered = value.trim() ?
  DATE_LABEL_OPTIONS.filter((opt) =>
  opt.toLowerCase().includes(value.toLowerCase())
  ) :
  DATE_LABEL_OPTIONS;
  const showDropdown = isFocused && filtered.length > 0;
  const selectOption = (opt: string) => {
    onChange(opt);
    setIsFocused(false);
    setHighlightIndex(-1);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((prev) => prev < filtered.length - 1 ? prev + 1 : 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((prev) => prev > 0 ? prev - 1 : filtered.length - 1);
    } else if (e.key === 'Enter' && highlightIndex >= 0) {
      e.preventDefault();
      selectOption(filtered[highlightIndex]);
    } else if (e.key === 'Escape') {
      setIsFocused(false);
    }
  };
  return (
    <div ref={containerRef} className="relative">
      <input
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setHighlightIndex(-1);
          if (!isFocused) setIsFocused(true);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          // Delay to allow click on dropdown item
          setTimeout(() => setIsFocused(false), 150);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || 'Type or select a label...'}
        className={`flex w-full ${profileInputClass} border-[#D8CEC1] bg-white px-3 text-sm focus-visible:outline-none`} />

      {showDropdown &&
      <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#D8CEC1] rounded-none shadow-lg max-h-48 overflow-y-auto">
          {filtered.map((opt, i) =>
        <button
          key={opt}
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            selectOption(opt);
          }}
          className={`w-full text-left px-3 py-2 text-sm transition-colors ${i === highlightIndex ? 'bg-[#F0EDE8] text-black' : 'text-[#5A5A5A] hover:bg-[#F7F5F1]'}`}>

              {opt}
            </button>
        )}
        </div>
      }
    </div>);

}
// --- Main Component ---
export function ConnectionForm({
  mode,
  initialData,
  onSave,
  onDelete,
  onCancel
}: ConnectionFormProps) {
  const [form, setForm] = useState<ConnectionFormData>(() => {
    if (initialData) {
      return {
        ...EMPTY_FORM,
        ...initialData,
        emails:
        initialData.emails && initialData.emails.length > 0 ?
        initialData.emails :
        [
        {
          id: uid(),
          email: '',
          type: 'Personal'
        }],

        phones:
        initialData.phones && initialData.phones.length > 0 ?
        initialData.phones.map((p) => ({ ...p, countryCode: p.countryCode || '+1' })) :
        [
        {
          id: uid(),
          phone: '',
          type: 'Mobile',
          countryCode: '+1'
        }],

        addresses: initialData.addresses || [],
        customDates: initialData.customDates || [],
        children: initialData.children || [],
        pets: initialData.pets || [],
        customFamily: initialData.customFamily || [],
        wishlistLinks: initialData.wishlistLinks || []
      };
    }
    return {
      ...EMPTY_FORM,
      emails: [
      {
        id: uid(),
        email: '',
        type: 'Personal'
      }],

      phones: [
      {
        id: uid(),
        phone: '',
        type: 'Mobile'
      }]

    };
  });
  const [personalOpen, setPersonalOpen] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [datesOpen, setDatesOpen] = useState(false);
  const [familyOpen, setFamilyOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [wishlistsOpen, setWishlistsOpen] = useState(false);
  const [customRelationship, setCustomRelationship] = useState(false);
  const [expandedAddressIds, setExpandedAddressIds] = useState<Set<string>>(
    new Set()
  );
  const [expandedDateIds, setExpandedDateIds] = useState<Set<string>>(new Set());
  const [customLabelDateIds, setCustomLabelDateIds] = useState<Set<string>>(
    new Set()
  );
  // --- Dropdown Mode States ---
  const [activeEmailId, setActiveEmailId] = useState<string | null>(null);
  const emailListRef = useRef<HTMLDivElement>(null);
  const lastEmailEntryRef = useRef<HTMLDivElement>(null);
  const phoneListRef = useRef<HTMLDivElement>(null);
  const lastPhoneEntryRef = useRef<HTMLDivElement>(null);
  const addressListRef = useRef<HTMLDivElement>(null);
  const lastAddressEntryRef = useRef<HTMLDivElement>(null);
  const prevEmailCountRef = useRef(form.emails.length);
  const prevPhoneCountRef = useRef(form.phones.length);
  const prevAddressCountRef = useRef(form.addresses.length);
  const [activePhoneId, setActivePhoneId] = useState<string | null>(null);
  const [activeAddressId, setActiveAddressId] = useState<string | null>(null);
  const [activeDateId, setActiveDateId] = useState<string | null>(null);
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  useEffect(() => {
    if (form.emails.length > prevEmailCountRef.current) {
      prevEmailCountRef.current = form.emails.length;
      requestAnimationFrame(() => {
        lastEmailEntryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } else {
      prevEmailCountRef.current = form.emails.length;
    }
  }, [form.emails.length]);
  useEffect(() => {
    if (form.phones.length > prevPhoneCountRef.current) {
      prevPhoneCountRef.current = form.phones.length;
      requestAnimationFrame(() => {
        lastPhoneEntryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } else {
      prevPhoneCountRef.current = form.phones.length;
    }
  }, [form.phones.length]);
  useEffect(() => {
    if (form.addresses.length > prevAddressCountRef.current) {
      prevAddressCountRef.current = form.addresses.length;
      requestAnimationFrame(() => {
        lastAddressEntryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } else {
      prevAddressCountRef.current = form.addresses.length;
    }
  }, [form.addresses.length]);
  const set = <K extends keyof ConnectionFormData,>(
  key: K,
  value: ConnectionFormData[K]) =>
  {
    setForm((prev) => ({
      ...prev,
      [key]: value
    }));
  };
  // --- Email helpers ---
  const addEmail = () => {
    const newId = uid();
    const newEmails = [
    ...form.emails,
    {
      id: newId,
      email: '',
      type: 'Personal'
    }];

    set('emails', newEmails);
    if (newEmails.length > 2) {
      setActiveEmailId(newId);
    }
  };
  const removeEmail = (id: string) => {
    if (form.emails.length <= 1) return;
    const newEmails = form.emails.filter((e) => e.id !== id);
    set('emails', newEmails);
    // If we just removed the active one, switch to the first available or null
    if (activeEmailId === id) {
      setActiveEmailId(newEmails[0]?.id || null);
    }
  };
  const updateEmail = (id: string, field: 'email' | 'type', value: string) => {
    set(
      'emails',
      form.emails.map((e) =>
      e.id === id ?
      {
        ...e,
        [field]: value
      } :
      e
      )
    );
  };
  // --- Phone helpers ---
  const addPhone = () => {
    const newId = uid();
    const newPhones = [
    ...form.phones,
    {
      id: newId,
      phone: '',
      type: 'Mobile',
      countryCode: '+1'
    }];

    set('phones', newPhones);
    if (newPhones.length > 2) {
      setActivePhoneId(newId);
    }
  };
  const removePhone = (id: string) => {
    if (form.phones.length <= 1) return;
    const newPhones = form.phones.filter((p) => p.id !== id);
    set('phones', newPhones);
    if (activePhoneId === id) {
      setActivePhoneId(newPhones[0]?.id || null);
    }
  };
  const updatePhone = (id: string, field: 'phone' | 'type' | 'countryCode', value: string) => {
    set(
      'phones',
      form.phones.map((p) =>
      p.id === id ?
      {
        ...p,
        [field]: value
      } :
      p
      )
    );
  };
  // --- Address helpers ---
  const addAddress = () => {
    const newId = uid();
    const newAddresses = [
    ...form.addresses,
    {
      id: newId,
      fullName: '',
      street: '',
      apartment: '',
      addressLine3: '',
      city: '',
      state: '',
      zip: '',
      country: 'United States',
      addressType: 'Home'
    }];

    set('addresses', newAddresses);
    setExpandedAddressIds((prev) => new Set(prev).add(newId));
    if (newAddresses.length > 2) {
      setActiveAddressId(newId);
    }
  };
  const removeAddress = (id: string) => {
    const newAddresses = form.addresses.filter((a) => a.id !== id);
    set('addresses', newAddresses);
    setExpandedAddressIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (activeAddressId === id) {
      setActiveAddressId(newAddresses[0]?.id || null);
    }
  };
  const updateAddress = (
  id: string,
  field: keyof AddressEntry,
  value: string) =>
  {
    set(
      'addresses',
      form.addresses.map((a) =>
      a.id === id ?
      {
        ...a,
        [field]: value
      } :
      a
      )
    );
  };
  // --- Custom date helpers ---
  const addCustomDate = () => {
    const newId = uid();
    const newDates = [
    ...form.customDates,
    {
      id: newId,
      label: '',
      date: ''
    }];

    set('customDates', newDates);
    setExpandedDateIds((prev) => new Set(prev).add(newId));
    if (newDates.length > 2) {
      setActiveDateId(newId);
    }
  };
  const removeCustomDate = (id: string) => {
    const newDates = form.customDates.filter((d) => d.id !== id);
    set('customDates', newDates);
    setExpandedDateIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (activeDateId === id) {
      setActiveDateId(newDates[0]?.id || null);
    }
  };
  const updateCustomDate = (
  id: string,
  field: 'label' | 'date',
  value: string) =>
  {
    set(
      'customDates',
      form.customDates.map((d) =>
      d.id === id ?
      {
        ...d,
        [field]: value
      } :
      d
      )
    );
  };
  // --- Child helpers ---
  const addChild = () =>
  set('children', [
  ...form.children,
  {
    id: uid(),
    name: '',
    birthday: ''
  }]
  );
  const removeChild = (id: string) =>
  set(
    'children',
    form.children.filter((c) => c.id !== id)
  );
  const updateChild = (
  id: string,
  field: 'name' | 'birthday',
  value: string) =>
  {
    set(
      'children',
      form.children.map((c) =>
      c.id === id ?
      {
        ...c,
        [field]: value
      } :
      c
      )
    );
  };
  // --- Pet helpers ---
  const addPet = () =>
  set('pets', [
  ...form.pets,
  {
    id: uid(),
    name: '',
    type: 'Dog',
    birthday: ''
  }]
  );
  const removePet = (id: string) =>
  set(
    'pets',
    form.pets.filter((p) => p.id !== id)
  );
  const updatePet = (
  id: string,
  field: 'name' | 'type' | 'birthday',
  value: string) =>
  {
    set(
      'pets',
      form.pets.map((p) =>
      p.id === id ?
      {
        ...p,
        [field]: value
      } :
      p
      )
    );
  };
  // --- Custom family helpers ---
  const addCustomFamily = () =>
  set('customFamily', [
  ...form.customFamily,
  {
    id: uid(),
    label: '',
    name: '',
    birthday: ''
  }]
  );
  const removeCustomFamily = (id: string) =>
  set(
    'customFamily',
    form.customFamily.filter((c) => c.id !== id)
  );
  const updateCustomFamily = (
  id: string,
  field: 'label' | 'name' | 'birthday',
  value: string) =>
  {
    set(
      'customFamily',
      form.customFamily.map((c) =>
      c.id === id ?
      {
        ...c,
        [field]: value
      } :
      c
      )
    );
  };
  // --- Wishlist link helpers ---
  const addWishlistLink = () =>
  set('wishlistLinks', [
  ...form.wishlistLinks,
  {
    id: uid(),
    label: '',
    url: ''
  }]
  );
  const removeWishlistLink = (id: string) =>
  set(
    'wishlistLinks',
    form.wishlistLinks.filter((w) => w.id !== id)
  );
  const updateWishlistLink = (
  id: string,
  field: 'label' | 'url',
  value: string) =>
  {
    set(
      'wishlistLinks',
      form.wishlistLinks.map((w) =>
      w.id === id ?
      {
        ...w,
        [field]: value
      } :
      w
      )
    );
  };
  const handleSave = () => {
    if (!form.firstName.trim() || !form.lastName.trim() || !form.relationship)
    return;
    onSave(form);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="absolute inset-0 bg-[#1C1C28]/40 backdrop-blur-sm"
        onClick={onCancel} />

      <div className="relative bg-[#FAF8F5] border border-[#D8CEC1] rounded-none shadow-2xl w-[calc(100vw-2rem)] max-w-3xl mx-4 sm:mx-6 max-h-[90vh] flex flex-col overflow-hidden max-md:p-5 max-md:sm:p-6">
        {/* Close */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#8A8A8A] hover:text-black transition-colors z-10 max-md:min-h-[44px] max-md:min-w-[44px] max-md:flex max-md:items-center max-md:justify-center">

          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-6 border-b border-[#D8CEC1] flex-shrink-0 max-md:border-b-0">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-2xl font-normal text-[#2C363F]">

            {mode === 'edit' ? 'Edit Connection' : 'Add Connection'}
          </h2>
          <p className="text-sm text-[#8A8A8A] mt-1">
            Keep all important details in one place for thoughtful gifting
          </p>
        </div>

        {/* Scrollable Content — same horizontal padding as header so content aligns with header text */}
        <div className="flex-1 overflow-y-auto max-h-[70vh] px-4 sm:px-6 py-4 sm:py-6 max-md:py-4 max-md:sm:py-5 max-md:text-left">
          {/* ===== PERSONAL INFORMATION ===== */}
          <SectionHeader
            isOpen={personalOpen}
            onToggle={() => setPersonalOpen(!personalOpen)}>

            Personal Information
          </SectionHeader>

          {personalOpen &&
          <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-7 mt-12">
                <div>
                  <FieldLabel required>First Name</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.firstName}
                  onChange={(e) => set('firstName', e.target.value)}
                  placeholder="Sarah" />

                </div>
                <div>
                  <FieldLabel>Middle Name(s)</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.middleName}
                  onChange={(e) => set('middleName', e.target.value)}
                  placeholder="Marie" />

                  <p className="text-[11px] text-[#8A8A8A] mt-1 italic">
                    Important for monograms and formal gifts
                  </p>
                </div>
                <div>
                  <FieldLabel required>Last Name</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.lastName}
                  onChange={(e) => set('lastName', e.target.value)}
                  placeholder="Chen" />

                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-7">
                <div>
                  <FieldLabel>Preferred Name | Nickname</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.nickname}
                  onChange={(e) => set('nickname', e.target.value)}
                  placeholder="What they go by" />

                </div>
                <div>
                  <FieldLabel required>Relationship</FieldLabel>
                  {customRelationship ?
                <div>
                      <div className="flex items-center gap-2">
                        <Input
                      className={profileInputClass}
                      value={form.relationship}
                      onChange={(e) => set('relationship', e.target.value)}
                      placeholder="Enter custom relationship label"
                      autoFocus />

                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                      type="button"
                      onClick={() => {
                        if (form.relationship.trim()) {
                          setCustomRelationship(false);
                        }
                      }}
                      className="text-xs font-bold uppercase tracking-[0.1em] text-[#8CA9C4] hover:text-[#7A98B3] transition-colors">

                          Save
                        </button>
                        <button
                      type="button"
                      onClick={() => {
                        setCustomRelationship(false);
                        set('relationship', '');
                      }}
                      className="text-xs text-[#8A8A8A] hover:text-black transition-colors">

                          Cancel
                        </button>
                      </div>
                    </div> :

                <CustomDropdown
                  value={form.relationship}
                  onChange={(v) => {
                    if (v === '__custom__') {
                      setCustomRelationship(true);
                      set('relationship', '');
                    } else {
                      set('relationship', v);
                    }
                  }}
                  placeholder="Select relationship"
                  options={[
                    { value: 'Parent', label: 'Parent (mother, father, caregiver)' },
                    { value: 'Child', label: 'Child' },
                    { value: 'Sibling', label: 'Sibling (brother, sister)' },
                    { value: 'Grandparent', label: 'Grandparent' },
                    { value: 'Grandchild', label: 'Grandchild' },
                    { value: 'Aunt / Uncle', label: 'Aunt & Uncle' },
                    { value: 'Niece / Nephew', label: 'Niece & Nephew' },
                    { value: 'Cousin', label: 'Cousin' },
                    { value: 'Spouse / Partner', label: 'Spouse & Partner' },
                    { value: 'Friend', label: 'Friend' },
                    { value: 'Best Friend', label: 'Best Friend' },
                    { value: 'Colleague', label: 'Colleague' },
                    { value: 'Boss', label: 'Boss' },
                    { value: 'Mentor', label: 'Mentor' },
                    { value: 'Neighbor', label: 'Neighbor' },
                    { value: 'Other', label: 'Other' },
                    { value: '__custom__', label: '+ Add Custom Label' }
                  ]} />
                }
                </div>
                <div>
                  <FieldLabel>Pronouns</FieldLabel>
                  <CustomDropdown
                  value={form.pronouns}
                  onChange={(v) => set('pronouns', v)}
                  placeholder="Select pronouns"
                  options={[
                    { value: 'she/her', label: 'She/Her' },
                    { value: 'he/him', label: 'He/Him' },
                    { value: 'they/them', label: 'They/Them' },
                    { value: 'she/they', label: 'She/They' },
                    { value: 'he/they', label: 'He/They' },
                    { value: 'other', label: 'Other' }
                  ]} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-2">
                <div>
                  <FieldLabel>Company & Organization</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                  placeholder="Where they work" />

                </div>
              </div>
            </>
          }

          {/* ===== CONTACT INFORMATION ===== */}
          <SectionHeader
            isOpen={contactOpen}
            onToggle={() => setContactOpen(!contactOpen)}>

            Contact Information
          </SectionHeader>

          {contactOpen &&
          <>
              {/* ── Email Box ── */}
              <div className="bg-white border border-[#D8CEC1] border-l-2 border-l-[#8CA9C4] rounded-none p-5 mb-5 mt-12">
                <div
                ref={emailListRef}
                className="space-y-0 overflow-visible pr-1">
                  {form.emails.map((entry, idx) =>
                <div
                  key={entry.id}
                  ref={idx === form.emails.length - 1 ? lastEmailEntryRef : undefined}
                  className={
                  idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''
                  }>

                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-5 mb-3 items-center">
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Email</label>
                          <Input
                        className={profileInputClass}
                        value={entry.email}
                        onChange={(e) =>
                        updateEmail(entry.id, 'email', e.target.value)
                        }
                        placeholder="sarah@example.com"
                        type="email" />

                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Type</label>
                          <CustomDropdown
                        value={entry.type}
                        onChange={(v) => updateEmail(entry.id, 'type', v)}
                        placeholder="Select email type"
                        options={[
                          { value: 'Personal', label: 'Personal' },
                          { value: 'Work', label: 'Work' },
                          { value: 'Other', label: 'Other' }
                        ]} />
                        </div>
                        <div className="self-center mt-3">
                          <RemoveButton onClick={() => removeEmail(entry.id)} />
                        </div>
                      </div>
                    </div>
                )}
                </div>
                <div className="mt-6 pt-6 border-t border-[#D8CEC1]">
                  <DashedAddButton onClick={addEmail} variant="solid" size="sm">
                    + Add Email
                  </DashedAddButton>
                </div>
              </div>

              {/* ── Phone Box ── */}
              <div className="bg-white border border-[#D8CEC1] border-l-2 border-l-[#8CA9C4] rounded-none p-5 mb-5">
                <div ref={phoneListRef} className="space-y-0 overflow-visible pr-1 pt-4">
                  {form.phones.map((entry, idx) =>
                <div
                  key={entry.id}
                  ref={idx === form.phones.length - 1 ? lastPhoneEntryRef : undefined}
                  className={
                  idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''
                  }>

                      <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_minmax(10rem,1fr)_6rem_auto] gap-5 mb-6 items-center">
                        <div className="min-w-0">
                          <label className="block text-sm font-normal text-black mb-2">Country</label>
                          <CustomDropdown
                        value={entry.countryCode || '+1'}
                        onChange={(v) => updatePhone(entry.id, 'countryCode', v)}
                        placeholder="Select country"
                        options={PHONE_CODES.map((pc) => ({ value: pc.code, label: pc.label, flag: pc.flag }))} />
                        </div>
                        <div className="min-w-0">
                          <label className="block text-sm font-normal text-black mb-2">Phone</label>
                          <Input
                        className={profileInputClass}
                        value={entry.phone}
                        onChange={(e) =>
                        updatePhone(entry.id, 'phone', e.target.value)
                        }
                        placeholder="(555) 123-4567"
                        type="tel" />

                        </div>
                        <div className="min-w-0">
                          <label className="block text-sm font-normal text-black mb-2">Type</label>
                          <CustomDropdown
                        value={entry.type}
                        onChange={(v) => updatePhone(entry.id, 'type', v)}
                        placeholder="Select type"
                        options={[
                          { value: 'Mobile', label: 'Mobile' },
                          { value: 'Home', label: 'Home' },
                          { value: 'Work', label: 'Work' },
                          { value: 'Other', label: 'Other' }
                        ]} />
                        </div>
                        <div className="self-center mt-3">
                          <RemoveButton onClick={() => removePhone(entry.id)} />
                        </div>
                      </div>
                    </div>
                )}
                </div>
                <div className="mt-6 pt-6 border-t border-[#D8CEC1]">
                  <DashedAddButton onClick={addPhone} variant="solid" size="sm">
                    + Add Phone
                  </DashedAddButton>
                </div>
              </div>

              {/* ── Address Box ── */}
              <div className="bg-white border border-[#D8CEC1] border-l-2 border-l-[#8CA9C4] rounded-none p-5 mb-5 mt-8">
                {form.addresses.length === 0 &&
              <p className="text-sm text-[#8A8A8A] italic mb-5">
                    No addresses added yet.
                  </p>
              }

                <div ref={addressListRef} className="space-y-0 overflow-visible pr-1">
                  {form.addresses.map((entry, idx) => {
                  const isExpanded = expandedAddressIds.has(entry.id);
                  const hasData = entry.street || entry.city;
                  const isEditing = hasData && isExpanded;
                  const formatSummary = () => {
                    const parts = [
                    entry.fullName,
                    entry.street,
                    entry.apartment,
                    [
                    entry.city,
                    [entry.state, entry.zip].filter(Boolean).join(' ')].

                    filter(Boolean).
                    join(', '),
                    entry.country !== 'United States' ? entry.country : ''].
                    filter(Boolean);
                    return parts.join(', ');
                  };
                  return (
                    <div
                      key={entry.id}
                      ref={idx === form.addresses.length - 1 ? lastAddressEntryRef : undefined}
                      className={
                      idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''
                      }>

                        {hasData && !isExpanded && (
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-2">
                            {entry.addressType &&
                          <span className="text-[10px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/15 px-2 py-0.5 rounded-none">
                                {entry.addressType}
                              </span>
                          }
                          </div>
                          <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                            setExpandedAddressIds((prev) =>
                            new Set(prev).add(entry.id)
                            )
                            }
                            className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8CA9C4] hover:text-[#7A98B3] transition-colors">

                                Edit
                              </button>
                          </div>
                        </div>
                        )}

                        {hasData && !isExpanded &&
                      <p className="text-sm text-[#5A5A5A] leading-relaxed mt-1">
                            {formatSummary()}
                          </p>
                      }

                        {(isExpanded || !hasData) &&
                      <div className="space-y-6 mt-5">
                            <div>
                              <label className="block text-sm font-normal text-black mb-2">
                                Full Name
                                <span className="text-red-500 ml-0.5">*</span>
                              </label>
                              <input
                            value={entry.fullName || ''}
                            onChange={(e) =>
                            updateAddress(
                              entry.id,
                              'fullName',
                              e.target.value
                            )
                            }
                            placeholder="Nina Ulag"
                            className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                            </div>
                            <div>
                              <label className="block text-sm font-normal text-black mb-2">
                                Address Type
                                <span className="text-red-500 ml-0.5">*</span>
                              </label>
                              <CustomDropdown
                              value={entry.addressType}
                              onChange={(v) =>
                              updateAddress(
                                entry.id,
                                'addressType',
                                v
                              )
                              }
                              placeholder="Home, work, other"
                              options={[
                                { value: 'Home', label: 'Home' },
                                { value: 'Work', label: 'Work' },
                                { value: 'Other', label: 'Other' }
                              ]} />
                            </div>
                            <div>
                              <label className="block text-sm font-normal text-black mb-2">
                                Country
                                <span className="text-red-500 ml-0.5">*</span>
                              </label>
                              <CustomDropdown
                              value={entry.country}
                              onChange={(v) =>
                              updateAddress(
                                entry.id,
                                'country',
                                v
                              )
                              }
                              placeholder="Select country"
                              options={COUNTRIES.map((c) => ({ value: c, label: c }))} />
                            </div>

                            {entry.country === 'United States' ?
                        <>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    Street Address
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.street}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'street',
                                e.target.value
                              )
                              }
                              placeholder="843 Daffodil Way"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div>
                                  <input
                              value={entry.apartment}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'apartment',
                                e.target.value
                              )
                              }
                              placeholder="Apartment, suite, etc"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    City
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.city}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'city',
                                e.target.value
                              )
                              }
                              placeholder="Madison"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div className="grid grid-cols-2 gap-5">
                                  <div>
                                    <label className="block text-sm font-normal text-black mb-2">
                                      State
                                      <span className="text-red-500 ml-0.5">
                                        *
                                      </span>
                                    </label>
                                    <input
                                value={entry.state}
                                onChange={(e) =>
                                updateAddress(
                                  entry.id,
                                  'state',
                                  e.target.value
                                )
                                }
                                placeholder="WI"
                                className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                  </div>
                                  <div>
                                    <label className="block text-sm font-normal text-black mb-2">
                                      Postal Code
                                      <span className="text-red-500 ml-0.5">
                                        *
                                      </span>
                                    </label>
                                    <input
                                value={entry.zip}
                                onChange={(e) =>
                                updateAddress(
                                  entry.id,
                                  'zip',
                                  e.target.value
                                )
                                }
                                placeholder="53703"
                                className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                  </div>
                                </div>
                              </> :

                        <>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    Address Line 1
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.street}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'street',
                                e.target.value
                              )
                              }
                              placeholder="843 Daffodil Way"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    Address Line 2
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.apartment}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'apartment',
                                e.target.value
                              )
                              }
                              placeholder="843 Daffodil Way"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    Address Line 3
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.addressLine3 || ''}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'addressLine3',
                                e.target.value
                              )
                              }
                              placeholder="843 Daffodil Way"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div>
                                  <label className="block text-sm font-normal text-black mb-2">
                                    City
                                    <span className="text-red-500 ml-0.5">
                                      *
                                    </span>
                                  </label>
                                  <input
                              value={entry.city}
                              onChange={(e) =>
                              updateAddress(
                                entry.id,
                                'city',
                                e.target.value
                              )
                              }
                              placeholder="Madison"
                              className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                </div>
                                <div className="grid grid-cols-2 gap-5">
                                  <div>
                                    <label className="block text-sm font-normal text-black mb-2">
                                      State/Province/Region
                                      <span className="text-red-500 ml-0.5">
                                        *
                                      </span>
                                    </label>
                                    <input
                                value={entry.state}
                                onChange={(e) =>
                                updateAddress(
                                  entry.id,
                                  'state',
                                  e.target.value
                                )
                                }
                                placeholder="Madison"
                                className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                  </div>
                                  <div>
                                    <label className="block text-sm font-normal text-black mb-2">
                                      Postal/Zip Code
                                    </label>
                                    <input
                                value={entry.zip}
                                onChange={(e) =>
                                updateAddress(
                                  entry.id,
                                  'zip',
                                  e.target.value
                                )
                                }
                                placeholder="53703"
                                className={`w-full ${profileInputClass} border-[#D8CEC1] bg-white pl-3 pr-3 text-sm text-black placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors`} />

                                  </div>
                                </div>
                              </>
                        }

                            <div className="flex justify-end items-center gap-4">
                              <RemoveButton onClick={() => removeAddress(entry.id)} />
                              <button
                            type="button"
                            onClick={() =>
                            setExpandedAddressIds((prev) => {
                              const next = new Set(prev);
                              next.delete(entry.id);
                              return next;
                            })
                            }
                            className="text-xs font-bold uppercase tracking-[0.15em] text-black hover:text-[#8CA9C4] transition-colors py-2 px-3 min-h-[40px] flex items-center justify-center">

                                Done
                              </button>
                            </div>
                          </div>
                      }
                      </div>);

                })}
                </div>
                <div
                className={
                form.addresses.length > 0 ?
                'mt-6 pt-6 border-t border-[#D8CEC1]' :
                ''
                }>

                  <DashedAddButton onClick={addAddress} variant="solid" size="sm">
                    + Add Address
                  </DashedAddButton>
                </div>
              </div>
            </>
          }

          {/* ===== IMPORTANT DATES ===== */}
          <SectionHeader
            isOpen={datesOpen}
            onToggle={() => setDatesOpen(!datesOpen)}>

            Important Dates
          </SectionHeader>

          {datesOpen &&
          <>
              <div className="mb-4">
                <div>
                  <FieldLabel>Birthday</FieldLabel>
                  <Input
                  className={profileInputClass}
                  type="date"
                  value={form.birthday}
                  onChange={(e) => set('birthday', e.target.value)} />

                </div>
              </div>

              <div className="max-h-[200px] overflow-y-auto pr-1 scrollbar-thin">
                {form.customDates.map((cd) => {
                const isDateExpanded = expandedDateIds.has(cd.id);
                const hasDateData = cd.label || cd.date;
                const formatDateDisplay = () => {
                  if (!cd.date) return cd.label || 'No date set';
                  const d = new Date(cd.date + 'T00:00:00');
                  const formatted = d.toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  });
                  return cd.label ? `${cd.label} — ${formatted}` : formatted;
                };
                return (
                  <ContactBlock key={cd.id}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                            {cd.label || 'Custom Date'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {hasDateData && !isDateExpanded &&
                        <button
                          type="button"
                          onClick={() =>
                          setExpandedDateIds((prev) =>
                          new Set(prev).add(cd.id)
                          )
                          }
                          className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8CA9C4] hover:text-[#7A98B3] transition-colors">

                              Edit
                            </button>
                        }
                          <RemoveButton
                          onClick={() => removeCustomDate(cd.id)} />

                        </div>
                      </div>

                      {/* Compact summary */}
                      {hasDateData && !isDateExpanded &&
                    <p className="text-sm text-[#5A5A5A] leading-relaxed mt-1">
                          {formatDateDisplay()}
                        </p>
                    }

                      {/* Expanded edit view */}
                      {(isDateExpanded || !hasDateData) &&
                    <div className="mt-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <FieldLabel>Label</FieldLabel>
                              <AutocompleteLabelInput
                            value={cd.label}
                            onChange={(val) =>
                            updateCustomDate(cd.id, 'label', val)
                            }
                            placeholder="Type or select a label..." />

                            </div>
                            <div>
                              <FieldLabel>Date</FieldLabel>
                              <Input
                            className={profileInputClass}
                            type="date"
                            value={cd.date}
                            onChange={(e) =>
                            updateCustomDate(
                              cd.id,
                              'date',
                              e.target.value
                            )
                            } />

                            </div>
                          </div>
                          <div className="flex justify-end pt-3">
                            <button
                          type="button"
                          onClick={() =>
                          setExpandedDateIds((prev) => {
                            const next = new Set(prev);
                            next.delete(cd.id);
                            return next;
                          })
                          }
                          className="text-xs font-bold uppercase tracking-[0.15em] text-black hover:text-[#8CA9C4] transition-colors py-2 px-3 min-h-[40px] flex items-center justify-center">

                              Done
                            </button>
                          </div>
                        </div>
                    }
                    </ContactBlock>);

              })}
              </div>
              <div className={form.customDates.length > 0 ? 'mt-8 pt-8 border-t border-[#D8CEC1]' : 'mt-8'}>
                <DashedAddButton onClick={addCustomDate} variant="solid" size="sm">
                  + Add Custom Date
                </DashedAddButton>
              </div>
            </>
          }

          {/* ===== FAMILY INFORMATION ===== */}
          <SectionHeader
            isOpen={familyOpen}
            onToggle={() => setFamilyOpen(!familyOpen)}>

            Family & Household
          </SectionHeader>

          {familyOpen &&
          <>
              {/* ── Family & Household Box (same style as Address/Phone) ── */}
              <div className="bg-white border border-[#D8CEC1] border-l-2 border-l-[#8CA9C4] rounded-none p-5 mb-5">
                {form.customFamily.length === 0 && form.children.length === 0 && form.pets.length === 0 &&
              <p className="text-sm text-[#8A8A8A] italic mb-5">
                    No family members added yet.
                  </p>
              }

                <div className="space-y-0 overflow-visible pr-1 pt-4">
                  {form.customFamily.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className={idx === 0 ? '' : 'mt-6 pt-6 border-t border-[#D8CEC1]'}>
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-5 mb-3 items-end">
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Relationship</label>
                          <CustomDropdown
                            value={entry.label}
                            onChange={(v) => {
                              if (v === '__other__') {
                                updateCustomFamily(entry.id, 'label', '');
                              } else {
                                updateCustomFamily(entry.id, 'label', v);
                              }
                            }}
                            placeholder="Select relationship..."
                            options={[
                              { value: 'Spouse / Partner', label: 'Spouse / Partner' },
                              { value: 'Child', label: 'Child' },
                              { value: 'Parent', label: 'Parent' },
                              { value: 'Sibling', label: 'Sibling' },
                              { value: 'Grandparent', label: 'Grandparent' },
                              { value: 'Grandchild', label: 'Grandchild' },
                              { value: 'Pet', label: 'Pet' },
                              { value: 'Godchild', label: 'Godchild' },
                              { value: 'Roommate', label: 'Roommate' },
                              ...(entry.label && !['Spouse / Partner', 'Child', 'Parent', 'Sibling', 'Grandparent', 'Grandchild', 'Pet', 'Godchild', 'Roommate'].includes(entry.label) ? [{ value: entry.label, label: entry.label }] : []),
                              { value: '__other__', label: '+ Other' }
                            ]} />
                          {entry.label === '' && (
                            <Input
                              className={`${profileInputClass} mt-2`}
                              value={entry.label}
                              onChange={(e) => updateCustomFamily(entry.id, 'label', e.target.value)}
                              placeholder="Enter custom label..."
                              autoFocus />
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Name</label>
                          <Input
                            className={profileInputClass}
                            value={entry.name}
                            onChange={(e) => updateCustomFamily(entry.id, 'name', e.target.value)}
                            placeholder="Full name" />
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Birthday</label>
                          <Input
                            className={profileInputClass}
                            type="date"
                            value={entry.birthday}
                            onChange={(e) => updateCustomFamily(entry.id, 'birthday', e.target.value)} />
                        </div>
                        <div className="self-center mt-3">
                          <RemoveButton onClick={() => removeCustomFamily(entry.id)} />
                        </div>
                      </div>
                    </div>
                  ))}

                  {form.children.map((child, idx) => (
                    <div
                      key={child.id}
                      className={form.customFamily.length > 0 || idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-5 mb-3 items-center">
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Name</label>
                          <Input
                            className={profileInputClass}
                            value={child.name}
                            onChange={(e) => updateChild(child.id, 'name', e.target.value)}
                            placeholder="Name" />
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Birthday</label>
                          <Input
                            className={profileInputClass}
                            type="date"
                            value={child.birthday}
                            onChange={(e) => updateChild(child.id, 'birthday', e.target.value)} />
                        </div>
                        <div className="self-center mt-3">
                          <RemoveButton onClick={() => removeChild(child.id)} />
                        </div>
                      </div>
                    </div>
                  ))}

                  {form.pets.map((pet, idx) => (
                    <div
                      key={pet.id}
                      className={form.customFamily.length > 0 || form.children.length > 0 || idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-5 mb-3 items-center">
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Name</label>
                          <Input
                            className={profileInputClass}
                            value={pet.name}
                            onChange={(e) => updatePet(pet.id, 'name', e.target.value)}
                            placeholder="Name" />
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Type</label>
                          <Select
                            className={profileInputClass}
                            value={pet.type}
                            onChange={(e) => updatePet(pet.id, 'type', e.target.value)}>
                            <option value="Dog">Dog</option>
                            <option value="Cat">Cat</option>
                            <option value="Bird">Bird</option>
                            <option value="Fish">Fish</option>
                            <option value="Other">Other</option>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-black mb-2">Birthday</label>
                          <Input
                            className={profileInputClass}
                            type="date"
                            value={pet.birthday}
                            onChange={(e) => updatePet(pet.id, 'birthday', e.target.value)} />
                        </div>
                        <div className="self-center mt-3">
                          <RemoveButton onClick={() => removePet(pet.id)} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={form.customFamily.length > 0 || form.children.length > 0 || form.pets.length > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                  <DashedAddButton onClick={addCustomFamily} variant="solid" size="sm">
                    + Add Family / Household Member
                  </DashedAddButton>
                </div>
              </div>
            </>
          }

          {/* ===== GIFT PREFERENCES & NOTES ===== */}
          <SectionHeader
            isOpen={prefsOpen}
            onToggle={() => setPrefsOpen(!prefsOpen)}>

            Gift Preferences
          </SectionHeader>

          {prefsOpen &&
          <>
              <div className="mb-10">
                <FieldLabel>Sizes</FieldLabel>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <FieldLabel>Clothing Size</FieldLabel>
                    <Input
                    className={profileInputClass}
                    value={form.clothingSize}
                    onChange={(e) => set('clothingSize', e.target.value)}
                    placeholder="e.g., M, 8, EU 40" />

                  </div>
                  <div>
                    <FieldLabel>Shoe Size</FieldLabel>
                    <Input
                    className={profileInputClass}
                    value={form.shoeSize}
                    onChange={(e) => set('shoeSize', e.target.value)}
                    placeholder="e.g., 8.5, EU 39" />

                  </div>
                  <div>
                    <FieldLabel>Ring Size</FieldLabel>
                    <Input
                    className={profileInputClass}
                    value={form.ringSize}
                    onChange={(e) => set('ringSize', e.target.value)}
                    placeholder="Ring size" />

                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <FieldLabel>Favorite Colors</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.favoriteColors}
                  onChange={(e) => set('favoriteColors', e.target.value)}
                  placeholder="Navy, gold, blush" />

                </div>
                <div>
                  <MultiSelectField
                  label="Style Preferences"
                  options={STYLE_OPTIONS}
                  selected={
                  form.stylePreferences ?
                  form.stylePreferences.split(', ').filter(Boolean) :
                  []
                  }
                  onChange={(values) =>
                  set('stylePreferences', values.join(', '))
                  }
                  allowCustom
                  customPlaceholder="Type a style..." />

                </div>
              </div>

              <div className="mb-5">
                <MultiSelectField
                label="Favorite Brands"
                options={LUXURY_BRANDS}
                selected={
                form.favoriteBrands ?
                form.favoriteBrands.split(', ').filter(Boolean) :
                []
                }
                onChange={(values) =>
                set('favoriteBrands', values.join(', '))
                }
                allowCustom
                customPlaceholder="Type a brand name..." />

              </div>

              <div className="mb-5">
                <FieldLabel>Hobbies & Interests</FieldLabel>
                <textarea
                value={form.hobbies}
                onChange={(e) => set('hobbies', e.target.value)}
                placeholder="Reading, yoga, wine collecting, travel..."
                rows={3}
                className="w-full rounded-none border border-[#D8CEC1] bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none resize-none" />

              </div>

              <div className="mb-5">
                <FieldLabel>Allergies & Dietary Restrictions</FieldLabel>
                <textarea
                value={form.allergies}
                onChange={(e) => set('allergies', e.target.value)}
                placeholder="Important for food gifts, perfumes, etc."
                rows={3}
                className="w-full rounded-none border border-[#D8CEC1] bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none resize-none" />

              </div>

              <div className="mb-5">
                <FieldLabel>Additional Notes</FieldLabel>
                <textarea
                value={form.additionalNotes}
                onChange={(e) => set('additionalNotes', e.target.value)}
                placeholder="Any other information that would help with gift selection..."
                rows={3}
                className="w-full rounded-none border border-[#D8CEC1] bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none resize-none" />

              </div>

              <div className="mb-2">
                <FieldLabel>Gift Ideas</FieldLabel>
                <textarea
                value={form.giftIdeas}
                onChange={(e) => set('giftIdeas', e.target.value)}
                placeholder="Things they've mentioned wanting or that would be perfect for them..."
                rows={4}
                className="w-full rounded-none border border-[#D8CEC1] bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none resize-none" />

              </div>
            </>
          }

          {/* ===== SOCIAL MEDIA & WISHLISTS ===== */}
          <SectionHeader
            isOpen={socialOpen}
            onToggle={() => setSocialOpen(!socialOpen)}>

            Social Media & Wishlists
          </SectionHeader>

          {socialOpen &&
          <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <FieldLabel>Instagram</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.instagram}
                  onChange={(e) => set('instagram', e.target.value)}
                  placeholder="@username or link" />

                </div>
                <div>
                  <FieldLabel>LinkedIn</FieldLabel>
                  <Input
                  className={profileInputClass}
                  value={form.linkedin}
                  onChange={(e) => set('linkedin', e.target.value)}
                  placeholder="Username or link" />

                </div>
              </div>

              <div className="mt-6">
                <FieldLabel>External Links</FieldLabel>
              </div>
              <p className="text-[11px] text-[#8A8A8A] mb-4 italic">
                Add any other profile links or pages relevant to this person.
              </p>

              {form.wishlistLinks.map((wl) =>
            <div
              key={wl.id}
              className="grid grid-cols-1 sm:grid-cols-[1fr_2fr_auto] gap-5 mb-4 items-end">

                  <div>
                    <FieldLabel>Label</FieldLabel>
                    <Input
                  className={profileInputClass}
                  value={wl.label}
                  onChange={(e) =>
                  updateWishlistLink(wl.id, 'label', e.target.value)
                  }
                  placeholder="e.g. Personal site, TikTok" />

                  </div>
                  <div>
                    <FieldLabel>URL</FieldLabel>
                    <Input
                  className={profileInputClass}
                  value={wl.url}
                  onChange={(e) =>
                  updateWishlistLink(wl.id, 'url', e.target.value)
                  }
                  placeholder="https://..." />

                  </div>
                  <button
                type="button"
                onClick={() => removeWishlistLink(wl.id)}
                className="text-[#8A8A8A] hover:text-red-500 transition-colors pb-3">

                    <X className="h-4 w-4" />
                  </button>
                </div>
            )}
              <div className={form.wishlistLinks.length > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                <DashedAddButton onClick={addWishlistLink} variant="solid" size="sm">
                  + Add External Link
                </DashedAddButton>
              </div>
            </>
          }

          {/* ===== WISHLISTS & REGISTRIES ===== */}
          <SectionHeader
            isOpen={wishlistsOpen}
            onToggle={() => setWishlistsOpen(!wishlistsOpen)}>

            Wishlists & Registries
          </SectionHeader>

          {wishlistsOpen &&
          <>
              <p className="text-sm text-[#8A8A8A] mb-5">
                Add links to any wishlists, registries, or curated collections
                they've shared.
              </p>

              {form.wishlistLinks.map((wl) =>
            <div
              key={wl.id}
              className="grid grid-cols-1 sm:grid-cols-[1fr_2fr_auto] gap-5 mb-4 items-end">

                  <div>
                    <FieldLabel>Label</FieldLabel>
                    <Input
                  className={profileInputClass}
                  value={wl.label}
                  onChange={(e) =>
                  updateWishlistLink(wl.id, 'label', e.target.value)
                  }
                  placeholder="e.g. Amazon, Zola, Target" />

                  </div>
                  <div>
                    <FieldLabel>URL</FieldLabel>
                    <Input
                  className={profileInputClass}
                  value={wl.url}
                  onChange={(e) =>
                  updateWishlistLink(wl.id, 'url', e.target.value)
                  }
                  placeholder="https://..." />

                  </div>
                  <button
                type="button"
                onClick={() => removeWishlistLink(wl.id)}
                className="text-[#8A8A8A] hover:text-red-500 transition-colors pb-3">

                    <X className="h-4 w-4" />
                  </button>
                </div>
            )}
              <div className={form.wishlistLinks.length > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                <DashedAddButton onClick={addWishlistLink} variant="solid" size="sm">
                  + Add Wishlist Link
                </DashedAddButton>
              </div>
            </>
          }
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 sm:py-6 border-t border-[#D8CEC1] flex-shrink-0 flex items-center justify-between gap-4 sm:gap-6 flex-wrap">
          <div className="flex items-center gap-4 sm:gap-6">
            {mode === 'edit' && onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="shrink-0 p-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors rounded-none md:flex md:items-center md:gap-2 md:py-2 md:px-0 md:bg-transparent md:hover:bg-transparent md:text-red-600 md:hover:text-red-700 md:font-sans md:uppercase md:tracking-[0.2em] md:text-[12px]"
                aria-label="Delete connection">
                <Trash2 className="h-5 w-5 md:h-4 md:w-4" />
                <span className="hidden md:inline">Delete Connection</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onCancel}
              className="font-sans font-normal uppercase tracking-[0.2em] text-[12px] text-[#5A5A5A] hover:text-[#1C1C28] transition-colors bg-transparent border-0 p-0 cursor-pointer">
              Cancel
            </button>
            <Button onClick={handleSave}>
              {mode === 'edit' ? 'Save Connection' : 'Add Connection'}
            </Button>
          </div>
        </div>
      </div>
    </div>);

}