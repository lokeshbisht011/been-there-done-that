"use client";

import Link from "next/link";
import { MapPin, Plus } from "lucide-react";
import PlaceCard from "./PlaceCard.jsx";
import { Button } from "@/components/ui/button";
import QuickAddPlaceModal from "./place/QuickAddPlaceModal";
import { useState } from "react";

export default function PlacesVisitedSection({
  username,
  places = [],
  isOwner,
}) {
  const isEmpty = places.length === 0;
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(places);

  return (
    <section className="md:mt-12">
      {/* Header */}
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Places visited</h2>

          {!isEmpty && (
            <p className="text-sm text-muted-foreground">
              {items.length} places explored
            </p>
          )}
        </div>

        {!isEmpty && (
          <Link
            href={`/${username}/places`}
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        )}
      </div>

      {/* EMPTY STATE */}
      {isEmpty ? (
        <div className="rounded-xl border bg-muted/40 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-background shadow">
            <MapPin className="h-6 w-6 text-muted-foreground" />
          </div>

          <h3 className="mt-4 text-base font-semibold">No places yet</h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Start building your travel map by adding places you’ve visited. Each
            place appears on your public profile.
          </p>

          {isOwner && (
            <Button className="mt-5 bg-brand" onClick={() => setOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add your first place
            </Button>
          )}
        </div>
      ) : (
        /* PLACES LIST */
        <div className="relative">
          <div
            className="
              flex gap-4 overflow-x-auto pb-4
              snap-x snap-mandatory
              scrollbar-hide
            "
          >
            {items.map((place) => (
              <PlaceCard key={place.id} place={place} username={username} />
            ))}

            {/* ADD NEW PLACE CARD */}
            {isOwner && (
              <button
                onClick={() => setOpen(true)}
                className="
                  snap-start
                  min-w-[220px]
                  rounded-xl border border-dashed
                  bg-muted/40
                  p-4
                  text-left
                  transition
                  hover:bg-muted
                  hover:border-muted-foreground/40
                "
              >
                <div className="flex h-full flex-col items-center justify-center text-center w-[320px] sm:w-[380px]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow">
                    <Plus className="h-5 w-5 text-muted-foreground" />
                  </div>

                  <p className="mt-3 text-sm font-medium">Add another place</p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Keep building your travel map
                  </p>
                </div>
              </button>
            )}
          </div>
        </div>
      )}

      <QuickAddPlaceModal
        open={open}
        onOpenChange={setOpen}
        onAdd={(activity) => setItems((prev) => [activity, ...prev])}
      />
    </section>
  );
}
