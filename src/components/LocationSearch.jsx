"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export default function LocationSearch({
  onChange,
  onSelect,
  placeholder = "Search places...",
  value,
  minQueryLength = 2,
  debounceMs = 300,

  // Styling overrides
  className,
  inputClassName,
  resultsClassName,
  resultItemClassName,

  autoFocus = false,
  showHeader = false,
  headerTitle = "Where did you go?",
  headerSubtitle = "Search for a city, landmark, or place",
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const skipSearchRef = useRef(false);

  useEffect(() => {
    if (skipSearchRef.current) {
      skipSearchRef.current = false;
      return;
    }

    if (query.length < minQueryLength) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      setLoading(true);

      try {
        const res = await fetch(`/api/places/search?q=${query}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setResults(data.places || []);
      } catch (e) {
        if (e.name !== "AbortError") console.error(e);
      } finally {
        setLoading(false);
      }
    }, debounceMs);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, debounceMs, minQueryLength]);

  return (
    <div className={clsx("relative", className)}>
      {/* Optional header */}
      {showHeader && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold">{headerTitle}</h2>
          <p className="text-sm text-muted-foreground">{headerSubtitle}</p>
        </div>
      )}

      {/* Input */}
      <div className="relative">
        <input
          autoFocus={autoFocus}
          value={value ?? query}
          onChange={(e) => {
            onChange?.(e);
            setQuery(e.target.value);
          }}
          
          placeholder={placeholder}
          className={clsx(
            `
              w-full rounded-xl border bg-background
              px-4 py-3 text-lg
              focus:outline-none focus:ring-2 focus:ring-brand
            `,
            inputClassName
          )}
        />

        {loading && (
          <div className="absolute right-3 top-3 text-sm text-muted-foreground">
            Searching…
          </div>
        )}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div
          className={clsx(
            `
              absolute z-50 mt-2 w-full
              rounded-xl border bg-background shadow-lg max-h-[300px] overflow-y-auto
            `,
            resultsClassName
          )}
        >
          {results.map((place) => (
            <button
              key={place.placeId}
              onClick={() => {
                skipSearchRef.current = true;
                onSelect(place);
                onChange?.({ target: { value: place.title } });
                setQuery(place.title);
                setResults([]);
              }}
              className={clsx(
                `
                  block w-full px-4 py-3 text-left
                  hover:bg-muted transition
                `,
                resultItemClassName
              )}
            >
              <div className="font-medium">{place.title}</div>
              <div className="text-sm text-muted-foreground">
                {place.address}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
