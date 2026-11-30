import type { ChangeEventHandler } from 'react';

interface SearchBarProps {
  placeholderTxt?: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}

export function SearchBar({ placeholderTxt, value, onChange }: SearchBarProps) {
  return (
    <div className="flex flex-row relative w-full font-sans text-base text-black">
      <span className="absolute top-[20px] left-[5px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          x="0px"
          y="0px"
          width="16"
          height="16"
          viewBox="0 0 24 24"
        >
          <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path>
        </svg>
      </span>
      <input
        type="text"
        placeholder={placeholderTxt}
        value={value}
        onChange={onChange}
        className="w-full px-8 py-4 bg-zinc-100 hover:bg-zinc-300/50 placeholder-zinc-500 border-2 border-solid border-zinc-500 rounded-xl cursor-text focus:bg-white focus:border-emerald-400 focus:shadow-xl focus:shadow-emerald-400/500 outline-none"
      />
    </div>
  );
}
