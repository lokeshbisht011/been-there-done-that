"use client";

import { Pencil } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import EditProfileModal from "./EditProfileModal";

export default function EditProfileButton({ user, onChange }) {
  const [open, setOpen] = useState(false);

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
        <span className="hidden sm:inline">Edit Profile</span>
      </Button>
    );
  }

  return (
    <EditProfileModal
      user={user}
      onChange={onChange}
      onClose={() => setOpen(false)}
    ></EditProfileModal>
  );
}
