import React, { useEffect, useState, useRef, Children } from 'react';
import {
  Search,
  Plus,
  Cake,
  Heart,
  Mail,
  Phone,
  MapPin,
  X,
  Pencil,
  Trash2,
  Upload,
  Sparkles,
  ArrowUpDown,
  ChevronDown } from
'lucide-react';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { CustomDropdown } from './ui/CustomDropdown';
import { ConnectionForm, ConnectionFormData } from './ConnectionForm';
import { DeleteConfirmModal } from './DeleteConfirmModal';
const AVATAR_COLORS = ['#8CA9C4', '#A89582', '#212936'];
function getAvatarColor(index: number): string {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}
interface DeletedConnection {
  connection: Connection;
  deletedAt: number; // timestamp
}
interface Connection {
  id: number;
  name: string;
  initials: string;
  relationship: string;
  relationshipType: 'friend' | 'family' | 'colleague';
  email?: string;
  phone?: string;
  location?: string;
  job?: string;
  children?: string;
  pet?: string;
  birthday?: {
    date: string;
    note?: string;
  };
  anniversary?: string;
  otherDates?: {
    icon: string;
    label: string;
  }[];
  formData?: ConnectionFormData;
}
function connectionToFormData(conn: Connection): Partial<ConnectionFormData> {
  if (conn.formData) return conn.formData;
  const nameParts = conn.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName =
  nameParts.length > 2 ? nameParts.slice(-1)[0] : nameParts[1] || '';
  const middleName =
  nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : '';
  return {
    firstName,
    middleName,
    lastName,
    relationship: conn.relationship,
    emails: conn.email ?
    [
    {
      id: '1',
      email: conn.email,
      type: 'Personal'
    }] :

    [
    {
      id: '1',
      email: '',
      type: 'Personal'
    }],

    phones: conn.phone ?
    [
    {
      id: '1',
      phone: conn.phone,
      type: 'Mobile'
    }] :

    [
    {
      id: '1',
      phone: '',
      type: 'Mobile'
    }],

    addresses: conn.location ?
    [
    {
      id: '1',
      fullName: '',
      street: '',
      apartment: '',
      addressLine3: '',
      city: conn.location.split(',')[0]?.trim() || '',
      state: conn.location.split(',')[1]?.trim() || '',
      zip: '',
      country: 'United States',
      addressType: 'Home'
    }] :

    [],
    birthday: conn.birthday?.date || '',
    anniversary: conn.anniversary || '',
    company: conn.job || '',
    hobbies: '',
    additionalNotes: ''
  };
}
function formDataToConnection(
data: ConnectionFormData,
existingId?: number)
: Connection {
  const fullName = [data.firstName, data.middleName, data.lastName].
  filter(Boolean).
  join(' ');
  const initials =
  [data.firstName, data.lastName].
  map((n) => n.charAt(0)).
  join('').
  toUpperCase() || 'XX';
  const relType: 'friend' | 'family' | 'colleague' = [
  'Parent',
  'Child',
  'Sibling',
  'Grandparent',
  'Grandchild',
  'Aunt / Uncle',
  'Niece / Nephew',
  'Cousin',
  'Spouse / Partner'].
  includes(data.relationship) ?
  'family' :
  ['Colleague', 'Boss', 'Mentor'].includes(data.relationship) ?
  'colleague' :
  'friend';
  return {
    id: existingId || Date.now(),
    name: fullName,
    initials,
    relationship: data.relationship || 'Friend',
    relationshipType: relType,
    email: data.emails[0]?.email || undefined,
    phone: data.phones[0]?.phone || undefined,
    location: data.addresses[0] ?
    `${data.addresses[0].city}${data.addresses[0].state ? ', ' + data.addresses[0].state : ''}` :
    undefined,
    job: data.company || undefined,
    birthday: data.birthday ?
    {
      date: data.birthday
    } :
    undefined,
    anniversary: data.anniversary || undefined,
    formData: data
  };
}
export function ConnectionsTab() {
  const [editingConnection, setEditingConnection] = useState<Connection | null>(
    null
  );
  const [addingConnection, setAddingConnection] = useState(false);
  const [expandedConnectionId, setExpandedConnectionId] = useState<
    number | null>(
    null);
  const [deleteConnectionId, setDeleteConnectionId] = useState<number | null>(
    null
  );
  const [deleteConnectionName, setDeleteConnectionName] = useState('');
  const [showDeletedFolder, setShowDeletedFolder] = useState(false);
  const [deletedConnections, setDeletedConnections] = useState<
    DeletedConnection[]>(
    []);
  const [filterType, setFilterType] = useState<
    'all' | 'friend' | 'family' | 'colleague'>(
    'all');
  const [sortBy, setSortBy] = useState<'name' | 'recent' | 'upcoming'>('name');
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
      setSortOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);
  const filterLabels: Record<string, string> = {
    all: 'All Connections',
    friend: 'Friends',
    family: 'Family',
    colleague: 'Work'
  };
  const sortLabels: Record<string, string> = {
    name: 'A → Z',
    recent: 'Most Recent',
    upcoming: 'Upcoming Dates'
  };
  const [connections, setConnections] = useState<Connection[]>([
  {
    id: 1,
    name: 'Sarah Marie Chen',
    initials: 'SC',
    relationship: 'Best Friend',
    relationshipType: 'friend',
    email: 'sarah.chen@email.com',
    phone: '(415) 555-0123',
    location: 'San Francisco, CA',
    birthday: {
      date: 'March 15',
      note: '2 months away'
    },
    anniversary: 'June 8',
    formData: {
      firstName: 'Sarah',
      middleName: 'Marie',
      lastName: 'Chen',
      nickname: '',
      pronouns: 'she/her',
      relationship: 'Best Friend',
      company: '',
      emails: [
      {
        id: '1',
        email: 'sarah.chen@email.com',
        type: 'Personal'
      },
      {
        id: '2',
        email: 'sarah.chen@work.com',
        type: 'Work'
      },
      {
        id: '3',
        email: 's.chen.backup@gmail.com',
        type: 'Other'
      },
      {
        id: '4',
        email: 'sarah.c@alumni.stanford.edu',
        type: 'Other'
      },
      {
        id: '5',
        email: 'sarahchen.art@outlook.com',
        type: 'Personal'
      }],

      phones: [
      {
        id: '1',
        phone: '(415) 555-0123',
        type: 'Mobile'
      },
      {
        id: '2',
        phone: '(415) 555-0456',
        type: 'Home'
      },
      {
        id: '3',
        phone: '(415) 555-0789',
        type: 'Work'
      },
      {
        id: '4',
        phone: '(650) 555-0234',
        type: 'Other'
      },
      {
        id: '5',
        phone: '(831) 555-0567',
        type: 'Mobile'
      }],

      addresses: [
      {
        id: '1',
        fullName: 'Sarah Chen',
        street: '742 Divisadero St',
        apartment: 'Apt 3A',
        addressLine3: '',
        city: 'San Francisco',
        state: 'CA',
        zip: '94117',
        country: 'United States',
        addressType: 'Home'
      },
      {
        id: '2',
        fullName: 'Sarah Chen',
        street: '500 Market St',
        apartment: 'Suite 1200',
        addressLine3: '',
        city: 'San Francisco',
        state: 'CA',
        zip: '94105',
        country: 'United States',
        addressType: 'Work'
      },
      {
        id: '3',
        fullName: 'Sarah Chen',
        street: '88 Lighthouse Ave',
        apartment: '',
        addressLine3: '',
        city: 'Monterey',
        state: 'CA',
        zip: '93940',
        country: 'United States',
        addressType: 'Other'
      },
      {
        id: '4',
        fullName: 'Sarah Chen',
        street: '1920 Napa Valley Ln',
        apartment: 'Unit B',
        addressLine3: '',
        city: 'Napa',
        state: 'CA',
        zip: '94558',
        country: 'United States',
        addressType: 'Other'
      },
      {
        id: '5',
        fullName: 'Sarah Chen',
        street: '45 Kaanapali Beach Dr',
        apartment: 'Villa 12',
        addressLine3: '',
        city: 'Lahaina',
        state: 'HI',
        zip: '96761',
        country: 'United States',
        addressType: 'Other'
      }],

      birthday: '1992-03-15',
      anniversary: '',
      customDates: [
      {
        id: '1',
        label: 'Wedding Anniversary',
        date: '2018-06-08'
      },
      {
        id: '2',
        label: 'Gotcha Day',
        date: '2020-08-10'
      },
      {
        id: '3',
        label: 'Graduation',
        date: '2014-05-22'
      },
      {
        id: '4',
        label: 'First Date',
        date: '2015-02-14'
      }],

      spouseName: 'David Chen',
      children: [
      {
        id: '1',
        name: 'Lily Chen',
        birthday: '2022-03-20'
      }],

      pets: [
      {
        id: '1',
        name: 'Mochi',
        type: 'Cat',
        birthday: '2020-08-10'
      }],

      customFamily: [
      {
        id: '1',
        label: 'Spouse / Partner',
        name: 'David Chen',
        birthday: '1990-06-15'
      },
      {
        id: '2',
        label: 'Parent',
        name: 'Mei-Lin Chen',
        birthday: '1962-12-03'
      },
      {
        id: '3',
        label: 'Sibling',
        name: 'Jason Chen',
        birthday: '1994-09-28'
      }],

      clothingSize: 'S',
      shoeSize: '7',
      ringSize: '6',
      favoriteColors: 'Navy, gold, blush',
      stylePreferences: 'Minimalist, classic',
      favoriteBrands: 'Aesop, Le Labo, COS',
      hobbies: 'Reading, yoga, wine collecting, travel',
      allergies: '',
      additionalNotes: 'Loves artisanal coffee and silk scarves',
      giftIdeas: 'New yoga mat, coffee subscription',
      instagram: '@sarahchen',
      linkedin: 'linkedin.com/in/sarahchen',
      amazonWishlist: '',
      otherWishlists: ''
    }
  },
  {
    id: 2,
    name: 'Michael James Rodriguez',
    initials: 'MJ',
    relationship: 'Brother',
    relationshipType: 'family',
    email: 'michael.r@email.com',
    phone: '(212) 555-0198',
    children: '2 Children: Emma (5), Lucas (3)',
    birthday: {
      date: 'August 22'
    },
    otherDates: [
    {
      icon: 'baby',
      label: "Emma's Birthday: December 4"
    }],

    formData: {
      firstName: 'Michael',
      middleName: 'James',
      lastName: 'Rodriguez',
      nickname: 'Mike',
      pronouns: 'he/him',
      relationship: 'Sibling',
      company: 'Rodriguez & Associates',
      emails: [
      {
        id: '1',
        email: 'michael.r@email.com',
        type: 'Personal'
      }],

      phones: [
      {
        id: '1',
        phone: '(212) 555-0198',
        type: 'Mobile'
      }],

      addresses: [],
      birthday: '',
      anniversary: '',
      customDates: [],
      spouseName: 'Laura Rodriguez',
      children: [
      {
        id: '1',
        name: 'Emma',
        birthday: '2021-12-04'
      },
      {
        id: '2',
        name: 'Lucas',
        birthday: '2023-05-17'
      }],

      pets: [],
      customFamily: [
      {
        id: '1',
        label: 'Spouse / Partner',
        name: 'Laura Rodriguez',
        birthday: '1988-04-22'
      },
      {
        id: '2',
        label: 'Parent',
        name: 'Rosa Rodriguez',
        birthday: '1955-11-02'
      }],

      clothingSize: 'L',
      shoeSize: '10.5',
      ringSize: '',
      favoriteColors: '',
      stylePreferences: '',
      favoriteBrands: 'Patagonia, Nike',
      hobbies: 'Hiking, photography, cooking',
      allergies: 'Tree nuts',
      additionalNotes: '',
      giftIdeas: 'New camera lens, hiking boots',
      instagram: '',
      linkedin: '',
      amazonWishlist: '',
      otherWishlists: ''
    }
  },
  {
    id: 3,
    name: 'Diana Rose Thompson',
    initials: 'DR',
    relationship: 'Colleague',
    relationshipType: 'colleague',
    email: 'diana.t@company.com',
    job: 'Senior Partner, Law Firm',
    pet: 'Charlie (Golden Retriever)',
    birthday: {
      date: 'February 28',
      note: '21 days away'
    },
    formData: {
      firstName: 'Diana',
      middleName: 'Rose',
      lastName: 'Thompson',
      nickname: '',
      pronouns: 'she/her',
      relationship: 'Colleague',
      company: 'Thompson & Associates Law',
      emails: [
      {
        id: '1',
        email: 'diana.t@company.com',
        type: 'Work'
      }],

      phones: [],
      addresses: [],
      birthday: '',
      anniversary: '',
      customDates: [],
      spouseName: '',
      children: [],
      pets: [
      {
        id: '1',
        name: 'Charlie',
        type: 'Dog',
        birthday: '2019-03-15'
      }],

      customFamily: [
      {
        id: '1',
        label: 'Roommate',
        name: 'Patricia Wells',
        birthday: ''
      }],

      clothingSize: '',
      shoeSize: '',
      ringSize: '',
      favoriteColors: '',
      stylePreferences: 'Classic, elegant',
      favoriteBrands: 'Hermès, Tiffany',
      hobbies: 'Wine tasting, opera, gardening',
      allergies: '',
      additionalNotes: 'Prefers red wine over white',
      giftIdeas: '',
      instagram: '',
      linkedin: 'linkedin.com/in/dianathompson',
      amazonWishlist: '',
      otherWishlists: ''
    }
  }]
  );
  const handleSaveConnection = (data: ConnectionFormData) => {
    if (editingConnection) {
      const updated = formDataToConnection(data, editingConnection.id);
      setConnections(
        connections.map((c) => c.id === editingConnection.id ? updated : c)
      );
      setEditingConnection(null);
    } else {
      const newConn = formDataToConnection(data);
      setConnections([...connections, newConn]);
      setAddingConnection(false);
    }
  };
  const handleDeleteConnection = () => {
    if (editingConnection) {
      // Soft delete - move to deleted folder
      setDeletedConnections([
      ...deletedConnections,
      {
        connection: editingConnection,
        deletedAt: Date.now()
      }]
      );
      setConnections(connections.filter((c) => c.id !== editingConnection.id));
      setEditingConnection(null);
    }
  };
  const handleConfirmDeleteConnection = () => {
    if (deleteConnectionId === null) return;
    const conn = connections.find((c) => c.id === deleteConnectionId);
    if (conn) {
      // Soft delete - move to deleted folder
      setDeletedConnections([
      ...deletedConnections,
      {
        connection: conn,
        deletedAt: Date.now()
      }]
      );
    }
    setConnections(connections.filter((c) => c.id !== deleteConnectionId));
    if (expandedConnectionId === deleteConnectionId) {
      setExpandedConnectionId(null);
    }
    setDeleteConnectionId(null);
    setDeleteConnectionName('');
  };
  const handleRestoreConnection = (id: number) => {
    const deleted = deletedConnections.find((d) => d.connection.id === id);
    if (deleted) {
      setConnections([...connections, deleted.connection]);
      setDeletedConnections(
        deletedConnections.filter((d) => d.connection.id !== id)
      );
    }
  };
  const handlePermanentDelete = (id: number) => {
    setDeletedConnections(
      deletedConnections.filter((d) => d.connection.id !== id)
    );
  };
  // Auto-purge connections older than 15 days
  const activeDeletedConnections = deletedConnections.filter((d) => {
    const daysSinceDelete = (Date.now() - d.deletedAt) / (1000 * 60 * 60 * 24);
    return daysSinceDelete <= 15;
  });
  const getDaysRemaining = (deletedAt: number) => {
    const daysSinceDelete = (Date.now() - deletedAt) / (1000 * 60 * 60 * 24);
    return Math.max(0, Math.ceil(15 - daysSinceDelete));
  };
  return (
    <div className="px-5 py-4 sm:px-6 sm:py-5 md:px-0 md:py-0">
      <div className="relative min-h-[500px]">
        {/* Top bar: search + actions — above the header */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-10 mb-20 sm:mb-24 md:mb-10 border-b border-[#D8CEC1] pb-5 sm:pb-6">
          {/* Search — minimal underline style */}
          <div className="relative flex-1 w-full sm:max-w-xs min-w-0">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[#8CA9C4]" />
            <input
              type="text"
              placeholder="Search connections, relationships…"
              className="w-full pl-6 pr-2 py-2 sm:py-1.5 bg-transparent border-b border-[#D8CEC1] text-sm text-[#1C1C28] placeholder:text-[#A89582] placeholder:tracking-[0.05em] focus:outline-none focus:border-[#1C1C28] transition-colors" />

          </div>

          {/* Spacer — hidden on mobile */}
          <div className="hidden sm:block flex-1" />

          {/* Action buttons */}
          <div className="flex gap-4 flex-shrink-0">
            <button
              className="min-h-[40px] flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-2 border border-[#D8CEC1] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A89582] hover:border-[#A89582] hover:text-[#5A5A5A] transition-colors bg-transparent"
              style={{
                fontFamily: "'Karla', sans-serif"
              }}>

              <Upload className="h-3 w-3 text-[#8CA9C4]" />
              <span className="hidden sm:inline">Import Contacts</span>
            </button>

            <button
              className="min-h-[40px] flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-2 border border-[#D8CEC1] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5A5A5A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors bg-transparent"
              style={{
                fontFamily: "'Karla', sans-serif"
              }}
              onClick={() => setAddingConnection(true)}>

              <Plus className="h-3 w-3 text-[#8CA9C4]" />
              Add Connection
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="mb-8 sm:mb-6">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}
            className="text-lg sm:text-xl font-medium text-[#1C1C28]">

            Connections
          </h2>
          <p className="text-sm text-[#8A8A8A] mt-1">
            Your gifting relationships
          </p>
        </div>

        {/* Tabs + Sort */}
        <div className="flex flex-row items-center justify-between gap-4 mb-8 flex-wrap md:border-b md:border-[#D8CEC1] pb-4 md:pb-0">
          {/* Mobile/tablet: filter dropdown */}
          <div className="flex-1 min-w-0 max-w-[200px] md:hidden">
            <CustomDropdown
              value={filterType}
              onChange={(v) => setFilterType(v as 'all' | 'friend' | 'family' | 'colleague')}
              options={[
                { value: 'all', label: 'All Connections' },
                { value: 'friend', label: 'Friends' },
                { value: 'family', label: 'Family' },
                { value: 'colleague', label: 'Work' },
              ]}
              placeholder="Filter"
              className="[&>button]:!px-5 [&>button]:!py-2.5 sm:[&>button]:!px-6 sm:[&>button]:!py-4 [&>button]:!h-auto [&>button]:!min-h-[44px] sm:[&>button]:!min-h-[48px] max-md:[&>button_svg]:!h-6 max-md:[&>button_svg]:!w-6 [&_.dropdown-panel_button]:!px-5 [&_.dropdown-panel_button]:!py-2.5 sm:[&_.dropdown-panel_button]:!px-6 sm:[&_.dropdown-panel_button]:!py-4 [&_.dropdown-panel_button]:!h-auto [&_.dropdown-panel_button]:!min-h-[44px] sm:[&_.dropdown-panel_button]:!min-h-[48px]"
            />
          </div>
          {/* Desktop: tab buttons */}
          <div className="hidden md:flex gap-5 sm:gap-10 overflow-x-auto scrollbar-hide pt-4 flex-1 min-w-0">
            {(['all', 'friend', 'family', 'colleague'] as const).map((f) =>
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`profile-tab relative px-10 py-5 font-normal transition-colors whitespace-nowrap ${filterType === f ? 'text-[var(--Text-eyebrow-label-2,#8CA9C4)] border-b-2 border-[var(--Text-eyebrow-label-2,#8CA9C4)]' : 'text-[var(--taupe,#A89582)] hover:text-[#8CA9C4] border-b-2 border-transparent'}`}>

              {filterLabels[f]}
            </button>
          )}
          </div>

          {/* Sort button */}
          <div className="relative" ref={sortRef}>
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#D8CEC1] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A5A5A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors max-md:min-h-[44px] max-md:min-[640px]:min-h-[48px]"
              style={{
                fontFamily: "'Karla', sans-serif"
              }}>

              <ArrowUpDown className="h-3 w-3 text-[#8CA9C4]" />
              {sortLabels[sortBy]}
            </button>
            {sortOpen &&
            <div className="absolute left-0 top-full mt-1 w-full min-w-0 bg-white border border-[#D8CEC1] shadow-lg z-20">
                {(['name', 'recent', 'upcoming'] as const).map((s) =>
              <button
                key={s}
                onClick={() => {
                  setSortBy(s);
                  setSortOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${sortBy === s ? 'bg-[#1C1C28] text-white' : 'text-[#5A5A5A] hover:bg-[#F5F2EE] hover:text-[#1C1C28]'}`}
                style={{
                  fontFamily: "'Karla', sans-serif"
                }}>

                    {sortLabels[s]}
                  </button>
              )}
              </div>
            }
          </div>
        </div>

        {/* Connection Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 max-md:gap-7">
          {connections.map((conn, index) =>
          <div
            key={conn.id}
            className="group bg-white border border-[#D8CEC1] cursor-pointer transition-all duration-200 flex flex-col hover:[box-shadow:0_-3px_0_0_#8CA9C4,0_8px_24px_-4px_rgba(0,0,0,0.10)] hover:-translate-y-0.5"
            onClick={() => setExpandedConnectionId(conn.id)}>

              {/* Card top: white section */}
              <div className="p-4 sm:p-6 flex-1 max-md:p-6 max-md:sm:p-7">
                {/* Avatar + Name */}
                <div className="flex items-start gap-4 sm:gap-5 mb-4 sm:mb-6">
                  <div
                  className="w-[50px] h-[50px] rounded-full flex items-center justify-center p-2 flex-shrink-0 -mt-0.5"
                  style={{
                    backgroundColor: '#8CA9C4',
                    color: 'white',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '13px',
                    letterSpacing: '0.05em',
                    fontWeight: 600
                  }}>

                    {conn.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4
                    style={{
                      fontFamily: "'Cormorant Garamond', serif"
                    }}
                    className="text-base text-[#1C1C28] leading-tight font-normal break-words">

                      {conn.name}
                    </h4>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A89582] font-semibold mt-1">
                      {conn.relationship}
                    </p>
                  </div>
                  {/* Edit button */}
                  <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingConnection(conn);
                  }}
                  className="ml-auto p-2.5 text-[#8CA9C4] hover:text-[#1C1C28] hover:bg-[#F0EDE8] transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
                  aria-label={`Edit ${conn.name}`}>

                    <Pencil className="h-5 w-5" />
                  </button>
                </div>

                {/* Contact info */}
                <div className="space-y-3 mb-5">
                  {conn.email &&
                <div className="flex items-center gap-3 text-sm text-[#5A5A5A] min-w-0">
                      <Mail
                    className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                    strokeWidth={1.5} />

                      <span className="truncate">{conn.email}</span>
                    </div>
                }
                  {conn.phone &&
                <div className="flex items-center gap-3 text-sm text-[#5A5A5A] min-w-0">
                      <Phone
                    className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                    strokeWidth={1.5} />

                      <span className="truncate">{conn.phone}</span>
                    </div>
                }
                  {conn.location &&
                <div className="flex items-center gap-3 text-sm text-[#5A5A5A] min-w-0">
                      <MapPin
                    className="h-5 w-5 text-[#8CA9C4] flex-shrink-0"
                    strokeWidth={1.5} />

                      <span className="truncate">{conn.location}</span>
                    </div>
                }
                </div>

                {/* Birthday row */}
                {conn.birthday &&
              <div className="border-t border-[#D8CEC1] pt-5">
                    <div className="flex items-center gap-2.5 text-sm text-[#1C1C28]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8CA9C4] flex-shrink-0" />
                      <span>
                        <span className="font-semibold">Birthday</span>
                        <span className="text-[#5A5A5A]">
                          {' '}
                          — {conn.birthday.date}
                        </span>
                      </span>
                    </div>
                  </div>
              }
              </div>

              {/* Gifting Intelligence footer */}
              <div className="bg-[#F5F2EE] px-6 py-6 border-t border-[#D8CEC1] max-md:px-6 max-md:py-7">
                <div className="flex items-center gap-1.5 mb-3">
                  <Sparkles className="h-3 w-3 text-[#8CA9C4]" />
                  <span className="text-[9px] uppercase tracking-[0.18em] font-semibold text-[#A89582]">
                    Gifting Intelligence
                  </span>
                </div>
                <div className="space-y-3">
                  <p className="text-[11px] text-[#7A7265]">
                    <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#8CA9C4] hover:underline">
                      Wishlist available
                    </button>
                  </p>
                  <p className="text-[11px] text-[#7A7265]">
                    <span className="font-semibold text-[#5A5A5A]">
                      Last gift:
                    </span>{' '}
                    Cartier Scarf, Apr 2025
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#A89582] flex items-center gap-2">
                    <span className="inline-block w-4 h-px bg-[#D8CEC1]" />
                    Occasion in 14 days
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connection Detail Popup */}
      {expandedConnectionId &&
      (() => {
        const conn = connections.find((c) => c.id === expandedConnectionId);
        if (!conn) return null;
        const fd = conn.formData;
        const connIndex = connections.findIndex(
          (c) => c.id === expandedConnectionId
        );
        // Section open states for view modal (match ConnectionForm SectionHeader)
        const ViewSection = ({
          title,
          children,
          defaultOpen = false
        }: {title: string;children: React.ReactNode;defaultOpen?: boolean;}) => {
          const [isOpen, setIsOpen] = useState(defaultOpen);
          return (
            <div className="mt-24 first:mt-0 mb-14">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-1 -my-1 cursor-pointer hover:opacity-80 transition-opacity text-left">
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-base font-normal text-black capitalize">
                  {title}
                </h3>
                <ChevronDown
                  className={`h-4 w-4 text-[#8CA9C4] transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className="h-px bg-[#D8CEC1] mt-2 mb-4" />
              {isOpen && <div>{children}</div>}
            </div>
          );
        };
        const DetailRow = ({
          label,
          value
        }: {label: string;value?: string | null;}) => {
          if (!value) return null;
          return (
            <div className="mb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                {label}
              </p>
              <p className="text-sm text-black">{value}</p>
            </div>
          );
        };
        const hasPersonalInfo =
        conn.name ||
        fd?.nickname ||
        fd?.pronouns ||
        fd?.relationship ||
        fd?.company;
        const hasContactInfo =
        conn.email ||
        conn.phone ||
        fd?.addresses && fd.addresses.length > 0;
        const hasDates =
        fd?.birthday ||
        conn.birthday ||
        fd?.anniversary ||
        conn.anniversary ||
        fd?.customDates && fd.customDates.length > 0;
        const hasFamilyData =
        fd?.spouseName ||
        fd?.customFamily &&
        fd.customFamily.filter((e) => e.name || e.label).length > 0 ||
        fd?.children && fd.children.filter((c) => c.name).length > 0 ||
        fd?.pets && fd.pets.filter((p) => p.name).length > 0;
        const hasWishlistData =
        fd?.amazonWishlist ||
        fd?.otherWishlists ||
        fd?.wishlistLinks &&
        fd.wishlistLinks.filter((w) => w.label || w.url).length > 0;
        const hasPreferences =
        fd?.clothingSize ||
        fd?.shoeSize ||
        fd?.ringSize ||
        fd?.favoriteColors ||
        fd?.stylePreferences ||
        fd?.favoriteBrands ||
        fd?.hobbies ||
        fd?.allergies ||
        fd?.additionalNotes ||
        fd?.giftIdeas;
        const hasSocial = fd?.instagram || fd?.linkedin;
        const hasWishlists =
        fd?.amazonWishlist ||
        fd?.otherWishlists ||
        fd?.wishlistLinks &&
        fd.wishlistLinks.filter((w) => w.label || w.url).length > 0;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <div
              className="absolute inset-0 bg-[#1C1C28]/40 backdrop-blur-sm"
              onClick={() => setExpandedConnectionId(null)} />

              <div
              className="relative bg-[#FAF8F5] border border-[#D8CEC1] rounded-none shadow-2xl w-[calc(100vw-2rem)] max-w-3xl mx-4 sm:mx-6 max-h-[90vh] flex flex-col max-md:p-5 max-md:sm:p-6"
              onClick={(e) => e.stopPropagation()}>

                {/* Close */}
                <button
                onClick={() => setExpandedConnectionId(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#8CA9C4] hover:text-[#1C1C28] transition-colors z-10">

                  <X className="h-5 w-5" />
                </button>

                {/* Header — match ConnectionForm */}
                <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-6 border-b border-[#D8CEC1] flex-shrink-0 max-md:border-b-0">
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-2xl font-normal text-[#2C363F]">
                    View Connection
                  </h2>
                  <p className="text-sm text-[#8A8A8A] mt-1">
                    Keep all important details in one place for thoughtful gifting
                  </p>
                </div>

                {/* Scrollable Content — same horizontal padding as header so content aligns with header text */}
                <div className="flex-1 overflow-y-auto max-h-[70vh] px-4 sm:px-6 py-4 sm:py-6 max-md:py-4 max-md:sm:py-5 max-md:text-left">
                  {/* Gifting Intelligence — at top, no title */}
                  <div className="mb-8">
                    <div className="bg-[#F5F2EE] border border-[#D8CEC1] rounded-none px-8 py-6 sm:px-12 sm:py-7">
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-[#7A7265]">
                        <span className="text-[#8CA9C4]">Wishlist available</span>
                        <span className="text-[#A89582]">·</span>
                        <span>Last gift: Cartier Scarf (4/25)</span>
                        <span className="text-[#A89582]">·</span>
                        <span className="text-[#D4A574] font-medium">Upcoming in 14 days</span>
                      </div>
                    </div>
                  </div>

                  {/* Personal Information */}
                  {hasPersonalInfo &&
                <ViewSection
                  title="Personal Information"
                  defaultOpen={true}>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-1 mb-3 mt-12">
                        <DetailRow label="First Name" value={fd?.firstName} />
                        <DetailRow
                      label="Middle Name(s)"
                      value={fd?.middleName} />

                        <DetailRow label="Last Name" value={fd?.lastName} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-1 mb-3">
                        <DetailRow
                      label="Preferred Name | Nickname"
                      value={fd?.nickname} />
                        <DetailRow
                      label="Relationship"
                      value={fd?.relationship || conn.relationship} />
                        <DetailRow label="Pronouns" value={fd?.pronouns} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-1">
                        <DetailRow
                      label="Company & Organization"
                      value={fd?.company || conn.job} />
                      </div>
                    </ViewSection>
                }

                  {/* Contact Information — same white boxes as ConnectionForm */}
                  {hasContactInfo &&
                <ViewSection title="Contact Information" defaultOpen={true}>
                      <div className="flex flex-col gap-5 mt-12">
                        {/* Email — one white box */}
                        {(() => {
                      const emails =
                      fd?.emails?.filter((e) => e.email) || [];
                      const emailList =
                      emails.length > 0
                        ? emails
                        : conn.email
                          ? [{ id: 'fallback', email: conn.email, type: 'Personal' }]
                          : [];
                      if (emailList.length === 0) return null;
                      return (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5">
                          <div className="space-y-0">
                            {emailList.map((entry, idx) => (
                              <div
                                key={'email_' + entry.id}
                                className={idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-5 items-start">
                                  <div>
                                    <p className="block text-sm font-normal text-black mb-2">Email</p>
                                    <p className="text-sm text-black">{entry.email}</p>
                                  </div>
                                  <div>
                                    <p className="block text-sm font-normal text-black mb-2">Type</p>
                                    <p className="text-sm text-black">{entry.type}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                        {/* Phone — one white box */}
                        {(() => {
                      const phones = fd?.phones?.filter((p) => p.phone) || [];
                      const phoneList =
                      phones.length > 0
                        ? phones
                        : conn.phone
                          ? [{ id: 'fallback', phone: conn.phone, type: 'Mobile' }]
                          : [];
                      if (phoneList.length === 0) return null;
                      return (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5">
                          <div className="space-y-0">
                            {phoneList.map((entry, idx) => (
                              <div
                                key={'phone_' + entry.id}
                                className={idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-5 items-start">
                                  <div>
                                    <p className="block text-sm font-normal text-black mb-2">Phone</p>
                                    <p className="text-sm text-black">{entry.phone}</p>
                                  </div>
                                  <div>
                                    <p className="block text-sm font-normal text-black mb-2">Type</p>
                                    <p className="text-sm text-black">{entry.type}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                        {/* Addresses — one white box — match gap to email/phone */}
                        {(() => {
                      const addresses =
                      fd?.addresses?.filter((a) => a.street || a.city) || [];
                      const hasAddresses = addresses.length > 0 || !!conn.location;
                      if (!hasAddresses) return null;
                      return (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5">
                          {addresses.length === 0 && conn.location ? (
                            <div>
                              <p className="block text-sm font-normal text-black mb-2">Location</p>
                              <p className="text-sm text-black">{conn.location}</p>
                              <p className="block text-sm font-normal text-black mb-2 mt-3">Type</p>
                              <p className="text-sm text-black">Home</p>
                            </div>
                          ) : (
                            <div className="space-y-0">
                              {addresses.map((addr, idx) => (
                                <div
                                  key={'addr_' + addr.id}
                                  className={idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 items-start">
                                    <div>
                                      <p className="block text-sm font-normal text-black mb-2">Address</p>
                                      {addr.fullName && <p className="text-sm font-medium text-black">{addr.fullName}</p>}
                                      {addr.street && <p className="text-sm text-black">{addr.street}</p>}
                                      {addr.apartment && <p className="text-sm text-black">{addr.apartment}</p>}
                                      <p className="text-sm text-black">
                                        {[addr.city, [addr.state, addr.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ')}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="block text-sm font-normal text-black mb-2">Type</p>
                                      <p className="text-sm text-black">{addr.addressType || 'Home'}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                      </div>
                    </ViewSection>
                }

                  {/* Important Dates — white left-accent box like form */}
                  {hasDates &&
                <ViewSection title="Important Dates">
                      {(() => {
                    type DateItem = {
                      id: string;
                      label: string;
                      date: string;
                      icon: 'birthday' | 'anniversary' | 'custom';
                    };
                    const allDates: DateItem[] = [];
                    if (fd?.birthday || conn.birthday) {
                      const dateStr = fd?.birthday
                        ? new Date(fd.birthday + 'T00:00:00').toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })
                        : conn.birthday?.date || '';
                      allDates.push({ id: '__birthday__', label: 'Birthday', date: dateStr, icon: 'birthday' });
                    }
                    if (fd?.anniversary || conn.anniversary) {
                      allDates.push({
                        id: '__anniversary__',
                        label: 'Anniversary',
                        date: fd?.anniversary || conn.anniversary || '',
                        icon: 'anniversary'
                      });
                    }
                    fd?.customDates
                      ?.filter((cd) => cd.label || cd.date)
                      ?.forEach((cd) => {
                        const dateStr = cd.date
                          ? new Date(cd.date + 'T00:00:00').toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })
                          : 'No date set';
                        allDates.push({
                          id: cd.id,
                          label: cd.label || 'Custom Date',
                          date: dateStr,
                          icon: 'custom'
                        });
                      });
                    return (
                      <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                        <div className="space-y-0">
                          {allDates.map((d, idx) => (
                            <div
                              key={d.id}
                              className={idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                              <div className="flex items-center gap-1.5 mb-2">
                                {d.icon === 'birthday' && <Cake className="h-3.5 w-3.5 text-[#8CA9C4]" />}
                                {d.icon === 'anniversary' && <Heart className="h-3.5 w-3.5 text-[#8CA9C4]" />}
                                {d.icon === 'custom' && <Cake className="h-3.5 w-3.5 text-[#8CA9C4]" />}
                                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582]">
                                  {d.label}
                                </p>
                              </div>
                              <p className="text-sm text-black">{d.date}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                    </ViewSection>
                }

                  {/* Family & Household — white left-accent box like form */}
                  <ViewSection title="Family & Household">
                    {hasFamilyData ? (
                      (() => {
                        type FamilyItem = {
                          id: string;
                          label: string;
                          name: string;
                          birthday?: string;
                          extra?: string;
                        };
                        const allFamily: FamilyItem[] = [];
                        fd?.customFamily
                          ?.filter((e) => e.name || e.label)
                          ?.forEach((entry) => {
                            allFamily.push({
                              id: 'cf_' + entry.id,
                              label: entry.label || 'Family',
                              name: entry.name,
                              birthday: entry.birthday
                                ? new Date(entry.birthday + 'T00:00:00').toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })
                                : undefined
                            });
                          });
                        if (fd?.spouseName) {
                          const alreadyHasSpouse = allFamily.some(
                            (f) => f.label === 'Spouse / Partner' && f.name === fd.spouseName
                          );
                          if (!alreadyHasSpouse) {
                            allFamily.push({
                              id: '__spouse__',
                              label: 'Spouse / Partner',
                              name: fd.spouseName
                            });
                          }
                        }
                        fd?.children
                          ?.filter((c) => c.name)
                          ?.forEach((child) => {
                            allFamily.push({
                              id: 'ch_' + child.id,
                              label: 'Child',
                              name: child.name,
                              birthday: child.birthday
                                ? new Date(child.birthday + 'T00:00:00').toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })
                                : undefined
                            });
                          });
                        fd?.pets
                          ?.filter((p) => p.name)
                          ?.forEach((pet) => {
                            allFamily.push({
                              id: 'pet_' + pet.id,
                              label: 'Pet',
                              name: pet.name,
                              extra: pet.type,
                              birthday: pet.birthday
                                ? new Date(pet.birthday + 'T00:00:00').toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })
                                : undefined
                            });
                          });
                        return (
                          <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                            <div className="space-y-0">
                              {allFamily.map((member, idx) => (
                                <div
                                  key={member.id}
                                  className={idx > 0 ? 'mt-6 pt-6 border-t border-[#D8CEC1]' : ''}>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-1">
                                    {member.label}
                                  </p>
                                  <p className="text-sm font-normal text-black">{member.name}</p>
                                  {member.extra && (
                                    <p className="text-sm text-black mt-0.5">{member.extra}</p>
                                  )}
                                  {member.birthday && (
                                    <p className="text-sm text-black mt-0.5">{member.birthday}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                        <p className="text-sm text-[#8A8A8A] italic mb-5">
                          No family members added yet.
                        </p>
                      </div>
                    )}
                  </ViewSection>

                  {/* Gift Preferences */}
                  {hasPreferences &&
                <ViewSection title="Gift Preferences">
                      {(fd?.clothingSize || fd?.shoeSize || fd?.ringSize) && (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                            Sizes
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-1">
                            <DetailRow label="Clothing Size" value={fd?.clothingSize} />
                            <DetailRow label="Shoe Size" value={fd?.shoeSize} />
                            <DetailRow label="Ring Size" value={fd?.ringSize} />
                          </div>
                        </div>
                      )}
                      <div className={`bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 ${!(fd?.clothingSize || fd?.shoeSize || fd?.ringSize) ? 'mt-12' : ''}`}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
                          <DetailRow label="Favorite Colors" value={fd?.favoriteColors} />
                          <DetailRow label="Style Preferences" value={fd?.stylePreferences} />
                        </div>
                        <DetailRow label="Favorite Brands" value={fd?.favoriteBrands} />
                      </div>
                      {fd?.hobbies && (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                            Hobbies & Interests
                          </p>
                          <p className="text-sm text-black">{fd.hobbies}</p>
                        </div>
                      )}
                      {fd?.allergies && (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                            Allergies & Dietary Restrictions
                          </p>
                          <p className="text-sm text-black">{fd.allergies}</p>
                        </div>
                      )}
                      {fd?.additionalNotes && (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                            Additional Notes
                          </p>
                          <p className="text-sm text-black italic">"{fd.additionalNotes}"</p>
                        </div>
                      )}
                      {fd?.giftIdeas && (
                        <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5">
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-2">
                            Gift Ideas
                          </p>
                          <p className="text-sm text-black italic">"{fd.giftIdeas}"</p>
                        </div>
                      )}
                    </ViewSection>
                }

                  {/* Social Media & Wishlists — white box like form */}
                  {hasSocial &&
                <ViewSection title="Social Media & Wishlists">
                      <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
                          <DetailRow label="Instagram" value={fd?.instagram} />
                          <DetailRow label="LinkedIn" value={fd?.linkedin} />
                        </div>
                      </div>
                    </ViewSection>
                }

                  {/* Wishlists & Registries — white left-accent box like form */}
                  <ViewSection title="Wishlists & Registries">
                    {hasWishlistData ? (
                      <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                        <div className="space-y-0">
                          {fd?.amazonWishlist && (
                            <div className={fd?.otherWishlists || (fd?.wishlistLinks?.filter((wl) => wl.label || wl.url).length) ? 'mb-4' : ''}>
                              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-1">
                                Amazon Wishlist
                              </p>
                              <p className="text-sm text-[#8CA9C4]">{fd.amazonWishlist}</p>
                            </div>
                          )}
                          {fd?.otherWishlists && (
                            <div className={(fd?.wishlistLinks?.filter((wl) => wl.label || wl.url).length) ? 'mb-4' : ''}>
                              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-1">
                                Other Wishlists
                              </p>
                              <p className="text-sm text-black">{fd.otherWishlists}</p>
                            </div>
                          )}
                          {fd?.wishlistLinks
                            ?.filter((wl) => wl.label || wl.url)
                            ?.map((wl, idx) => (
                              <div
                                key={wl.id}
                                className={idx > 0 ? 'mt-4 pt-4 border-t border-[#D8CEC1]' : ''}>
                                {wl.label && (
                                  <>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-1">
                                      Label
                                    </p>
                                    <p className="text-sm text-black mb-2">{wl.label}</p>
                                  </>
                                )}
                                {wl.url && (
                                  <>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A89582] mb-1">
                                      URL
                                    </p>
                                    <p className="text-sm text-[#8CA9C4] break-all">{wl.url}</p>
                                  </>
                                )}
                              </div>
                            ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white border border-[#D8CEC1] rounded-none p-5 mb-5 mt-12">
                        <p className="text-sm text-[#8A8A8A] italic">
                          No wishlists or registries linked yet. Edit this connection to add Amazon wishlists, registries, or other links.
                        </p>
                      </div>
                    )}
                  </ViewSection>
                </div>

                {/* Footer — match ConnectionForm */}
                <div className="px-4 sm:px-6 py-4 sm:py-6 border-t border-[#D8CEC1] flex-shrink-0 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedConnectionId(null);
                        setDeleteConnectionId(conn.id);
                        setDeleteConnectionName(conn.name);
                      }}
                      className="font-sans font-normal uppercase tracking-[0.2em] text-[12px] text-red-600 hover:text-red-700 transition-colors bg-transparent border-0 p-0 cursor-pointer">
                      Delete Connection
                    </button>
                  </div>
                  <div className="flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => setExpandedConnectionId(null)}
                      className="font-sans font-normal uppercase tracking-[0.2em] text-[12px] text-[#5A5A5A] hover:text-[#1C1C28] transition-colors bg-transparent border-0 p-0 cursor-pointer">
                      Close
                    </button>
                    <Button
                      onClick={() => {
                        setExpandedConnectionId(null);
                        setEditingConnection(conn);
                      }}>
                      <Pencil className="h-5 w-5 mr-2" />
                      Edit Connection
                    </Button>
                  </div>
                </div>
              </div>
            </div>);

      })()}

      {/* Edit Connection Form */}
      {editingConnection &&
      <ConnectionForm
        mode="edit"
        initialData={connectionToFormData(editingConnection)}
        onSave={handleSaveConnection}
        onDelete={handleDeleteConnection}
        onCancel={() => setEditingConnection(null)} />

      }

      {/* Add Connection Form */}
      {addingConnection &&
      <ConnectionForm
        mode="add"
        onSave={handleSaveConnection}
        onCancel={() => setAddingConnection(false)} />

      }

      <DeleteConfirmModal
        isOpen={deleteConnectionId !== null}
        itemName={deleteConnectionName}
        itemType="Contact"
        onCancel={() => {
          setDeleteConnectionId(null);
          setDeleteConnectionName('');
        }}
        onConfirm={handleConfirmDeleteConnection} />


      {/* Recently Deleted Folder */}
      {activeDeletedConnections.length > 0 &&
      <div className="mt-10 border-t border-[#D8CEC1] pt-6">
          <button
          onClick={() => setShowDeletedFolder(!showDeletedFolder)}
          className="flex items-center gap-2 mb-4">

            <Trash2 className="h-4 w-4 text-[#8CA9C4]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#A89582]">
              Recently Deleted
            </span>
            <span className="text-[10px] font-medium bg-[#D8CEC1] text-[#8A8A8A] px-2 py-0.5 rounded-full">
              {activeDeletedConnections.length}
            </span>
          </button>
          {showDeletedFolder &&
        <div className="space-y-3">
              <p className="text-xs text-[#8A8A8A] italic mb-3">
                Deleted connections are kept for 15 days before being
                permanently removed.
              </p>
              {activeDeletedConnections.map((deleted) => {
            const daysLeft = getDaysRemaining(deleted.deletedAt);
            return (
              <div
                key={deleted.connection.id}
                className="flex items-center justify-between bg-[#F7F5F1] border border-[#D8CEC1]/60 rounded-none px-5 py-4">

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#D8CEC1] flex items-center justify-center text-xs font-semibold text-[#8A8A8A] flex-shrink-0">
                        {deleted.connection.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#5A5A5A]">
                          {deleted.connection.name}
                        </p>
                        <p className="text-[10px] text-[#A89582]">
                          {daysLeft} {daysLeft === 1 ? 'day' : 'days'} remaining
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                    onClick={() =>
                    handleRestoreConnection(deleted.connection.id)
                    }
                    className="text-xs font-bold uppercase tracking-[0.1em] text-[#8CA9C4] hover:text-[#7A98B3] transition-colors px-3 py-1.5">

                        Restore
                      </button>
                      <button
                    onClick={() =>
                    handlePermanentDelete(deleted.connection.id)
                    }
                    className="text-xs text-[#8CA9C4] hover:text-red-500 transition-colors px-2 py-1.5">

                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>);

          })}
            </div>
        }
        </div>
      }
    </div>);

}