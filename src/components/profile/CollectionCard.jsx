"use client";

import Image from "next/image";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CollectionCard({
  collection,
  isOwner,
  onEdit,
}) {
  const itemCount = Array.isArray(collection.itemRefs)
    ? collection.itemRefs.length
    : 0;

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      <div className="relative aspect-[2/1] bg-muted">
        {collection.coverImageUrl ? (
          <Image
            src={collection.coverImageUrl}
            alt=""
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <span className="text-sm">{itemCount} items</span>
          </div>
        )}
        {isOwner && (
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-2 top-2 h-8 w-8"
            onClick={onEdit}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        )}
      </div>
      <CardContent className="p-3">
        <h3 className="font-medium truncate">{collection.title}</h3>
        {collection.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
            {collection.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
