"use client";

import { Button } from "@/components/ui/button";
import { Pencil, Plus } from "lucide-react";
import Link from "next/link";

export default function PlaceEditActions({ placeId }) {
  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="secondary"
        asChild
        className="bg-black/60 text-white hover:bg-black/70"
      >
        <Link href={`/places/${placeId}/edit`}>
          <Pencil className="mr-2 h-4 w-4" />
          Edit
        </Link>
      </Button>

      <Button
        size="sm"
        variant="secondary"
        asChild
        className="bg-black/60 text-white hover:bg-black/70"
      >
        <Link href={`/places/${placeId}/activities/new`}>
          <Plus className="mr-2 h-4 w-4" />
          Add activity
        </Link>
      </Button>
    </div>
  );
}
