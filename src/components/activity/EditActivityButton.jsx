"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import EditActivityModal from "./edit/EditActivityModal";
import ActivityBasicsEditor from "./edit/ActivityBasicsEditor";
import ActivityStoryEditor from "./edit/ActivityStoryEditor";
import ActivityGalleryEditor from "./edit/ActivityGalleryEditor";
import ActivityVisibilityEditor from "./edit/ActivityVisibilityEditor";
import ActivityExtrasEditor from "./edit/ActivityExtrasEditor";

export default function EditActivityButton({ activity, onUpdated }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("basics");

  function handleActivityPatched(updatedActivity) {
    onUpdated?.(updatedActivity);
  }

  if (!open) {
    return (
      <Button
        onClick={() => setOpen(true)}
        aria-label="Edit activity"
        className="
          fixed bottom-6 right-6 z-50
          flex items-center gap-2
          rounded-full bg-brand px-4 py-3
          text-white shadow-lg
          transition
          hover:bg-brand/90
          active:scale-95
          focus:outline-none
        "
      >
        <Pencil className="h-4 w-4" />
        <span className="hidden sm:inline">Edit</span>
      </Button>
    );
  }

  return (
    <EditActivityModal
      activeStep={step}
      onStepChange={setStep}
      onClose={() => setOpen(false)}
      onUpdated={onUpdated}
    >
      {step === "basics" && (
        <ActivityBasicsEditor
          activity={activity}
          onPatched={handleActivityPatched}
        />
      )}

      {step === "story" && (
        <ActivityStoryEditor
          activity={activity}
          onPatched={handleActivityPatched}
        />
      )}

      {step === "gallery" && (
        <ActivityGalleryEditor
          activity={activity}
          onPatched={handleActivityPatched}
        />
      )}

      {step === "extras" && (
        <ActivityExtrasEditor
          activity={activity}
          onPatched={handleActivityPatched}
        />
      )}

      {step === "visibility" && (
        <ActivityVisibilityEditor
          activity={activity}
          onPatched={handleActivityPatched}
        />
      )}
    </EditActivityModal>
  );
}
