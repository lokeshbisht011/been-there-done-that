"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { searchUnsplash } from "@/lib/unsplash";
import CoverImagePicker from "@/components/uploads/CoverImagePicker";

export default function StepCoverAndMeta({ value, onBack, onSubmit }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    setSaving(true);

    await onSubmit({
      coverImageUrl: coverImageUrl || undefined,
      visitMeta: {
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      },
      story: {
        intro: note || undefined,
      },
    });

    setSaving(false);
  }

  return (
    <div className="max-h-[80vh] overflow-y-auto p-2">
      <h2 className="text-xl font-semibold">Add a few details</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Optional — you can add these later
      </p>
      {/* 🔥 Cover image */}
      <CoverImagePicker
        coverImageUrl={coverImageUrl}
        setCoverImageUrl={setCoverImageUrl}
      />
      {/* Days spent */}
      <div className="mt-4 flex justify-between">
        <div className="space-y-2">
          <label className="text-xs font-medium">Start date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">End date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Note */}
      <div className="mt-4">
        {" "}
        <label className="text-sm font-medium"> Story </label>{" "}
        <Textarea
          rows={3}
          placeholder="How was your experience?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="mt-1 resize-none"
        />{" "}
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-between">
        <Button variant="ghost" onClick={onBack} disabled={saving}>
          Back
        </Button>

        <Button
          className="bg-brand/90"
          onClick={handleSubmit}
          disabled={saving}
        >
          {"Add Details"}
        </Button>
        <Button className="bg-brand" onClick={handleSubmit} disabled={saving}>
          {saving ? "Adding..." : "Quick Add"}
        </Button>
      </div>
    </div>
  );
}
