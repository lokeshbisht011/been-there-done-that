"use client";

import { useState } from "react";

export default function ActivityVisibilityEditor({ activity, onPatched }) {
  const [visibility, setVisibility] = useState(activity.visibility || "public");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);
  const [deleting, setDeleting] = useState(false);

  async function toggleVisibility() {
    const next = visibility === "public" ? "private" : "public";
    setVisibility(next);
    setSaved(false);
    setSaving(true);

    const res = await fetch(`/api/activities/edit/${activity.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility: next }),
    });

    if (!res.ok) {
      throw new Error("Save failed");
    }

    const updated = await res.json();
    setSaving(false);
    setSaved(true);
    onPatched?.(updated.activity);
  }

  async function deleteActivity() {
    const confirmed = confirm(
      "Are you sure you want to delete this activity? This action cannot be undone."
    );
    if (!confirmed) return;

    setDeleting(true);

    await fetch(`/api/activities/delete/${activity.id}`, {
      method: "DELETE",
    });

    setDeleting(false);

    const username = activity.user?.username;
    if (username) {
      window.location.href = `/${username}`;
    } else {
      window.location.href = "/";
    }
  }

  return (
    <div className="max-w-xl space-y-8">
      <div className="hidden sm:block">
        <h3 className="text-lg font-semibold">Visibility</h3>
        <p className="text-sm text-muted-foreground">
          Control who can see this activity
        </p>
      </div>

      <div className="space-y-6">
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

        {/* <div className="text-xs text-muted-foreground">
          {saving && "Saving…"}
          {!saving && saved && "All changes saved"}
          {!saving && !saved && "Unsaved changes"}
        </div> */}

        <div className="pt-4 border-t">
          <button
            type="button"
            onClick={deleteActivity}
            disabled={deleting}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50 text-sm"
          >
            {deleting ? "Deleting…" : "Delete Activity"}
          </button>
        </div>
      </div>
    </div>
  );
}
