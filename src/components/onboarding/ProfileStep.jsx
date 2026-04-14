"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import AvatarUploader from "../uploads/AvatarUploader";

export default function ProfileStep({
  onNext,
  onBack,
  name,
  setName,
  bio,
  setBio,
  avatar,
  setAvatar,
  loading,
  error,
}) {
  return (
    <div className="md:mx-auto md:max-w-xl min-w-sm mx-10">
      {/* Card */}
      <div className="rounded-3xl border bg-background/70 backdrop-blur-xl p-6 md:p-10 shadow-xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Build your public profile 🌍
          </h1>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            Tell people who you are and what adventures define you.
          </p>
        </div>

        {/* Avatar */}
        <div className="mt-6 space-y-2">
          <label className="text-sm font-medium">
            Profile photo{" "}
            <span className="text-muted-foreground">(optional)</span>
          </label>

          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full bg-muted">
              {avatar && (
                <Image
                  src={avatar}
                  alt="Avatar"
                  fill
                  className="object-cover"
                />
              )}
            </div>

            <AvatarUploader
              onPreview={(url) => setAvatar?.(url)}
              onUploaded={(url) => setAvatar?.(url)}
            />
          </div>
        </div>

        {/* Form */}
        <div className="mt-8 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>

            <div className="flex items-center rounded-lg border bg-background px-4 py-3 focus-within:ring-2 focus-within:ring-brand/40">
              <input
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full
                  bg-transparent
                  text-sm
                  border-none
                  outline-none
                  ring-0
                  focus:outline-none
                  focus:ring-0
                "
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Bio <span className="text-muted-foreground">(optional)</span>
            </label>

            <div className="rounded-lg border bg-background px-4 py-3 focus-within:ring-2 focus-within:ring-brand/40">
              <textarea
                placeholder="Traveler, builder, explorer..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="
                  w-full
                  resize-none
                  bg-transparent
                  text-sm
                  border-none
                  outline-none
                  ring-0
                  focus:outline-none
                  focus:ring-0
                "
              />
            </div>
          </div>

          {/* Error */}
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        {/* Actions */}
        <div className="mt-10 flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} disabled={loading}>
            Back
          </Button>

          <Button
            size="lg"
            className="bg-brand hover:bg-brand/90"
            onClick={onNext}
            disabled={!name.trim() || loading}
          >
            {loading ? "Saving…" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}