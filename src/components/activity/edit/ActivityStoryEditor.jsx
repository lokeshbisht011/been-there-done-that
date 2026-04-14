"use client";

import { useEffect, useState } from "react";

export default function ActivityStoryEditor({ activity, onPatched }) {
  const [form, setForm] = useState({
    intro: activity.story?.intro || "",
    highlights: activity.story?.highlights || [],
    reflection: activity.story?.reflection || "",
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);

    const t = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/activities/edit/${activity.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          story: form,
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

    return () => clearTimeout(t);
  }, [form]);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateHighlight(index, value) {
    setForm((prev) => {
      const next = [...prev.highlights];
      next[index] = value;
      return { ...prev, highlights: next };
    });
  }

  function addHighlight() {
    setForm((prev) => ({
      ...prev,
      highlights: [...prev.highlights, ""],
    }));
  }

  function removeHighlight(index) {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index),
    }));
  }

  return (
    <div className="max-w-2xl space-y-10">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Story</h3>
        <p className="text-sm text-muted-foreground">
          Tell the story behind this activity
        </p>
      </div>

      {/* Intro */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Intro</label>
        <textarea
          rows={3}
          value={form.intro}
          onChange={(e) => updateField("intro", e.target.value)}
          className="w-full rounded-xl border px-4 py-3 text-sm leading-relaxed"
          placeholder="Set the context for this activity..."
        />
      </div>

      {/* Highlights */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Highlights</label>

        <div className="space-y-3">
          {form.highlights.map((point, idx) => (
            <div key={idx} className="flex gap-2">
              <textarea
                rows={2}
                value={point}
                onChange={(e) => updateHighlight(idx, e.target.value)}
                className="flex-1 rounded-xl border px-4 py-3 text-sm"
                placeholder={`Highlight ${idx + 1}`}
              />
              <button
                type="button"
                onClick={() => removeHighlight(idx)}
                className="text-sm text-muted-foreground hover:text-destructive"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addHighlight}
          className="text-sm text-primary hover:underline"
        >
          + Add highlight
        </button>
      </div>

      {/* Reflection */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Reflection</label>
        <textarea
          rows={6}
          value={form.reflection}
          onChange={(e) => updateField("reflection", e.target.value)}
          className="w-full rounded-xl border px-4 py-3 text-sm leading-relaxed"
          placeholder="What stood out? What did you learn? Would you do it again?"
        />
      </div>

      {/* Save status */}
      <div className="text-xs text-muted-foreground">
        {saving && "Saving…"}
        {!saving && saved && "All changes saved"}
        {!saving && !saved && "Unsaved changes"}
      </div>
    </div>
  );
}
