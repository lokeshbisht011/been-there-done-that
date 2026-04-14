"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActivityCard from "./ActivityCard";
import QuickAddActivityModal from "./activity/QuickAddActivityModal";

export default function ActivitiesSection({
  activities = [],
  isOwner,
  username,
}) {
  const [items, setItems] = useState(activities);
  const isEmpty = items.length === 0;
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-12">
      {/* Header */}
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Activities</h2>

          {!isEmpty && (
            <p className="text-sm text-muted-foreground">
              {items.length} experiences
            </p>
          )}
        </div>

        {!isEmpty && (
          <Link
            href={`/${username}/activities`}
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
            <Activity className="h-6 w-6 text-muted-foreground" />
          </div>

          <h3 className="mt-4 text-base font-semibold">
            No activities yet
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Share what you’ve been up to. Activities appear on your profile and
            help others follow your journey.
          </p>

          {isOwner && (
            <Button className="mt-5 bg-brand" onClick={() => setOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add your first activity
            </Button>
          )}
        </div>
      ) : (
        /* ACTIVITIES LIST */
        <div className="relative">
          <div
            className="
              flex gap-4 overflow-x-auto pb-4
              snap-x snap-mandatory
              scrollbar-hide
            "
          >
            {items.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                username={username}
              />
            ))}

            {/* ADD NEW ACTIVITY CARD */}
            {isOwner && (
              <button
                onClick={() => setOpen(true)}
                className="
                  snap-start
                  min-w-[220px]
                  rounded-xl border border-dashed
                  bg-muted/40
                  p-4
                  transition
                  hover:bg-muted
                  hover:border-muted-foreground/40
                "
              >
                <div className="flex h-full flex-col items-center justify-center text-center w-[260px] sm:w-[280px]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow">
                    <Plus className="h-5 w-5 text-muted-foreground" />
                  </div>

                  <p className="mt-3 text-sm font-medium">
                    Add another activity
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Share your latest adventure
                  </p>
                </div>
              </button>
            )}
          </div>
        </div>
      )}

      {isOwner && (
        <QuickAddActivityModal
          open={open}
          onOpenChange={setOpen}
          onAdd={(activity) =>
            setItems((prev) => [activity, ...prev])
          }
        />
      )}
    </section>
  );
}
