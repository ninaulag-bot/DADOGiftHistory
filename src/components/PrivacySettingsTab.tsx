import React, { useState, useRef, useEffect } from 'react';
import {
  Eye,
  Heart,
  Shield,
  ShieldOff,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
const PROFILE_VISIBILITY_OPTIONS = [
  { value: 'only-me', label: 'Only Me' },
  { value: 'friends', label: 'Friends' },
  { value: 'everyone', label: 'Everyone' },
] as const;

const WISH_VISIBILITY_OPTIONS = [
  { value: 'only-me', label: 'Only Me' },
  { value: 'connections', label: 'Connections' },
  { value: 'everyone', label: 'Everyone' },
] as const;

const CONTRIBUTOR_LIST_DISPLAY_OPTIONS = [
  { value: 'private', label: 'Private' },
  { value: 'public', label: 'Public' },
] as const;

const FUNDING_PROGRESS_OPTIONS = [
  { value: 'hidden', label: 'Hidden' },
  { value: 'percentage', label: 'Percentage' },
  { value: 'full', label: 'Full' },
] as const;

function Toggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <label className="relative inline-flex h-6 w-[60px] flex-shrink-0 cursor-pointer rounded-full bg-[#D8D4D0] transition-colors duration-200 has-[:checked]:bg-[#8CA9C4] scale-90">
      <input
        type="checkbox"
        checked={enabled}
        onChange={() => onToggle()}
        className="sr-only peer"
        role="switch"
        aria-checked={enabled}
      />
      <span className="absolute top-1/2 left-0.5 h-5 w-5 -translate-y-1/2 rounded-full bg-white ring-1 ring-[#C8C8C8] transition-transform duration-200 ease-out pointer-events-none peer-checked:translate-x-[36px]" />
    </label>
  );
}

