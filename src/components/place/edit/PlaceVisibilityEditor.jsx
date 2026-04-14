"use client";

import { useState } from "react";

export default function PlaceVisibilityEditor({ place, onPatched }) {
  const [visibility, setVisibility] = useState(place.visibility || "public");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // Toggle visibility
  async function toggleVisibility() {
    const newVisibility = visibility === "public" ? "private" : "public";
    setVisibility(newVisibility);
    setSaved(false);
    setSaving(true);

    const res = await fetch(`/api/places/edit/${place.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility: newVisibility }),
    });

    if (!res.ok) {
      throw new Error("Save failed");
    }

    const updated = await res.json();

    setSaving(false);
    setSaved(true);
    onPatched?.(updated.place);
  }

  // Delete place
  async function deletePlace() {
    const confirmed = confirm(
      "Are you sure you want to delete this place? This action cannot be undone."
    );
    if (!confirmed) return;

    setDeleting(true);
    await fetch(`/api/places/delete/${place.id}`, { method: "DELETE" });
    setDeleting(false);

    window.location.href = `/${place.user.username}`;
  }

  return (
    <div className="max-w-xl space-y-8">
      {/* Header */}
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Visibility</h3>
        <p className="text-sm text-muted-foreground">
          Control who can see this place
        </p>
      </div>

      {/* Visibility toggle */}
      <div className="flex items-center gap-3">
        <span className="text-sm">Private</span>
        <button
          onClick={toggleVisibility}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
            ${visibility === "public" ? "bg-green-500" : "bg-gray-300"}`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-300
              ${visibility === "public" ? "translate-x-5" : "translate-x-1"}`}
          />
        </button>
        <span className="text-sm">Public</span>
      </div>

      {/* Delete button */}
      <div className="pt-6 border-t">
        <button
          onClick={deletePlace}
          disabled={deleting}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete Place"}
        </button>
      </div>
    </div>
  );
}
