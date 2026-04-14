"use client";

import { useEffect, useState } from "react";

export default function PlaceStoryEditor({ place, onPatched }) {
  const [form, setForm] = useState({
    intro: place.story?.intro || "",
    highlights: place.story?.highlights || [],
    reflections: place.story?.reflections || "",
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  /* -----------------------------
     Autosave (debounced)
  ------------------------------ */
  useEffect(() => {
    setSaved(false);

    const timeout = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/places/edit/${place.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          story: {
            intro: form.intro,
            highlights: form.highlights,
            reflections: form.reflections,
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

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateHighlight(idx, value) {
    const next = [...form.highlights];
    next[idx] = value;
    update("highlights", next);
  }

  function addHighlight() {
    update("highlights", [...form.highlights, ""]);
  }

  function removeHighlight(idx) {
    update(
      "highlights",
      form.highlights.filter((_, i) => i !== idx)
    );
  }

  return (
    <div className="max-w-2xl space-y-10">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Story</h3>
        <p className="text-sm text-muted-foreground">
          Tell the story of this place in your own words
        </p>
      </div>

      {/* Intro */}
      <section className="space-y-3">
        <h4 className="font-medium">Intro</h4>
        <textarea
          rows={5}
          value={form.intro}
          onChange={(e) => update("intro", e.target.value)}
          placeholder="Set the scene. How did this place feel when you arrived?"
          className="w-full rounded-xl border px-4 py-3 text-sm leading-relaxed"
        />
      </section>

      {/* Highlights */}
      <section className="space-y-4">
        <div>
          <h4 className="font-medium">Highlights</h4>
          <p className="text-sm text-muted-foreground">
            Key moments or memories from this visit
          </p>
        </div>

        <div className="space-y-3">
          {form.highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-2 text-muted-foreground">•</span>
              <input
                value={item}
                onChange={(e) => updateHighlight(idx, e.target.value)}
                placeholder="A moment worth remembering"
                className="flex-1 rounded-lg border px-3 py-2 text-sm"
              />
              <button
                onClick={() => removeHighlight(idx)}
                className="text-xs text-muted-foreground hover:text-destructive"
              >
                ✕
              </button>
            </div>
          ))}

          <button
            onClick={addHighlight}
            className="text-sm text-brand hover:underline"
          >
            + Add highlight
          </button>
        </div>
      </section>

      {/* Reflections */}
      <section className="space-y-3">
        <h4 className="font-medium">Reflections</h4>
        <textarea
          rows={4}
          value={form.reflections}
          onChange={(e) => update("reflections", e.target.value)}
          placeholder="What stayed with you after leaving?"
          className="w-full rounded-xl border px-4 py-3 text-sm leading-relaxed"
        />
      </section>

      {/* Save state */}
      <div className="text-xs text-muted-foreground">
        {saving && "Saving…"}
        {!saving && saved && "All changes saved"}
        {!saving && !saved && "Unsaved changes"}
      </div>
    </div>
  );
}
