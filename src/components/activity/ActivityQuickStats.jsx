export default function ActivityQuickStats({ activity }) {
  if (!activity) return null;

  const items = [
    activity.location && {
      label: "Location",
      value: activity.location.title,
      icon: "📍",
    },
    activity.date && {
      label: "Date",
      value: new Date(activity.date).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      icon: "📆",
    },
    activity.duration && {
      label: "Duration",
      value: activity.duration,
      icon: "⏱️",
    },
    activity.cost && {
      label: "Cost",
      value: activity.cost,
      icon: "💸",
    },
    activity.rating && {
      label: "Rating",
      value: activity.rating.toFixed(1),
      icon: "⭐",
    },
  ].filter(Boolean);

  if (!items.length) return null;

  return (
    <section className="relative z-20 mx-auto max-w-4xl">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {items.map((stat, idx) => (
          <div
            key={idx}
            className="
              rounded-xl border bg-background
              px-4 py-3
              shadow-sm
              transition
              hover:shadow-md
            "
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="text-base">{stat.icon}</span>
              <span>{stat.label}</span>
            </div>

            <div className="mt-1 text-lg font-semibold">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
