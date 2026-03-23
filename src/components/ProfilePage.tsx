import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPinIcon,
  MailIcon,
  PhoneIcon,
  CreditCardIcon,
  PencilIcon,
  InfoIcon,
  BadgeCheck,
  ClockIcon,
  AlertCircleIcon,
  ShieldCheck,
  ChevronLeftIcon,
} from 'lucide-react';
import { Navbar } from './Navbar';
import { Sidebar, SidebarItem } from './Sidebar';
import { ProfileForm, ProfileFormData } from './ProfileForm';
import { AddressBookTab, AddressData } from './AddressBookTab';
import { PaymentDetailsTab } from './PaymentDetailsTab';
import { PrivacySettingsTab } from './PrivacySettingsTab';
import { PreferencesTab } from './PreferencesTab';
import { FavoritesTab } from './FavoritesTab';
import { MyGiftingTab } from './MyGiftingTab';
import { ConnectionsTab } from './ConnectionsTab';
import { TransactionHistoryTab } from './TransactionHistoryTab';
import { CalendarTab } from './CalendarTab';
import { Label } from './ui/Label';
const INITIAL_ADDRESS: AddressData = {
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
type ProfileTab = 'profile' | 'account' | 'address' | 'payment' | 'transactions';
export function ProfilePage() {
  const [activeSidebarItem, setActiveSidebarItem] = useState<SidebarItem>('Me');
  const [activeProfileTab, setActiveProfileTab] =
  useState<ProfileTab>('profile');
  const [openAddAddressModal, setOpenAddAddressModal] = useState(false);
  const [returnToAddCardAfterAddress, setReturnToAddCardAfterAddress] = useState(false);
  const [returnToEditCardId, setReturnToEditCardId] = useState<string | null>(null);
  const [openAddCardModal, setOpenAddCardModal] = useState(false);
  const [openEditCardId, setOpenEditCardId] = useState<string | null>(null);
  const [newlyAddedBillingAddressId, setNewlyAddedBillingAddressId] = useState<string | null>(null);
  const [accountDetails, setAccountDetails] = useState({
    legalName: 'Alex Martin Jordan',
    birthdate: 'March 18, 1970'
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState<ProfileFormData>({
    fullName: 'Alex Jordan',
    email: 'alex@email.com',
    birthday: '07/14/2003',
    username: '@alexjordan',
    handle: '@ajesq',
    phones: [{ id: '1', countryCode: '+1', number: '(608) 555-0142' }]
  });
  // Shared address state for AddressBookTab and PaymentDetailsTab
  const [sharedAddresses, setSharedAddresses] = useState<AddressData[]>([
  INITIAL_ADDRESS]
  );
  // Map addresses to billing dropdown format
  const billingAddresses = sharedAddresses.map((a) => ({
    id: a.id,
    label: a.label,
    street: a.street,
    apartment: a.apartment,
    city: a.city,
    state: a.state,
    zip: a.zip,
    country: a.country,
    isDefault: a.isDefaultBilling
  }));
  const handleBillingAddressesChange = (newAddrs: typeof billingAddresses) => {
    // When a new address is added from PaymentDetailsTab, add it to shared addresses
    const existingIds = new Set(sharedAddresses.map((a) => a.id));
    const newOnes = newAddrs.filter((a) => !existingIds.has(a.id));
    if (newOnes.length > 0) {
      const mapped: AddressData[] = newOnes.map((a) => ({
        ...a,
        addressLabel: '',
        addressLine3: '',
        isDefault: false,
        isDefaultBilling: a.isDefault
      }));
      setSharedAddresses([...sharedAddresses, ...mapped]);
    }
  };
  const profileTabs: {
    id: ProfileTab;
    label: string;
  }[] = [
  {
    id: 'profile',
    label: 'Profile'
  },
  {
    id: 'account',
    label: 'Account Details'
  },
  {
    id: 'address',
    label: 'Address Book'
  },
  {
    id: 'payment',
    label: 'Payment Methods'
  },
  {
    id: 'transactions',
    label: 'Transaction History'
  }];

  const handleSidebarClick = (item: SidebarItem) => {
    setActiveSidebarItem(item);
  };

  const profileInitials = profileData.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AJ';

  const handleMobileEditProfile = () => {
    setActiveSidebarItem('Me');
    setActiveProfileTab('profile');
    setIsEditingProfile(true);
  };

  const [mobileCountryFlag, setMobileCountryFlag] = useState('🇺🇸');
  const [mobileLanguageLabel, setMobileLanguageLabel] = useState('EN');
  const [mobileAccountSection, setMobileAccountSection] = useState<ProfileTab | null>(null);
  const [mobileGiftingSection, setMobileGiftingSection] = useState<'One big wish' | 'Group gifting' | null>(null);
  const [mobileConnectionsPageOpen, setMobileConnectionsPageOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 768px)');
    const handler = () => setIsDesktop(m.matches);
    handler();
    m.addEventListener('change', handler);
    return () => m.removeEventListener('change', handler);
  }, []);
  useEffect(() => {
    if (isDesktop) {
      setMobileConnectionsPageOpen(false);
      setMobileSavedPageOpen(false);
      setMobileEventsPageOpen(false);
    }
  }, [isDesktop]);
  const [mobileSavedPageOpen, setMobileSavedPageOpen] = useState(false);
  const [mobileEventsPageOpen, setMobileEventsPageOpen] = useState(false);
  const [mobileSettingsSection, setMobileSettingsSection] = useState<'Privacy & Data' | 'Preferences' | null>(null);

  return (
    <div className="min-h-screen md:h-screen bg-[#FAF8F5] flex flex-col md:overflow-hidden min-w-0 overflow-x-hidden">
      <Navbar />

      {/* Body: sidebar + content */}
      <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden min-w-0 overflow-x-hidden">
        {/* Mobile/tablet: sidebar menu (hidden when an account, gifting, connections, saved, events, or settings section is open as its own page) */}
        {!mobileAccountSection &&
          !mobileGiftingSection &&
          !mobileConnectionsPageOpen &&
          !mobileSavedPageOpen &&
          !mobileEventsPageOpen &&
          !mobileSettingsSection && (
          <div className="md:hidden border-b border-[#D8CEC1] bg-[#FAF8F5] sticky top-0 z-20">
            <Sidebar
              activeItem={activeSidebarItem}
              onItemClick={handleSidebarClick}
              activeProfileTab={activeProfileTab}
              onProfileTabClick={setActiveProfileTab}
              profileTabs={profileTabs}
              displayName={profileData.fullName}
              displayInitials={profileInitials}
              countryFlag={mobileCountryFlag}
              languageLabel={mobileLanguageLabel}
              onEditProfileClick={handleMobileEditProfile}
              onDisplayNameChange={(name) => setProfileData((prev) => ({ ...prev, fullName: name }))}
              onCountryChange={(flag) => setMobileCountryFlag(flag)}
              onLanguageChange={(code) => setMobileLanguageLabel(code)}
              onProfileSectionClick={(tab) => setMobileAccountSection(tab)}
              onGiftingSectionClick={(item) => setMobileGiftingSection(item)}
              onConnectionsSectionClick={() => setMobileConnectionsPageOpen(true)}
              onSavedSectionClick={() => setMobileSavedPageOpen(true)}
              onEventsSectionClick={() => setMobileEventsPageOpen(true)}
              onSettingsSectionClick={(item) => setMobileSettingsSection(item)}
            />
          </div>
        )}

        {/* Desktop sidebar: scrollable, flush to navbar */}
        <div className="hidden md:flex flex-col flex-shrink-0 overflow-y-auto border-r border-[#D8CEC1]">
          <Sidebar
            activeItem={activeSidebarItem}
            onItemClick={handleSidebarClick} />

        </div>

        {/* Main content: scrollable — hidden on mobile/tablet when menu is showing (no section open) so only accordion is visible */}
        <main
          className={
            (!mobileAccountSection &&
              !mobileGiftingSection &&
              !mobileConnectionsPageOpen &&
              !mobileSavedPageOpen &&
              !mobileEventsPageOpen &&
              !mobileSettingsSection
              ? 'hidden md:flex '
              : '') +
            (activeSidebarItem === 'Dado Intelligence'
              ? 'flex-1 md:overflow-y-auto min-w-0 overflow-x-hidden p-0'
              : 'flex-1 md:overflow-y-auto bg-white px-4 py-2 sm:px-5 sm:py-3 md:px-6 md:py-8 lg:px-11 lg:py-[45px] min-w-0 overflow-x-hidden') +
            ((mobileAccountSection ||
              mobileGiftingSection ||
              mobileConnectionsPageOpen ||
              mobileSavedPageOpen ||
              mobileEventsPageOpen ||
              mobileSettingsSection)
              ? ' !pt-0 md:pt-8'
              : '')
          }
        >
          {/* Mobile/tablet: back button when showing an account, gifting, connections, saved, events, or settings section as its own page */}
          {(mobileAccountSection ||
            mobileGiftingSection ||
            mobileConnectionsPageOpen ||
            mobileSavedPageOpen ||
            mobileEventsPageOpen ||
            mobileSettingsSection) && (
            <div className="md:hidden flex items-center gap-3 sm:gap-[30px] px-4 sm:px-5 py-[20px] -mx-4 sm:-mx-5 border-b border-[#D8CEC1] bg-[#FAF8F5] mb-6 min-w-0 box-border">
              <button
                type="button"
                onClick={() => {
                  if (mobileAccountSection) setMobileAccountSection(null);
                  if (mobileGiftingSection) setMobileGiftingSection(null);
                  if (mobileConnectionsPageOpen) setMobileConnectionsPageOpen(false);
                  if (mobileSavedPageOpen) setMobileSavedPageOpen(false);
                  if (mobileEventsPageOpen) setMobileEventsPageOpen(false);
                  if (mobileSettingsSection) setMobileSettingsSection(null);
                }}
                className="flex items-center gap-1 text-[#8CA9C4] hover:text-[#6B8FA8] font-sans text-sm font-medium flex-shrink-0"
                aria-label="Back to menu"
              >
                <ChevronLeftIcon className="h-5 w-5" strokeWidth={1.5} />
                Back
              </button>
              <span className="text-[#1C1C28] font-sans text-sm font-medium truncate min-w-0">
                {mobileAccountSection
                  ? profileTabs.find((t) => t.id === mobileAccountSection)?.label ?? mobileAccountSection
                  : mobileGiftingSection === 'One big wish'
                    ? 'One Big Wish'
                    : mobileGiftingSection === 'Group gifting'
                      ? 'Group Gifting'
                      : mobileConnectionsPageOpen
                        ? 'Connections'
                        : mobileSavedPageOpen
                          ? 'Saved'
                          : mobileEventsPageOpen
                            ? 'Events'
                            : mobileSettingsSection === 'Privacy & Data'
                              ? 'Privacy and Data'
                              : mobileSettingsSection ?? ''}
              </span>
            </div>
          )}
          {activeSidebarItem === 'Dado Intelligence' ? (
            <div className="min-h-screen w-full bg-[#E9EEF4] flex items-center justify-center px-6">
              <div className="text-center max-w-lg mx-auto px-8 -mt-16">
                <h2
                  className="text-3xl md:text-4xl font-normal italic text-[#1C1C28] mb-6"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Coming Soon
                </h2>
                <p className="text-base text-[#6B7280] leading-relaxed max-w-md mx-auto">
                  DADO Intelligence will bring you personalized gift insights, trend analysis, and smart recommendations powered by your gifting history.
                </p>
              </div>
            </div>
          ) : (
          <div className="max-w-4xl w-full">
            {activeSidebarItem === 'Me' &&
            <div className="px-6 py-4 sm:py-6">
                {/* Page header — hidden when mobile account section page is open */}
                {!mobileAccountSection && (
                  <>
                    <div className="mb-8 sm:mb-10">
                      <h2
                        style={{
                          fontFamily: "'Cormorant Garamond', serif"
                        }}
                        className="text-lg sm:text-xl font-normal text-[#1C1C28]">
                        Account
                      </h2>
                      <p
                        style={{
                          fontFamily: "'Karla', sans-serif"
                        }}
                        className="text-sm text-[#8A8A8A] mt-1 font-normal">
                        View your account details, address, payment details, and transactions
                      </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-6 sm:gap-12 border-b border-[#D8CEC1] mb-0 overflow-x-auto scrollbar-hide pt-5">
                      {profileTabs.map((tab) =>
                        <button
                          key={tab.id}
                          onClick={() => setActiveProfileTab(tab.id)}
                          className={`profile-tab relative px-6 sm:px-12 py-5 font-normal transition-colors whitespace-nowrap ${activeProfileTab === tab.id ? 'text-[#8CA9C4] border-b-2 border-[#8CA9C4] -mb-px' : 'text-[#A89582] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}
                        >
                          {tab.label}
                        </button>
                      )}
                    </div>
                  </>
                )}

                {/* Tab Content */}
                <div className={mobileAccountSection ? 'pt-0' : 'pt-6 sm:pt-8'}>
                  {(activeProfileTab === 'profile' || mobileAccountSection === 'profile') &&
                <div className="mt-6 sm:mt-8 p-5 sm:p-7 lg:p-10">
                      {isEditingProfile ?
                  <div className="-mt-4">
                    <ProfileForm
                      initialData={profileData}
                      onSave={(data) => {
                        setProfileData(data);
                        setIsEditingProfile(false);
                      }} />
                  </div> :


                  <>
                          {/* Profile Card */}
                          <div className="flex flex-row items-start justify-start gap-14 sm:gap-16 mb-10 sm:mb-20">
                            <div
                              className="h-40 w-40 sm:h-[96px] sm:w-[96px] rounded-full bg-[#8CA9C4] flex items-center justify-center text-white text-lg sm:text-xl font-medium tracking-wide flex-shrink-0 shadow-sm mt-0 sm:-mt-2 leading-none"
                              style={{
                                fontFamily: "'Cormorant Garamond', serif"
                              }}>

                              {profileData.fullName
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase() || 'AJ'}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-4">
                                <h3
                            style={{
                              fontFamily: "'Cormorant Garamond', serif"
                            }}
                            className="text-xl sm:text-2xl text-[#1C1C28] font-medium whitespace-nowrap">

                                  {profileData.fullName}
                                </h3>
                                <button
                            onClick={() => setIsEditingProfile(true)}
                            className="p-1 text-[#8CA9C4] hover:text-[#8CA9C4] transition-colors flex-shrink-0"
                            aria-label="Edit profile">

                                  <PencilIcon className="h-5 w-5" />
                                </button>
                              </div>
                              <div className="flex items-center gap-2 mt-1 text-xs text-[#8A8A8A] flex-wrap">
                                <span className="text-[#5A5A5A] font-medium">
                                  {profileData.username}
                                </span>
                                <span className="text-[#A89582]">·</span>
                                <span>{profileData.handle}</span>
                              </div>
                              <p className="text-xs text-[#A89582] mt-1 tracking-wide">
                                Member since 2026
                              </p>
                              <div className="flex flex-wrap items-center gap-2 mt-4">
                                <div className="relative group">
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8CA9C4] bg-[#8CA9C4]/20 px-2.5 py-1 rounded cursor-default">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    Verified
                                  </span>
                                  <div className="absolute left-0 bottom-full mb-2 w-56 bg-[#212936] text-white text-xs rounded px-4 py-3 shadow-lg z-50 hidden group-hover:block leading-relaxed">
                                    <p>Email Confirmed</p>
                                    <p>Phone Confirmed</p>
                                    <p>Government ID Verified</p>
                                    <div className="absolute left-4 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#212936]" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Defaults Synopsis */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                            <div className="py-6 border-t border-[#D8CEC1]/50">
                              <div className="flex items-start gap-5">
                                <MapPinIcon
                                  className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                                  strokeWidth={1.5} />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                                    Primary Address
                                  </p>
                                  <div className="mt-3">
                                    <p className="text-sm text-[#1C1C28] leading-relaxed">
                                      {(sharedAddresses.find((a) => a.isDefault) ?? sharedAddresses[0])?.street ?? '—'}
                                    </p>
                                    <p className="text-sm text-[#5A5A5A]">
                                      {(() => {
                                        const addr = sharedAddresses.find((a) => a.isDefault) ?? sharedAddresses[0];
                                        return addr ? `${addr.city}, ${addr.state} ${addr.zip}` : '—';
                                      })()}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="py-6 border-t border-[#D8CEC1]/50">
                              <div className="flex items-start gap-5">
                                <PhoneIcon
                                  className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                                  strokeWidth={1.5} />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                                    Phone
                                  </p>
                                  <div className="mt-3">
                                    <p className="text-sm text-[#1C1C28]">
                                      {profileData.phones?.[0]
                                        ? `${profileData.phones[0].countryCode} ${profileData.phones[0].number}`
                                        : '—'}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="py-6 border-t border-[#D8CEC1]/50">
                              <div className="flex items-start gap-5">
                                <CreditCardIcon
                                  className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                                  strokeWidth={1.5} />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                                    Preferred Payment
                                  </p>
                                  <div className="mt-3">
                                    <p className="text-sm text-[#1C1C28]">
                                      Visa •••• 4242
                                    </p>
                                    <p className="text-sm text-[#5A5A5A]">
                                      Exp. 12/25
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="py-6 border-t border-[#D8CEC1]/50">
                              <div className="flex items-start gap-5">
                                <MailIcon
                                  className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                                  strokeWidth={1.5} />
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                                    Email
                                  </p>
                                  <div className="mt-3">
                                    <p className="text-sm text-[#1C1C28]">
                                      {profileData.email}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                  }
                    </div>
                }

                  {/* Account Details Tab — verified identity info */}
                  {(activeProfileTab === 'account' || mobileAccountSection === 'account') &&
                <div className="mt-6 sm:mt-8 p-5 sm:p-7 lg:p-10">
                      {/* Legal Name */}
                      <div className="mb-20 w-full">
                        <div className="flex items-center gap-6 mb-1.5 w-full h-5">
                          <Label className="h-5 flex items-center font-normal normal-case text-[#A89582] text-sm tracking-[1px] mb-0">Legal Name</Label>
                          <div className="h-5 flex items-center justify-center flex-shrink-0 -translate-y-[2px]">
                            <BadgeCheck className="h-5 w-5 text-[#8CA9C4]" strokeWidth={1.5} />
                          </div>
                        </div>
                        <p className="text-sm text-[#1C1C28] font-normal">{accountDetails.legalName}</p>
                      </div>

                      {/* Birthdate */}
                      <div className="mb-8 w-full">
                        <div className="flex items-center gap-6 mb-1.5 w-full h-5">
                          <Label className="h-5 flex items-center font-normal normal-case text-[#A89582] text-sm tracking-[1px] mb-0">Birthdate</Label>
                          <div className="h-5 flex items-center justify-center flex-shrink-0 -translate-y-[2px]">
                            <BadgeCheck className="h-5 w-5 text-[#8CA9C4]" strokeWidth={1.5} />
                          </div>
                        </div>
                        <p className="text-sm text-[#1C1C28] font-normal">{accountDetails.birthdate}</p>
                      </div>

                      {/* Informational text */}
                      <p className="text-sm text-[#8A8A8A] mb-6 max-w-xl">
                        Your legal name and birthdate cannot be edited after identity verification. Please request an update to change your credentials.
                      </p>

                      {/* Request Update Button */}
                      <button
                        className="flex items-center justify-center h-[40px] bg-[#212529] hover:bg-[#2d3238] text-white text-[14px] font-sans font-normal uppercase tracking-[2px] rounded-none px-[32px] py-[8px] transition-colors"
                        style={{
                          fontFamily: "'Karla', sans-serif"
                        }}>
                        REQUEST UPDATE
                      </button>
                    </div>
                }

                  {/* Address Book Tab */}
                  {(activeProfileTab === 'address' || mobileAccountSection === 'address') &&
                <div className="mt-6 sm:mt-8 p-5 sm:p-7 lg:p-10">
                <AddressBookTab
                  addresses={sharedAddresses}
                  onAddressesChange={setSharedAddresses}
                  openAddAddressModal={openAddAddressModal}
                  onCloseAddAddressModal={() => setOpenAddAddressModal(false)}
                  onAddressSaved={(addr) => {
                    if (returnToAddCardAfterAddress) {
                      setReturnToAddCardAfterAddress(false);
                      setActiveProfileTab('payment');
                      setNewlyAddedBillingAddressId(addr.id);
                      setOpenAddCardModal(true);
                    } else if (returnToEditCardId) {
                      setReturnToEditCardId(null);
                      setActiveProfileTab('payment');
                      setNewlyAddedBillingAddressId(addr.id);
                      setOpenEditCardId(returnToEditCardId);
                    }
                  }} />
                </div>
                }

                  {/* Payment Details Tab */}
                  {(activeProfileTab === 'payment' || mobileAccountSection === 'payment') &&
                <div className="mt-6 sm:mt-8 p-5 sm:p-7 lg:p-10">
                <PaymentDetailsTab
                  sharedAddresses={billingAddresses}
                  onSharedAddressesChange={handleBillingAddressesChange}
                  onNavigateToAddAddress={(fromAddNewCard, editingCardId) => {
                    if (fromAddNewCard) setReturnToAddCardAfterAddress(true);
                    else if (editingCardId != null) setReturnToEditCardId(editingCardId);
                    setActiveProfileTab('address');
                    setOpenAddAddressModal(true);
                  }}
                  openAddCardModal={openAddCardModal}
                  onCloseAddCardModal={() => {
                    setOpenAddCardModal(false);
                    setNewlyAddedBillingAddressId(null);
                  }}
                  openEditCardId={openEditCardId}
                  onCloseEditCardModal={() => {
                    setOpenEditCardId(null);
                    setNewlyAddedBillingAddressId(null);
                  }}
                  newlyAddedBillingAddressId={newlyAddedBillingAddressId} />
                </div>
                }

                  {/* Transaction History Tab */}
                  {(activeProfileTab === 'transactions' || mobileAccountSection === 'transactions') &&
                <div className="mt-6 sm:mt-8 p-5 sm:p-7 lg:p-10">
                <TransactionHistoryTab />
                </div>
                }
                </div>
              </div>
            }

            {/* Mobile/tablet only: standalone settings pages */}
            {mobileSettingsSection === 'Privacy & Data' && (
              <div className="md:hidden px-6 sm:px-8 py-2">
                <PrivacySettingsTab />
              </div>
            )}
            {mobileSettingsSection === 'Preferences' && (
              <div className="md:hidden px-6 sm:px-8 py-2">
                <PreferencesTab />
              </div>
            )}

            {!mobileSettingsSection && activeSidebarItem === 'Privacy & Data' && (
              <div className="px-6 py-4 sm:py-6">
                <PrivacySettingsTab />
              </div>
            )}
            {!mobileSettingsSection && activeSidebarItem === 'Preferences' && (
              <div className="px-6 py-4 sm:py-6">
                <PreferencesTab />
              </div>
            )}
            {activeSidebarItem === 'My Gifting' && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    My Gifting
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    Your gifting dashboard and lists
                  </p>
                </div>
                <MyGiftingTab onNavigateToDashboard={() => setActiveSidebarItem('My Gifting')} />
              </div>
            )}
            {/* Mobile/tablet only: standalone One Big Wish or Group Gifting page (no tabs) */}
            {mobileGiftingSection && (
              <div className="md:hidden px-4 py-5 sm:py-6 sm:px-6 max-w-2xl mx-auto">
                {mobileGiftingSection === 'One big wish' && (
                  <MyGiftingTab
                    onNavigateToDashboard={() => setMobileGiftingSection(null)}
                    hideTopTabs
                    forceTab="wishes"
                  />
                )}
                {mobileGiftingSection === 'Group gifting' && (
                  <MyGiftingTab
                    onNavigateToDashboard={() => setMobileGiftingSection(null)}
                    hideTopTabs
                    forceTab="group-gifts"
                  />
                )}
              </div>
            )}
            {/* Desktop (and mobile when not in standalone gifting view): One big wish / Group gifting with tabs */}
            {!mobileGiftingSection && activeSidebarItem === 'One big wish' && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    One Big Wish
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    Create and share one standout wish for your celebrations
                  </p>
                </div>
                <MyGiftingTab onNavigateToDashboard={() => setActiveSidebarItem('My Gifting')} />
              </div>
            )}
            {!mobileGiftingSection && activeSidebarItem === 'Group gifting' && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    Group Gifting
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    Collaborate with others to give the perfect gift together
                  </p>
                </div>
                <MyGiftingTab onNavigateToDashboard={() => setActiveSidebarItem('My Gifting')} />
              </div>
            )}
            {/* Mobile/tablet only: standalone Connections page */}
            {mobileConnectionsPageOpen && (
              <div className="md:hidden">
                <ConnectionsTab />
              </div>
            )}
            {/* Desktop (and mobile when not in standalone connections view): Connections with header */}
            {activeSidebarItem === 'Connections' && (!mobileConnectionsPageOpen || isDesktop) && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    Connections
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    People you're connected with
                  </p>
                </div>
                <ConnectionsTab />
              </div>
            )}

            {/* Mobile/tablet only: standalone Saved page */}
            {mobileSavedPageOpen && (
              <div className="md:hidden px-4 py-2">
                <FavoritesTab />
              </div>
            )}

            {/* Mobile/tablet only: standalone Events page */}
            {mobileEventsPageOpen && (
              <div className="md:hidden px-4 py-2">
                <CalendarTab />
              </div>
            )}
            {!mobileSavedPageOpen && activeSidebarItem === 'Saved' && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    Saved
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    Items and lists you've saved
                  </p>
                </div>
                <FavoritesTab />
              </div>
            )}
            {!mobileEventsPageOpen && activeSidebarItem === 'Events' && (
              <div className="px-6 py-4 sm:py-6">
                <div className="mb-8 sm:mb-10">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg sm:text-xl font-normal text-[#1C1C28]"
                  >
                    Events
                  </h2>
                  <p
                    style={{ fontFamily: "'Karla', sans-serif" }}
                    className="text-sm text-[#8A8A8A] mt-1 font-normal"
                  >
                    Your events and gift occasions
                  </p>
                </div>
                <CalendarTab />
              </div>
            )}
          </div>
          )}
        </main>
      </div>
    </div>);

}