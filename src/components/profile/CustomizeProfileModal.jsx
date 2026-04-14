"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  SECTION_IDS,
  SECTION_LABELS,
  getEffectiveLayout,
} from "@/components/profile/profileLayoutUtils";
import { GripVertical, Eye, EyeOff, ChevronUp, ChevronDown } from "lucide-react";

export default function CustomizeProfileModal({
  open,
  onOpenChange,
  user,
  onSave,
}) {
  const [loading, setLoading] = useState(false);
  const [layout, setLayout] = useState([]);

  useEffect(() => {
    if (open && user) {
      setLayout(getEffectiveLayout(user));
    }
  }, [open, user]);

  const move = (index, dir) => {
    const next = [...layout];
    const j = dir === "up" ? index - 1 : index + 1;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    setLayout(next);
  };

  const setVisible = (index, visible) => {
    setLayout((prev) =>
      prev.map((item, i) => (i === index ? { ...item, visible } : item))
    );
  };

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("text/plain", String(index));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const from = parseInt(e.dataTransfer.getData("text/plain"), 10);
    if (Number.isNaN(from) || from === dropIndex) return;
    setLayout((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(dropIndex, 0, item);
      return next;
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileLayout: layout,
        }),
      });
      if (!res.ok) throw new Error("Failed to save");
      onSave?.({ profileLayout: layout });
      onOpenChange(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Customize profile</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Drag to reorder sections. Toggle visibility with the eye icon.
        </p>
        <ul className="space-y-1">
          {layout.map((item, index) => (
            <li
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              className="flex items-center gap-2 rounded-lg border bg-card p-2"
            >
              <span className="cursor-grab text-muted-foreground active:cursor-grabbing" aria-hidden>
                <GripVertical className="h-4 w-4" />
              </span>
              <span className="flex-1 text-sm font-medium">
                {SECTION_LABELS[item.id] ?? item.id}
              </span>
              <button
                type="button"
                onClick={() => setVisible(index, !item.visible)}
                className="rounded p-1 text-muted-foreground hover:bg-muted"
                aria-label={item.visible ? "Hide section" : "Show section"}
              >
                {item.visible ? (
                  <Eye className="h-4 w-4" />
                ) : (
                  <EyeOff className="h-4 w-4" />
                )}
              </button>
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => move(index, "up")}
                  disabled={index === 0}
                  className="rounded p-0.5 text-muted-foreground hover:bg-muted disabled:opacity-40"
                  aria-label="Move up"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(index, "down")}
                  disabled={index === layout.length - 1}
                  className="rounded p-0.5 text-muted-foreground hover:bg-muted disabled:opacity-40"
                  aria-label="Move down"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving…" : "Save order"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
