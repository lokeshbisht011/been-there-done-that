"use client";

import { useEffect, useState } from "react";
import PlaceTimelineItemEditor from "./PlaceTimelineItemEditor";

export default function PlaceTimelineEditor({ place, onPatched }) {
  const [timeline, setTimeline] = useState(place.timeline || []);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  /* -----------------------------
     Autosave
  ------------------------------ */
  useEffect(() => {
    setSaved(false);

    const t = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/places/edit/${place.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timeline }),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      const updated = await res.json();

      setSaving(false);
      setSaved(true);
      onPatched?.(updated.place);
    }, 800);

    return () => clearTimeout(t);
  }, [timeline]);

  function addEntry() {
    setTimeline((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        day: `Day ${prev.length + 1}`,
        title: "",
        description: "",
      },
    ]);
  }

  function updateEntry(id, updates) {
    setTimeline((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }

  function removeEntry(id) {
    setTimeline((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div className="max-w-3xl space-y-8">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Timeline</h3>
        <p className="text-sm text-muted-foreground">
          How this visit unfolded day by day
        </p>
      </div>

      {/* Timeline list */}
      <div className="space-y-6 border-l pl-6">
        {timeline.map((entry, idx) => (
          <PlaceTimelineItemEditor
            key={entry.id}
            entry={entry}
            index={idx}
            onChange={(updates) => updateEntry(entry.id, updates)}
            onDelete={() => removeEntry(entry.id)}
          />
        ))}
      </div>

      {/* Add */}
      <button
        onClick={addEntry}
        className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
      >
        + Add day
      </button>

      {/* Save state */}
      <div className="text-xs text-muted-foreground">
        {saving && "Saving…"}
        {!saving && saved && "All changes saved"}
        {!saving && !saved && "Unsaved changes"}
      </div>
    </div>
  );
}
