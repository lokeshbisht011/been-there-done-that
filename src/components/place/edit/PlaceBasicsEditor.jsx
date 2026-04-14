"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import LocationSearch from "@/components/LocationSearch";
import CoverImagePicker from "@/components/uploads/CoverImagePicker";

function diffDays(start, end) {
  if (!start || !end) return "";
  const s = new Date(start);
  const e = new Date(end);
  const diff = Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1;
  return diff > 0 ? diff : "";
}

export default function PlaceBasicsEditor({ place, onPatched }) {
  const [form, setForm] = useState({
    location: place.location || {},
    country: place.location?.country || "",
    city: place.location?.city || "",
    coverImageUrl: place.coverImageUrl || "",

    // visitMeta
    startDate: place.visitMeta?.startDate || "",
    endDate: place.visitMeta?.endDate || "",
    daysSpent: place.visitMeta?.daysSpent || "",
  });

  const [locationSearchValue, setLocationSearchValue] = useState(form.location.title || "");

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  /* ----------------------------------
     Auto-calc days when dates change
  ----------------------------------- */
  useEffect(() => {
    const calculated = diffDays(form.startDate, form.endDate);

    if (calculated && calculated !== form.daysSpent) {
      setForm((prev) => ({
        ...prev,
        daysSpent: calculated,
      }));
    }
  }, [form.startDate, form.endDate]);

  /* ----------------------------------
     Debounced autosave
  ----------------------------------- */
  useEffect(() => {
    setSaved(false);

    const timeout = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/places/edit/${place.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          subtitle: form.subtitle,
          coverImageUrl: form.coverImageUrl,
          location: form.location,
          visitMeta: {
            startDate: form.startDate || null,
            endDate: form.endDate || null,
            daysSpent: form.daysSpent || null,
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Save failed");
      }

      const updated = await res.json();

      setSaving(false);
      setSaved(true);
      onPatched?.(updated.place);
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
          coverImageUrl={form.coverImageUrl}
          setCoverImageUrl={(imageUrl) =>
            updateField("coverImageUrl", imageUrl)
          }
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium">Location</label>
        <LocationSearch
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

      {/* Location */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Country</label>
          <input
            value={form.country}
            onChange={(e) => updateField("country", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">City</label>
          <input
            value={form.city}
            onChange={(e) => updateField("city", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label className="text-xs font-medium">Start date</label>
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => updateField("startDate", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">End date</label>
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => updateField("endDate", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">Days spent</label>
          <input
            type="number"
            min="1"
            value={form.daysSpent}
            onChange={(e) => updateField("daysSpent", e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>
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
