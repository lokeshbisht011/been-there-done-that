"use client";

import Image from "next/image";

export default function PlaceGalleryItemEditor({
  image,
  index,
  onChange,
  onDelete,
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border bg-background">
      {/* Preview */}
      <div className="relative h-[180px] bg-muted">
        {image.src ? (
          <Image
            src={image.src}
            alt={image.alt || ""}
            fill
            sizes="300px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}

        {/* Delete */}
        <button
          onClick={onDelete}
          className="
            absolute right-2 top-2
            rounded-md bg-black/60 px-2 py-1
            text-xs text-white
            opacity-0 transition
            group-hover:opacity-100
          "
        >
          Remove
        </button>
      </div>

      {/* Fields */}
      <div className="space-y-2 p-3">
        <input
          value={image.src}
          onChange={(e) => onChange({ src: e.target.value })}
          placeholder="Image URL"
          className="w-full rounded-md border px-2 py-1 text-xs"
        />

        <input
          value={image.alt}
          onChange={(e) => onChange({ alt: e.target.value })}
          placeholder="Alt text (accessibility)"
          className="w-full rounded-md border px-2 py-1 text-xs"
        />

        <input
          value={image.caption}
          onChange={(e) => onChange({ caption: e.target.value })}
          placeholder="Caption (optional)"
          className="w-full rounded-md border px-2 py-1 text-xs"
        />
      </div>
    </div>
  );
}
