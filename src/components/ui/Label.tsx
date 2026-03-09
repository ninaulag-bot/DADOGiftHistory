import React from 'react';
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}
export function Label({
  children,
  className = '',
  required,
  ...props
}: LabelProps) {
  return (
    <label
      className={`text-[10px] font-bold uppercase tracking-[0.15em] leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#5A5A5A] mb-1.5 block ${className}`}
      {...props}>

      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>);

}