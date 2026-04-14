"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function refKey(ref) {
  return `${ref.type}-${ref.id}`;
}

export default function CollectionEditorModal({
  open,
  onOpenChange,
  collectionId,
  user,
  onSaved,
}) {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [itemRefs, setItemRefs] = useState([]);

  const collection = user?.collections?.find((c) => c.id === collectionId);
  const isCreate = !collectionId;
  const places = user?.places || [];
  const activities = user?.activities || [];
  const refSet = new Set(itemRefs.map(refKey));

  useEffect(() => {
    if (open) {
      if (collection) {
        setTitle(collection.title ?? "");
        setDescription(collection.description ?? "");
        setCoverImageUrl(collection.coverImageUrl ?? "");
        setItemRefs(Array.isArray(collection.itemRefs) ? [...collection.itemRefs] : []);
      } else {
        setTitle("");
        setDescription("");
        setCoverImageUrl("");
        setItemRefs([]);
      }
    }
  }, [open, collection, collectionId]);

  const togglePlace = (id) => {
    const key = `place-${id}`;
    if (refSet.has(key)) {
      setItemRefs((prev) => prev.filter((r) => refKey(r) !== key));
    } else {
      setItemRefs((prev) => [...prev, { type: "place", id }]);
    }
  };

  const toggleActivity = (id) => {
    const key = `activity-${id}`;
    if (refSet.has(key)) {
      setItemRefs((prev) => prev.filter((r) => refKey(r) !== key));
    } else {
      setItemRefs((prev) => [...prev, { type: "activity", id }]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      if (isCreate) {
        const res = await fetch("/api/profile/collections", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            description: description.trim() || undefined,
            coverImageUrl: coverImageUrl.trim() || undefined,
            itemRefs: itemRefs.length ? itemRefs : undefined,
          }),
        });
        if (!res.ok) throw new Error("Failed to create");
        const listRes = await fetch("/api/profile/collections");
        const data = listRes.ok ? await listRes.json() : {};
        onSaved?.(data.collections ?? []);
      } else {
        const res = await fetch(`/api/profile/collections/${collectionId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            description: description.trim() || undefined,
            coverImageUrl: coverImageUrl.trim() || undefined,
            itemRefs: itemRefs.length ? itemRefs : undefined,
          }),
        });
        if (!res.ok) throw new Error("Failed to update");
        const listRes = await fetch("/api/profile/collections");
        const data = listRes.ok ? await listRes.json() : {};
        onSaved?.(data.collections ?? []);
      }
      onOpenChange(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (isCreate || !confirm("Delete this collection?")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/profile/collections/${collectionId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      const listRes = await fetch("/api/profile/collections");
      const data = listRes.ok ? await listRes.json() : {};
      onSaved?.(data.collections ?? []);
      onOpenChange(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{isCreate ? "New collection" : "Edit collection"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 space-y-4">
          <div>
            <label htmlFor="title" className="text-sm font-medium">Title</label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Weekend getaways"
              required
              className="mt-1"
            />
          </div>
          <div>
            <label htmlFor="description" className="text-sm font-medium">Description (optional)</label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              className="mt-1"
            />
          </div>
          <div>
            <label htmlFor="cover" className="text-sm font-medium">Cover image URL (optional)</label>
            <Input
              id="cover"
              type="url"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-3">
            <p className="text-sm font-medium">Items in this collection ({itemRefs.length})</p>
            {places.length > 0 && (
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Places</p>
                <ul className="space-y-1">
                  {places.map((place) => (
                    <li key={place.id} className="flex items-center gap-2 rounded border px-2 py-1.5">
                      <input
                        type="checkbox"
                        checked={refSet.has(`place-${place.id}`)}
                        onChange={() => togglePlace(place.id)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <span className="text-sm truncate">{place.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activities.length > 0 && (
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Activities</p>
                <ul className="space-y-1">
                  {activities.map((activity) => (
                    <li key={activity.id} className="flex items-center gap-2 rounded border px-2 py-1.5">
                      <input
                        type="checkbox"
                        checked={refSet.has(`activity-${activity.id}`)}
                        onChange={() => toggleActivity(activity.id)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <span className="text-sm truncate">{activity.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {places.length === 0 && activities.length === 0 && (
              <p className="text-xs text-muted-foreground">Add places and activities to your profile first.</p>
            )}
          </div>

          <div className="flex justify-between pt-2 border-t">
            <div>
              {!isCreate && (
                <Button type="button" variant="destructive" size="sm" onClick={handleDelete} disabled={loading}>
                  Delete
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading || !title.trim()}>
                {loading ? "Saving…" : isCreate ? "Create" : "Save"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
