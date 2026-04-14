"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

import StepCoverAndMeta from "./StepCoverAndMeta.jsx";
import LocationSearch from "@/components/LocationSearch";

export default function QuickAddPlaceModal({ open, onOpenChange, onAdd }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState({
    location: null,
  });

  function resetAndClose() {
    onOpenChange(false);
    setStep(0);
    setDraft({ location: null });
  }

  async function createPlace(payload) {
    const res = await fetch("/api/places", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Failed to create place");
    }

    return res.json()
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetAndClose();
      }}
    >
      <DialogContent className="max-w-[95vw] rounded-2xl p-6">
        <DialogTitle className="sr-only">Add a place</DialogTitle>

        {/* Step 1 – Location */}
        {step === 0 && (
          <LocationSearch
            showHeader
            autoFocus
            onSelect={(location) => {
              setDraft({ location });
              setStep(1);
            }}
          />
        )}

        {/* Step 2 – Meta */}
        {step === 1 && (
          <StepCoverAndMeta
            value={draft}
            onBack={() => setStep(0)}
            onSubmit={async (finalData) => {
              const payload = {
                ...draft,
                ...finalData,
              };

              const created = await createPlace(payload);
              
              onAdd?.(created);
              resetAndClose();
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
