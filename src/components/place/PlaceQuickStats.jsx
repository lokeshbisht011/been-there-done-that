export default function PlaceQuickStats({ stats }) {
  if (!stats) return null;

  const items = [
    stats.country && {
      label: "Country",
      value: stats.country,
      icon: "🌍",
    },
    stats.city && {
      label: "City",
      value: stats.city,
      icon: "🏙️",
    },
    stats.daysSpent && {
      label: "Days",
      value: `${stats.daysSpent}`,
      icon: "📆",
    },
    stats.budget && {
      label: "Budget",
      value: stats.budget,
      icon: "💸",
    },
    stats.rating && {
      label: "Rating",
      value: stats.rating.toFixed(1),
      icon: "⭐",
    },
  ].filter(Boolean);

  if (!items.length) return null;

  return (
    <section className="relative z-20 max-w-4xl mx-auto">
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
