"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import PlaceCard from "./PlaceCard";
import ActivityCard from "./ActivityCard";
import FeaturedPickerModal from "./FeaturedPickerModal";

export default function FeaturedStrip({ user, username, isOwner, onUpdate }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const placeIds = user?.featuredPlaceIds || [];
  const activityIds = user?.featuredActivityIds || [];
  const places = user?.places || [];
  const activities = user?.activities || [];

  const featuredPlaces = placeIds
    .map((id) => places.find((p) => p.id === id))
    .filter(Boolean);
  const featuredActivities = activityIds
    .map((id) => activities.find((a) => a.id === id))
    .filter(Boolean);

  const hasAny = featuredPlaces.length > 0 || featuredActivities.length > 0;

  if (!hasAny && !isOwner) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
          <Star className="h-5 w-5 text-amber-500" />
          Featured
        </h2>
        {isOwner && (
          <Button variant="ghost" size="sm" onClick={() => setPickerOpen(true)}>
            Edit
          </Button>
        )}
      </div>

      {hasAny ? (
        <div className="space-y-6">
          {featuredPlaces.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Places</p>
              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                {featuredPlaces.map((place) => (
                  <PlaceCard key={place.id} place={place} username={username} />
                ))}
              </div>
            </div>
          )}
          {featuredActivities.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Activities</p>
              <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
                {featuredActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} username={username} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        isOwner && (
          <p className="text-sm text-muted-foreground">
            Add places and activities to feature on your profile.
          </p>
        )
      )}

      <FeaturedPickerModal
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        user={user}
        onSave={onUpdate}
      />
    </section>
  );
}
