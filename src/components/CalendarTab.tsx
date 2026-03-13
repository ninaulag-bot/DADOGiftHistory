import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Cake,
  Heart,
  Star,
  Plus,
  X,
  Mail,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Baby,
  GraduationCap,
  Trophy,
  CalendarDays,
  List,
  Trash2,
} from 'lucide-react';
import { Button } from './ui/Button';
import { CustomDropdown } from './ui/CustomDropdown';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Select } from './ui/Select';
// --- Types ---
type EventType =
'birthday' |
'anniversary' |
'wedding' |
'retirement' |
'graduation' |
'baby' |
'holiday' |
'reminder';
interface CalendarEvent {
  id: number;
  date: number;
  month: number; // 0-11
  year: number;
  title: string;
  type: EventType;
  person?: string;
  notes?: string;
  reminders: {
    email: boolean;
    sms: boolean;
    timing: ('1_week' | '3_days' | '1_day' | 'day_of' | '1_hour')[];
  };
}

const TIMING_OPTIONS: { value: CalendarEvent['reminders']['timing'][number]; label: string }[] = [
  { value: '1_week', label: '1 week before' },
  { value: '3_days', label: '3 days before' },
  { value: '1_day', label: '1 day before' },
  { value: 'day_of', label: 'Day of event' },
  { value: '1_hour', label: '1 hour before' },
];
// --- Mock Data ---
const INITIAL_EVENTS: CalendarEvent[] = [
{
  id: 1,
  date: 10,
  month: 0,
  year: 2026,
  title: "Sarah's Birthday",
  type: 'birthday',
  person: 'Sarah M.',
  reminders: {
    email: true,
    sms: false,
    timing: ['1_week']
  }
},
{
  id: 2,
  date: 14,
  month: 1,
  year: 2026,
  title: "Valentine's Day",
  type: 'holiday',
  reminders: {
    email: false,
    sms: false,
    timing: ['1_day']
  }
},
{
  id: 3,
  date: 18,
  month: 2,
  year: 2026,
  title: 'Wedding Anniversary',
  type: 'anniversary',
  person: 'Mom & Dad',
  reminders: {
    email: true,
    sms: true,
    timing: ['3_days']
  }
},
{
  id: 4,
  date: 5,
  month: 3,
  year: 2026,
  title: 'Baby Due Date',
  type: 'baby',
  person: 'Jessica',
  reminders: {
    email: true,
    sms: true,
    timing: ['1_week']
  }
},
{
  id: 5,
  date: 22,
  month: 4,
  year: 2026,
  title: 'Graduation',
  type: 'graduation',
  person: 'Michael',
  reminders: {
    email: true,
    sms: false,
    timing: ['1_week']
  }
},
{
  id: 6,
  date: 15,
  month: 5,
  year: 2026,
  title: 'Retirement Party',
  type: 'retirement',
  person: 'Uncle Bob',
  reminders: {
    email: true,
    sms: false,
    timing: ['3_days']
  }
},
{
  id: 7,
  date: 12,
  month: 6,
  year: 2026,
  title: 'Wedding',
  type: 'wedding',
  person: 'Alice & Tom',
  reminders: {
    email: true,
    sms: true,
    timing: ['1_week']
  }
}];

const MONTH_NAMES = [
'January',
'February',
'March',
'April',
'May',
'June',
'July',
'August',
'September',
'October',
'November',
'December'];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// --- Helpers ---
function getEventIcon(type: EventType, className = 'h-3.5 w-3.5') {
  const cls = className;
  switch (type) {
    case 'birthday':
      return <Cake className={cls} />;
    case 'anniversary':
      return <Heart className={cls} />;
    case 'wedding':
      return <Heart className={cls} />;
    case 'retirement':
      return <Trophy className={cls} />;
    case 'graduation':
      return <GraduationCap className={cls} />;
    case 'baby':
      return <Baby className={cls} />;
    case 'holiday':
      return <Star className={cls} />;
    case 'reminder':
      return <Gift className={cls} />;
    default:
      return <Gift className={cls} />;
  }
}
function getEventColor(type: EventType) {
  switch (type) {
    case 'birthday':
      return 'bg-[#D4A574]/20 text-[#8B6914]';
    case 'anniversary':
      return 'bg-[#C9A0A0]/20 text-[#8B4545]';
    case 'wedding':
      return 'bg-[#B8A0C9]/20 text-[#6B458B]';
    case 'retirement':
      return 'bg-[#A0C9C9]/20 text-[#458B8B]';
    case 'graduation':
      return 'bg-[#A0B8C9]/20 text-[#45678B]';
    case 'baby':
      return 'bg-[#C9A0B8]/20 text-[#8B4567]';
    case 'holiday':
      return 'bg-[#A0B8C9]/20 text-[#45678B]';
    case 'reminder':
      return 'bg-[#A0C9A0]/20 text-[#456B45]';
    default:
      return 'bg-[#D8CEC1] text-[#5A5A5A]';
  }
}
function getEventDotColor(type: EventType) {
  switch (type) {
    case 'birthday':
      return 'bg-[#D4A574]';
    case 'anniversary':
      return 'bg-[#C9A0A0]';
    case 'wedding':
      return 'bg-[#9D74D4]';
    case 'retirement':
      return 'bg-[#74D4D4]';
    case 'graduation':
      return 'bg-[#749DD4]';
    case 'baby':
      return 'bg-[#D4749D]';
    case 'holiday':
      return 'bg-[#A0B8C9]';
    case 'reminder':
      return 'bg-[#A0C9A0]';
    default:
      return 'bg-[#8A8A8A]';
  }
}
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

