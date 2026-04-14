"use client";

import { useRef, useState, useEffect } from "react";
import { X, Camera } from "lucide-react";
import Image from "next/image";
import BannerUploader from "../uploads/BannerUploader";
import AvatarUploader from "../uploads/AvatarUploader";

export default function EditProfileModal({ user, onChange, onClose }) {
  const saveTimeout = useRef(null);

  const [localProfile, setLocalProfile] = useState(user || {});
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved | error

  async function autosave(profile) {
    try {
      setSaveState("saving");

      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      setSaveState("saved");
      onChange?.(profile);

      setTimeout(() => setSaveState("idle"), 1500);
    } catch (err) {
      console.error("Profile save failed", err);
      setSaveState("error");
    }
  }

  function updateField(field, value) {
    const updated = { ...localProfile, [field]: value };
    setLocalProfile(updated);

    // 🔥 debounce autosave
    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }

    saveTimeout.current = setTimeout(() => {
      autosave(updated);
    }, 800);
  }

  useEffect(() => {
    if (user) setLocalProfile(user);
  }, [user]);

  useEffect(() => {
    return () => {
      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div className="flex h-full w-full items-center justify-center p-4 sm:p-6">
        <div className="relative flex h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-background shadow-xl">
          {/* Header */}
          <header className="flex items-center justify-between border-b px-4 py-3">
            <div>
              <h2 className="text-lg font-semibold">Edit profile</h2>
              <p className="text-xs text-muted-foreground">
                Update your public details
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-md p-2 hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {/* Content */}
          <div className="min-h-0 flex-1 overflow-y-auto space-y-6 px-4 py-6">
            {/* Cover Photo */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Banner image</p>

              <div className="relative h-40 w-full overflow-hidden rounded-xl bg-muted">
                {localProfile.bannerImage && (
                  <Image
                    src={localProfile.bannerImage}
                    alt="Cover"
                    fill
                    className="object-cover"
                  />
                )}

                <div className="absolute bottom-2 right-2">
                  <BannerUploader
                    onPreview={(url) => updateField("bannerImage", url)}
                    onUploaded={(url) => {
                      updateField("bannerImage", url);
                      onChange(localProfile);
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Profile Photo */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Profile photo</p>

              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-full bg-muted">
                  {localProfile.avatar && (
                    <Image
                      src={localProfile.avatar}
                      alt="Avatar"
                      fill
                      className="object-cover"
                    />
                  )}
                </div>

                <AvatarUploader
                  onPreview={(url) => updateField("avatar", url)}
                  onUploaded={(url) => {
                    updateField("avatar", url);
                    onChange(localProfile);
                  }}
                />
              </div>
            </div>

            {/* Display Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Display name</label>
              <input
                value={localProfile.name || ""}
                onChange={(e) => updateField("name", e.target.value)}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <input
                value={localProfile.username || ""}
                onChange={(e) => updateField("username", e.target.value)}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                placeholder="username"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Bio</label>
              <textarea
                rows={4}
                value={localProfile.bio || ""}
                onChange={(e) => updateField("bio", e.target.value)}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tell people about yourself..."
              />
            </div>

            {/* Tagline */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Tagline</label>
              <input
                value={localProfile.tagline || ""}
                onChange={(e) => updateField("tagline", e.target.value)}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                placeholder="Short one-liner (e.g. Always exploring)"
                maxLength={120}
              />
            </div>

            {/* Home base / Currently in / Travel style */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Home base</label>
                <input
                  value={localProfile.homeBase || ""}
                  onChange={(e) => updateField("homeBase", e.target.value)}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="City or region"
                  maxLength={100}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Currently in</label>
                <input
                  value={localProfile.currentlyIn || ""}
                  onChange={(e) => updateField("currentlyIn", e.target.value)}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Where you are now"
                  maxLength={100}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Travel style</label>
                <input
                  value={localProfile.travelStyle || ""}
                  onChange={(e) => updateField("travelStyle", e.target.value)}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. Slow travel, adventure"
                  maxLength={200}
                />
              </div>
            </div>

            {/* Accent color & theme */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Accent color (hex)</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={localProfile.accentColor || "#0ea5e9"}
                    onChange={(e) => updateField("accentColor", e.target.value)}
                    className="h-10 w-14 cursor-pointer rounded border bg-background"
                  />
                  <input
                    value={localProfile.accentColor || ""}
                    onChange={(e) => updateField("accentColor", e.target.value)}
                    className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                    placeholder="#0ea5e9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Theme preset</label>
                <select
                  value={localProfile.themePreset || ""}
                  onChange={(e) => updateField("themePreset", e.target.value || undefined)}
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Default</option>
                  <option value="ocean">Ocean</option>
                  <option value="desert">Desert</option>
                  <option value="forest">Forest</option>
                  <option value="midnight">Midnight</option>
                  <option value="vintage">Vintage</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t px-4 py-3">
            <span className="text-xs text-muted-foreground">
              {saveState === "saving" && "Saving…"}
              {saveState === "saved" && "Saved ✓"}
              {saveState === "error" && "Failed to save"}
              {saveState === "idle" && "Changes are saved automatically"}
            </span>

            <button
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm hover:bg-muted"
            >
              Close
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
