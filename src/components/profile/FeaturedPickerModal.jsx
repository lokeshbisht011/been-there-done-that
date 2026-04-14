"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const MAX_PLACES = 12;
const MAX_ACTIVITIES = 12;

export default function FeaturedPickerModal({
  open,
  onOpenChange,
  user,
  onSave,
}) {
  const [loading, setLoading] = useState(false);
  const [placeIds, setPlaceIds] = useState([]);
  const [activityIds, setActivityIds] = useState([]);

  const places = user?.places || [];
  const activities = user?.activities || [];

  useEffect(() => {
    if (open && user) {
      setPlaceIds(user.featuredPlaceIds || []);
      setActivityIds(user.featuredActivityIds || []);
    }
  }, [open, user]);

  const togglePlace = (id) => {
    setPlaceIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < MAX_PLACES
          ? [...prev, id]
          : prev
    );
  };

  const toggleActivity = (id) => {
    setActivityIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < MAX_ACTIVITIES
          ? [...prev, id]
          : prev
    );
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/profile/featured", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featuredPlaceIds: placeIds,
          featuredActivityIds: activityIds,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      const data = await res.json();
      onSave?.({
        featuredPlaceIds: data.featuredPlaceIds ?? placeIds,
        featuredActivityIds: data.featuredActivityIds ?? activityIds,
      });
      onOpenChange(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Edit featured</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Choose up to {MAX_PLACES} places and {MAX_ACTIVITIES} activities to feature (order preserved).
        </p>

        <div className="flex-1 overflow-y-auto space-y-6 py-2">
          {places.length > 0 && (
            <div>
              <p className="text-sm font-medium">Places ({placeIds.length}/{MAX_PLACES})</p>
              <ul className="mt-2 space-y-2">
                {places.map((place) => (
                  <li
                    key={place.id}
                    className="flex items-center gap-2 rounded-lg border px-3 py-2"
                  >
                    <input
                      type="checkbox"
                      id={`place-${place.id}`}
                      checked={placeIds.includes(place.id)}
                      onChange={() => togglePlace(place.id)}
                      disabled={
                        !placeIds.includes(place.id) && placeIds.length >= MAX_PLACES
                      }
                      className="h-4 w-4 rounded border-input"
                    />
                    <label
                      htmlFor={`place-${place.id}`}
                      className="flex-1 cursor-pointer text-sm font-medium"
                    >
                      {place.title}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activities.length > 0 && (
            <div>
              <p className="text-sm font-medium">Activities ({activityIds.length}/{MAX_ACTIVITIES})</p>
              <ul className="mt-2 space-y-2">
                {activities.map((activity) => (
                  <li
                    key={activity.id}
                    className="flex items-center gap-2 rounded-lg border px-3 py-2"
                  >
                    <input
                      type="checkbox"
                      id={`activity-${activity.id}`}
                      checked={activityIds.includes(activity.id)}
                      onChange={() => toggleActivity(activity.id)}
                      disabled={
                        !activityIds.includes(activity.id) &&
                        activityIds.length >= MAX_ACTIVITIES
                      }
                      className="h-4 w-4 rounded border-input"
                    />
                    <label
                      htmlFor={`activity-${activity.id}`}
                      className="flex-1 cursor-pointer text-sm font-medium"
                    >
                      {activity.title}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {places.length === 0 && activities.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Add places and activities first, then feature them here.
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? "Saving…" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
