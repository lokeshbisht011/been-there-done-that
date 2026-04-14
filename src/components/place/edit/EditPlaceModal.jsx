"use client";

import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const STEPS = [
  { id: "basics", label: "Basics" },
  { id: "story", label: "Story" },
  { id: "activities", label: "Activities" },
  { id: "timeline", label: "Timeline" },
  { id: "gallery", label: "Gallery" },
  { id: "extras", label: "Extras" },
  { id: "visibility", label: "Visibility" },
];

export default function EditPlaceModal({
  activeStep,
  onStepChange,
  onClose,
  children,
}) {
  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose?.();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="h-[90vh] w-[95vw] sm:max-w-4xl overflow-hidden overflow-y-auto rounded-2xl p-0"
      >
        <DialogTitle className="sr-only">Edit place</DialogTitle>

        <div className="relative flex h-full w-full">
          {/* Sidebar (desktop) */}
          <aside className="hidden w-56 shrink-0 border-r bg-muted/30 sm:flex">
            <nav className="w-full space-y-1 p-4">
              {STEPS.map((step) => (
                <button
                  key={step.id}
                  onClick={() => onStepChange(step.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition
                    ${
                      activeStep === step.id
                        ? "bg-background font-medium shadow-sm"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                >
                  {step.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main */}
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Header */}
            <header className="flex items-center justify-between border-b px-4 py-3">
              <div>
                <h2 className="text-lg font-semibold">Edit place</h2>
                <p className="text-xs text-muted-foreground capitalize">
                  {activeStep}
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-md p-2 hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {/* Mobile step tabs */}
            <div className="overflow-x-auto border-b sm:hidden max-w-[95vw]">
              <div className="flex gap-2 px-4 py-2">
                {STEPS.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => onStepChange(step.id)}
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs transition
                      ${
                        activeStep === step.id
                          ? "bg-foreground text-background"
                          : "bg-muted text-muted-foreground"
                      }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
              {children}
            </div>

            {/* Footer */}
            <footer className="flex items-center justify-between border-t px-4 py-3">
              <span className="text-xs text-muted-foreground">
                Changes are saved automatically
              </span>

              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="rounded-md px-4 py-2 text-sm hover:bg-muted"
                >
                  Close
                </button>
              </div>
            </footer>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
