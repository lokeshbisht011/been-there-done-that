"use client";

export default function PlaceTimelineItemEditor({
  entry,
  index,
  onChange,
  onDelete,
}) {
  return (
    <div className="relative space-y-3">
      {/* Dot */}
      <span className="absolute -left-[34px] top-2 h-4 w-4 rounded-full bg-brand" />

      {/* Header row */}
      <div className="flex items-center gap-3">
        <input
          value={entry.day}
          onChange={(e) => onChange({ day: e.target.value })}
          className="w-24 rounded-md border px-2 py-1 text-xs font-medium"
        />

        <button
          onClick={onDelete}
          className="text-xs text-muted-foreground hover:text-destructive"
        >
          Remove
        </button>
      </div>

      {/* Title */}
      <input
        value={entry.title}
        onChange={(e) => onChange({ title: e.target.value })}
        placeholder="What happened?"
        className="w-full rounded-md border px-3 py-2 text-sm font-medium"
      />

      {/* Description */}
      <textarea
        value={entry.description}
        onChange={(e) =>
          onChange({ description: e.target.value })
        }
        placeholder="Describe the experience..."
        rows={3}
        className="w-full rounded-md border px-3 py-2 text-sm resize-none"
      />
    </div>
  );
}
