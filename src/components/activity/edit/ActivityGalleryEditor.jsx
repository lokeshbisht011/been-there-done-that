"use client";

import { useEffect, useState } from "react";

export default function ActivityGalleryEditor({ activity, onPatched }) {
  const [gallery, setGallery] = useState(activity.gallery || []);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);

    const t = setTimeout(async () => {
      setSaving(true);

      const res = await fetch(`/api/activities/edit/${activity.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gallery }),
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
  }, [gallery]);

  function addImage() {
    setGallery((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        src: "",
        alt: "",
        caption: "",
      },
    ]);
  }

  function updateImage(id, updates) {
    setGallery((prev) =>
      prev.map((img) => (img.id === id ? { ...img, ...updates } : img))
    );
  }

  function removeImage(id) {
    setGallery((prev) => prev.filter((img) => img.id !== id));
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Gallery</h3>
        <p className="text-sm text-muted-foreground">
          Add photos that capture this activity
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((img) => (
          <div key={img.id} className="space-y-2 rounded-xl border p-3 text-sm">
            <div className="aspect-[4/3] rounded-lg bg-muted" />
            <input
              className="w-full rounded-md border px-2 py-1 text-xs"
              placeholder="Image URL"
              value={img.src}
              onChange={(e) => updateImage(img.id, { src: e.target.value })}
            />
            <input
              className="w-full rounded-md border px-2 py-1 text-xs"
              placeholder="Alt text"
              value={img.alt || ""}
              onChange={(e) => updateImage(img.id, { alt: e.target.value })}
            />
            <input
              className="w-full rounded-md border px-2 py-1 text-xs"
              placeholder="Caption"
              value={img.caption || ""}
              onChange={(e) => updateImage(img.id, { caption: e.target.value })}
            />
            <button
              type="button"
              onClick={() => removeImage(img.id)}
              className="text-xs text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addImage}
          className="
            flex h-[160px] items-center justify-center
            rounded-xl border border-dashed
            text-sm text-muted-foreground
            hover:bg-muted
          "
        >
          + Add image
        </button>
      </div>

      <div className="text-xs text-muted-foreground">
        {saving && "Saving…"}
        {!saving && saved && "All changes saved"}
        {!saving && !saved && "Unsaved changes"}
      </div>
    </div>
  );
}
