import React from 'react';
import { Loader2 } from 'lucide-react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}
export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center rounded-none font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary:
    'bg-[#1A2530] text-white hover:bg-[#2a3540]',
    outline:
    'border border-[#D8CEC1] bg-transparent hover:bg-[#F0EDE8] text-[#1A2530]',
    ghost:
    'hover:bg-[#F0EDE8] text-[#1A2530]',
    danger:
    'bg-red-50 text-red-600 hover:bg-red-100'
  };
  const sizes = {
    sm: 'px-[32px] py-[8px] text-[14px]',
    md: 'px-[32px] py-[8px] text-[14px]',
    lg: 'px-[32px] py-[8px] text-[14px]'
  };
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}>

      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>);

}