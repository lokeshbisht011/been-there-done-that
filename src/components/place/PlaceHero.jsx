"use client";

import Image from "next/image";

/* ----------------------------------
   Helpers
----------------------------------- */
function formatTripDuration(startDate, endDate) {
  if (!startDate && !endDate) return null;

  const opts = { day: "numeric", month: "short", year: "numeric" };

  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const days =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    return `${start.toLocaleDateString("en-US", opts)} – ${end.toLocaleDateString(
      "en-US",
      opts
    )}`;
  }

  const single = new Date(startDate || endDate);
  return single.toLocaleDateString("en-US", opts);
}

export default function PlaceHero({
  title,
  country,
  visitMeta,
  coverImage,
}) {
  const tripDuration = formatTripDuration(
    visitMeta?.startDate,
    visitMeta?.endDate
  );

  return (
    <section className="relative h-[50vh] min-h-[420px] rounded-b-2xl overflow-hidden">
      {/* Background image */}
      {coverImage && (
        <Image
          src={coverImage}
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
        <div className="container flex h-full flex-col justify-end py-12">
          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>

            {(country || tripDuration) && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
                {country && <span>{country}</span>}
                {country && tripDuration && (
                  <span className="opacity-60">•</span>
                )}
                {tripDuration && <span>{tripDuration}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
