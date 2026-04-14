"use client";

import { useState, useEffect } from "react";

export default function ActivityExtrasEditor({ activity, onPatched }) {
  const [form, setForm] = useState({
    tips: activity.tips || {
      preparation: "",
      safety: "",
      costWorthIt: "",
      bestTime: "",
      wouldDoDifferently: "",
    },
    favoriteMoments: activity.favoriteMoments || [],
    tags: activity.tags || [],
  });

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
        body: JSON.stringify(form),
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

  /* ----------------------------------
     Tips helpers
  ----------------------------------- */
  function updateTip(key, value) {
    setForm((prev) => ({
      ...prev,
      tips: { ...prev.tips, [key]: value },
    }));
  }

  /* ----------------------------------
     Favorite moments
  ----------------------------------- */
  function addFavoriteMoment() {
    setForm((prev) => ({
      ...prev,
      favoriteMoments: [...prev.favoriteMoments, ""],
    }));
  }

  function updateFavoriteMoment(idx, value) {
    const updated = [...form.favoriteMoments];
    updated[idx] = value;
    setForm((prev) => ({ ...prev, favoriteMoments: updated }));
  }

  function removeFavoriteMoment(idx) {
    const updated = form.favoriteMoments.filter((_, i) => i !== idx);
    setForm((prev) => ({ ...prev, favoriteMoments: updated }));
  }

  /* ----------------------------------
     Tags
  ----------------------------------- */
  function addTag() {
    setForm((prev) => ({ ...prev, tags: [...prev.tags, ""] }));
  }

  function updateTag(idx, value) {
    const updated = [...form.tags];
    updated[idx] = value;
    setForm((prev) => ({ ...prev, tags: updated }));
  }

  function removeTag(idx) {
    const updated = form.tags.filter((_, i) => i !== idx);
    setForm((prev) => ({ ...prev, tags: updated }));
  }

  return (
    <div className="max-w-xl space-y-8">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Extras & Tips</h3>
        <p className="text-sm text-muted-foreground">
          Add insights, moments, and helpful context
        </p>
      </div>

      {/* Tips */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium">Tips</h4>

        {Object.entries(form.tips).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <label className="text-xs font-semibold capitalize">
              {key.replace(/([A-Z])/g, " $1")}
            </label>
            <textarea
              value={value}
              onChange={(e) => updateTip(key, e.target.value)}
              rows={2}
              className="w-full rounded-lg border px-3 py-2 text-sm"
              placeholder={`Add ${key.replace(/([A-Z])/g, " $1")}`}
            />
          </div>
        ))}
      </div>

      {/* Favorite moments */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Favorite Moments</h4>

        {form.favoriteMoments.map((moment, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              value={moment}
              onChange={(e) => updateFavoriteMoment(idx, e.target.value)}
              className="flex-1 rounded-lg border px-3 py-2 text-sm"
              placeholder="Favorite moment"
            />
            <button
              type="button"
              onClick={() => removeFavoriteMoment(idx)}
              className="text-sm text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addFavoriteMoment}
          className="rounded-lg bg-brand/10 px-3 py-1 text-sm text-brand hover:bg-brand/20"
        >
          + Add Moment
        </button>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Tags</h4>

        {form.tags.map((tag, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              value={tag}
              onChange={(e) => updateTag(idx, e.target.value)}
              className="flex-1 rounded-lg border px-3 py-2 text-sm"
              placeholder="Tag"
            />
            <button
              type="button"
              onClick={() => removeTag(idx)}
              className="text-sm text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addTag}
          className="rounded-lg bg-brand/10 px-3 py-1 text-sm text-brand hover:bg-brand/20"
        >
          + Add Tag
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
