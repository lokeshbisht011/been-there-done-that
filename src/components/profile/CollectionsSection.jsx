"use client";

import { FolderOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CollectionCard from "./CollectionCard";
import CollectionEditorModal from "./CollectionEditorModal";
import { useState } from "react";

export default function CollectionsSection({ user, isOwner, onUpdate }) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const collections = user?.collections || [];
  const hasAny = collections.length > 0;

  const handleEdit = (id) => {
    setEditingId(id);
    setEditorOpen(true);
  };

  const handleAdd = () => {
    setEditingId(null);
    setEditorOpen(true);
  };

  const handleClose = () => {
    setEditorOpen(false);
    setEditingId(null);
  };

  const handleSaved = (updatedCollections) => {
    onUpdate?.({ collections: updatedCollections });
    handleClose();
  };

  if (!hasAny && !isOwner) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Collections
        </h2>
        {isOwner && (
          <Button variant="ghost" size="sm" onClick={handleAdd}>
            <Plus className="mr-1 h-4 w-4" />
            Add
          </Button>
        )}
      </div>
      {hasAny ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((coll) => (
            <CollectionCard
              key={coll.id}
              collection={coll}
              isOwner={isOwner}
              onEdit={() => handleEdit(coll.id)}
            />
          ))}
        </div>
      ) : (
        isOwner && (
          <p className="text-sm text-muted-foreground">
            Create collections to group your places and activities.
          </p>
        )
      )}
      <CollectionEditorModal
        open={editorOpen}
        onOpenChange={(open) => !open && handleClose()}
        collectionId={editingId}
        user={user}
        onSaved={handleSaved}
      />
    </section>
  );
}
