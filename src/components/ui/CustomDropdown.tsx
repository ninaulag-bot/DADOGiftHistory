import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface CustomDropdownOption {
  value: string;
  label: string;
  flag?: string;
}

interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomDropdownOption[];
  placeholder?: string;
  className?: string;
  /** When true, use same height/padding as form inputs (h-[48px] py-3) for trigger and options */
  matchFieldSize?: boolean;
}

export function CustomDropdown({
  value,
  onChange,
  options,
  placeholder = 'Select...',
  className = '',
  matchFieldSize = false,
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selected = options.find((o) => o.value === value);
  const displayValue = selected
    ? (selected.flag ? `${selected.flag} ${selected.label}` : selected.label)
    : placeholder;

  const triggerClass = matchFieldSize
    ? 'w-full flex items-center justify-between gap-2 h-[48px] pl-3 pr-3 py-3 text-left text-sm font-sans text-black bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none min-w-0 overflow-hidden'
    : 'w-full flex items-center justify-between gap-2 h-11 sm:h-12 md:h-[48px] pl-3 pr-3 py-2.5 sm:py-3 md:py-3 text-left text-xs sm:text-sm font-sans text-black bg-white border-[0.5px] border-[#D8CEC1] rounded-none focus:outline-none min-w-0 overflow-hidden';
  const chevronClass = matchFieldSize ? 'h-5 w-5' : 'h-5 w-5 sm:h-5 sm:w-5 md:h-6 md:w-6';
  const panelClass = matchFieldSize
    ? 'absolute top-full left-0 right-0 z-[100] mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain'
    : 'absolute top-full left-0 right-0 z-[100] mt-0 border border-t-0 border-[0.5px] border-[#D8CEC1] rounded-none bg-white shadow-md max-h-48 sm:max-h-56 md:max-h-64 overflow-y-auto overflow-x-hidden overscroll-contain';
  const optionClass = matchFieldSize
    ? 'w-full flex items-center gap-2 px-3 h-[48px] text-left text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors min-w-0 overflow-hidden'
    : 'w-full flex items-center gap-2 px-3 h-11 sm:h-12 md:h-[48px] text-left text-xs sm:text-sm font-sans text-black bg-white hover:bg-[#EAE6E0] transition-colors min-w-0 overflow-hidden';

  return (
    <div ref={ref} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className={triggerClass}
      >
        <span className={`truncate min-w-0 ${value ? '' : 'text-gray-500'}`}>{displayValue}</span>
        <span className="flex items-center justify-center shrink-0 text-[#8CA9C4]" aria-hidden>
          {isOpen ? <ChevronUp className={chevronClass} strokeWidth={2} /> : <ChevronDown className={chevronClass} strokeWidth={2} />}
        </span>
      </button>
      {isOpen && (
        <div className={`${panelClass} dropdown-panel`}>
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={optionClass}
            >
              {opt.flag && <span className="shrink-0">{opt.flag}</span>}
              <span className="truncate min-w-0">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
