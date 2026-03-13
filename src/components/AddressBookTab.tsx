import React, { useEffect, useState } from 'react';
import { Plus, X, Pencil, Check, Trash2 } from 'lucide-react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { CustomDropdown } from './ui/CustomDropdown';
import { Button } from './ui/Button';
export interface AddressData {
  id: string;
  label: string;
  addressLabel: string;
  street: string;
  apartment: string;
  addressLine3: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
  isDefaultBilling: boolean;
}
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

const DEFAULT_ADDRESS: AddressData = {
  id: '1',
  label: 'Jane Doe',
  addressLabel: 'Home',
  street: '123 Main Street',
  apartment: '',
  addressLine3: '',
  city: 'Madison',
  state: 'WI',
  zip: '53703',
  country: 'United States',
  isDefault: true,
  isDefaultBilling: true
};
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
function AddressForm({
  address,
  onChange,
  onSave,
  onCancel,
  onDelete,
  saveLabel







}: {address: AddressData;onChange: (field: keyof AddressData, value: string) => void;onSave: () => void;onCancel?: () => void;onDelete?: () => void;saveLabel: string;}) {
  const isUS = address.country === 'United States';
  const profileInputClass = 'rounded-none h-[48px] py-3 border-[0.5px]';
  return (
    <div className="min-w-0 overflow-x-hidden">
      <div className="grid grid-cols-1 gap-5 min-w-0">
        {/* Full Name */}
        <div>
          <Label required className="text-[#A89582]">Full Name</Label>
          <Input
            value={address.label}
            onChange={(e) => onChange('label', e.target.value)}
            placeholder="Nina Ulag"
            className={profileInputClass} />
        </div>

        {/* Address Label */}
        <div>
          <Label required className="text-[#A89582]">Address Label</Label>
          <Input
            value={address.addressLabel}
            onChange={(e) => onChange('addressLabel', e.target.value)}
            placeholder="Home, Vacation Home, etc"
            className={profileInputClass} />
        </div>

        {/* Country */}
        <div>
          <Label required className="text-[#A89582]">Country</Label>
          <CustomDropdown
            value={address.country}
            onChange={(v) => onChange('country', v)}
            options={COUNTRIES.map((c) => ({ value: c, label: c }))}
            placeholder="Select a country"
            matchFieldSize
          />
        </div>

        {isUS ?
        <>
            {/* US Layout */}
            <div>
              <Label required className="text-[#A89582]">Street Address</Label>
              <Input
                value={address.street}
                onChange={(e) => onChange('street', e.target.value)}
                placeholder="843 Daffodil Way"
                className={profileInputClass} />
            </div>
            <div>
              <Input
                value={address.apartment}
                onChange={(e) => onChange('apartment', e.target.value)}
                placeholder="Apartment, suite, etc"
                className={profileInputClass} />
            </div>
            <div>
              <Label required className="text-[#A89582]">City</Label>
              <Input
                value={address.city}
                onChange={(e) => onChange('city', e.target.value)}
                placeholder="Madison"
                className={profileInputClass} />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <Label required className="text-[#A89582]">State</Label>
                <Input
                  value={address.state}
                  onChange={(e) => onChange('state', e.target.value)}
                  placeholder="WI"
                  className={profileInputClass} />
              </div>
              <div>
                <Label required className="text-[#A89582]">Postal Code</Label>
                <Input
                  value={address.zip}
                  onChange={(e) => onChange('zip', e.target.value)}
                  placeholder="53703"
                  className={profileInputClass} />
              </div>
            </div>
          </> :

        <>
            {/* Non-US Layout */}
            <div>
              <Label required className="text-[#A89582]">Address Line 1</Label>
              <Input
                value={address.street}
                onChange={(e) => onChange('street', e.target.value)}
                placeholder="843 Daffodil Way"
                className={profileInputClass} />
            </div>
            <div>
              <Label required className="text-[#A89582]">Address Line 2</Label>
              <Input
                value={address.apartment}
                onChange={(e) => onChange('apartment', e.target.value)}
                placeholder="Apartment, suite, etc"
                className={profileInputClass} />
            </div>
            <div>
              <Label required className="text-[#A89582]">Address Line 3</Label>
              <Input
                value={address.addressLine3}
                onChange={(e) => onChange('addressLine3', e.target.value)}
                placeholder=""
                className={profileInputClass} />
            </div>
            <div>
              <Label required className="text-[#A89582]">City</Label>
              <Input
                value={address.city}
                onChange={(e) => onChange('city', e.target.value)}
                placeholder="Madison"
                className={profileInputClass} />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <Label required className="text-[#A89582]">State/Province/Region</Label>
                <Input
                  value={address.state}
                  onChange={(e) => onChange('state', e.target.value)}
                  placeholder="WI"
                  className={profileInputClass} />
              </div>
              <div>
                <Label required className="text-[#A89582]">Zip/Postal Code</Label>
                <Input
                  value={address.zip}
                  onChange={(e) => onChange('zip', e.target.value)}
                  placeholder="53703"
                  className={profileInputClass} />
              </div>
            </div>
          </>
        }

        {/* Default Billing */}
        <div className="pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <span className="relative flex w-5 h-5 shrink-0 items-center justify-center rounded border-2 border-[#D8CEC1] bg-white">
              <input
                type="checkbox"
                checked={address.isDefaultBilling}
                onChange={(e) =>
                onChange(
                  'isDefaultBilling',
                  e.target.checked ? 'true' : 'false'
                )
                }
                className="absolute inset-0 cursor-pointer opacity-0" />
              {address.isDefaultBilling && (
                <Check className="w-3 h-3 text-[#1C1C28]" strokeWidth={1.5} />
              )}
            </span>
            <span className="text-sm font-normal text-[#A89582]">
              Make this address default billing address
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 px-4 sm:px-5 md:px-4">
        <Button onClick={onSave} className="shrink-0 text-xs md:text-[14px] whitespace-nowrap">
          {saveLabel}
        </Button>
        {onDelete && (
          <button
            onClick={onDelete}
            className="shrink-0 p-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors rounded-none md:flex md:items-center md:gap-2 md:py-2 md:px-0 md:bg-transparent md:hover:bg-transparent md:text-red-400 md:hover:text-red-600"
            aria-label="Delete address">
            <Trash2 className="h-5 w-5 md:h-4 md:w-4" />
            <span className="hidden md:inline text-xs font-medium uppercase tracking-[0.1em]">Delete Address</span>
          </button>
        )}
      </div>
    </div>);

}
export function AddressBookTab({
  addresses: propAddresses,
  onAddressesChange,
  openAddAddressModal,
  onCloseAddAddressModal,
  onAddressSaved
}: {addresses?: AddressData[];onAddressesChange?: (addresses: AddressData[]) => void;openAddAddressModal?: boolean;onCloseAddAddressModal?: () => void;onAddressSaved?: (address: AddressData) => void;} = {}) {
  const [localAddresses, setLocalAddresses] = useState<AddressData[]>([
  DEFAULT_ADDRESS]
  );
  const addresses = propAddresses ?? localAddresses;
  const setAddresses = (newAddresses: AddressData[]) => {
    if (onAddressesChange) {
      onAddressesChange(newAddresses);
    } else {
      setLocalAddresses(newAddresses);
    }
  };
  const [editingId, setEditingId] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  useEffect(() => {
    if (openAddAddressModal) setAddingNew(true);
  }, [openAddAddressModal]);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState<AddressData>({
    id: '',
    label: '',
    addressLabel: '',
    street: '',
    apartment: '',
    addressLine3: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    isDefault: false,
    isDefaultBilling: false
  });
  const editingAddress = editingId ?
  addresses.find((a) => a.id === editingId) :
  null;
  const formatAddress = (addr: AddressData) => {
    const line1 = addr.street;
    const line2 = addr.apartment ? addr.apartment : null;
    const line3 = [addr.city, [addr.state, addr.zip].filter(Boolean).join(' ')].
    filter(Boolean).
    join(', ');
    const line4 = addr.country;
    return [line1, line2, line3, line4].filter(Boolean);
  };
  const updateAddress = (
  id: string,
  field: keyof AddressData,
  value: string) =>
  {
    if (field === 'isDefaultBilling') {
      const makeBilling = value === 'true';
      if (makeBilling) {
        setAddresses(
          addresses.map((a) => ({
            ...a,
            isDefaultBilling: a.id === id
          }))
        );
      } else {
        setAddresses(
          addresses.map((a) =>
          a.id === id ?
          {
            ...a,
            isDefaultBilling: false
          } :
          a
          )
        );
      }
    } else {
      setAddresses(
        addresses.map((a) =>
        a.id === id ?
        {
          ...a,
          [field]: value
        } :
        a
        )
      );
    }
  };
  const setDefaultShipping = (id: string) => {
    setAddresses(
      addresses.map((a) => ({
        ...a,
        isDefault: a.id === id
      }))
    );
  };
  const setDefaultBilling = (id: string) => {
    setAddresses(
      addresses.map((a) => ({
        ...a,
        isDefaultBilling: a.id === id
      }))
    );
  };
  const removeAddress = (id: string) => {
    const remaining = addresses.filter((a) => a.id !== id);
    if (remaining.length === 0) return; // keep at least one
    // If deleted address was default shipping, assign to first remaining
    let updated = remaining;
    if (addresses.find((a) => a.id === id)?.isDefault && remaining.length > 0) {
      updated = updated.map((a, i) =>
      i === 0 ?
      {
        ...a,
        isDefault: true
      } :
      a
      );
    }
    // If deleted address was default billing, assign to first remaining
    if (
    addresses.find((a) => a.id === id)?.isDefaultBilling &&
    remaining.length > 0)
    {
      updated = updated.map((a, i) =>
      i === 0 ?
      {
        ...a,
        isDefaultBilling: true
      } :
      a
      );
    }
    setAddresses(updated);
    if (editingId === id) setEditingId(null);
    setDeleteConfirmId(null);
  };
  const saveNewAddress = () => {
    if (!newAddress.street || !newAddress.country) return;
    const makeBilling = newAddress.isDefaultBilling;
    const addr: AddressData = {
      ...newAddress,
      id: Math.random().toString(36).substr(2, 9),
      label: newAddress.label || `Address ${addresses.length + 1}`,
      isDefault: false,
      isDefaultBilling: makeBilling
    };
    let updated = [...addresses, addr];
    if (makeBilling) {
      updated = updated.map((a) => ({
        ...a,
        isDefaultBilling: a.id === addr.id
      }));
    }
    setAddresses(updated);
    setNewAddress({
      id: '',
      label: '',
      addressLabel: '',
      street: '',
      apartment: '',
      addressLine3: '',
      city: '',
      state: '',
      zip: '',
      country: 'United States',
      isDefault: false,
      isDefaultBilling: false
    });
    setAddingNew(false);
    onCloseAddAddressModal?.();
    onAddressSaved?.(addr);
  };
  const defaultShipping = addresses.find((a) => a.isDefault);
  const defaultBilling = addresses.find((a) => a.isDefaultBilling);
  const otherAddresses = addresses.filter(
    (a) => !a.isDefault && !a.isDefaultBilling
  );
  return (
    <div className="min-h-[300px] sm:min-h-[400px]">
      <div className="mb-4 pt-0 pr-6 pb-6 pl-0 rounded-none bg-white/40">
        <h2 className="page-title text-[20px]">

          Address Book
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1 font-sans">
          Manage your shipping and billing addresses.
        </p>
      </div>

      {/* Primary Shipping & Billing Addresses - side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {/* Primary Shipping Address */}
        <div>
          <h3 className="text-sm font-normal font-sans mb-3 text-[#A89582]">
            Primary Shipping Address
          </h3>
          {defaultShipping ?
          <div className="group bg-white/60 border border-[#D8CEC1] px-6 py-5">
              <div className="flex items-start justify-between mb-1">
                <h4 className="text-sm font-semibold text-[#1C1C28]">
                  {defaultShipping.label || 'Address'}
                </h4>
                <div className="flex items-center gap-2">
                  {defaultShipping.addressLabel &&
                <span className="text-[11px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/20 px-2.5 py-1 rounded flex-shrink-0">
                      {defaultShipping.addressLabel}
                    </span>
                }
                  <button
                  onClick={() => setEditingId(defaultShipping.id)}
                  className="p-1.5 rounded text-[#8A8A8A] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Edit address">

                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-sm text-[#5A5A5A] leading-relaxed">
                {formatAddress(defaultShipping).map((line, i) =>
              <p key={i}>{line}</p>
              )}
              </div>
            </div> :

          <p className="text-sm text-[#8A8A8A] italic">
              No primary shipping address set
            </p>
          }
        </div>

        {/* Primary Billing Address */}
        <div>
          <h3 className="text-sm font-normal font-sans mb-3 text-[#A89582]">
            Primary Billing Address
          </h3>
          {defaultBilling ?
          <div className="group bg-white/60 border border-[#D8CEC1] px-6 py-5">
              <div className="flex items-start justify-between mb-1">
                <h4 className="text-sm font-semibold text-[#1C1C28]">
                  {defaultBilling.label || 'Address'}
                </h4>
                <div className="flex items-center gap-2">
                  {defaultBilling.addressLabel &&
                <span className="text-[11px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/20 px-2.5 py-1 rounded flex-shrink-0">
                      {defaultBilling.addressLabel}
                    </span>
                }
                  <button
                  onClick={() => setEditingId(defaultBilling.id)}
                  className="p-1.5 rounded text-[#8A8A8A] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Edit address">

                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-sm text-[#5A5A5A] leading-relaxed">
                {formatAddress(defaultBilling).map((line, i) =>
              <p key={i}>{line}</p>
              )}
              </div>
            </div> :

          <p className="text-sm text-[#8A8A8A] italic">
              No primary billing address set
            </p>
          }
        </div>
      </div>

      {/* Saved Addresses */}
      <div className="mb-24">
        <h3 className="section-label mb-3">
          Saved Addresses
        </h3>
        <div className="h-px bg-[#D8CEC1] mb-4" />
        {otherAddresses.length > 0 ?
        <div className="space-y-4">
            {otherAddresses.map((address) =>
          <div
            key={address.id}
            className="group bg-white/60 border border-[#D8CEC1] px-6 py-5 max-w-xl">

                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-sm font-semibold text-[#1C1C28]">
                    {address.label || 'Address'}
                  </h4>
                  <div className="flex items-center gap-2">
                    {address.addressLabel &&
                <span className="text-[11px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/20 px-2.5 py-1 rounded flex-shrink-0">
                        {address.addressLabel}
                      </span>
                }
                    <button
                  onClick={() => setEditingId(address.id)}
                  className="p-1.5 rounded text-[#8A8A8A] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100"
                  aria-label="Edit address">

                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="text-sm text-[#5A5A5A] leading-relaxed">
                  {formatAddress(address).map((line, i) =>
              <p key={i}>{line}</p>
              )}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Button
                size="sm"
                variant="ghost"
                onClick={() => setDefaultShipping(address.id)}
                className="text-xs text-[#5A5A5A] hover:text-[#1C1C28]">

                    Set as Shipping
                  </Button>
                  <Button
                size="sm"
                variant="ghost"
                onClick={() => setDefaultBilling(address.id)}
                className="text-xs text-[#5A5A5A] hover:text-[#1C1C28]">

                    Set as Billing
                  </Button>
                </div>
              </div>
          )}
          </div> :

        <p className="text-sm text-[#8A8A8A] italic">
            No additional saved addresses. Add a new address below.
          </p>
        }
      </div>

      {/* Add New Address Button */}
      <button
        onClick={() => setAddingNew(true)}
        className="flex items-center justify-center gap-2 rounded-none px-[32px] py-[8px] h-[40px] bg-[#212529] hover:bg-[#2d3238] text-white font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors"
        style={{
          fontFamily: "'Karla', sans-serif"
        }}>
        <Plus className="h-4 w-4 flex-shrink-0" />
        Add New Address
      </button>

      {/* Edit Address Modal */}
      <Modal
        isOpen={!!editingId && !!editingAddress}
        onClose={() => setEditingId(null)}
        title="Edit Address">

        {editingAddress &&
        <AddressForm
          address={editingAddress}
          onChange={(field, value) =>
          updateAddress(editingAddress.id, field, value)
          }
          onSave={() => setEditingId(null)}
          onCancel={() => setEditingId(null)}
          onDelete={() => setDeleteConfirmId(editingAddress.id)}
          saveLabel="Save Changes" />

        }
      </Modal>

      {/* Delete Address Confirmation */}
      {deleteConfirmId &&
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
          <div className="bg-[#FAF8F5] rounded-none shadow-xl w-full max-w-sm p-6 text-center">
            <h4
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-xl text-[#1C1C28] mb-2">

              Delete Address?
            </h4>
            <p className="text-sm text-[#8A8A8A] mb-6">
              This address will be permanently removed.
            </p>
            <div className="flex items-center gap-3 justify-center">
              <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-5 py-2 text-sm font-medium text-[#5A5A5A] hover:text-[#1C1C28] transition-colors">

                Cancel
              </button>
              <button
              onClick={() => removeAddress(deleteConfirmId)}
              className="px-5 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-none transition-colors">

                Delete
              </button>
            </div>
          </div>
        </div>
      }

      {/* Add New Address Modal */}
      <Modal
        isOpen={addingNew}
        onClose={() => {
          setAddingNew(false);
          onCloseAddAddressModal?.();
        }}
        title="Add New Address">

        <AddressForm
          address={newAddress}
          onChange={(field, value) => {
            if (field === 'isDefaultBilling') {
              setNewAddress({
                ...newAddress,
                isDefaultBilling: value === 'true'
              });
            } else {
              setNewAddress({
                ...newAddress,
                [field]: value
              });
            }
          }}
          onSave={saveNewAddress}
          onCancel={() => {
            setAddingNew(false);
            onCloseAddAddressModal?.();
          }}
          saveLabel="SAVE ADDRESS →" />

      </Modal>
    </div>);

}