'use client';

import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { debounce } from '@/lib/debounce';

interface SearchBarProps {
  onSearch: (query: string) => void;
  value: string;
}

export default function SearchBar({ onSearch, value }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch(query);
    }, 300),
    [onSearch]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    debouncedSearch(newValue);
  };

  const handleClear = () => {
    setLocalValue('');
    onSearch('');
  };

  return (
    <div className="relative w-full">
      <div className={`absolute left-0 inset-y-0 pointer-events-none flex items-center pl-3 transition-colors ${
        isFocused ? 'text-accent' : 'text-muted-foreground'
      }`}>
        <Search className="w-5 h-5" />
      </div>
      <input
        type="text"
        placeholder="Search by name, age, address..."
        value={localValue}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full pl-10 pr-10 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-foreground placeholder:text-muted-foreground text-sm transition-all"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors p-1"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
