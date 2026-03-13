import React, { useRef, useState } from 'react';
import { CalendarIcon } from 'lucide-react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Button } from './ui/Button';
import { PhoneNumberField, PhoneData } from './PhoneNumberField';
import { UploadPhotoModal } from './UploadPhotoModal';

export interface ProfileFormData {
  fullName: string;
  email: string;
  birthday: string;
  username: string;
  handle: string;
  phones: PhoneData[];
}

const DEFAULT_PROFILE: ProfileFormData = {
  fullName: 'Alex Jordan',
  email: 'alex@email.com',
  birthday: '07/14/2003',
  username: '@alexjordan',
  handle: '@ajesq',
  phones: [{ id: '1', countryCode: '+1', number: '(608) 555-0142' }]
};

export function ProfileForm({
  initialData,
  onSave
}: {
  initialData?: Partial<ProfileFormData>;
  onSave?: (data: ProfileFormData) => void;
}) {
  const merged = { ...DEFAULT_PROFILE, ...initialData };
  const [formData, setFormData] = useState({
    fullName: merged.fullName,
    email: merged.email,
    birthday: merged.birthday,
    username: merged.username,
    handle: merged.handle
  });
  const [phones, setPhones] = useState<PhoneData[]>(
    merged.phones?.length ? merged.phones : DEFAULT_PROFILE.phones
  );
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const birthdayInputRef = useRef<HTMLDivElement>(null);

  const handleSelectPhoto = (file: File) => {
    const url = URL.createObjectURL(file);
    setAvatarUrl(url);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
    const toDateInputValue = (raw: string) => {
    const parts = raw.split('/');
    if (parts.length !== 3) return '';
    const [m, d, y] = parts;
    const year = y.length === 2 ? (parseInt(y, 10) < 50 ? `20${y}` : `19${y}`) : y;
    const month = m.padStart(2, '0');
    const day = d.padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const fromDateInputValue = (val: string) => {
    if (!val) return '';
    const [y, m, d] = val.split('-');
    return `${m}/${d}/${y}`;
  };
  const initials = formData.fullName.
  split(' ').
  map((n) => n[0]).
  join('').
  slice(0, 2).
  toUpperCase();
  const handleSave = () => {
    onSave?.({
      fullName: formData.fullName,
      email: formData.email,
      birthday: formData.birthday,
      username: formData.username,
      handle: formData.handle,
      phones
    });
  };
  return (
    <div className="mt-2">
      <div className="min-h-[400px]">
        <h2 className="page-title mb-14 sm:mb-16">
          Edit Profile
        </h2>

        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-6 mb-8 sm:mb-10">
          <div className="flex items-center" style={{ gap: '10px' }}>
            <div
              className="h-[75px] w-[75px] rounded-full bg-[#8CA9C4] flex items-center justify-center text-white text-xl font-medium tracking-wide flex-shrink-0 overflow-hidden">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{initials}</span>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-[#1C1C28] font-medium text-base sm:text-lg truncate">
                {formData.fullName || 'Your Name'}
              </h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="text-[#8CA9C4] text-xs sm:text-sm hover:text-[#6B8FA8] transition-colors">
                +Upload a profile photo
              </button>
            </div>
          </div>
        </div>

        {/* Basic Info Header */}
        <div className="mt-24 mb-6">
          <h3 className="text-xs font-normal uppercase tracking-[0.15em] text-[#1C1C28] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Basic Information
          </h3>
          <div className="h-px bg-[#D8CEC1]" />
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Full Name */}
          <div>
            <Label required className="text-[#A89582]">Full Name</Label>
            <Input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Alex Jordan"
              className="rounded-none h-[48px] py-3 border-[0.5px]" />
          </div>

          {/* Email */}
          <div>
            <Label required className="text-[#A89582]">Email</Label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@email.com"
              className="rounded-none h-[48px] py-3 border-[0.5px]" />

          </div>

          {/* Phone Section */}
          <div>
            <PhoneNumberField
              phones={phones}
              onChange={setPhones}
              inputClassName="rounded-none h-[48px] py-3 border-[0.5px]"
              selectClassName="rounded-none h-[48px] border-[0.5px] text-center"
              labelClassName="text-[#A89582]" />
          </div>

          {/* Birthday */}
          <div>
            <Label required className="text-[#A89582]">Birthday</Label>
            <div ref={birthdayInputRef} className="relative">
              <Input
                type="date"
                value={toDateInputValue(formData.birthday)}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    birthday: fromDateInputValue(e.target.value)
                  })
                }
                max={new Date().toISOString().split('T')[0]}
                className="rounded-none h-[48px] py-3 pr-12 border-[0.5px] [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer" />
              <button
                type="button"
                onClick={() => {
                  const input = birthdayInputRef.current?.querySelector('input');
                  if (input && 'showPicker' in input) (input as HTMLInputElement).showPicker();
                  else input?.click();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0 border-0 bg-transparent cursor-pointer"
                aria-label="Open calendar">
                <CalendarIcon className="h-5 w-5 text-[#8CA9C4]" strokeWidth={1.5} />
              </button>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              You must be 13 years old or older to create an account.
            </p>
          </div>

          {/* Username */}
          <div>
            <Label className="text-[#A89582]">Username</Label>
            <Input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="@alexjordan"
              className="rounded-none h-[48px] py-3 border-[0.5px]" />
          </div>

          {/* Handle */}
          <div>
            <Label className="text-[#A89582]">Handle</Label>
            <Input
              name="handle"
              value={formData.handle}
              onChange={handleChange}
              placeholder="@ajesq"
              className="rounded-none h-[48px] py-3 border-[0.5px]" />
          </div>
        </div>

        <UploadPhotoModal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          onSelectFile={handleSelectPhoto} />

        {/* Submit Button */}
        <div className="mt-16">
          <Button className="flex items-center gap-2 px-[32px] py-[8px]" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </div>);

}