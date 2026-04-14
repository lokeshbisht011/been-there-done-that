"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function ActivityGallery({ gallery = [], title }) {
  const [active, setActive] = useState(null);

  if (!gallery.length) return null;

  // Normalize images (string | object)
  const normalized = gallery.map((img) =>
    typeof img === "string"
      ? { src: img, alt: title || "Activity photo" }
      : img
  );

  // ESC to close
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setActive(null);
    }

    if (active) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Moments from this activity
          </h2>
          <p className="text-sm text-muted-foreground">
            Photos that capture the experience
          </p>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {normalized.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActive(img)}
              className="
                group mb-4 block w-full overflow-hidden rounded-xl
                focus:outline-none
              "
            >
              <div className="relative w-full overflow-hidden rounded-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={600}
                  className="
                    h-auto w-full object-cover
                    transition-transform duration-300
                    group-hover:scale-[1.03]
                  "
                />

                {/* Title overlay */}
                {img.caption && (
                  <div
                    className="
                      pointer-events-none
                      absolute bottom-2 right-2
                      rounded-md bg-black/60
                      px-2 py-1
                      text-[11px] font-medium
                      text-white
                      backdrop-blur-sm
                    "
                  >
                    {img.caption}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {active && (
          <div
            className="
              fixed inset-0 z-50 flex items-center justify-center
              bg-black/90 p-4
            "
            onClick={() => setActive(null)}
          >
            <div
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setActive(null)}
                className="
                  absolute right-3 top-3 z-10
                  rounded-full bg-black/60 px-3 py-1
                  text-sm text-white hover:bg-black/80
                "
              >
                ✕
              </button>

              <Image
                src={active.src}
                alt={active.alt}
                width={1600}
                height={1000}
                className="max-h-[80vh] w-full rounded-xl object-contain"
              />

              {(active.caption || title) && (
                <p className="mt-3 text-center text-sm text-white/80">
                  {active.caption || title}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
