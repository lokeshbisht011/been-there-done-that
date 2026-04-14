"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import StepActivityBasics from "./StepActivityBasics.jsx";
import StepActivityCoverAndMeta from "./StepActivityCoverAndMeta.jsx";

export default function QuickAddActivityModal({
  open,
  onOpenChange,
  onAdd,
}) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState({
    activity: null,
  });

  function resetAndClose() {
    onOpenChange(false);
    setStep(0);
    setDraft({ activity: null });
  }

  async function createActivity(payload) {
    const res = await fetch("/api/activities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Failed to create activity");
    }

    return res.json();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetAndClose();
      }}

    >
      <DialogContent className="rounded-2xl p-6 max-w-[95vw]">
        <DialogTitle className="sr-only">
          Add an activity
        </DialogTitle>

        {/* Step 1 – Activity basics */}
        {step === 0 && (
          <StepActivityBasics
            onSelect={(title) => {
              setDraft({ title });
              setStep(1);
            }}
          />
        )}

        {/* Step 2 – Cover + meta */}
        {step === 1 && (
          <StepActivityCoverAndMeta
            onBack={() => setStep(0)}
            onSubmit={async (finalData) => {
              const payload = {
                ...draft,
                ...finalData,
              };

              const created = await createActivity(payload);

              onAdd?.(created);
              resetAndClose();
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
