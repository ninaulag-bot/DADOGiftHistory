import React from 'react';
import { ChevronDown } from 'lucide-react';
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  iconSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  iconColor?: string;
  iconRight?: string;
  iconStrokeWidth?: number;
}
export function Select({
  className = '',
  children,
  error,
  iconSize = 'md',
  iconColor = 'text-[#8CA9C4]',
  iconRight = 'right-2.5',
  iconStrokeWidth,
  ...props
}: SelectProps) {
  const iconClass = iconSize === '2xl' ? 'h-7 w-7' : iconSize === 'xl' ? 'h-6 w-6' : iconSize === 'lg' ? 'h-5 w-5' : iconSize === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  // Check if a custom height/padding is provided via className
  const hasCustomHeight = /\b(h-|py-)/.test(className);
  const baseHeight = hasCustomHeight ? '' : 'h-10 py-2';
  return (
    <div className="relative inline-block w-full">
      <select
        className={`relative z-10 block w-full appearance-none rounded-none border border-[#D8CEC1] bg-white pl-3 pr-9 text-sm text-[#1C1C28] ring-offset-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${baseHeight} ${error ? 'border-red-500' : ''} ${className}`}
        {...props}>

        {children}
      </select>
      <ChevronDown className={`absolute top-1/2 -translate-y-1/2 ${iconRight} ${iconClass} ${iconColor} pointer-events-none z-20`} strokeWidth={iconStrokeWidth} />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>);

}