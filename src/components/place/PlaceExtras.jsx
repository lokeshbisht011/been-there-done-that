export default function PlaceExtras({
  tips = {},
  favoriteMoments = [],
  tags = [],
}) {
  const tipEntries = Object.entries(tips).filter(([_, value]) => value?.trim());

  if (!tipEntries.length && favoriteMoments.length === 0 && tags.length === 0) {
    return null; // nothing to show
  }

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Extras & Tips
          </h2>
          <p className="text-sm text-muted-foreground">
            Useful tips, favorite moments, and tags from this trip
          </p>
        </div>

        {/* Tips */}
        {tipEntries.length > 0 && (
          <div className="space-y-6">
            {tipEntries.map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl border border-muted p-4 bg-card"
              >
                <h3 className="text-sm font-semibold capitalize text-muted-foreground">
                  {key.replace(/([A-Z])/g, " $1")}
                </h3>
                <p className="mt-1 text-sm">{value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Favorite Moments */}
        {favoriteMoments.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">
              Favorite Moments
            </h3>
            <ul className="list-disc list-inside space-y-1">
              {favoriteMoments.map((moment, idx) => (
                <li key={idx} className="text-sm">
                  {moment}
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
