import Link from "next/link";
import Image from "next/image";

export default function PlaceCard({ place, username }) {
  const country = place.location?.country;
  const intro = place.story?.intro;
  const daysSpent = place.visitMeta?.daysSpent;

  return (
    <Link
      href={`/${username}/places/${place.slug}`}
      className="
        group relative shrink-0
        w-[320px] sm:w-[380px]
        snap-start
      "
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm transition group-hover:shadow-lg group-hover:-translate-y-0.5">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {place.coverImageUrl ? (
            <Image
              src={place.coverImageUrl}
              alt={place.title}
              fill
              sizes="(max-width: 640px) 500px, 500px"
              className="
                object-cover
                transition-transform duration-300
                group-hover:scale-105
              "
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              No cover
            </div>
          )}

          {/* Country badge */}
          {country && (
            <div className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-1 text-xs text-white">
              {country}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-medium leading-tight line-clamp-1">
            {place.title}
          </h3>

          {daysSpent && (
            <p className="mt-1 text-xs text-muted-foreground">
              {daysSpent} day{daysSpent > 1 ? "s" : ""}
            </p>
          )}

          {intro && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {intro}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
