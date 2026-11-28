"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onNavigate?: () => void;
  className?: string;
}

export default function SearchBar({
  initialQuery = "",
  placeholder = "Search recipes, ingredients, or quick dinners...",
  onNavigate,
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onNavigate) onNavigate();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex w-full items-center ${className}`}>
      <label htmlFor="site-search-input" className="sr-only">
        Search NotCode Kitchen recipes
      </label>
      <input
        id="site-search-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-border-warm bg-white py-2.5 pl-4 pr-12 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-forest text-white transition hover:bg-forest/90"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
