"use client";

import Image from "next/image";

/* ----------------------------------
   Helpers
----------------------------------- */
function formatActivityDate(date) {
  if (!date) return null;

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ActivityHero({ activity }) {
  const {
    title,
    location,
    date,
    rating,
    coverImageUrl,
  } = activity;

  const formattedDate = formatActivityDate(date);

  return (
    <section className="relative h-[50vh] min-h-[420px] rounded-b-2xl overflow-hidden">
      {/* Background image */}
      {coverImageUrl && (
        <Image
          src={coverImageUrl}
          alt={title}
          fill
          priority
          className="object-cover"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

      {/* Content */}
      <div className="relative z-10 h-full">
        <div className="container flex h-full flex-col justify-end py-10">
          <div className="space-y-2">
            {/* Title */}
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>

            {/* Meta */}
            {(location || formattedDate || rating) && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
                {location?.title && <span>{location.title}</span>}

                {location && (formattedDate || rating) && (
                  <span className="opacity-60">•</span>
                )}

                {formattedDate && <span>{formattedDate}</span>}

                {formattedDate && rating && (
                  <span className="opacity-60">•</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
