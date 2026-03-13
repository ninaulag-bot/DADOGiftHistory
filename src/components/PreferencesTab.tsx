import React, { useState } from 'react';
import { Gift, Heart, Users, ChevronDown } from 'lucide-react';
import { Select } from './ui/Select';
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
function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-none border border-[#A89888] bg-white transition-colors has-[:checked]:border-[#8CA9C4] has-[:checked]:bg-[#A8BFD4]">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        {checked && (
          <svg
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            className="absolute pointer-events-none"
            aria-hidden
          >
            <path
              d="M1 5.5L4.5 9L11 1.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="text-sm text-[#1C1C28]">{label}</span>
    </label>
  );
}
export function PreferencesTab() {
  const [giftingOpen, setGiftingOpen] = useState(true);
  const [oneBigWishOpen, setOneBigWishOpen] = useState(true);
  const [wishlistsOpen, setWishlistsOpen] = useState(true);
  const [giftReminders, setGiftReminders] = useState(true);
  const [giftRemindersEmail, setGiftRemindersEmail] = useState(true);
  const [giftRemindersPush, setGiftRemindersPush] = useState(true);
  const [giftRemindersSms, setGiftRemindersSms] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [recipientNotifications, setRecipientNotifications] = useState(true);
  const [newContributions, setNewContributions] = useState(true);
  const [progressMilestones, setProgressMilestones] = useState(true);
  const [wishFulfilled, setWishFulfilled] = useState(true);
  const [thankYouReminders, setThankYouReminders] = useState(true);
  const [wishlistUpdates, setWishlistUpdates] = useState(true);
  const [connectionMilestones, setConnectionMilestones] = useState(true);
  const [newWishlistCreations, setNewWishlistCreations] =
  useState('everyone-i-follow');
  return (
    <div className="mt-6 min-h-[300px] min-w-0 overflow-x-hidden">
      <div className="mb-6">
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-lg sm:text-xl font-medium text-[#1C1C28]"
        >
          Preferences
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Manage your notifications and how you stay connected with your gifting community
        </p>
      </div>

      <div className="divide-y divide-[#D8CEC1]/60">
        {/* Gifting & Occasions - Expandable Section */}
        <div className="py-6 first:pt-0">
          <button
            onClick={() => setGiftingOpen(!giftingOpen)}
            className="w-full flex items-start justify-start gap-6 pl-0"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Gift className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-semibold text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                Gifting & Occasions
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Stay informed about upcoming occasions, gift reminders, and
                delivery updates
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${giftingOpen ? 'rotate-180' : ''}`} />

          </button>

          {giftingOpen && (
            <div className="mt-6 ml-[3.5rem] sm:ml-[4rem] divide-y divide-[#D8CEC1]/40 overflow-hidden">
              <div className="py-6 first:pt-4">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Gift Reminders
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Receive thoughtful reminders about upcoming occasions and
                      gift deadlines for your important people
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={giftReminders}
                      onToggle={() => setGiftReminders(!giftReminders)}
                    />
                  </div>
                </div>
                {giftReminders &&
              <div className="flex flex-wrap gap-5 sm:gap-6 mt-3">
                    <Checkbox
                  checked={giftRemindersEmail}
                  onChange={() =>
                  setGiftRemindersEmail(!giftRemindersEmail)
                  }
                  label="Email" />

                    <Checkbox
                  checked={giftRemindersPush}
                  onChange={() => setGiftRemindersPush(!giftRemindersPush)}
                  label="Push" />

                    <Checkbox
                  checked={giftRemindersSms}
                  onChange={() => setGiftRemindersSms(!giftRemindersSms)}
                  label="SMS" />

                  </div>
              }
              </div>
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Order & Delivery Updates
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Track your gifts from purchase to delivery, including
                      authentication status and shipping milestones
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={orderUpdates}
                      onToggle={() => setOrderUpdates(!orderUpdates)}
                    />
                  </div>
                </div>
              </div>
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Recipient Notifications
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Know when your gifts are opened, appreciated, or when
                      recipients send thank you messages
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={recipientNotifications}
                      onToggle={() =>
                        setRecipientNotifications(!recipientNotifications)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* One Big Wish - Expandable Section */}
        <div className="py-6">
          <button
            onClick={() => setOneBigWishOpen(!oneBigWishOpen)}
            className="w-full flex items-start justify-start gap-6 pl-0"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Heart className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-semibold text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                One Big Wish
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Track progress toward your dream luxury items and contributions
                from your community
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${oneBigWishOpen ? 'rotate-180' : ''}`} />

          </button>

          {oneBigWishOpen && (
            <div className="mt-6 ml-[3.5rem] sm:ml-[4rem] divide-y divide-[#D8CEC1]/40 overflow-hidden">
              <div className="py-6 first:pt-4">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      New Contributions
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Know immediately when someone contributes toward your One
                      Big Wish
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={newContributions}
                      onToggle={() => setNewContributions(!newContributions)}
                    />
                  </div>
                </div>
              </div>
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Progress Milestones
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Celebrate your journey at 25%, 50%, 75%, and 100% funding
                      thresholds
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={progressMilestones}
                      onToggle={() => setProgressMilestones(!progressMilestones)}
                    />
                  </div>
                </div>
                {progressMilestones &&
              <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className="px-3 py-1.5 text-xs font-medium text-[#5A5A5A] bg-white/60 border border-[#D8CEC1]/60 rounded-full">
                      25% Milestone
                    </span>
                    <span className="px-3 py-1.5 text-xs font-medium text-[#5A5A5A] bg-white/60 border border-[#D8CEC1]/60 rounded-full">
                      50% Milestone
                    </span>
                    <span className="px-3 py-1.5 text-xs font-medium text-[#5A5A5A] bg-white/60 border border-[#D8CEC1]/60 rounded-full">
                      75% Milestone
                    </span>
                    <span className="px-3 py-1.5 text-xs font-medium text-[#5A5A5A] bg-white/60 border border-[#D8CEC1]/60 rounded-full">
                      100% Achievement
                    </span>
                  </div>
              }
              </div>
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Wish Fulfilled
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Receive a special notification when your dream purchase
                      becomes reality
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={wishFulfilled}
                      onToggle={() => setWishFulfilled(!wishFulfilled)}
                    />
                  </div>
                </div>
              </div>
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Contributor Thank You Reminders
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Gentle prompts to acknowledge those who've contributed to
                      making your wish come true
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={thankYouReminders}
                      onToggle={() => setThankYouReminders(!thankYouReminders)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wishlists & Following - Expandable Section */}
        <div className="py-6">
          <button
            onClick={() => setWishlistsOpen(!wishlistsOpen)}
            className="w-full flex items-start justify-start gap-6 pl-0"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E8E4DE] flex items-center justify-center">
              <Users className="h-12 w-12 sm:h-14 sm:w-14 text-[#8A8A8A]" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <h3 className="text-sm font-semibold text-[#6B8FA8]" style={{ fontFamily: "'Karla', sans-serif" }}>
                Wishlists & Following
              </h3>
              <p className="text-sm text-[#8A8A8A] mt-0.5">
                Stay connected with your wishlist activity and your gifting
                community
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-[#8CA9C4] flex-shrink-0 transition-transform duration-200 ${wishlistsOpen ? 'rotate-180' : ''}`} />

          </button>

          {wishlistsOpen && (
            <div className="mt-6 ml-[3.5rem] sm:ml-[4rem] divide-y divide-[#D8CEC1]/40 overflow-hidden">
              {/* Wishlist Updates */}
              <div className="py-6 first:pt-4">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Wishlist Updates
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Know when items from your wishlist are purchased, go on
                      sale, or become unavailable
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={wishlistUpdates}
                      onToggle={() => setWishlistUpdates(!wishlistUpdates)}
                    />
                  </div>
                </div>
              </div>

              {/* Connection Milestones */}
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      Connection Milestones
                    </h4>
                    <p className="text-sm text-[#8A8A8A] mt-0.5">
                      Receive reminders about birthdays, anniversaries, and
                      important dates for people you follow
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Toggle
                      enabled={connectionMilestones}
                      onToggle={() =>
                        setConnectionMilestones(!connectionMilestones)
                      }
                    />
                  </div>
                </div>
              </div>

              {/* New Wishlist Creations */}
              <div className="py-6">
                <div className="flex flex-row items-center gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-normal text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>
                      New Wishlist Creations
                    </h4>
                    <p className="flex flex-col text-sm text-[#8A8A8A] mt-0.5">
                      See when people in your network create new wishlists or
                      update their One Big Wish
                    </p>
                  </div>
                  <div className="w-[180px] min-w-[180px] flex-shrink-0 sm:w-[220px] sm:min-w-[220px]">
                    <Select
                      value={newWishlistCreations}
                      onChange={(e) => setNewWishlistCreations(e.target.value)}
                      className="h-[30px] min-h-[30px] text-sm border-[0.5px] border-[#D8CEC1] rounded-none"
                      iconSize="lg"
                      iconRight="right-4"
                      iconStrokeWidth={2}
                    >

                      <option value="everyone-i-follow">
                        Everyone I follow
                      </option>
                      <option value="close-friends">Close Friends</option>
                      <option value="nobody">Nobody</option>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

}