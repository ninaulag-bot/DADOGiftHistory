import React from 'react';
import { Plus, X } from 'lucide-react';
import { Select } from './ui/Select';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
export interface PhoneData {
  id: string;
  countryCode: string;
  number: string;
}
interface PhoneNumberFieldProps {
  phones: PhoneData[];
  onChange: (phones: PhoneData[]) => void;
  inputClassName?: string;
  selectClassName?: string;
  labelClassName?: string;
}
const COUNTRY_CODES = [
{
  code: '+1',
  country: 'US',
  flag: '🇺🇸'
},
{
  code: '+1',
  country: 'CA',
  flag: '🇨🇦'
},
{
  code: '+44',
  country: 'UK',
  flag: '🇬🇧'
},
{
  code: '+33',
  country: 'FR',
  flag: '🇫🇷'
},
{
  code: '+49',
  country: 'DE',
  flag: '🇩🇪'
},
{
  code: '+39',
  country: 'IT',
  flag: '🇮🇹'
},
{
  code: '+34',
  country: 'ES',
  flag: '🇪🇸'
},
{
  code: '+351',
  country: 'PT',
  flag: '🇵🇹'
},
{
  code: '+31',
  country: 'NL',
  flag: '🇳🇱'
},
{
  code: '+32',
  country: 'BE',
  flag: '🇧🇪'
},
{
  code: '+41',
  country: 'CH',
  flag: '🇨🇭'
},
{
  code: '+43',
  country: 'AT',
  flag: '🇦🇹'
},
{
  code: '+46',
  country: 'SE',
  flag: '🇸🇪'
},
{
  code: '+47',
  country: 'NO',
  flag: '🇳🇴'
},
{
  code: '+45',
  country: 'DK',
  flag: '🇩🇰'
},
{
  code: '+358',
  country: 'FI',
  flag: '🇫🇮'
},
{
  code: '+353',
  country: 'IE',
  flag: '🇮🇪'
},
{
  code: '+48',
  country: 'PL',
  flag: '🇵🇱'
},
{
  code: '+420',
  country: 'CZ',
  flag: '🇨🇿'
},
{
  code: '+30',
  country: 'GR',
  flag: '🇬🇷'
},
{
  code: '+36',
  country: 'HU',
  flag: '🇭🇺'
},
{
  code: '+40',
  country: 'RO',
  flag: '🇷🇴'
},
{
  code: '+380',
  country: 'UA',
  flag: '🇺🇦'
},
{
  code: '+7',
  country: 'RU',
  flag: '🇷🇺'
},
{
  code: '+90',
  country: 'TR',
  flag: '🇹🇷'
},
{
  code: '+972',
  country: 'IL',
  flag: '🇮🇱'
},
{
  code: '+971',
  country: 'AE',
  flag: '🇦🇪'
},
{
  code: '+966',
  country: 'SA',
  flag: '🇸🇦'
},
{
  code: '+91',
  country: 'IN',
  flag: '🇮🇳'
},
{
  code: '+92',
  country: 'PK',
  flag: '🇵🇰'
},
{
  code: '+880',
  country: 'BD',
  flag: '🇧🇩'
},
{
  code: '+86',
  country: 'CN',
  flag: '🇨🇳'
},
{
  code: '+81',
  country: 'JP',
  flag: '🇯🇵'
},
{
  code: '+82',
  country: 'KR',
  flag: '🇰🇷'
},
{
  code: '+852',
  country: 'HK',
  flag: '🇭🇰'
},
{
  code: '+886',
  country: 'TW',
  flag: '🇹🇼'
},
{
  code: '+65',
  country: 'SG',
  flag: '🇸🇬'
},
{
  code: '+60',
  country: 'MY',
  flag: '🇲🇾'
},
{
  code: '+66',
  country: 'TH',
  flag: '🇹🇭'
},
{
  code: '+84',
  country: 'VN',
  flag: '🇻🇳'
},
{
  code: '+63',
  country: 'PH',
  flag: '🇵🇭'
},
{
  code: '+62',
  country: 'ID',
  flag: '🇮🇩'
},
{
  code: '+61',
  country: 'AU',
  flag: '🇦🇺'
},
{
  code: '+64',
  country: 'NZ',
  flag: '🇳🇿'
},
{
  code: '+55',
  country: 'BR',
  flag: '🇧🇷'
},
{
  code: '+52',
  country: 'MX',
  flag: '🇲🇽'
},
{
  code: '+54',
  country: 'AR',
  flag: '🇦🇷'
},
{
  code: '+56',
  country: 'CL',
  flag: '🇨🇱'
},
{
  code: '+57',
  country: 'CO',
  flag: '🇨🇴'
},
{
  code: '+51',
  country: 'PE',
  flag: '🇵🇪'
},
{
  code: '+27',
  country: 'ZA',
  flag: '🇿🇦'
},
{
  code: '+234',
  country: 'NG',
  flag: '🇳🇬'
},
{
  code: '+254',
  country: 'KE',
  flag: '🇰🇪'
},
{
  code: '+20',
  country: 'EG',
  flag: '🇪🇬'
},
{
  code: '+212',
  country: 'MA',
  flag: '🇲🇦'
}];

export { COUNTRY_CODES };
export function PhoneNumberField({ phones, onChange, inputClassName, selectClassName, labelClassName }: PhoneNumberFieldProps) {
  const addPhone = () => {
    onChange([
    ...phones,
    {
      id: Math.random().toString(36).substr(2, 9),
      countryCode: '+1',
      number: ''
    }]
    );
  };
  const removePhone = (id: string) => {
    if (phones.length <= 1) return; // Keep at least one
    onChange(phones.filter((p) => p.id !== id));
  };
  const updatePhone = (
  id: string,
  field: 'countryCode' | 'number',
  value: string) =>
  {
    onChange(
      phones.map((p) =>
      p.id === id ?
      {
        ...p,
        [field]: value
      } :
      p
      )
    );
  };
  return (
    <div className="space-y-4">
      <Label className={labelClassName ?? ''}>Phone</Label>

      {phones.map((phone, index) =>
      <div key={phone.id} className="flex items-center gap-4">
          <div className="w-32 flex-shrink-0 min-w-[6rem]">
            <Select
            value={phone.countryCode}
            onChange={(e) =>
            updatePhone(phone.id, 'countryCode', e.target.value)
            }
            aria-label="Country Code"
            className={selectClassName}>

              {COUNTRY_CODES.map((c) =>
            <option key={`${c.country}-${c.code}`} value={c.code}>
                  {c.flag}{'\u00A0\u00A0\u00A0'}{c.code}
                </option>
            )}
            </Select>
          </div>

          <div className="flex-1 min-w-[8rem]">
            <Input
            type="tel"
            placeholder="555-0123"
            value={phone.number}
            onChange={(e) => updatePhone(phone.id, 'number', e.target.value)}
            className={inputClassName} />

          </div>

          {phones.length > 1 &&
        <button
          type="button"
          onClick={() => removePhone(phone.id)}
          className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
          aria-label="Remove phone number">

              <X className="h-5 w-5" />
            </button>
        }
        </div>
      )}

      <div className="flex items-center gap-3 mt-4">
        <p className="text-xs text-gray-500 flex-1">
          Add your phone number to receive text updates from DADO!
        </p>
      </div>

      <button
        type="button"
        onClick={addPhone}
        className="text-xs font-medium text-[#8CA9C4] hover:text-[#6B8FA8] hover:underline flex items-center mt-5">

        <Plus className="h-3 w-3 mr-1" />
        Add another number
      </button>
    </div>);

}