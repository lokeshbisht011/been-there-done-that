"use client";

import { activities } from "@/lib/activities";
import { useMemo, useState } from "react";

export default function StepActivityBasics({ onSelect }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return activities.slice(0, 8);

    return activities
      .filter((a) => a.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 8);
  }, [query]);

  function selectActivity(title) {
    onSelect(title);
  }

  const showCustom =
    query.trim() &&
    !activities.some((a) => a.toLowerCase() === query.trim().toLowerCase());

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold">What did you do?</h2>
        <p className="text-sm text-muted-foreground">
          Start typing to search or add a custom activity
        </p>
      </div>

      <div className="relative">
        {/* Input */}
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Rock Climbing, Kayaking"
          className="
          w-full rounded-xl border px-4 py-3 text-sm
          focus:outline-none focus:ring-2 focus:ring-brand
        "
        />

        {query && (
          <div className="absolute w-full rounded-xl bg-background shadow-lg">
            {/* Results */}
            <div className="space-y-2">
              {results.map((activity) => (
                <button
                  key={activity}
                  onClick={() => selectActivity(activity)}
                  className="
              w-full px-4 py-3 text-left text-sm
              hover:bg-muted transition
            "
                >
                  {activity}
                </button>
              ))}

              {/* Custom activity */}
              {showCustom && (
                <button
                  onClick={() => selectActivity(query.trim())}
                  className="
              w-full rounded-xl px-4 py-3
              text-left text-sm text-brand
              hover:bg-brand/5
            "
                >
                  Add “{query.trim()}”
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
