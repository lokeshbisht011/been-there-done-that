"use client";

import { useEffect, useState } from "react";
import ActivityCardEditor from "./PlaceActivityCardEditor";

export default function PlaceActivitiesEditor({ place, onPatched }) {
  const [activities, setActivities] = useState(place.activities || []);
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
        body: JSON.stringify({ activities }),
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
  }, [activities]);

  function addActivity() {
    setActivities((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: "",
        icon: "📍",
        shortNote: "",
        images: [],
        date: null,
      },
    ]);
  }

  function updateActivity(id, updates) {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
    );
  }

  function removeActivity(id) {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="max-w-3xl space-y-10">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Activities</h3>
        <p className="text-sm text-muted-foreground">
          Things you did at this place
        </p>
      </div>

      {/* Activities list */}
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <ActivityCardEditor
            key={activity.id}
            index={index}
            activity={activity}
            onChange={(updates) => updateActivity(activity.id, updates)}
            onDelete={() => removeActivity(activity.id)}
          />
        ))}

        <button
          onClick={addActivity}
          className="rounded-xl border border-dashed px-4 py-3 text-sm text-muted-foreground hover:bg-muted"
        >
          + Add activity
        </button>
      </div>

      {/* Save state */}
      <div className="text-xs text-muted-foreground">
        {saving && "Saving…"}
        {!saving && saved && "All changes saved"}
        {!saving && !saved && "Unsaved changes"}
      </div>
    </div>
  );
}
