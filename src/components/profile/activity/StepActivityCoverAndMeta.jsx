"use client";

import LocationSearch from "@/components/LocationSearch";
import { useState } from "react";
import { searchUnsplash } from "@/lib/unsplash";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import CoverImagePicker from "@/components/uploads/CoverImagePicker";

export default function StepActivityCoverAndMeta({ value, onBack, onSubmit }) {
  const [form, setForm] = useState({
    coverImageUrl: "",
    date: "",
    location: null,
  });

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold">Add details</h2>
        <p className="text-sm text-muted-foreground">
          Optional — you can edit this later
        </p>
      </div>

      <CoverImagePicker
        coverImageUrl={form.coverImageUrl}
        setCoverImageUrl={(imageUrl) => {
          updateField("coverImageUrl", imageUrl);
        }}
      />

      {/* Location */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Location</label>

        <LocationSearch
          placeholder="Where did this happen?"
          inputClassName="px-3 py-2 text-sm rounded-lg"
          resultsClassName="rounded-lg"
          onSelect={(place) => {
            updateField("location", place);
          }}
        />
      </div>

      {/* Date */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => updateField("date", e.target.value)}
          className="w-full rounded-lg border px-3 py-2 text-sm"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={onBack}
          className="text-sm text-muted-foreground hover:underline"
        >
          Back
        </button>

        <button
          onClick={() =>
            onSubmit({
              ...form,
              date: form.date || null,
            })
          }
          className="ml-auto rounded-lg bg-brand px-4 py-2 text-sm text-white hover:opacity-90"
        >
          Save activity
        </button>
      </div>
    </div>
  );
}
