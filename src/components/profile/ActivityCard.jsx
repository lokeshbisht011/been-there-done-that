import Link from "next/link";
import Image from "next/image";

export default function ActivityCard({ activity, username }) {
  const {
    slug,
    title,
    coverImageUrl,
    location,
    summary,
    date,
    rating,
    tags,
  } = activity;

  const primaryTag = Array.isArray(tags) && tags.length > 0 ? tags[0] : null;
  const hasImage = Boolean(coverImageUrl);
  const formattedDate = date ? new Date(date).toLocaleDateString() : null;

  return (
    <Link
      href={`/${username}/activities/${slug}`}
      className="
        group relative shrink-0
        w-[260px] sm:w-[280px]
        snap-start
        rounded-xl border bg-card overflow-hidden
        transition hover:shadow-md
      "
    >
      {/* Image / Cover */}
      <div className="relative aspect-[4/3]">
        {hasImage ? (
          <Image
            src={coverImageUrl}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 260px, 280px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/10 via-brand/5 to-background text-4xl font-semibold text-brand">
            {title?.charAt(0)?.toUpperCase() ?? "A"}
          </div>
        )}

        {primaryTag && (
          <div className="absolute left-3 top-3 rounded-full bg-background/90 px-2 py-1 text-xs font-medium text-muted-foreground">
            {primaryTag}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2 p-4">
        <h3 className="font-medium leading-tight line-clamp-2">
          {title}
        </h3>

        {location && (
          <p className="text-sm text-muted-foreground">
            {location.city}
          </p>
        )}

        {summary && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {summary}
          </p>
        )}

        {/* Meta */}
        {(formattedDate || rating != null) && (
          <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
            <span>{formattedDate}</span>
            {rating != null && (
              <span>
                {rating}
                <span className="ml-0.5">/5</span>
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
