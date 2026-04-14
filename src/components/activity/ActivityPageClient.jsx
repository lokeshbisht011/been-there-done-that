"use client";

import { useState } from "react";
import EditActivityButton from "@/components/activity/EditActivityButton";
import ActivityHero from "@/components/activity/ActivityHero";
import ActivityStory from "@/components/activity/ActivityStory";
import ActivityGallery from "@/components/activity/ActivityGallery";
import ActivityQuickStats from "@/components/activity/ActivityQuickStats";
import ActivityExtras from "@/components/activity/ActivityExtras";
import ActivityMapFocus from "@/components/activity/ActivityMapFocus";

export default function ActivityPageClient({ initialActivity, isOwner }) {
  const [activity, setActivity] = useState(initialActivity);

  function handleActivityUpdated(updatedActivity) {
    setActivity(updatedActivity);
  }

  return (
    <main className="min-h-screen bg-background sm:border-l sm:border-r border-b rounded-b-lg max-w-5xl mx-auto mb-12">
      {isOwner && (
        <EditActivityButton
          activity={activity}
          onUpdated={handleActivityUpdated}
        />
      )}

      <ActivityHero activity={activity} />

      <div className="mx-auto max-w-5xl px-4 py-8">
        <ActivityQuickStats activity={activity} />
        <ActivityStory story={activity.story} />
        <ActivityGallery gallery={activity.gallery} />
        <ActivityExtras
          tips={activity.tips}
          favoriteMoments={activity.favoriteMoments}
          tags={activity.tags}
        />

        {activity.location?.lat && activity.location?.lng && (
          <ActivityMapFocus
            lat={activity.location.lat}
            lng={activity.location.lng}
            title={activity.title + ", " + activity.location.title}
          />
        )}
      </div>
    </main>
  );
}
