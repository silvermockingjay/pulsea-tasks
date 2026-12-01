import type { ReactNode, MouseEventHandler } from 'react';

interface ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  isDisabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export function Button({ type, isDisabled, onClick, children }: ButtonProps) {
  return (
    <button
      type={type}
      className="flex flex-none items-center justify-center font-sans text-base rounded-lg min-width-[113px] py-2 px-4 disabled:bg-slate-200 disabled:text-slate-700 cursor-pointer disabled:cursor-not-allowed transition-colors bg-emerald-800 text-white hover:bg-emerald-400"
      disabled={isDisabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
