export default function ActivityExtras({
  tips = {},
  favoriteMoments = [],
  tags = [],
}) {
  const tipEntries = tips
  ? Object.entries(tips).filter(([_, value]) => value?.trim())
  : [];

  if (
    !tipEntries.length &&
    favoriteMoments.length === 0 &&
    tags.length === 0
  ) {
    return null;
  }

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Activity Details
          </h2>
          <p className="text-sm text-muted-foreground">
            Useful tips, favorite moments and tags for this activity
          </p>
        </div>

        {/* Tips */}
        {tipEntries.length > 0 && (
          <div className="space-y-6">
            {tipEntries.map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl border border-muted bg-card p-4"
              >
                <h3 className="text-sm font-semibold capitalize text-muted-foreground">
                  {key.replace(/([A-Z])/g, " $1")}
                </h3>
                <p className="mt-1 text-sm">{value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Highlights */}
        {favoriteMoments.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">
              Highlights
            </h3>
            <ul className="list-disc list-inside space-y-1">
              {favoriteMoments.map((item, idx) => (
                <li key={idx} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
