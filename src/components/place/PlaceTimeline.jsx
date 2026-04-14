export default function PlaceTimeline({ timeline = [] }) {
  if (!timeline.length) return null;

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Header */}
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            How it unfolded
          </h2>
          <p className="text-sm text-muted-foreground">
            Moments from this visit
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l pl-4 space-y-10">
          {timeline.map((entry, idx) => (
            <div key={idx} className="relative">
              {/* Dot */}
              <span
                className="
                  absolute -left-6 top-4 h-4 w-4
                  rounded-full bg-brand shadow-md
                "
              />

              {/* Card */}
              <div className="rounded-xl bg-card p-4 shadow-sm">
                {entry.day && (
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">
                    {entry.day}
                  </div>
                )}

                <h3 className="mt-1 text-lg font-medium text-foreground">
                  {entry.title}
                </h3>

                {entry.description && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {entry.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
