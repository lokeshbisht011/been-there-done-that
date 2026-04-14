"use client";

import { useState, useCallback } from "react";

import PlaceQuickStats from "@/components/place/PlaceQuickStats";
import PlaceStory from "@/components/place/PlaceStory";
import ActivitiesAtPlace from "@/components/place/ActivitiesAtPlace";
import PlaceTimeline from "@/components/place/PlaceTimeline";
import PlaceGallery from "@/components/place/PlaceGallery";
import PlaceMapFocus from "@/components/place/PlaceMapFocus";
import EditPlaceButton from "@/components/place/EditPlaceButton";
import PlaceExtras from "@/components/place/PlaceExtras";
import PlaceHero from "@/components/place/PlaceHero";

export default function PlacePageClient({
  initialPlace,
  isOwner,
}) {
  const [place, setPlace] = useState(initialPlace);

  // 🔥 optimistic patch handler
  const handlePatched = useCallback((updatedPlace) => {
    setPlace((prev) => ({
      ...prev,
      ...updatedPlace,
    }));
  }, []);

  return (
    <main className="min-h-screen bg-background sm:border-l sm:border-r border-b rounded-b-lg max-w-5xl mx-auto mb-12">
      {isOwner && (
        <EditPlaceButton place={place} onPatched={handlePatched} />
      )}

      <PlaceHero
        title={place.location?.title}
        country={place.location?.country}
        visitMeta={place.visitMeta}
        coverImage={place.coverImageUrl}
      />

      <div className="mx-auto max-w-5xl px-4 py-8">
        <PlaceQuickStats
          stats={{
            country: place.location?.country,
            city: place.location?.city,
            daysSpent: place.visitMeta?.daysSpent,
            budget: place.visitMeta?.budgetLevel,
            rating: place.visitMeta?.rating,
          }}
        />

        {place.story && <PlaceStory story={place.story} />}

        {place.activities?.length > 0 && (
          <ActivitiesAtPlace activities={place.activities} />
        )}

        {place.timeline?.length > 0 && (
          <PlaceTimeline timeline={place.timeline} />
        )}

        {place.gallery?.length > 0 && (
          <PlaceGallery images={place.gallery} />
        )}

        {(place.tips ||
          place.favoriteMoments?.length > 0 ||
          place.tags?.length > 0) && (
          <PlaceExtras
            tips={place.tips}
            favoriteMoments={place.favoriteMoments}
            tags={place.tags}
          />
        )}

        {place.location?.lat && place.location?.lng && (
          <PlaceMapFocus
            lat={place.location.lat}
            lng={place.location.lng}
            title={place.location.title}
          />
        )}
      </div>
    </main>
  );
}
