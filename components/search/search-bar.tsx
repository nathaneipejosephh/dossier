"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CompanySuggestion } from "./company-suggestion";

interface Suggestion {
  ticker: string;
  name: string;
  cik: number;
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>(undefined);

  const search = useCallback(async (q: string) => {
    if (q.trim().length < 1) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/edgar/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setSuggestions(data);
      setIsOpen(data.length > 0);
    } catch {
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(value), 300);
  };

  const handleSelect = (ticker: string) => {
    setIsOpen(false);
    setQuery(ticker);
    router.push(`/report/${ticker}`);
  };

  useEffect(() => {
    return () => clearTimeout(debounceRef.current);
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search by ticker or company name..."
          className="w-full rounded-xl border border-dossier-ash/40 bg-dossier-charcoal/60 px-6 py-4 font-serif text-2xl text-dossier-cream placeholder-dossier-silver/40 outline-none transition-colors focus:border-dossier-gold/40"
          autoComplete="off"
        />
        {isLoading && (
          <div className="absolute right-5 top-1/2 -translate-y-1/2">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-dossier-ash border-t-dossier-gold" />
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-dossier-ash/40 bg-dossier-charcoal/95 backdrop-blur-md"
          >
            {suggestions.map((s) => (
              <CompanySuggestion
                key={s.cik}
                ticker={s.ticker}
                name={s.name}
                onSelect={() => handleSelect(s.ticker)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
