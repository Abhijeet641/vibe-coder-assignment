import { useRef, memo } from "react";
import { RiSearchLine, RiCloseLine } from "react-icons/ri";
import { cn } from "@/utils/cn";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar = memo(function SearchBar({
  value,
  onChange,
  placeholder = "Search influencers…",
  className,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "relative flex items-center",
        "bg-gray-900 border border-gray-800 rounded-xl",
        "focus-within:border-indigo-500/60 focus-within:ring-1 focus-within:ring-indigo-500/30",
        "transition-all duration-200",
        className
      )}
    >
      <RiSearchLine
        className="absolute left-3.5 text-gray-500 text-base shrink-0"
        aria-hidden="true"
      />

      <input
        ref={inputRef}
        type="search"
        role="searchbox"
        aria-label="Search influencers"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-transparent text-sm text-gray-100 placeholder:text-gray-500",
          "pl-9 pr-9 py-2.5 outline-none"
        )}
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className={cn(
            "absolute right-3 text-gray-500 hover:text-gray-300",
            "transition-colors duration-150 rounded",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          )}
        >
          <RiCloseLine className="text-base" aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
