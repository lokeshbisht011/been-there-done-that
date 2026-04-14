"use client";

import { useState } from "react";
import { Plus, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActivityCard from "@/components/profile/ActivityCard";
import QuickAddActivityModal from "@/components/profile/activity/QuickAddActivityModal";

export default function UserActivitiesPage({
  username,
  activities = [],
  isOwner,
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(activities);

  const isEmpty = items.length === 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* ================= HEADER ================= */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Activities</h1>
          {!isEmpty && (
            <p className="text-sm text-muted-foreground">
              {items.length} activities completed
            </p>
          )}
        </div>

        {isOwner && !isEmpty && (
          <Button className="bg-brand" onClick={() => setOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add activity
          </Button>
        )}
      </div>

      {/* ================= EMPTY STATE ================= */}
      {isEmpty ? (
        <div className="rounded-xl border bg-muted/40 p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-background shadow">
            <Activity className="h-7 w-7 text-muted-foreground" />
          </div>

          <h3 className="mt-5 text-lg font-semibold">
            No activities yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Start showcasing your adventures by adding activities you've
            completed. Your experiences will appear on your public profile.
          </p>

          {isOwner && (
            <Button className="mt-6 bg-brand" onClick={() => setOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add your first activity
            </Button>
          )}
        </div>
      ) : (
        /* ================= GRID ================= */
        <div
          className="
            grid gap-5
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {items.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              username={username}
            />
          ))}

          {/* ADD CARD (owner only) */}
          {isOwner && (
            <button
              onClick={() => setOpen(true)}
              className="
                rounded-xl border border-dashed
                bg-muted/40
                p-6
                text-center
                transition
                hover:bg-muted
                hover:border-muted-foreground/40
              "
            >
              <div className="flex flex-col items-center justify-center h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>

                <p className="mt-3 text-sm font-medium">
                  Add another activity
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Keep building your adventure log
                </p>
              </div>
            </button>
          )}
        </div>
      )}

      {/* ================= MODAL ================= */}
      <QuickAddActivityModal
        open={open}
        onOpenChange={setOpen}
        onAdd={(activity) => setItems((prev) => [activity, ...prev])}
      />
    </div>
  );
}