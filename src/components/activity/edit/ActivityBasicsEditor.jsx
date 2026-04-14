"use client";

import { useEffect, useState } from "react";
import LocationSearch from "@/components/LocationSearch";
import CoverImagePicker from "@/components/uploads/CoverImagePicker";

export default function ActivityBasicsEditor({ activity, onPatched }) {
  const [form, setForm] = useState({
    title: activity.title || "",
    summary: activity.summary || "",
    date: activity.date || "",
    location: activity.location || {},
    coverImageUrl: activity.coverImageUrl || "",
  });

  const [locationSearchValue, setLocationSearchValue] = useState(
    form.location.title || ""
  );

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  /* ----------------------------------
     Debounced autosave
  ----------------------------------- */
  useEffect(() => {
    setSaved(false);

    const timeout = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/activities/edit/${activity.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          summary: form.summary,
          location: form.location,
          date: form.date,
          coverImageUrl: form.coverImageUrl,
        }),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      const updated = await res.json();

      setSaving(false);
      setSaved(true);
      onPatched?.(updated.activity);
    }, 800);

    return () => clearTimeout(timeout);
  }, [form]);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="max-w-xl space-y-6">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Basics</h3>
        <p className="text-sm text-muted-foreground">
          Core details people see first
        </p>
      </div>

      {/* Cover image */}
      <div className="space-y-3">
        <CoverImagePicker
          label="Cover image"
          aspect={16 / 9}
          coverImageUrl={form.coverImageUrl}
          setCoverImageUrl={(url) => updateField("coverImageUrl", url)}
        />
      </div>

      {/* Title */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <input
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          className="w-full rounded-lg border px-3 py-2 text-base"
          placeholder="Skydiving in Dubai"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Location</label>
        <LocationSearch
          placeholder="Where did this happen?"
          value={locationSearchValue}
          onChange={(e) => setLocationSearchValue(e.target.value)}
          inputClassName="px-3 py-2 text-sm rounded-lg"
          resultsClassName="rounded-lg"
          onSelect={(place) => {
            updateField("location", place);
            setLocationSearchValue(place.title || "");
          }}
        />
      </div>
      
      <div className="space-y-2">
        <label className="text-xs font-medium">Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => updateField("date", e.target.value)}
          className="w-full rounded-lg border px-3 py-2 text-sm"
        />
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