function MultiSelectTimingDropdown({
  value,
  onChange,
  placeholder = 'Select when to remind',
  className = '',
}: {
  value: CalendarEvent['reminders']['timing'];
  onChange: (timings: CalendarEvent['reminders']['timing']) => void;
  placeholder?: string;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  useEffect(() => {
    if (isOpen && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isOpen]);
  const toggle = (opt: CalendarEvent['reminders']['timing'][number]) => {
    if (value.includes(opt)) {
      onChange(value.filter((t) => t !== opt));
    } else {
      onChange([...value, opt]);
    }
  };
  const displayText = value.length
    ? value.map((v) => TIMING_OPTIONS.find((o) => o.value === v)?.label ?? v).join(', ')
    : placeholder;
  return (
    <div ref={ref} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 h-[48px] pl-3 pr-3 py-3 text-left text-sm font-sans text-black bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none"
      >
        <span className={`truncate ${value.length ? '' : 'text-gray-500'}`}>{displayText}</span>
        <span className="flex items-center justify-center shrink-0 text-[#8CA9C4]" aria-hidden>
          {isOpen ? <ChevronUp className="h-5 w-5" strokeWidth={2} /> : <ChevronDown className="h-5 w-5" strokeWidth={2} />}
        </span>
      </button>
      {isOpen && (
        <div
          ref={panelRef}
          className="absolute top-full left-0 right-0 z-[100] mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain"
        >
          {TIMING_OPTIONS.map((opt) => {
            const checked = value.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggle(opt.value)}
                className="w-full flex items-center gap-3 px-3 h-[48px] text-left text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors"
              >
                <span className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-none border border-[0.5px] border-[#A89888] bg-white transition-colors ${checked ? 'bg-[#A8BFD4]' : ''}`}>
                  {checked && (
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
// --- Components ---
function MiniCalendar({
  month,
  year,
  events,
  onMonthClick
}: {
  month: number;
  year: number;
  events: CalendarEvent[];
  onMonthClick?: (month: number) => void;
}) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const content = (
    <>
      <h3 className="text-sm font-semibold text-[#1C1C28] mb-2 text-center">
        {MONTH_NAMES[month]}
      </h3>
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {DAY_NAMES.map((d) => (
          <span key={d} className="text-[10px] text-[#8A8A8A]">
            {d.charAt(0)}
          </span>
        ))}
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1;
          const dayEvents = events.filter(
            (e) => e.date === date && e.month === month && e.year === year
          );
          return (
            <div
              key={date}
              className="h-7 flex items-center justify-center relative"
            >
              <span
                className={`text-xs ${dayEvents.length > 0 ? 'font-bold text-[#1C1C28]' : 'text-[#5A5A5A]'}`}
              >
                {date}
              </span>
              {dayEvents.length > 0 && (
                <div className="absolute bottom-0.5 flex gap-0.5">
                  {dayEvents.slice(0, 3).map((e) => (
                    <div
                      key={e.id}
                      className={`w-1 h-1 rounded-full ${getEventDotColor(e.type)}`}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
  const className =
    'bg-white/40 rounded-none border border-[#D8CEC1]/40 min-w-[200px] w-full p-5 sm:p-6 text-left';
  if (onMonthClick) {
    return (
      <button
        type="button"
        onClick={() => onMonthClick(month)}
        className={className}
      >
        {content}
      </button>
    );
  }
  return <div className={className}>{content}</div>;
}
// --- Main Component ---
export function CalendarTab() {
  const [view, setView] = useState<'1M' | '3M' | '6M' | '1Y'>('1Y');
  const [calendarMode, setCalendarMode] = useState<'calendar' | 'list'>(
    'calendar'
  );
  const [currentMonth, setCurrentMonth] = useState(0); // Jan 2026
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showMonthModal, setShowMonthModal] = useState(false);
  const [monthModalMonth, setMonthModalMonth] = useState(0);
  const [monthModalYear, setMonthModalYear] = useState(2026);
  const [editingEventId, setEditingEventId] = useState<number | null>(null);
  const [viewingEvent, setViewingEvent] = useState<CalendarEvent | null>(null);
  // Add Event Form State
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventMonth, setNewEventMonth] = useState('0');
  const [newEventDay, setNewEventDay] = useState('1');
  const [newEventYear, setNewEventYear] = useState('2026');
  const [newEventType, setNewEventType] = useState<EventType>('birthday');
  const [newEventPerson, setNewEventPerson] = useState('');
  const [newEventNotes, setNewEventNotes] = useState('');
  const [newEventCustomType, setNewEventCustomType] = useState('');
  const [newEventEmailReminder, setNewEventEmailReminder] = useState(true);
  const [newEventSmsReminder, setNewEventSmsReminder] = useState(false);
  const [newEventReminderTimings, setNewEventReminderTimings] =
  useState<CalendarEvent['reminders']['timing']>(['1_week']);
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const handlePrev = () => {
    if (view === '1M') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      setCurrentYear(currentYear - 1);
    }
    setSelectedDate(null);
    setShowDateModal(false);
  };
  const handleNext = () => {
    if (view === '1M') {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    } else {
      setCurrentYear(currentYear + 1);
    }
    setSelectedDate(null);
    setShowDateModal(false);
  };
  const handleDateClick = (date: number) => {
    setSelectedDate(date);
    setShowDateModal(true);
  };
  const openAddEventForSelectedDay = () => {
    if (selectedDate == null) return;
    setNewEventMonth(String(currentMonth));
    setNewEventDay(String(selectedDate));
    setNewEventYear(String(currentYear));
    setEditingEventId(null);
    setShowDateModal(false);
    setShowAddModal(true);
  };
  const handleAddEvent = () => {
    const newEvent: CalendarEvent = {
      id: Date.now(),
      title:
      newEventType === 'reminder' && newEventCustomType ?
      newEventCustomType :
      newEventTitle,
      date: parseInt(newEventDay),
      month: parseInt(newEventMonth),
      year: parseInt(newEventYear),
      type: newEventType,
      person: newEventPerson,
      notes: newEventNotes,
      reminders: {
        email: newEventEmailReminder,
        sms: newEventSmsReminder,
        timing: newEventReminderTimings
      }
    };
    setEvents([...events, newEvent]);
    setShowAddModal(false);
    resetForm();
  };
  const resetForm = () => {
    setNewEventTitle('');
    setNewEventPerson('');
    setNewEventNotes('');
    setNewEventCustomType('');
    setNewEventEmailReminder(true);
    setNewEventSmsReminder(false);
    setNewEventReminderTimings(['1_week']);
    setNewEventMonth('0');
    setNewEventDay('1');
    setNewEventYear('2026');
    setNewEventType('birthday');
  };
  const handleEditEvent = (evt: CalendarEvent) => {
    setEditingEventId(evt.id);
    setNewEventTitle(evt.title);
    setNewEventMonth(String(evt.month));
    setNewEventDay(String(evt.date));
    setNewEventYear(String(evt.year));
    setNewEventType(evt.type);
    setNewEventPerson(evt.person || '');
    setNewEventNotes(evt.notes || '');
    setNewEventCustomType(evt.type === 'reminder' ? evt.title : '');
    setNewEventEmailReminder(evt.reminders.email);
    setNewEventSmsReminder(evt.reminders.sms);
    setNewEventReminderTimings(evt.reminders.timing);
    setShowAddModal(true);
    setShowDateModal(false);
  };
  const handleSaveEdit = () => {
    if (!editingEventId) return;
    setEvents(
      events.map((e) =>
      e.id === editingEventId ?
      {
        ...e,
        title:
        newEventType === 'reminder' && newEventCustomType ?
        newEventCustomType :
        newEventTitle,
        date: parseInt(newEventDay),
        month: parseInt(newEventMonth),
        year: parseInt(newEventYear),
        type: newEventType,
        person: newEventPerson,
        notes: newEventNotes,
        reminders: {
          email: newEventEmailReminder,
          sms: newEventSmsReminder,
          timing: newEventReminderTimings
        }
      } :
      e
      )
    );
    setShowAddModal(false);
    setEditingEventId(null);
    resetForm();
  };
  const handleDeleteEvent = (eventId: number) => {
    setEvents(events.filter((e) => e.id !== eventId));
    setShowAddModal(false);
    setEditingEventId(null);
    resetForm();
  };
  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingEventId(null);
    resetForm();
  };
  const toggleReminder = (
  eventId: number,
  type: 'email' | 'sms',
  value: boolean) =>
  {
    setEvents(
      events.map((e) =>
      e.id === eventId ?
      {
        ...e,
        reminders: {
          ...e.reminders,
          [type]: value
        }
      } :
      e
      )
    );
  };
  const updateReminderTimings = (
  eventId: number,
  timings: CalendarEvent['reminders']['timing']) =>
  {
    setEvents(
      events.map((e) =>
      e.id === eventId ?
      {
        ...e,
        reminders: {
          ...e.reminders,
          timing: timings
        }
      } :
      e
      )
    );
  };
  const monthEvents = events.filter(
    (e) => e.month === currentMonth && e.year === currentYear
  );
  const getEventsForDate = (date: number) =>
  monthEvents.filter((e) => e.date === date);
  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  // Upcoming events in the next 45 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in45Days = new Date(today);
  in45Days.setDate(in45Days.getDate() + 45);
  const upcomingEvents = [...events].
  filter((e) => {
    const eventDate = new Date(e.year, e.month, e.date);
    return eventDate >= today && eventDate <= in45Days;
  }).
  sort((a, b) => {
    const dateA = new Date(a.year, a.month, a.date).getTime();
    const dateB = new Date(b.year, b.month, b.date).getTime();
    return dateA - dateB;
  });
  const getDaysUntil = (e: CalendarEvent) => {
    const eventDate = new Date(e.year, e.month, e.date);
    const diffTime = eventDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };
  const UpcomingSummary = () => {
    if (upcomingEvents.length === 0) return null;
    return (
      <div className="mb-6 bg-white border border-[#D8CEC1] border-[0.5px] rounded-none p-6">
        <div className="flex items-center gap-2 mb-5">
          <CalendarDays className="h-4 w-4 text-[#8CA9C4]" />
          <h4 className="text-sm font-medium tracking-[0.15em] text-[#5A5A5A]">
            Coming Up — Next 45 Days
          </h4>
        </div>
        <div className="flex flex-wrap gap-3">
          {upcomingEvents.map((evt) => {
            const daysUntil = getDaysUntil(evt);
            const daysLabel =
            daysUntil === 0 ?
            'Today' :
            daysUntil === 1 ?
            'Tomorrow' :
            `${daysUntil}d`;
            return (
              <div
                key={evt.id}
                className="flex items-center gap-3 px-3 py-1.5 rounded-none text-xs font-medium bg-[#8CA9C4]/15 text-[#8CA9C4]">

                <span className="flex-shrink-0">{getEventIcon(evt.type)}</span>
                <span className="truncate max-w-[140px]">{evt.title}</span>
                <span className="text-[10px] opacity-60 font-normal">
                  {MONTH_NAMES[evt.month].slice(0, 3)} {evt.date}
                </span>
                <span className="text-[10px] font-bold opacity-80">
                  {daysLabel}
                </span>
              </div>);

          })}
        </div>
      </div>);

  };
  const handleDateClickInMonthModal = (date: number) => {
    setCurrentMonth(monthModalMonth);
    setCurrentYear(monthModalYear);
    setSelectedDate(date);
    setShowMonthModal(false);
    setShowDateModal(true);
  };

  // Logic for multi-month views
  const renderMultiMonthView = () => {
    let monthsToShow: number[] = [];
    if (view === '3M') monthsToShow = [0, 1, 2];
    else if (view === '6M') monthsToShow = [0, 1, 2, 3, 4, 5];
    else if (view === '1Y')
      monthsToShow = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const gridClass =
      view === '3M'
        ? 'grid grid-cols-1 md:grid-cols-3 gap-6'
        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6';
    return (
      <div className={gridClass}>
        {monthsToShow.map((m) => (
          <MiniCalendar
            key={m}
            month={m}
            year={currentYear}
            events={events}
            onMonthClick={(monthIdx) => {
              setMonthModalMonth(monthIdx);
              setMonthModalYear(currentYear);
              setShowMonthModal(true);
            }}
          />
        ))}
      </div>
    );
  };
  return (
    <div>
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 pb-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: calendar/list toggle */}
          <div className="flex gap-1.5 flex-shrink-0" style={{ fontFamily: "'Karla', sans-serif" }}>
            <button
              onClick={() => setCalendarMode('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 border transition-colors text-[10px] font-semibold uppercase tracking-[0.12em] ${calendarMode === 'list' ? 'border-[#8CA9C4] bg-[#8CA9C4] text-white' : 'border-[#A89582] bg-transparent text-[#A89582] hover:border-[#8CA9C4] hover:text-[#8CA9C4]'}`}
              aria-label="List view">
              <List className="h-3 w-3" />
              List
            </button>
            <button
              onClick={() => setCalendarMode('calendar')}
              className={`flex items-center gap-1.5 px-3 py-1.5 border transition-colors text-[10px] font-semibold uppercase tracking-[0.12em] ${calendarMode === 'calendar' ? 'border-[#8CA9C4] bg-[#8CA9C4] text-white' : 'border-[#A89582] bg-transparent text-[#A89582] hover:border-[#8CA9C4] hover:text-[#8CA9C4]'}`}
              aria-label="Calendar view">
              <CalendarDays className="h-3 w-3" />
              Calendar
            </button>
          </div>

          {/* Center: 1M/3M/6M/1Y — only visible in calendar mode */}
          <div
            className={`flex gap-1.5 flex-wrap transition-opacity duration-200 ${calendarMode === 'calendar' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            style={{ fontFamily: "'Karla', sans-serif" }}>
            {(['1M', '3M', '6M', '1Y'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 border transition-colors text-[10px] font-semibold uppercase tracking-[0.12em] ${view === v ? 'border-[#8CA9C4] bg-[#8CA9C4] text-white' : 'border-[#A89582] bg-transparent text-[#A89582] hover:border-[#8CA9C4] hover:text-[#8CA9C4]'}`}>
                {v}
              </button>
            ))}
          </div>

          {/* Right: Add Date */}
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#D8CEC1] text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8A8A8A] hover:border-[#1C1C28] hover:text-[#1C1C28] transition-colors bg-transparent"
            style={{
              fontFamily: "'Karla', sans-serif"
            }}
            onClick={() => setShowAddModal(true)}>

            <Plus className="h-3 w-3" />
            Add Date
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mt-6 min-h-[400px] px-4 sm:px-6 lg:px-8 pt-2 pb-6">
        {calendarMode === 'list' /* List View */ ?
        (() => {
          const sortedEvents = [...events].sort((a, b) => {
            const dateA = new Date(a.year, a.month, a.date).getTime();
            const dateB = new Date(b.year, b.month, b.date).getTime();
            return dateA - dateB;
          });
          // Group events by month/year
          const grouped: {
            key: string;
            label: string;
            events: CalendarEvent[];
          }[] = [];
          sortedEvents.forEach((evt) => {
            const key = `${evt.year}-${evt.month}`;
            const label = `${MONTH_NAMES[evt.month]} ${evt.year}`;
            const existing = grouped.find((g) => g.key === key);
            if (existing) {
              existing.events.push(evt);
            } else {
              grouped.push({
                key,
                label,
                events: [evt]
              });
            }
          });
          return (
            <div className="space-y-8">
                <UpcomingSummary />
                {grouped.map((group) =>
              <div key={group.key}>
                    <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif"
                  }}
                  className="text-lg font-normal text-[#1C1C28] mb-2 pb-1">

                      {group.label}
                    </h3>
                    <div className="pt-1 space-y-3">
                      {group.events.map((evt) =>
                  <div
                    key={evt.id}
                    className={`flex items-center gap-5 px-6 py-5 cursor-pointer transition-all duration-200 hover:[box-shadow:0_-3px_0_0_#8CA9C4,0_8px_24px_-4px_rgba(0,0,0,0.10)] hover:-translate-y-0.5 border border-[0.5px] border-[#D8CEC1] ${getEventColor(evt.type)}`}
                    onClick={() => setViewingEvent(evt)}
                    role="button"
                    tabIndex={0}>

                          <div className="flex-shrink-0 p-2 rounded-full bg-white/50">
                            {getEventIcon(evt.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold">{evt.title}</p>
                            {evt.person &&
                      <p className="text-xs opacity-70 mt-0.5">
                                {evt.person}
                              </p>
                      }
                          </div>
                          <div className="flex-shrink-0 text-right">
                            <p className="text-sm font-medium">
                              {MONTH_NAMES[evt.month]} {evt.date}
                            </p>
                            <p className="text-[10px] uppercase tracking-wider opacity-50 mt-0.5">
                              {evt.type}
                            </p>
                          </div>
                          <div className="flex-shrink-0 flex items-center gap-1.5">
                            {evt.reminders.email &&
                      <Mail className="h-3.5 w-3.5 opacity-40" />
                      }
                            {evt.reminders.sms &&
                      <MessageSquare className="h-3.5 w-3.5 opacity-40" />
                      }
                          </div>
                          <div className="flex-shrink-0">
                            <span className="text-xs text-[#8A8A8A] opacity-0 group-hover:opacity-100">
                              Edit
                            </span>
                          </div>
                        </div>
                  )}
                    </div>
                  </div>
              )}
                {events.length === 0 &&
              <div className="flex flex-col items-center justify-center py-16 text-center">
                    <p className="text-sm text-[#8A8A8A]">No events yet</p>
                    <p className="text-xs text-[#C4C0B8] mt-1">
                      Add a date to get started
                    </p>
                  </div>
              }
              </div>);

        })() :

        <>
            {/* Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
              onClick={handlePrev}
              className="p-2 rounded-none hover:bg-[#E8E4DE] transition-colors">

                <ChevronLeft className="h-5 w-5 text-[#8CA9C4]" />
              </button>
              <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif"
              }}
              className="text-2xl font-normal text-[#1C1C28]">

                {view === '1M' ? MONTH_NAMES[currentMonth] : ''} {currentYear}
              </h2>
              <button
              onClick={handleNext}
              className="p-2 rounded-none hover:bg-[#E8E4DE] transition-colors">

                <ChevronRight className="h-5 w-5 text-[#8CA9C4]" />
              </button>
            </div>

            <UpcomingSummary />

            {/* Full-Width Calendar */}
            {view === '1M' ?
          <>
                {/* Day Headers */}
                <div className="grid grid-cols-7 mb-2">
                  {DAY_NAMES.map((day) =>
              <div
                key={day}
                className="text-center text-xs font-medium text-[#8A8A8A] py-2">

                      {day}
                    </div>
              )}
                </div>

                {/* 1M Grid - Full Width */}
                <div className="grid grid-cols-7 gap-px bg-[#8CA9C4]/30 rounded-none overflow-hidden border border-[#8CA9C4]/30 border-[0.5px]">
                  {Array.from({
                length: firstDayOfMonth
              }).map((_, i) =>
              <div
                key={`empty-${i}`}
                className="bg-white p-1.5 sm:p-2 min-h-[60px] sm:min-h-[100px] md:min-h-[120px]" />

              )}
                  {Array.from({
                length: daysInMonth
              }).map((_, i) => {
                const date = i + 1;
                const dayEvents = getEventsForDate(date);
                const isSelected = selectedDate === date;
                const isToday =
                date === 7 && currentMonth === 0 && currentYear === 2026;
                return (
                  <button
                    key={date}
                    onClick={() => handleDateClick(date)}
                    className={`bg-white p-1.5 sm:p-2 min-h-[60px] sm:min-h-[100px] md:min-h-[120px] text-left transition-colors relative hover:bg-[#8CA9C4]/10 flex flex-col items-start ${isSelected ? 'bg-[#8CA9C4]/15 ring-1 ring-[#8CA9C4]/40 z-10' : ''}`}>

                        <span
                          className={`text-[10px] sm:text-xs font-medium inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full mb-0.5 sm:mb-1 flex-shrink-0 ${isToday ? 'bg-[#8CA9C4] text-white' : isSelected ? 'text-[#1C1C28] font-bold' : 'text-[#5A5A5A]'}`}>
                          {date}
                        </span>
                        <div className="w-full flex flex-col gap-0.5 sm:gap-1 items-center justify-center">
                          {dayEvents.slice(0, 2).map((evt) =>
                      <div
                        key={evt.id}
                        className={`hidden sm:flex items-center gap-1 text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded-none truncate ${getEventColor(evt.type)}`}>

                              <span className="flex-shrink-0 hidden md:block">
                                {getEventIcon(evt.type)}
                              </span>
                              <span className="truncate">{evt.title}</span>
                            </div>
                      )}
                          {/* Mobile: show dots only */}
                          {dayEvents.length > 0 &&
                      <div className="flex gap-0.5 sm:hidden mt-0.5">
                              {dayEvents.slice(0, 3).map((e) =>
                        <div
                          key={e.id}
                          className={`w-1.5 h-1.5 rounded-full ${getEventDotColor(e.type)}`} />

                        )}
                            </div>
                      }
                          {dayEvents.length > 2 &&
                      <span className="hidden sm:block text-[10px] text-[#8A8A8A] pl-1">
                              +{dayEvents.length - 2} more
                            </span>
                      }
                        </div>
                      </button>);

              })}
                </div>

                {/* Legend — colored squares under 1M view */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-4">
                  {[
                    { type: 'birthday' as const, label: 'Birthday' },
                    { type: 'anniversary' as const, label: 'Anniversary' },
                    { type: 'wedding' as const, label: 'Wedding' },
                    { type: 'graduation' as const, label: 'Graduation' },
                    { type: 'baby' as const, label: 'Baby' },
                    { type: 'retirement' as const, label: 'Retirement' },
                    { type: 'holiday' as const, label: 'Holiday' },
                    { type: 'reminder' as const, label: 'Reminder' },
                  ].map(({ type, label }) => (
                    <div key={type} className="flex items-center gap-3">
                      <span
                        className={`w-[10px] h-[10px] shrink-0 rounded-none ${getEventDotColor(type)}`}
                      />
                      <span className="text-xs text-[#8A8A8A]">{label}</span>
                    </div>
                  ))}
                </div>
              </> :

          renderMultiMonthView()
          }
          </>
        }
      </div>

      {/* Event View Modal */}
      {viewingEvent &&
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
        onClick={() => setViewingEvent(null)}>

          <div
          className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}>

            <div className="flex items-center justify-between p-8 sm:p-10 border-b border-[#D8CEC1] flex-shrink-0">
              <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif"
              }}
              className="text-3xl text-[#1C1C28]">

                {viewingEvent.title}
              </h3>
              <button
              onClick={() => setViewingEvent(null)}
              className="text-[#8A8A8A] hover:text-[#1C1C28] transition-colors">

                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-8 sm:p-10 pb-12 sm:pb-14 space-y-6 sm:space-y-8 overflow-y-auto flex-1">
              {/* Event Card */}
              <div className="px-6 sm:px-10 py-6 sm:py-8">
                <div
                  className={`flex items-start gap-4 p-5 rounded-none ${getEventColor(viewingEvent.type)}`}>

                <div className="mt-0.5 p-2.5 rounded-full bg-white/50">
                  {getEventIcon(viewingEvent.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-lg font-semibold">{viewingEvent.title}</p>
                  {viewingEvent.person &&
                <p className="text-sm opacity-70 mt-1">
                      {viewingEvent.person}
                    </p>
                }
                  <p className="text-sm font-medium mt-2">
                    {MONTH_NAMES[viewingEvent.month]} {viewingEvent.date},{' '}
                    {viewingEvent.year}
                  </p>
                  <p className="text-xs opacity-50 mt-1 capitalize">
                    {viewingEvent.type}
                  </p>
                </div>
              </div>
              </div>

              {/* Notes */}
              {viewingEvent.notes &&
            <div className="p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#8A8A8A] mb-2 uppercase tracking-wider">
                    Notes
                  </p>
                  <p className="text-sm text-[#1C1C28] italic">
                    {viewingEvent.notes}
                  </p>
                </div>
            }

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-medium text-[#8A8A8A] mb-1.5 uppercase tracking-wider">
                    Event Type
                  </p>
                  <p className="text-sm text-[#1C1C28] capitalize">
                    {viewingEvent.type === 'reminder' ?
                  'Other Reminder' :
                  viewingEvent.type === 'baby' ?
                  'Baby Due Date' :
                  viewingEvent.type}
                  </p>
                </div>
                {viewingEvent.person &&
              <div className="p-6 sm:p-8">
                    <p className="text-xs font-medium text-[#8A8A8A] mb-1.5 uppercase tracking-wider">
                      Person / Relationship
                    </p>
                    <p className="text-sm text-[#1C1C28]">
                      {viewingEvent.person}
                    </p>
                  </div>
              }
              </div>

              {/* Reminder Settings */}
              <div className="p-8 sm:p-10">
                <p className="text-xs font-medium text-[#8A8A8A] mb-3 uppercase tracking-wider">
                  Reminders
                </p>
                <div className="space-y-0">
                  <div className="flex items-center justify-between pb-3 border-b border-[#D8CEC1]/70">
                    <div className="flex items-center gap-3 text-sm text-[#1C1C28]">
                      <Mail className="h-5 w-5 text-[#8CA9C4]" />
                      Email
                    </div>
                    <Toggle
                      enabled={viewingEvent.reminders.email}
                      onToggle={() => {
                        toggleReminder(viewingEvent.id, 'email', !viewingEvent.reminders.email);
                        setViewingEvent((prev) => prev ? { ...prev, reminders: { ...prev.reminders, email: !prev.reminders.email } } : null);
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-[#D8CEC1]/70">
                    <div className="flex items-center gap-3 text-sm text-[#1C1C28]">
                      <MessageSquare className="h-5 w-5 text-[#8CA9C4]" />
                      SMS
                    </div>
                    <Toggle
                      enabled={viewingEvent.reminders.sms}
                      onToggle={() => {
                        toggleReminder(viewingEvent.id, 'sms', !viewingEvent.reminders.sms);
                        setViewingEvent((prev) => prev ? { ...prev, reminders: { ...prev.reminders, sms: !prev.reminders.sms } } : null);
                      }}
                    />
                  </div>
                  <div className="pt-3">
                    <p className="text-xs font-medium text-[#8A8A8A] mb-1.5 uppercase tracking-wider">When to remind</p>
                    <MultiSelectTimingDropdown
                      value={viewingEvent.reminders.timing}
                      onChange={(timings) => {
                        updateReminderTimings(viewingEvent.id, timings);
                        setViewingEvent((prev) => prev ? { ...prev, reminders: { ...prev.reminders, timing: timings } } : null);
                      }}
                      placeholder="Select when to remind"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 sm:px-10 pt-8 pb-8 sm:pt-10 sm:pb-10 border-t border-[#D8CEC1] flex items-center justify-between flex-shrink-0">
              <button
              onClick={() => {
                const evt = viewingEvent;
                setViewingEvent(null);
                handleDeleteEvent(evt.id);
              }}
              className="text-xs font-medium text-red-400 hover:text-red-600 transition-colors uppercase tracking-[0.1em]">

                Delete
              </button>
              <div className="flex items-center gap-3">
                <button
                onClick={() => setViewingEvent(null)}
                className="text-xs font-medium text-[#5A5A5A] hover:text-[#1C1C28] transition-colors uppercase tracking-[0.1em]">

                  Close
                </button>
                <button
                onClick={() => {
                  const evt = viewingEvent;
                  setViewingEvent(null);
                  handleEditEvent(evt);
                }}
                className="flex items-center justify-center rounded-none px-[32px] py-[8px] bg-[#1A2530] hover:bg-[#2a3540] text-white font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors"
                style={{
                  fontFamily: "'Karla', sans-serif"
                }}>

                  Edit Event
                </button>
              </div>
            </div>
          </div>
        </div>
      }

      {/* Month popup (from 3M/6M/1Y month click) */}
      {showMonthModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
          onClick={() => setShowMonthModal(false)}
        >
          <div
            className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 sm:p-6 md:p-5 flex-shrink-0">
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-2xl sm:text-3xl text-[#1C1C28] py-1 md:py-0"
              >
                {MONTH_NAMES[monthModalMonth]} {monthModalYear}
              </h3>
              <button
                onClick={() => setShowMonthModal(false)}
                className="text-[#8A8A8A] hover:text-[#1C1C28] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <div className="grid grid-cols-7 mb-2">
                {DAY_NAMES.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs font-medium text-[#8A8A8A] py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-px bg-[#8CA9C4]/30 rounded-none overflow-hidden border border-[#8CA9C4]/30 border-[0.5px]">
                {Array.from({
                  length: new Date(monthModalYear, monthModalMonth, 1).getDay(),
                }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="bg-white p-1.5 sm:p-2 min-h-[60px] sm:min-h-[100px] md:min-h-[120px]"
                  />
                ))}
                {Array.from({
                  length: new Date(monthModalYear, monthModalMonth + 1, 0).getDate(),
                }).map((_, i) => {
                  const date = i + 1;
                  const dayEvents = events.filter(
                    (e) =>
                      e.date === date &&
                      e.month === monthModalMonth &&
                      e.year === monthModalYear
                  );
                  const isToday =
                    date === 7 &&
                    monthModalMonth === 0 &&
                    monthModalYear === 2026;
                  return (
                    <button
                      key={date}
                      type="button"
                      onClick={() => handleDateClickInMonthModal(date)}
                      className="bg-white p-1.5 sm:p-2 min-h-[60px] sm:min-h-[100px] md:min-h-[120px] text-left transition-colors relative hover:bg-[#8CA9C4]/10 flex flex-col items-start"
                    >
                      <span
                        className={`text-[10px] sm:text-xs font-medium inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full mb-0.5 sm:mb-1 flex-shrink-0 ${
                          isToday ? 'bg-[#A8C4DC] text-white' : 'text-[#5A5A5A]'
                        }`}
                      >
                        {date}
                      </span>
                      {dayEvents.length > 0 && (
                        <div className="w-full flex flex-col gap-0.5 sm:gap-1 overflow-hidden">
                          {dayEvents.slice(0, 3).map((evt) => (
                            <div
                              key={evt.id}
                              className={`flex items-center gap-1 text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded-none truncate min-w-0 ${getEventColor(evt.type)}`}
                            >
                              <span className="flex-shrink-0">{getEventIcon(evt.type)}</span>
                              <span className="truncate">{evt.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Date Detail Modal */}
      {showDateModal && selectedDate &&
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
        onClick={() => {
          setShowDateModal(false);
          setSelectedDate(null);
        }}>

          <div
          className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}>

            <div className="flex items-center justify-between p-4 sm:p-5 flex-shrink-0">
              <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif"
              }}
              className="text-3xl text-[#1C1C28]">

                {MONTH_NAMES[currentMonth]} {selectedDate}, {currentYear}
              </h3>
              <button
              onClick={() => {
                setShowDateModal(false);
                setSelectedDate(null);
              }}
              className="text-[#8A8A8A] hover:text-[#1C1C28] transition-colors">

                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {selectedEvents.length > 0 ?
            selectedEvents.map((evt) =>
            <div key={evt.id} className="p-5 sm:p-6 space-y-4">
                    {/* Event Card */}
                    <div
                className={`flex items-start gap-4 p-5 sm:p-6 rounded-none ${getEventColor(evt.type)}`}>

                      <div className="mt-0.5 p-2 rounded-full bg-white/50">
                        {getEventIcon(evt.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-semibold">{evt.title}</p>
                        {evt.person &&
                  <p className="text-sm opacity-70 mt-0.5">
                            {evt.person}
                          </p>
                  }
                        {evt.notes &&
                  <p className="text-sm opacity-60 mt-1 italic">
                            {evt.notes}
                          </p>
                  }
                        <p className="text-xs opacity-50 mt-2 capitalize">
                          {evt.type}
                        </p>
                      </div>
                      <button
                  onClick={() => handleEditEvent(evt)}
                  className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-none bg-white/60 hover:bg-white transition-colors text-[#1C1C28]">

                        Edit
                      </button>
                    </div>

                    {/* Reminder Settings */}
                    <div className="bg-[#F0EDE8] rounded-none p-5 sm:p-6">
                      <p className="text-xs font-medium text-[#8A8A8A] mb-3 uppercase tracking-wider">
                        Reminders
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
<div className="flex items-center gap-3 text-sm text-[#1C1C28]">
                            <Mail className="h-5 w-5 text-[#8CA9C4]" />
                            Email
                          </div>
                          <Toggle
                            enabled={evt.reminders.email}
                      onToggle={() =>
                      toggleReminder(
                        evt.id,
                        'email',
                        !evt.reminders.email
                      )
                      } />

                        </div>
                        <div className="flex items-center justify-between">
<div className="flex items-center gap-3 text-sm text-[#1C1C28]">
                            <MessageSquare className="h-5 w-5 text-[#8CA9C4]" />
                            SMS
                          </div>
                          <Toggle
                            enabled={evt.reminders.sms}
                      onToggle={() =>
                      toggleReminder(evt.id, 'sms', !evt.reminders.sms)
                      } />

                        </div>
                        <div className="pt-1">
                          <MultiSelectTimingDropdown
                            value={evt.reminders.timing}
                            onChange={(timings) => updateReminderTimings(evt.id, timings)}
                            placeholder="Select when to remind"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
            ) :

            <p className="text-sm text-[#8A8A8A] italic text-center py-4">
                  No events scheduled for this day.
                </p>
            }
            </div>
            <div className="py-4 sm:py-5 border-t border-[#D8CEC1] flex-shrink-0 flex justify-end items-end pl-5 pr-5 sm:pl-6 sm:pr-6">
              <Button
                onClick={openAddEventForSelectedDay}
                className="w-full sm:w-auto"
              >
                Add Important Date
              </Button>
            </div>
          </div>
        </div>
      }

      {/* Add/Edit Event Modal */}
      {showAddModal &&
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
          <div className="bg-[#FAF8F5] rounded-none shadow-xl w-[calc(100vw-2rem)] max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 sm:p-6 flex-shrink-0 m-1">
              <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif"
              }}
              className="text-2xl font-normal text-[#1C1C28]">

                {editingEventId ? 'Edit Date' : 'Add Important Date'}
              </h3>
              <button
              onClick={handleCloseModal}
              className="text-[#8A8A8A] hover:text-[#1C1C28]">

                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 max-md:px-5 max-md:py-5 max-md:pt-7">
              <div className="grid grid-cols-1 gap-y-6">
                <div>
                  <Label className="text-[#A89582]">Event Title</Label>
                  <Input
                    placeholder="e.g. Mom's Birthday"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className="w-full rounded-none h-[48px] py-3 border-[0.5px] border-[#D8CEC1]"
                  />
                </div>

                <div>
                  <Label className="text-[#A89582] mb-1.5 block">Date</Label>
                  <div className="grid grid-cols-3 gap-3">
                    <CustomDropdown
                      value={newEventMonth}
                      onChange={setNewEventMonth}
                      placeholder="Month"
                      options={MONTH_NAMES.map((m, i) => ({ value: String(i), label: m }))}
                      matchFieldSize
                    />
                    <CustomDropdown
                      value={newEventDay}
                      onChange={setNewEventDay}
                      placeholder="Day"
                      options={Array.from({ length: 31 }, (_, i) => i + 1).map((d) => ({ value: String(d), label: String(d) }))}
                      matchFieldSize
                    />
                    <CustomDropdown
                      value={newEventYear}
                      onChange={setNewEventYear}
                      placeholder="Year"
                      options={Array.from({ length: 10 }, (_, i) => 2026 + i).map((y) => ({ value: String(y), label: String(y) }))}
                      matchFieldSize
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-[#A89582]">Event Type</Label>
                  <CustomDropdown
                    value={newEventType}
                    onChange={(v) => setNewEventType(v as EventType)}
                    placeholder="Select event type"
                    options={[
                      { value: 'birthday', label: 'Birthday' },
                      { value: 'anniversary', label: 'Anniversary' },
                      { value: 'wedding', label: 'Wedding' },
                      { value: 'baby', label: 'Baby Due Date' },
                      { value: 'graduation', label: 'Graduation' },
                      { value: 'retirement', label: 'Retirement' },
                      { value: 'holiday', label: 'Holiday' },
                      { value: 'reminder', label: 'Other Reminder' },
                    ]}
                    matchFieldSize
                  />
                </div>

                {newEventType === 'reminder' && (
                  <div>
                    <Label className="text-[#A89582]">What is this reminder for?</Label>
                    <Input
                      placeholder="e.g. Housewarming, Promotion, Thank You"
                      value={newEventCustomType}
                      onChange={(e) => setNewEventCustomType(e.target.value)}
                      className="w-full rounded-none h-[48px] py-3 border-[0.5px] border-[#D8CEC1]"
                    />
                  </div>
                )}

                <div>
                  <Label className="text-[#A89582]">Person / Relationship</Label>
                  <Input
                    placeholder="e.g. Sarah (Sister)"
                    value={newEventPerson}
                    onChange={(e) => setNewEventPerson(e.target.value)}
                    className="w-full rounded-none h-[48px] py-3 border-[0.5px] border-[#D8CEC1]"
                  />
                </div>

                <div className="pt-5">
                  <Label className="text-[#A89582]">Notes</Label>
                  <textarea
                    className="w-full min-h-[80px] rounded-none border-[0.5px] border-[#D8CEC1] bg-white px-3 py-2 text-sm placeholder:text-[#8A8A8A] focus:outline-none"
                    placeholder="Gift ideas, party details..."
                    value={newEventNotes}
                    onChange={(e) => setNewEventNotes(e.target.value)}
                  />
                </div>

                {/* Reminders */}
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5A5A5A] mb-3" style={{ fontFamily: "'Karla', sans-serif" }}>
                    Reminders
                  </h3>
                  <div className="h-px bg-[#D8CEC1] mb-4" />
                  <div className="pt-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>Email</span>
                      <Toggle
                        enabled={newEventEmailReminder}
                        onToggle={() => setNewEventEmailReminder(!newEventEmailReminder)}
                      />
                    </div>
                    <div className="flex items-center justify-between pb-2">
                      <span className="text-sm text-[#1C1C28]" style={{ fontFamily: "'Karla', sans-serif" }}>SMS</span>
                      <Toggle
                        enabled={newEventSmsReminder}
                        onToggle={() => setNewEventSmsReminder(!newEventSmsReminder)}
                      />
                    </div>
                    <div>
                      <Label className="text-[#A89582]">When to remind</Label>
                      <MultiSelectTimingDropdown
                        value={newEventReminderTimings}
                        onChange={setNewEventReminderTimings}
                        placeholder="Select when to remind (multiple)"
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex items-center gap-4 sm:gap-6">
                <Button
                  className="flex-1 min-w-0"
                  onClick={editingEventId ? handleSaveEdit : handleAddEvent}>
                  {editingEventId ? 'Save Changes' : 'Save Date'}
                </Button>
                {editingEventId && (
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(editingEventId)}
                    className="shrink-0 p-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors rounded-none md:flex md:items-center md:gap-2 md:py-2 md:px-0 md:bg-transparent md:hover:bg-red-50 md:text-red-500 md:hover:text-red-600"
                    aria-label="Delete event">
                    <Trash2 className="h-5 w-5 md:h-4 md:w-4" />
                    <span className="hidden md:inline text-sm font-medium">Delete</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

}