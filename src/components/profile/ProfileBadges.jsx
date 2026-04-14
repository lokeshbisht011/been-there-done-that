import { Card, CardContent } from "@/components/ui/card";

export function ProfileBadges({ badges = [] }) {
  // badges = [
  //   {
  //     icon: "🔥",
  //     title: "Early Explorer",
  //     description: "Visited 10+ places",
  //   },
  //   {
  //     icon: "🔥",
  //     title: "Early Explorer",
  //     description: "Visited 10+ places",
  //   },
  // ];

  if (!badges.length) return null;

  return (
    <div className="flex justify-center gap-4">
      {badges.map((badge) => (
        <Card
          key={badge.title}
          className="
          min-w-[120px]
            md:min-w-[110px]
            shrink-0
            rounded-2xl
            border
            bg-gradient-to-b from-background to-muted/80
            shadow-sm
            transition-all duration-200
            hover:shadow-md hover:-translate-y-0.5
          "
        >
          <CardContent className="">
            <div className="flex flex-col items-center">
              {/* Icon */}
              <div className="text-2xl leading-none">{badge.icon}</div>

              {/* Text */}
              <div className="mt-4 text-sm font-semibold tracking-tight">
                {badge.title}
              </div>

              {badge.description && (
                <div className="text-xs text-muted-foreground">
                  {badge.description}
                </div>
              )}

            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
