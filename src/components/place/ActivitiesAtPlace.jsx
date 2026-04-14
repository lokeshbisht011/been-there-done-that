export default function ActivitiesAtPlace({ activities = [] }) {
  if (!activities.length) return null;

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Activities
          </h2>
          <p className="text-sm text-muted-foreground">
            Things I did during this visit
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="
                group rounded-xl border bg-background p-5
                transition hover:shadow-md
              "
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                {activity.icon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-lg">
                    {activity.icon}
                  </div>
                )}

                {/* Content */}
                <div className="space-y-1">
                  <h3 className="font-medium leading-tight">
                    {activity.title}
                  </h3>

                  {activity.shortNote && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {activity.shortNote}
                    </p>
                  )}
                </div>
              </div>

              {/* Image hint */}
              {activity.images?.length > 0 && (
                <div className="mt-3 text-xs text-muted-foreground">
                  {activity.images.length} photo
                  {activity.images.length > 1 ? "s" : ""}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
