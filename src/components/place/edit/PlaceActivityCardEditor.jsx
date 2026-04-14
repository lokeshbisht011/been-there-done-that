"use client";

export default function PlaceActivityCardEditor({
  activity,
  index,
  onChange,
  onDelete,
}) {
  return (
    <div className="rounded-2xl border bg-background p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h4 className="font-medium">
          Activity {index + 1}
        </h4>

        <button
          onClick={onDelete}
          className="text-xs text-muted-foreground hover:text-destructive"
        >
          Delete
        </button>
      </div>

      {/* Title + Icon */}
      <div className="flex gap-3">
        <input
          value={activity.icon}
          onChange={(e) => onChange({ icon: e.target.value })}
          className="w-12 rounded-lg border text-center text-lg"
          placeholder="🗼"
        />

        <input
          value={activity.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Activity title"
          className="flex-1 rounded-lg border px-3 py-2 text-sm"
        />
      </div>

      {/* Short note */}
      <textarea
        rows={2}
        value={activity.shortNote}
        onChange={(e) => onChange({ shortNote: e.target.value })}
        placeholder="Short note or memory (what stood out?)"
        className="w-full rounded-lg border px-3 py-2 text-sm"
      />

      {/* Date */}
      <div className="max-w-xs">
        <label className="text-xs text-muted-foreground">
          Date (optional)
        </label>
        <input
          type="date"
          value={activity.date || ""}
          onChange={(e) =>
            onChange({ date: e.target.value || null })
          }
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
      </div>

      {/* Images (v1 simple URLs) */}
      <div className="space-y-2">
        <label className="text-xs text-muted-foreground">
          Images (one per line)
        </label>

        <textarea
          rows={3}
          value={activity.images.join("\n")}
          onChange={(e) =>
            onChange({
              images: e.target.value
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
          placeholder="https://image-url.jpg"
          className="w-full rounded-lg border px-3 py-2 text-xs"
        />
      </div>
    </div>
  );
}
