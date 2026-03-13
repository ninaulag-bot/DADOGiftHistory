import React, { useEffect, useState, useRef } from 'react';
import { Plus, X, MapPin, Pencil, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { CustomDropdown } from './ui/CustomDropdown';
import { Button } from './ui/Button';
interface BillingAddress {
  street: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}
interface CardData {
  id: string;
  cardholderName: string;
  number: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  isDefault: boolean;
  useDefaultBilling: boolean;
  billingAddress: BillingAddress;
}
const EMPTY_BILLING: BillingAddress = {
  street: '',
  apartment: '',
  city: '',
  state: '',
  zip: '',
  country: 'United States'
};
const COUNTRIES = [
'United States',
'United Kingdom',
'Canada',
'Australia',
'Germany',
'France',
'Japan',
'India',
'Brazil',
'Mexico'];

const BILLING_ADDRESS_OPTIONS: { id: string; label: string; street: string; apartment: string; city: string; state: string; zip: string; country: string; isDefault: boolean }[] = [
  { id: 'billing-1', label: '843 Daffodil Way', street: '843 Daffodil Way', apartment: '', city: 'San Jose', state: 'California', zip: '', country: 'United States', isDefault: true },
  { id: 'billing-2', label: '123 Main Street', street: '123 Main Street', apartment: '', city: 'Madison', state: 'WI', zip: '', country: 'United States', isDefault: false },
  { id: 'billing-3', label: '123 Hollywood Lane', street: '123 Hollywood Lane', apartment: '', city: 'Los Angeles', state: 'California', zip: '', country: 'United States', isDefault: false }
];

const INITIAL_CARDS: CardData[] = [
{
  id: '1',
  cardholderName: 'Alex Jordan',
  number: '4242424242424242',
  expiryMonth: '12',
  expiryYear: '2025',
  cvv: '•••',
  isDefault: true,
  useDefaultBilling: true,
  billingAddress: {
    ...EMPTY_BILLING
  }
}];

function detectBrandName(number: string): string {
  const first = number.replace(/\s/g, '').charAt(0);
  if (first === '4') return 'Visa';
  if (first === '5') return 'Mastercard';
  if (first === '3') return 'Amex';
  return 'Card';
}
function lastFour(number: string): string {
  return number.replace(/\s/g, '').slice(-4);
}
function formatCardDisplay(card: {
  number: string;
  expiryMonth: string;
  expiryYear: string;
}): string {
  const brand = detectBrandName(card.number);
  const last4 = lastFour(card.number);
  return `${brand} •••• ${last4}`;
}
function formatCardExpiry(card: {
  expiryMonth: string;
  expiryYear: string;
}): string {
  const expYear = card.expiryYear.slice(-2);
  return `Exp. ${card.expiryMonth}/${expYear}`;
}
function formatCardInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}
function Modal({
  isOpen,
  onClose,
  title,
  children





}: {isOpen: boolean;onClose: () => void;title: string;children: React.ReactNode;}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose} />

      <div className="relative bg-[#FAF8F5] rounded-none shadow-xl border border-[#D8CEC1] w-[calc(100vw-2rem)] max-w-3xl mx-4 sm:mx-6 p-5 sm:p-6 min-w-0 overflow-hidden">
        <div className="flex items-center justify-between gap-3 mb-5 min-w-0">
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-xl sm:text-2xl font-normal text-[#2C363F] truncate min-w-0">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="text-[#2C363F] hover:opacity-80 transition-opacity flex-shrink-0"
            aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto overflow-x-hidden px-4 py-3 sm:px-5 sm:py-4 md:px-0 md:py-0 min-w-0">{children}</div>
      </div>
    </div>);

}
function BillingAddressDropdown({
  addresses,
  selectedId,
  onSelect,
  placeholder,
  onAddNewAddress
}: {
  addresses: { id: string; street: string; city: string; state: string; zip: string }[];
  selectedId: string;
  onSelect: (id: string) => void;
  placeholder: string;
  onAddNewAddress?: () => void;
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
  const selected = addresses.find((a) => a.id === selectedId);
  const displayValue = selected
    ? `${selected.street}, ${selected.city}, ${selected.state} ${selected.zip}`.replace(/,\s*,/g, ',').trim()
    : placeholder;
  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 h-[48px] px-3 py-3 text-left text-sm font-sans text-[#1C1C28] bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none min-w-0 overflow-hidden"
      >
        <span className={`truncate min-w-0 ${selectedId ? '' : 'text-gray-500'}`}>{displayValue}</span>
        <span className="flex items-center justify-center shrink-0 text-[#1C1C28]" aria-hidden>
          {isOpen ? <ChevronUp className="h-4 w-4 sm:h-4 sm:w-4 md:h-5 md:w-5" strokeWidth={2} /> : <ChevronDown className="h-4 w-4 sm:h-4 sm:w-4 md:h-5 md:w-5" strokeWidth={2} />}
        </span>
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-10 mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-48 sm:max-h-56 md:max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain">
          {addresses.map((addr) => {
            const label = `${addr.street}, ${addr.city}, ${addr.state} ${addr.zip}`.replace(/,\s*,/g, ',').trim();
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => {
                  onSelect(addr.id);
                  setIsOpen(false);
                }}
                className="w-full flex items-center px-3 h-[48px] text-left text-sm font-sans text-[#1C1C28] bg-white hover:bg-[#EAE6E0] transition-colors"
              >
                <span className="truncate min-w-0">{label}</span>
              </button>
            );
          })}
          {onAddNewAddress && (
            <button
              type="button"
              onClick={() => {
                onAddNewAddress();
                setIsOpen(false);
              }}
              className="w-full flex items-center px-3 h-[48px] text-left text-sm font-sans text-[#2C363F] bg-[#F5F3EF] hover:bg-[#EAE6E0] transition-colors border-t border-[#E8E4DE]"
            >
              Add new billing address
            </button>
          )}
        </div>
      )}
    </div>
  );
}
function CardForm({
  card,
  onChange,
  onSave,
  onCancel,
  saveLabel,
  showDefault,
  savedAddresses,
  selectedBillingAddressId,
  onSelectBillingAddress,
  onAddNewAddress





















}: {card: Omit<CardData, 'id'>;onChange: (field: string, value: string | boolean | BillingAddress) => void;onSave: () => void;onCancel?: () => void;saveLabel: string;showDefault?: boolean;savedAddresses?: {id: string;label: string;street: string;apartment: string;city: string;state: string;zip: string;country: string;isDefault: boolean;}[];selectedBillingAddressId?: string;onSelectBillingAddress?: (id: string) => void;onAddNewAddress?: () => void;}) {
  const updateBilling = (field: keyof BillingAddress, value: string) => {
    onChange('billingAddress', {
      ...card.billingAddress,
      [field]: value
    });
  };
  const selectedAddr = savedAddresses?.find(
    (a) => a.id === selectedBillingAddressId
  );
  const profileInputClass = 'rounded-none h-[48px] py-3 border-[0.5px] w-full border-[#D8CEC1] bg-white px-3 text-sm text-[#1C1C28] placeholder:text-gray-400 focus:outline-none';
  return (
    <div>
      <div className="grid grid-cols-1 gap-5">
        {/* Cardholder Name */}
        <div>
          <Label required className="text-[#A89582]">Cardholder Name</Label>
          <Input
            value={card.cardholderName}
            onChange={(e) => onChange('cardholderName', e.target.value)}
            placeholder="Nina Ulag"
            className={profileInputClass} />
        </div>

        {/* Card Number */}
        <div>
          <Label required className="text-[#A89582]">Card Number</Label>
          <input
            value={formatCardInput(card.number)}
            onChange={(e) =>
            onChange('number', e.target.value.replace(/\D/g, '').slice(0, 16))
            }
            placeholder="4242 4242 4242 4242"
            className={`${profileInputClass} font-mono tracking-wider`}
            maxLength={19} />
        </div>

        {/* Month / Year / CVV */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label required className="text-[#A89582]">Month</Label>
            <input
              value={card.expiryMonth}
              onChange={(e) =>
              onChange(
                'expiryMonth',
                e.target.value.replace(/\D/g, '').slice(0, 2)
              )
              }
              placeholder="MM"
              className={profileInputClass}
              maxLength={2} />
          </div>
          <div>
            <Label required className="text-[#A89582]">Year</Label>
            <input
              value={card.expiryYear}
              onChange={(e) =>
              onChange(
                'expiryYear',
                e.target.value.replace(/\D/g, '').slice(0, 4)
              )
              }
              placeholder="YYYY"
              className={profileInputClass}
              maxLength={4} />
          </div>
          <div>
            <Label required className="text-[#A89582]">CVV</Label>
            <input
              type="password"
              value={card.cvv}
              onChange={(e) =>
              onChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))
              }
              placeholder="•••••"
              className={profileInputClass}
              maxLength={4} />
          </div>
        </div>

        {/* Default checkbox */}
        {showDefault &&
        <label className="flex items-center gap-3 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={card.isDefault}
            onChange={(e) => onChange('isDefault', e.target.checked)}
            className="w-5 h-5 shrink-0 rounded border-2 border-[#D8CEC1] text-[#1C1C28] focus:ring-0 cursor-pointer bg-white" />
          <span className="text-sm font-normal text-[#A89582]">Set as default card</span>
        </label>
        }

        {/* Billing Address Section */}
        <div className="pt-6 mt-2">
          <h4
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-xl font-normal text-[#2C363F] mb-4">
            Billing Address
          </h4>

          {savedAddresses && onSelectBillingAddress ?
          <>
              <div className="mb-3">
                <Label required className="text-[#A89582]">Select Billing Address</Label>
                <BillingAddressDropdown
                  addresses={savedAddresses}
                  selectedId={selectedBillingAddressId || ''}
                  onSelect={onSelectBillingAddress}
                  placeholder="Select a billing address"
                  onAddNewAddress={onAddNewAddress}
                />
              </div>
            </> :

          <>
              <label className="flex items-center gap-3 cursor-pointer mb-4">
                <input
                  type="checkbox"
                  checked={card.useDefaultBilling}
                  onChange={(e) =>
                    onChange('useDefaultBilling', e.target.checked)
                  }
                  className="w-5 h-5 shrink-0 rounded border-2 border-[#D8CEC1] text-[#1C1C28] focus:ring-0 cursor-pointer bg-white" />
                <span className="text-sm font-normal text-[#A89582]">
                  Use default address as billing address
                </span>
              </label>

              {!card.useDefaultBilling &&
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label className="text-[#A89582]">Street Address</Label>
                  <Input
                    value={card.billingAddress.street}
                    onChange={(e) => updateBilling('street', e.target.value)}
                    placeholder="123 Main St"
                    className={profileInputClass} />
                </div>
                <div>
                  <Label className="text-[#A89582]">Apartment, suite, etc.</Label>
                  <Input
                    value={card.billingAddress.apartment}
                    onChange={(e) => updateBilling('apartment', e.target.value)}
                    placeholder="Apt 4B"
                    className={profileInputClass} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-[#A89582]">City</Label>
                    <Input
                      value={card.billingAddress.city}
                      onChange={(e) => updateBilling('city', e.target.value)}
                      placeholder="New York"
                      className={profileInputClass} />
                  </div>
                  <div>
                    <Label className="text-[#A89582]">State / Province</Label>
                    <Input
                      value={card.billingAddress.state}
                      onChange={(e) => updateBilling('state', e.target.value)}
                      placeholder="NY"
                      className={profileInputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-[#A89582]">Postal Code</Label>
                    <Input
                      value={card.billingAddress.zip}
                      onChange={(e) => updateBilling('zip', e.target.value)}
                      placeholder="10001"
                      className={profileInputClass} />
                  </div>
                  <div>
                    <Label required className="text-[#A89582]">Country</Label>
                    <CustomDropdown
                      value={card.billingAddress.country}
                      onChange={(v) => updateBilling('country', v)}
                      options={COUNTRIES.map((c) => ({ value: c, label: c }))}
                      placeholder="Select a country"
                      matchFieldSize
                    />
                  </div>
                </div>
              </div>
              }
            </>
          }
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex items-center gap-4 sm:gap-6 px-4 sm:px-5 md:px-4">
        <Button onClick={onSave}>
          {saveLabel}
        </Button>
      </div>
    </div>);

}
export function PaymentDetailsTab({
  sharedAddresses,
  onSharedAddressesChange,






















  onNavigateToAddAddress,
  openAddCardModal,
  onCloseAddCardModal,
  openEditCardId,
  onCloseEditCardModal,
  newlyAddedBillingAddressId
}: {sharedAddresses?: {id: string;label: string;street: string;apartment: string;city: string;state: string;zip: string;country: string;isDefault: boolean;}[];onSharedAddressesChange?: (addresses: {id: string;label: string;street: string;apartment: string;city: string;state: string;zip: string;country: string;isDefault: boolean;}[]) => void;onNavigateToAddAddress?: (fromAddNewCard?: boolean, editingCardId?: string) => void;openAddCardModal?: boolean;onCloseAddCardModal?: () => void;openEditCardId?: string | null;onCloseEditCardModal?: () => void;newlyAddedBillingAddressId?: string | null;} = {}) {
  const [cards, setCards] = useState<CardData[]>(INITIAL_CARDS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [newCard, setNewCard] = useState({
    cardholderName: '',
    number: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    isDefault: false,
    useDefaultBilling: true,
    billingAddress: {
      ...EMPTY_BILLING
    }
  });
  // Saved addresses for billing dropdown - use shared if available
  const [localSavedAddresses, setLocalSavedAddresses] = useState<
    {
      id: string;
      label: string;
      street: string;
      apartment: string;
      city: string;
      state: string;
      zip: string;
      country: string;
      isDefault: boolean;
    }[]>(
    [
    {
      id: 'addr-1',
      label: 'Jane Doe',
      street: '123 Main Street',
      apartment: '',
      city: 'Madison',
      state: 'WI',
      zip: '53703',
      country: 'United States',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Jane Doe - Work',
      street: '456 Corporate Blvd',
      apartment: 'Suite 200',
      city: 'Chicago',
      state: 'IL',
      zip: '60601',
      country: 'United States',
      isDefault: false
    }]
  );
  const savedAddresses = sharedAddresses ?? localSavedAddresses;
  const setSavedAddresses = (newAddrs: typeof localSavedAddresses) => {
    if (onSharedAddressesChange) {
      onSharedAddressesChange(newAddrs);
    } else {
      setLocalSavedAddresses(newAddrs);
    }
  };
  const [selectedBillingAddressId, setSelectedBillingAddressId] = useState(
    savedAddresses[0]?.id || ''
  );
  useEffect(() => {
    if (openAddCardModal) {
      setAddingNew(true);
      if (newlyAddedBillingAddressId) setSelectedBillingAddressId(newlyAddedBillingAddressId);
      onCloseAddCardModal?.();
    }
  }, [openAddCardModal]);
  useEffect(() => {
    if (openEditCardId) {
      setEditingId(openEditCardId);
      if (newlyAddedBillingAddressId) setSelectedBillingAddressId(newlyAddedBillingAddressId);
      onCloseEditCardModal?.();
    }
  }, [openEditCardId]);
  const [addingNewAddress, setAddingNewAddress] = useState(false);
  const [addAddressOpenedFromCardForm, setAddAddressOpenedFromCardForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States'
  });
  const editingCard = editingId ? cards.find((c) => c.id === editingId) : null;
  const updateCard = (id: string, field: string, value: string | boolean) => {
    setCards(
      cards.map((c) =>
      c.id === id ?
      {
        ...c,
        [field]: value
      } :
      c
      )
    );
  };
  const setDefaultCard = (id: string) => {
    setCards(
      cards.map((c) => ({
        ...c,
        isDefault: c.id === id
      }))
    );
  };
  const saveEdit = () => {
    if (editingCard?.isDefault) {
      setCards(
        cards.map((c) =>
        c.id === editingId ?
        c :
        {
          ...c,
          isDefault: false
        }
        )
      );
    }
    setEditingId(null);
  };
  const removeCard = (id: string) => {
    const card = cards.find((c) => c.id === id);
    const remaining = cards.filter((c) => c.id !== id);
    if (remaining.length === 0) return;
    if (card?.isDefault && remaining.length > 0) {
      remaining[0].isDefault = true;
    }
    setCards(remaining);
    if (editingId === id) setEditingId(null);
  };
  const saveNewCard = () => {
    if (
    !newCard.cardholderName ||
    !newCard.number ||
    !newCard.expiryMonth ||
    !newCard.expiryYear ||
    !newCard.cvv)

    return;
    const card: CardData = {
      ...newCard,
      id: Math.random().toString(36).substr(2, 9)
    };
    let updated = [...cards, card];
    if (card.isDefault) {
      updated = updated.map((c) =>
      c.id === card.id ?
      c :
      {
        ...c,
        isDefault: false
      }
      );
    }
    setCards(updated);
    setNewCard({
      cardholderName: '',
      number: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      isDefault: false,
      useDefaultBilling: true,
      billingAddress: {
        ...EMPTY_BILLING
      }
    });
    setAddingNew(false);
  };
  const saveNewBillingAddress = () => {
    if (!newAddress.street || !newAddress.city || !newAddress.country) return;
    const addr = {
      id: 'addr-' + Math.random().toString(36).substr(2, 9),
      label: newAddress.label || `${newAddress.city}, ${newAddress.state}`,
      street: newAddress.street,
      apartment: newAddress.apartment,
      city: newAddress.city,
      state: newAddress.state,
      zip: newAddress.zip,
      country: newAddress.country,
      isDefault: false
    };
    setSavedAddresses([...savedAddresses, addr]);
    if (addAddressOpenedFromCardForm) {
      setSelectedBillingAddressId(addr.id);
      setAddAddressOpenedFromCardForm(false);
    }
    setNewAddress({
      label: '',
      street: '',
      apartment: '',
      city: '',
      state: '',
      zip: '',
      country: 'United States'
    });
    setAddingNewAddress(false);
  };
  const selectedBillingAddress = savedAddresses.find(
    (a) => a.id === selectedBillingAddressId
  );
  const formatAddr = (addr: {
    street: string;
    apartment: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  }) => {
    const parts = [
    addr.street,
    addr.apartment,
    [addr.city, [addr.state, addr.zip].filter(Boolean).join(' ')].
    filter(Boolean).
    join(', '),
    addr.country].
    filter(Boolean);
    return parts;
  };
  const defaultCard = cards.find((c) => c.isDefault);
  const otherCards = cards.filter((c) => !c.isDefault);
  return (
    <div className="min-h-[300px] sm:min-h-[400px]">
      <div className="mb-4 pt-0 pr-6 pb-6 pl-0 rounded-none bg-white/40">
        <h2 className="page-title text-[20px]">

          Payment Details
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Securely manage your payment methods
        </p>
      </div>

      {/* Default Payment Method */}
      <div className="mb-20">
        <h3 className="text-sm font-normal font-sans mb-3 text-[#A89582]">
          Preferred Payment Method
        </h3>
        {defaultCard ?
        <div className="group bg-white/60 border border-[#D8CEC1] px-6 py-5 max-w-2xl">
            <div className="flex items-start justify-between mb-1">
              <h4
                className="text-sm font-normal text-[#1C1C28]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {formatCardDisplay(defaultCard)}
              </h4>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/20 px-2.5 py-1 rounded flex-shrink-0">
                  Preferred
                </span>
                <button
                  onClick={() => setEditingId(defaultCard.id)}
                  className="p-1.5 rounded text-[#8A8A8A] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Edit card">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-sm text-[#5A5A5A]">
                Cardholder: {defaultCard.cardholderName}
              </p>
              <p className="text-sm text-[#5A5A5A]">
                {formatCardExpiry(defaultCard)}
              </p>
            </div>
          </div> :

        <p className="text-sm text-[#8A8A8A] italic">
            No preferred payment method set
          </p>
        }
      </div>

      {/* Saved Payment Methods */}
      <div className="mb-24">
<h3 className="section-label mb-3">
        Saved Payment Methods
        </h3>
        <div className="h-px bg-[#D8CEC1] mb-4" />
        {otherCards.length > 0 ?
        <div className="space-y-4">
            {otherCards.map((card) =>
          <div
            key={card.id}
            className="group bg-white/60 border border-[#D8CEC1] px-6 py-5 max-w-2xl">

                <div className="flex items-start justify-between">
                  <div>
                    <h4
                    className="text-sm font-normal text-[#1C1C28] mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {formatCardDisplay(card)}
                    </h4>
                    <p className="text-sm text-[#5A5A5A]">
                      Cardholder: {card.cardholderName}
                    </p>
                    <p className="text-sm text-[#5A5A5A]">
                      {formatCardExpiry(card)}
                    </p>
                    <div className="mt-3">
                      <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setDefaultCard(card.id)}
                    className="text-xs text-[#5A5A5A] hover:text-[#1C1C28] px-0">

                        Make Default
                      </Button>
                    </div>
                  </div>
                  <button
                onClick={() => setEditingId(card.id)}
                className="p-1.5 rounded text-[#8A8A8A] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100"
                aria-label="Edit card">

                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
          )}
          </div> :

        <p className="text-sm text-[#8A8A8A] italic">
            No additional saved payment methods. Add a card below.
          </p>
        }
      </div>

      {/* Add Card Button */}
      <button
        onClick={() => setAddingNew(true)}
        className="flex items-center justify-center gap-2 rounded-none px-[32px] py-[8px] bg-[#1A2530] hover:bg-[#2a3540] text-white font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors"
        style={{
          fontFamily: "'Karla', sans-serif"
        }}>
        <Plus className="h-4 w-4 flex-shrink-0" />
        Add Card
      </button>

      {/* Edit Card Modal */}
      <Modal
        isOpen={!!editingId && !!editingCard}
        onClose={() => setEditingId(null)}
        title="Edit Card">

        {editingCard &&
        <>
            <CardForm
            card={editingCard}
            onChange={(field, value) =>
            updateCard(editingCard.id, field, value)
            }
            onSave={saveEdit}
            onCancel={() => setEditingId(null)}
            saveLabel="Save Changes"
            showDefault
            savedAddresses={savedAddresses}
            selectedBillingAddressId={selectedBillingAddressId}
            onSelectBillingAddress={setSelectedBillingAddressId}
            onAddNewAddress={onNavigateToAddAddress
              ? () => {
                  onNavigateToAddAddress(false, editingCard?.id);
                  setEditingId(null);
                }
              : () => setAddingNewAddress(true)
            } />

            {cards.length > 1 &&
          <div className="mt-6 pt-4 border-t border-[#D8CEC1] flex justify-end px-4 sm:px-5 md:px-4">
                <button
              onClick={() => removeCard(editingCard.id)}
              className="shrink-0 p-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors rounded-none md:flex md:items-center md:gap-2 md:py-2 md:px-0 md:bg-transparent md:hover:bg-transparent md:text-red-400 md:hover:text-red-600"
              aria-label="Delete card">
              <Trash2 className="h-5 w-5 md:h-4 md:w-4" />
              <span className="hidden md:inline text-xs font-medium uppercase tracking-[0.1em]">Delete Card</span>
                </button>
              </div>
          }
        </>
        }
      </Modal>

      {/* Add New Card Modal */}
      <Modal
        isOpen={addingNew}
        onClose={() => setAddingNew(false)}
        title="Add New Card">
        <CardForm
            card={newCard}
            onChange={(field, value) =>
            setNewCard({
              ...newCard,
              [field]: value
            } as any)
            }
            onSave={saveNewCard}
            onCancel={() => setAddingNew(false)}
            saveLabel="SAVE CARD →"
            showDefault
            savedAddresses={[...BILLING_ADDRESS_OPTIONS, ...savedAddresses]}
            selectedBillingAddressId={selectedBillingAddressId}
            onSelectBillingAddress={setSelectedBillingAddressId}
            onAddNewAddress={onNavigateToAddAddress
              ? () => {
                  onNavigateToAddAddress(true);
                  setAddingNew(false);
                }
              : () => {
                  setAddAddressOpenedFromCardForm(true);
                  setAddingNewAddress(true);
                }
            } />
      </Modal>

      {/* Add New Billing Address Modal */}
      <Modal
        isOpen={addingNewAddress}
        onClose={() => {
          setAddingNewAddress(false);
          setAddAddressOpenedFromCardForm(false);
        }}
        title="Add New Address">

        <div className="grid grid-cols-1 gap-5">
          <div>
            <Label required>Full Name / Label</Label>
            <Input
              value={newAddress.label}
              onChange={(e) =>
              setNewAddress({
                ...newAddress,
                label: e.target.value
              })
              }
              placeholder="Jane Doe - Office"
              className="py-3" />

          </div>
          <div>
            <Label required>Street Address</Label>
            <Input
              value={newAddress.street}
              onChange={(e) =>
              setNewAddress({
                ...newAddress,
                street: e.target.value
              })
              }
              placeholder="123 Main St"
              className="py-3" />

          </div>
          <div>
            <Label>Apartment, suite, etc.</Label>
            <Input
              value={newAddress.apartment}
              onChange={(e) =>
              setNewAddress({
                ...newAddress,
                apartment: e.target.value
              })
              }
              placeholder="Apt 4B"
              className="py-3" />

          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label required>City</Label>
              <Input
                value={newAddress.city}
                onChange={(e) =>
                setNewAddress({
                  ...newAddress,
                  city: e.target.value
                })
                }
                placeholder="New York"
                className="py-3" />

            </div>
            <div>
              <Label>State / Province</Label>
              <Input
                value={newAddress.state}
                onChange={(e) =>
                setNewAddress({
                  ...newAddress,
                  state: e.target.value
                })
                }
                placeholder="NY"
                className="py-3" />

            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label>Postal Code</Label>
              <Input
                value={newAddress.zip}
                onChange={(e) =>
                setNewAddress({
                  ...newAddress,
                  zip: e.target.value
                })
                }
                placeholder="10001"
                className="py-3" />

            </div>
            <div>
              <Label required>Country</Label>
              <CustomDropdown
                value={newAddress.country}
                onChange={(v) =>
                  setNewAddress({
                    ...newAddress,
                    country: v
                  })
                }
                options={COUNTRIES.map((c) => ({ value: c, label: c }))}
                placeholder="Select a country"
                matchFieldSize
              />
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={saveNewBillingAddress}
            className="flex items-center justify-center rounded-none px-[32px] py-[8px] bg-[#1A2530] hover:bg-[#2a3540] text-white font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors"
            style={{
              fontFamily: "'Karla', sans-serif"
            }}>

            Save Address
          </button>
          <button
            onClick={() => setAddingNewAddress(false)}
            className="text-sm text-[#C4C0B8] hover:text-[#8A8A8A] transition-colors">

            Cancel
          </button>
        </div>
      </Modal>
    </div>);

}