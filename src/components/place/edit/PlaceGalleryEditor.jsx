"use client";

import { useEffect, useState } from "react";
import PlaceGalleryItemEditor from "./PlaceGalleryItemEditor";

export default function PlaceGalleryEditor({ place, onPatched }) {
  const [gallery, setGallery] = useState(place.gallery || []);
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
        body: JSON.stringify({ gallery }),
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
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Gallery</h3>
        <p className="text-sm text-muted-foreground">Photos from this place</p>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((img, index) => (
          <PlaceGalleryItemEditor
            key={img.id}
            image={img}
            index={index}
            onChange={(updates) => updateImage(img.id, updates)}
            onDelete={() => removeImage(img.id)}
          />
        ))}

        {/* Add */}
        <button
          onClick={addImage}
          className="
            flex h-[180px] items-center justify-center
            rounded-xl border border-dashed
            text-sm text-muted-foreground
            hover:bg-muted
          "
        >
          + Add image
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
