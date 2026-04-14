import { Card, CardContent } from "@/components/ui/card";
import { pluralize } from "@/lib/utils";

export function ProfileStats({ user }) {
  if (!user) return null;

  const places = user.places || [];
  const activities = user.activities || [];

  // Unique countries
  const countriesCount = new Set(
    places.map((p) => p.location?.country).filter(Boolean)
  ).size;

  // Unique cities
  const citiesCount = new Set(
    places.map((p) => p.location?.city).filter(Boolean)
  ).size;

  const activityCount = activities.length;

  const stats = [
    {
      label: pluralize(countriesCount, "Country", "Countries"),
      value: countriesCount,
      emoji: "🌍",
    },
    {
      label: pluralize(citiesCount, "City", "Cities"),
      value: citiesCount,
      emoji: "🏙️",
    },
    {
      label: pluralize(activityCount, "Activity", "Activities"),
      value: activityCount,
      emoji: "✨",
    },
  ];

  return (
    <div className="flex justify-center gap-4">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="
            min-w-[110px]
            rounded-2xl
            border
            bg-gradient-to-b from-background to-muted/80
            shadow-sm
          "
        >
          <CardContent className="text-center">
            <div className="mb-1 text-xl">{stat.emoji}</div>

            <div className="text-2xl font-semibold tracking-tight">
              {stat.value}
            </div>

            <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
              {stat.label}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
