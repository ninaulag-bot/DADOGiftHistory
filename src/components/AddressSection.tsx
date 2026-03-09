import React from 'react';
import { Plus, X } from 'lucide-react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Select } from './ui/Select';
export interface AddressData {
  id: string;
  street: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}
interface AddressSectionProps {
  addresses: AddressData[];
  onChange: (addresses: AddressData[]) => void;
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

export function AddressSection({ addresses, onChange }: AddressSectionProps) {
  const addAddress = () => {
    onChange([
    ...addresses,
    {
      id: Math.random().toString(36).substr(2, 9),
      street: '',
      apartment: '',
      city: '',
      state: '',
      zip: '',
      country: 'United States'
    }]
    );
  };
  const removeAddress = (id: string) => {
    if (addresses.length <= 1) return;
    onChange(addresses.filter((a) => a.id !== id));
  };
  const updateAddress = (
  id: string,
  field: keyof AddressData,
  value: string) =>
  {
    onChange(
      addresses.map((a) =>
      a.id === id ?
      {
        ...a,
        [field]: value
      } :
      a
      )
    );
  };
  return (
    <div className="mt-12 pt-8 border-t border-[#D8CEC1]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-[#1C1C28]">Addresses</h3>
        <button
          type="button"
          onClick={addAddress}
          className="text-sm font-medium text-[#1C1C28] hover:underline flex items-center">

          <Plus className="h-4 w-4 mr-1" />
          Add another address
        </button>
      </div>

      <div className="space-y-10">
        {addresses.map((address, index) =>
        <div
          key={address.id}
          className="relative bg-white/50 p-6 rounded-none border border-[#D8CEC1]/50">

            {addresses.length > 1 &&
          <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Address {index + 1}
                </span>
                <button
              type="button"
              onClick={() => removeAddress(address.id)}
              className="text-gray-400 hover:text-red-500 transition-colors">

                  <X className="h-4 w-4" />
                </button>
              </div>
          }

            <div className="grid grid-cols-1 gap-6">
              {/* Street Address */}
              <div>
                <Label>Street Address</Label>
                <Input
                value={address.street}
                onChange={(e) =>
                updateAddress(address.id, 'street', e.target.value)
                }
                placeholder="123 Main St"
                className="py-3" />

              </div>

              {/* Apartment */}
              <div>
                <Label>Apartment, suite, etc.</Label>
                <Input
                value={address.apartment}
                onChange={(e) =>
                updateAddress(address.id, 'apartment', e.target.value)
                }
                placeholder="Apt 4B"
                className="py-3" />

              </div>

              {/* City / State Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>City</Label>
                  <Input
                  value={address.city}
                  onChange={(e) =>
                  updateAddress(address.id, 'city', e.target.value)
                  }
                  placeholder="New York"
                  className="py-3" />

                </div>
                <div>
                  <Label>State / Province</Label>
                  <Input
                  value={address.state}
                  onChange={(e) =>
                  updateAddress(address.id, 'state', e.target.value)
                  }
                  placeholder="NY"
                  className="py-3" />

                </div>
              </div>

              {/* Zip / Country Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label>Postal Code</Label>
                  <Input
                  value={address.zip}
                  onChange={(e) =>
                  updateAddress(address.id, 'zip', e.target.value)
                  }
                  placeholder="10001"
                  className="py-3" />

                </div>
                <div>
                  <Label required>Country</Label>
                  <Select
                  value={address.country}
                  onChange={(e) =>
                  updateAddress(address.id, 'country', e.target.value)
                  }
                  className="py-3">

                    <option value="" disabled>
                      Select a country
                    </option>
                    {COUNTRIES.map((c) =>
                  <option key={c} value={c}>
                        {c}
                      </option>
                  )}
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}