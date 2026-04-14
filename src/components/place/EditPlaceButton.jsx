"use client";

import { Pencil } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import EditPlaceModal from "./edit/EditPlaceModal";
import PlaceBasicsEditor from "./edit/PlaceBasicsEditor";
import PlaceStoryEditor from "./edit/PlaceStoryEditor";
import PlaceActivitiesEditor from "./edit/PlaceActivitiesEditor";
import PlaceGalleryEditor from "./edit/PlaceGalleryEditor";
import PlaceTimelineEditor from "./edit/PlaceTimelineEditor";
import PlaceVisibilityEditor from "./edit/PlaceVisibilityEditor";
import PlaceExtrasEditor from "./edit/PlaceExtrasEditor";

export default function EditPlaceButton({ place, onPatched }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("basics");

  function handlePlacePatched(updatedPlace) {
    onPatched?.(updatedPlace);
  }

  if (!open) {
    return (
      <Button
        onClick={() => setOpen(true)}
        aria-label="Edit place"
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
    <EditPlaceModal
      activeStep={step}
      onStepChange={setStep}
      onClose={() => setOpen(false)}
    >
      {/* Step content placeholder */}
      {step === "basics" && <PlaceBasicsEditor place={place} onPatched={handlePlacePatched} />}

      {step === "story" && <PlaceStoryEditor place={place} onPatched={handlePlacePatched}/>}

      {step === "activities" && <PlaceActivitiesEditor place={place} onPatched={handlePlacePatched}/>}

      {step === "timeline" && <PlaceTimelineEditor place={place} onPatched={handlePlacePatched}/>}

      {step === "gallery" && <PlaceGalleryEditor place={place} onPatched={handlePlacePatched}/>}

      {step === "extras" && <PlaceExtrasEditor place={place} onPatched={handlePlacePatched}/>}

      {step === "visibility" && <PlaceVisibilityEditor place={place} onPatched={handlePlacePatched}/>}
    </EditPlaceModal>
  );
}
