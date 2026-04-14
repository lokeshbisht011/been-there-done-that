"use client";

import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CoverImageUploader from "./CoverImageUploader";
import { searchUnsplash } from "@/lib/unsplash";

export default function CoverImagePicker({
  coverImageUrl,
  setCoverImageUrl,
  aspect = 4 / 3,
  label = "Cover image",
}) {
  const [activeTab, setActiveTab] = useState("upload");

  // upload state
  const [uploadPreview, setUploadPreview] = useState(null);

  // unsplash state
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // 🔥 single display source
  const displayUrl = useMemo(() => {
    return uploadPreview || coverImageUrl || null;
  }, [uploadPreview, coverImageUrl]);

  async function handleSearch() {
    if (!query.trim()) return;

    try {
      setLoadingImages(true);
      const results = await searchUnsplash(query);
      setImages(results);
      setShowResults(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingImages(false);
    }
  }

  function handleResetImage() {
    setUploadPreview(null);
    setCoverImageUrl("");
    setShowResults(false);
  }

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium">{label}</label>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">Upload</TabsTrigger>
          <TabsTrigger value="unsplash">Unsplash</TabsTrigger>
        </TabsList>

        {/* ================= UPLOAD TAB ================= */}
        <TabsContent value="upload" className="space-y-4">
          {!displayUrl && (
            <CoverImageUploader
              aspect={aspect}
              onPreview={setUploadPreview}
              onUploaded={(url) => {
                setCoverImageUrl(url);
                setUploadPreview(null); // use real URL after upload
              }}
            />
          )}
        </TabsContent>

        {/* ================= UNSPLASH TAB ================= */}
        <TabsContent value="unsplash" className="space-y-3">
          {!displayUrl && (
            <div className="flex gap-2">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search photos…"
              />
              <Button variant="outline" onClick={handleSearch}>
                Search
              </Button>
            </div>
          )}
          {loadingImages && (
            <p className="text-sm text-muted-foreground">Loading images…</p>
          )}
          {showResults && !!images.length && (
            <div className="grid grid-cols-3 gap-2">
              {images.map((img) => {
                const selected = coverImageUrl === img.urls.regular;

                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => {
                      setCoverImageUrl(img.urls.regular);
                      setShowResults(false);
                    }}
                    className={`relative overflow-hidden rounded-lg border ${
                      selected
                        ? "ring-2 ring-brand"
                        : "hover:ring-2 hover:ring-brand/50"
                    }`}
                  >
                    <img
                      src={img.urls.small}
                      alt={img.alt_description || ""}
                      className="h-24 w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
      {displayUrl && (
        <div className="overflow-hidden rounded-xl border">
          <img
            src={displayUrl}
            alt="Selected cover"
            className="h-40 w-full object-cover"
          />

          <div className="flex items-center justify-between p-2">
            <p className="text-xs text-muted-foreground">
              Selected cover image
            </p>

            <button
              type="button"
              onClick={handleResetImage}
              className="text-xs font-medium text-brand hover:underline"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
