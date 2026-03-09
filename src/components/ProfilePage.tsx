import React, { useState } from 'react';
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
  return (
    <div className="min-h-screen md:h-screen bg-[#FAF8F5] flex flex-col md:overflow-hidden">
      <Navbar />

      {/* Body: sidebar + content */}
      <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden">
        {/* Mobile nav strip — inline, not absolute */}
        <div className="md:hidden border-b border-[#D8CEC1] bg-[#FAF8F5] sticky top-0 z-20">
          <Sidebar
            activeItem={activeSidebarItem}
            onItemClick={handleSidebarClick} />

        </div>

        {/* Desktop sidebar: scrollable, flush to navbar */}
        <div className="hidden md:flex flex-col flex-shrink-0 overflow-y-auto border-r border-[#D8CEC1]">
          <Sidebar
            activeItem={activeSidebarItem}
            onItemClick={handleSidebarClick} />

        </div>

        {/* Main content: scrollable */}
        <main
          className={
            activeSidebarItem === 'Dado Intelligence'
              ? 'flex-1 md:overflow-y-auto min-w-0 overflow-x-hidden p-0'
              : 'flex-1 md:overflow-y-auto bg-white px-4 py-6 sm:px-6 sm:py-8 lg:px-11 lg:py-[45px] min-w-0 overflow-x-hidden'
          }
        >
          {activeSidebarItem === 'Dado Intelligence' ? (
            <div className="min-h-screen w-full bg-[#E9EEF4] flex items-center justify-center py-16">
              <div className="text-center max-w-lg mx-auto px-8">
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
            <div className="p-0">
                {/* Page header */}
                <div className="mb-6">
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
                <div className="flex gap-5 sm:gap-10 border-b border-[#D8CEC1] mb-0 overflow-x-auto scrollbar-hide pt-4">
                  {profileTabs.map((tab) =>
                <button
                  key={tab.id}
                  onClick={() => setActiveProfileTab(tab.id)}
                  className={`profile-tab relative px-5 sm:px-10 py-5 font-normal transition-colors whitespace-nowrap ${activeProfileTab === tab.id ? 'text-[#8CA9C4] border-b-2 border-[#8CA9C4] -mb-px' : 'text-[#A89582] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}>

                      {tab.label}
                    </button>
                )}
                </div>

                {/* Tab Content */}
                <div className="pt-0">
                  {activeProfileTab === 'profile' &&
                <div className="mt-5 sm:mt-7 p-4 sm:p-6 lg:p-8">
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
                          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-10 sm:mb-16">
                            <div
                        className="h-20 w-20 sm:h-[96px] sm:w-[96px] rounded-full bg-[#8CA9C4] flex items-center justify-center text-white text-xl sm:text-2xl font-medium tracking-wide flex-shrink-0 shadow-sm -mt-0 sm:-mt-2"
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
                              <div className="flex items-center gap-3">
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
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                            <div className="py-5 border-t border-[#D8CEC1]/50">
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
                            <div className="py-5 border-t border-[#D8CEC1]/50">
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
                            <div className="py-5 border-t border-[#D8CEC1]/50">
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
                            <div className="py-5 border-t border-[#D8CEC1]/50">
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
                  {activeProfileTab === 'account' &&
                <div className="mt-5 sm:mt-7 p-4 sm:p-6 lg:p-8">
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
                  {activeProfileTab === 'address' &&
                <div className="mt-5 sm:mt-7 p-4 sm:p-6 lg:p-8">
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
                  {activeProfileTab === 'payment' &&
                <div className="mt-5 sm:mt-7 p-4 sm:p-6 lg:p-8">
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
                  {activeProfileTab === 'transactions' &&
                <div className="mt-5 sm:mt-7 p-4 sm:p-6 lg:p-8">
                <TransactionHistoryTab />
                </div>
                }
                </div>
              </div>
            }

            {activeSidebarItem === 'Privacy & Data' &&
            <div className="">
                <PrivacySettingsTab />
              </div>
            }
            {activeSidebarItem === 'Preferences' &&
            <div className="">
                <PreferencesTab />
              </div>
            }
            {activeSidebarItem === 'My Gifting' &&
            <div className="">
                <MyGiftingTab onNavigateToDashboard={() => setActiveSidebarItem('My Gifting')} />
              </div>
            }
            {activeSidebarItem === 'Connections' &&
            <div className="">
                <ConnectionsTab />
              </div>
            }
            {activeSidebarItem === 'Saved' &&
            <div className="">
                <FavoritesTab />
              </div>
            }
            {activeSidebarItem === 'Events' && (
              <div className="">
                <CalendarTab />
              </div>
            )}
          </div>
          )}
        </main>
      </div>
    </div>);

}