export function PrivacySettingsTab() {
  const [profileVisibilityOpen, setProfileVisibilityOpen] = useState(true);
  const [securityOpen, setSecurityOpen] = useState(true);
  const [oneBigWishOpen, setOneBigWishOpen] = useState(true);
  const [profileVisibility, setProfileVisibility] = useState<'only-me' | 'friends' | 'everyone'>('only-me');
  const [profileVisibilityMenuOpen, setProfileVisibilityMenuOpen] = useState(false);
  const profileVisibilityMenuRef = useRef<HTMLDivElement>(null);
  const [wishVisibility, setWishVisibility] = useState<'only-me' | 'connections' | 'everyone'>('only-me');
  const [wishVisibilityMenuOpen, setWishVisibilityMenuOpen] = useState(false);
  const wishVisibilityMenuRef = useRef<HTMLDivElement>(null);
  const [contributorListDisplay, setContributorListDisplay] = useState<'private' | 'public'>('private');
  const [contributorListDisplayMenuOpen, setContributorListDisplayMenuOpen] = useState(false);
  const contributorListDisplayMenuRef = useRef<HTMLDivElement>(null);
  const [fundingProgress, setFundingProgress] = useState<'hidden' | 'percentage' | 'full'>('hidden');
  const [fundingProgressMenuOpen, setFundingProgressMenuOpen] = useState(false);
  const fundingProgressMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileVisibilityMenuRef.current && !profileVisibilityMenuRef.current.contains(event.target as Node)) {
        setProfileVisibilityMenuOpen(false);
      }
    }
    if (profileVisibilityMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [profileVisibilityMenuOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wishVisibilityMenuRef.current && !wishVisibilityMenuRef.current.contains(event.target as Node)) {
        setWishVisibilityMenuOpen(false);
      }
    }
    if (wishVisibilityMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [wishVisibilityMenuOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (contributorListDisplayMenuRef.current && !contributorListDisplayMenuRef.current.contains(event.target as Node)) {
        setContributorListDisplayMenuOpen(false);
      }
    }
    if (contributorListDisplayMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [contributorListDisplayMenuOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fundingProgressMenuRef.current && !fundingProgressMenuRef.current.contains(event.target as Node)) {
        setFundingProgressMenuOpen(false);
      }
    }
    if (fundingProgressMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [fundingProgressMenuOpen]);

  const [searchVisibility, setSearchVisibility] = useState(false);
  const [wishlistVisibilityEnabled, setWishlistVisibilityEnabled] = useState(false);
  const [displayNameInContributors, setDisplayNameInContributors] = useState(false);
  const [wishAchievementSharing, setWishAchievementSharing] = useState(false);
  const [blockedUsersOpen, setBlockedUsersOpen] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState([
    { id: '1', name: 'Alex Morgan' },
    { id: '2', name: 'Jordan Lee' },
    { id: '3', name: 'Sam Taylor' },
  ]);
  const [unblockConfirmUser, setUnblockConfirmUser] = useState<{ id: string; name: string } | null>(null);
  const blockedCount = blockedUsers.length;

  return (
    <div className="mt-6 min-h-[300px] min-w-0 overflow-x-hidden">
      {/* Header — match Connections, Saved, My Gifting */}
      <div className="mb-6">
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
          }}
          className="text-lg sm:text-xl font-medium text-[#1C1C28]"
        >
          Privacy and Data
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Control your profile visibility, security, and privacy preferences
        </p>
      </div>

      <div className="divide-y divide-[#D8CEC1]/60">
        {/* Profile & Visibility - Expandable Section */}
        <div className="py-12">
          <button
            onClick={() => setProfileVisibilityOpen(!profileVisibilityOpen)}
            className="w-full flex justify-start items-start gap-6"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Eye className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-medium text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                Profile & Visibility
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Control how others discover and view your presence.
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${profileVisibilityOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {profileVisibilityOpen && (
            <div className="mt-8 ml-[3.5rem] sm:ml-[4rem] divide-y divide-[#D8CEC1]/40 overflow-hidden">
              <div className="pt-8 pb-12 first:pt-6 md:pb-8">
                <div className="flex flex-col gap-4 sm:gap-5 md:flex-row md:items-center md:gap-3">
                  <div className="min-w-0 flex-1 space-y-3 md:space-y-2">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Profile Visibility
                    </h4>
                    <p className="text-sm text-[#8A8A8A]">
                      Choose who can view your profile, including your name,
                      photo, and bio
                    </p>
                  </div>
                  <div className="w-full min-w-0 md:w-[220px] md:min-w-[220px] flex-shrink-0" ref={profileVisibilityMenuRef}>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setProfileVisibilityMenuOpen((open) => !open)}
                        className="flex h-[30px] min-h-[30px] w-full items-center justify-between rounded-none border border-[#D8CEC1] bg-white px-3 py-2 text-left text-sm text-[#1C1C28] focus-visible:outline-none"
                        aria-haspopup="listbox"
                        aria-expanded={profileVisibilityMenuOpen}
                        aria-label="Profile visibility"
                      >
                        <span>
                          {PROFILE_VISIBILITY_OPTIONS.find((o) => o.value === profileVisibility)?.label ?? 'Only Me'}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-[#8CA9C4] transition-transform ${profileVisibilityMenuOpen ? 'rotate-180' : ''}`}
                          strokeWidth={2}
                        />
                      </button>
                      {profileVisibilityMenuOpen && (
                        <ul
                          role="listbox"
                          className="absolute top-full left-0 z-20 mt-1 w-full min-w-[10rem] rounded-none border border-[#D8CEC1] bg-white py-1 shadow-md"
                        >
                          {PROFILE_VISIBILITY_OPTIONS.map((option) => (
                            <li key={option.value} role="option" aria-selected={profileVisibility === option.value}>
                              <button
                                type="button"
                                onClick={() => {
                                  setProfileVisibility(option.value);
                                  setProfileVisibilityMenuOpen(false);
                                }}
                                className={`block w-full px-3 py-2 text-left text-sm hover:bg-[#E8E4DE] ${profileVisibility === option.value ? 'bg-[#E8E4DE] font-medium text-[#1C1C28]' : 'text-[#1C1C28]'}`}
                              >
                                {option.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-10 md:py-8">
                <div className="flex flex-col gap-4 sm:gap-5 md:flex-row md:items-center md:gap-3">
                  <div className="min-w-0 flex-1 space-y-2.5 md:space-y-0.5">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Wishlist Visibility
                    </h4>
                    <p className="text-sm text-[#8A8A8A] md:mt-0.5">
                      Wishlists are private by default. Visibility is
                      intentional and set per list.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={wishlistVisibilityEnabled}
                      onToggle={() => setWishlistVisibilityEnabled((v) => !v)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Security */}
        <div className="py-12">
          <button
            onClick={() => setSecurityOpen(!securityOpen)}
            className="w-full flex justify-start items-start gap-6"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Shield className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-medium text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                Security
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Protect your account with enhanced security measures.
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${securityOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {securityOpen && (
            <div className="mt-8 ml-[3.5rem] sm:ml-[4rem]">
              <div className="pt-8 pb-12 first:pt-6 md:pb-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Search Visibility
                    </h4>
                  <p className="text-sm text-[#8A8A8A] mt-0.5">
                    Appear in DADO member search results
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Toggle
                    enabled={searchVisibility}
                    onToggle={() => setSearchVisibility(!searchVisibility)}
                  />
                </div>
              </div>
            </div>
          </div>
          )}
        </div>

        {/* One Big Wish - Expandable Section */}
        <div className="py-12">
          <button
            onClick={() => setOneBigWishOpen(!oneBigWishOpen)}
            className="w-full flex justify-start items-start gap-6"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Heart className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-medium text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                One Big Wish
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Privacy settings for your crowdfunded luxury dreams.
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${oneBigWishOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {oneBigWishOpen && (
            <div className="mt-8 ml-[3.5rem] sm:ml-[4rem] min-w-0 overflow-x-hidden divide-y divide-[#D8CEC1]/40">
              <div className="flex flex-col py-10 first:pt-8 md:py-8 md:first:pt-6">
                <div className="flex flex-col justify-start items-start gap-4 sm:flex-row sm:items-center sm:gap-4 md:gap-1">
                  <div className="min-w-0 flex-1 flex flex-col items-baseline gap-2.5 md:items-stretch md:gap-0.5">
                    <h4 className="text-sm font-normal text-[#1C1C28] shrink-0" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Wish Visibility
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0 md:mt-0.5">
                      Control who can see your Big Wish while it&apos;s being
                      funded
                    </p>
                  </div>
                  <div className="w-[180px] min-w-[180px] flex-shrink-0 sm:w-[220px] sm:min-w-[220px]" ref={wishVisibilityMenuRef}>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setWishVisibilityMenuOpen((open) => !open)}
                        className="flex h-[30px] min-h-[30px] w-full items-center justify-between rounded-none border border-[#D8CEC1] bg-white px-3 py-2 text-left text-sm text-[#1C1C28] focus-visible:outline-none"
                        aria-haspopup="listbox"
                        aria-expanded={wishVisibilityMenuOpen}
                        aria-label="Wish visibility"
                      >
                        <span>
                          {WISH_VISIBILITY_OPTIONS.find((o) => o.value === wishVisibility)?.label ?? 'Only Me'}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-[#8CA9C4] transition-transform ${wishVisibilityMenuOpen ? 'rotate-180' : ''}`}
                          strokeWidth={2}
                        />
                      </button>
                      {wishVisibilityMenuOpen && (
                        <ul
                          role="listbox"
                          className="absolute top-full left-0 z-20 mt-1 w-full min-w-[10rem] rounded-none border border-[#D8CEC1] bg-white py-1 shadow-md"
                        >
                          {WISH_VISIBILITY_OPTIONS.map((option) => (
                            <li key={option.value} role="option" aria-selected={wishVisibility === option.value}>
                              <button
                                type="button"
                                onClick={() => {
                                  setWishVisibility(option.value);
                                  setWishVisibilityMenuOpen(false);
                                }}
                                className={`block w-full px-3 py-2 text-left text-sm hover:bg-[#E8E4DE] ${wishVisibility === option.value ? 'bg-[#E8E4DE] font-medium text-[#1C1C28]' : 'text-[#1C1C28]'}`}
                              >
                                {option.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-10 md:py-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4 md:gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Display Your Name in Contributor Lists
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Show your name when you contribute to someone&apos;s Big
                      Wish
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={displayNameInContributors}
                      onToggle={() =>
                        setDisplayNameInContributors(!displayNameInContributors)
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="py-10 md:py-8">
                <div className="flex flex-col justify-start items-start gap-4 sm:flex-row sm:items-center sm:gap-4 md:gap-1">
                  <div className="min-w-0 flex-1 mt-2.5 flex flex-col gap-2.5">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Contributor List Display
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Choose whether contributors are shown publicly or kept
                      private
                    </p>
                  </div>
                  <div className="w-[180px] min-w-[180px] flex-shrink-0 sm:w-[220px] sm:min-w-[220px]" ref={contributorListDisplayMenuRef}>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setContributorListDisplayMenuOpen((open) => !open)}
                        className="flex h-[30px] min-h-[30px] w-full items-center justify-between rounded-none border border-[#D8CEC1] bg-white px-3 py-2 text-left text-sm text-[#1C1C28] focus-visible:outline-none"
                        aria-haspopup="listbox"
                        aria-expanded={contributorListDisplayMenuOpen}
                        aria-label="Contributor list display"
                      >
                        <span>
                          {CONTRIBUTOR_LIST_DISPLAY_OPTIONS.find((o) => o.value === contributorListDisplay)?.label ?? 'Private'}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-[#8CA9C4] transition-transform ${contributorListDisplayMenuOpen ? 'rotate-180' : ''}`}
                          strokeWidth={2}
                        />
                      </button>
                      {contributorListDisplayMenuOpen && (
                        <ul
                          role="listbox"
                          className="absolute top-full left-0 z-20 mt-1 w-full min-w-[10rem] rounded-none border border-[#D8CEC1] bg-white py-1 shadow-md"
                        >
                          {CONTRIBUTOR_LIST_DISPLAY_OPTIONS.map((option) => (
                            <li key={option.value} role="option" aria-selected={contributorListDisplay === option.value}>
                              <button
                                type="button"
                                onClick={() => {
                                  setContributorListDisplay(option.value);
                                  setContributorListDisplayMenuOpen(false);
                                }}
                                className={`block w-full px-3 py-2 text-left text-sm hover:bg-[#E8E4DE] ${contributorListDisplay === option.value ? 'bg-[#E8E4DE] font-medium text-[#1C1C28]' : 'text-[#1C1C28]'}`}
                              >
                                {option.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-10 md:py-8">
                <div className="flex flex-col justify-start items-start gap-4 sm:flex-row sm:items-center sm:gap-4 md:gap-1">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Funding Progress
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      How to display your wish&apos;s funding status
                    </p>
                  </div>
                  <div className="w-[180px] min-w-[180px] flex-shrink-0 sm:w-[220px] sm:min-w-[220px]" ref={fundingProgressMenuRef}>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setFundingProgressMenuOpen((open) => !open)}
                        className="flex h-[30px] min-h-[30px] w-full items-center justify-between rounded-none border border-[#D8CEC1] bg-white px-3 py-2 text-left text-sm text-[#1C1C28] focus-visible:outline-none"
                        aria-haspopup="listbox"
                        aria-expanded={fundingProgressMenuOpen}
                        aria-label="Funding progress"
                      >
                        <span>
                          {FUNDING_PROGRESS_OPTIONS.find((o) => o.value === fundingProgress)?.label ?? 'Hidden'}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-[#8CA9C4] transition-transform ${fundingProgressMenuOpen ? 'rotate-180' : ''}`}
                          strokeWidth={2}
                        />
                      </button>
                      {fundingProgressMenuOpen && (
                        <ul
                          role="listbox"
                          className="absolute top-full left-0 z-20 mt-1 w-full min-w-[10rem] rounded-none border border-[#D8CEC1] bg-white py-1 shadow-md"
                        >
                          {FUNDING_PROGRESS_OPTIONS.map((option) => (
                            <li key={option.value} role="option" aria-selected={fundingProgress === option.value}>
                              <button
                                type="button"
                                onClick={() => {
                                  setFundingProgress(option.value);
                                  setFundingProgressMenuOpen(false);
                                }}
                                className={`block w-full px-3 py-2 text-left text-sm hover:bg-[#E8E4DE] ${fundingProgress === option.value ? 'bg-[#E8E4DE] font-medium text-[#1C1C28]' : 'text-[#1C1C28]'}`}
                              >
                                {option.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-10 md:py-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4 md:gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Wish Achievement Sharing
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Automatically announce when your Big Wish is fully funded
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={wishAchievementSharing}
                      onToggle={() =>
                        setWishAchievementSharing(!wishAchievementSharing)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Blocked Users */}
        <div className="py-12">
          <button
            type="button"
            onClick={() => setBlockedUsersOpen(!blockedUsersOpen)}
            className="w-full flex flex-row items-start justify-start gap-6 text-left"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <ShieldOff className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                Blocked Users
              </h4>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Manage users you&apos;ve blocked - they can&apos;t view your
                profile, wishlists, or send you gifts
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="w-7 h-7 rounded-full bg-[#E8E4DE] flex items-center justify-center text-sm font-semibold text-[#5A5A5A]">
                {blockedCount}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-[#8CA9C4] transition-transform duration-200 ${blockedUsersOpen ? 'rotate-180' : ''}`}
              />
            </div>
          </button>
          {blockedUsersOpen && (
            <div className="mt-12 flex min-w-0 overflow-x-hidden">
              {/* Same as header: icon (w-28 sm:w-32) + gap-6 so AM/ST/JL circles align with B in Blocked Users */}
              <div className="flex flex-shrink-0 items-center">
                <div className="w-28 sm:w-32" aria-hidden />
                <div className="w-6 shrink-0" aria-hidden />
              </div>
              <div className="min-w-0 flex-1 divide-y divide-[#D8CEC1]/40">
              {blockedUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-6 py-8 first:pt-0"
                >
                  <div className="h-28 w-28 flex-shrink-0 rounded-full bg-[#E8E4DE] flex items-center justify-center overflow-hidden p-1">
                    <span className="text-sm font-medium text-[#5A5A5A] leading-none">
                      {user.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <span className="flex-1 min-w-0 text-sm font-medium text-[#1C1C28]">
                    {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setUnblockConfirmUser(user)}
                    className="flex-shrink-0 ml-2 rounded-none border border-[#D8CEC1] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1C28] hover:bg-[#E8E4DE] focus-visible:outline-none"
                  >
                    Unblock
                  </button>
                </div>
              ))}
              </div>
            </div>
          )}
        </div>

        {/* Unblock confirmation popup */}
        {unblockConfirmUser && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
            onClick={() => setUnblockConfirmUser(null)}
          >
            <div
              className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-sm mx-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 text-center">
                <h4
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl text-[#1C1C28] mb-2"
                >
                  Unblock user?
                </h4>
                <p className="text-sm text-[#8A8A8A] mb-6">
                  Are you sure you want to unblock this user?{' '}
                  <span className="font-medium text-[#5A5A5A]">{unblockConfirmUser.name}</span> will
                  be able to view your profile, wishlists, and send you gifts again.
                </p>
                <div className="flex items-center gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => setUnblockConfirmUser(null)}
                    className="px-5 py-2 text-sm font-medium text-[#5A5A5A] hover:text-[#1C1C28] transition-colors"
                  >
                    No
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBlockedUsers((prev) => prev.filter((u) => u.id !== unblockConfirmUser.id));
                      setUnblockConfirmUser(null);
                    }}
                    className="px-5 py-2 text-sm font-medium text-white bg-[#8CA9C4] hover:bg-[#7A98B3] rounded-none transition-colors"
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Privacy Policy Link */}
        <div className="py-12">
          <div className="flex items-start gap-3">
            <ExternalLink className="h-5 w-5 text-[#8CA9C4] flex-shrink-0 mt-0.5" />
            <div>
              <a
                href="#"
                className="text-sm font-medium text-[#6B8FA8] underline hover:text-[#5A7A8F]"
              >
                Read our Privacy Policy
              </a>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Learn how we collect, use, and protect your personal data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
