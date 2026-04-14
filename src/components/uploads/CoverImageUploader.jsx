"use client";

import { useState, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { getCroppedImg } from "@/lib/cropImage";
import { useUploadThing } from "@/lib/uploadthing-client";

export default function CoverImageUploader({
  onPreview,
  onUploaded,
  aspect = 16 / 9,
  uploadEndpoint = "coverImage",
  label = "Upload cover",
}) {
  const [imageSrc, setImageSrc] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);

  const { startUpload, isUploading } = useUploadThing(uploadEndpoint, {
    onClientUploadComplete: (res) => {
      onUploaded?.(res[0].ufsUrl);
      setImageSrc(null);
    },
    onUploadError: (error) => {
      console.error(error);
      alert("Upload failed. Please try again.");
    },
  });

  // cleanup object URL
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function handleFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setImageSrc(url);
  }

  function onFileChange(e) {
    const file = e.target.files?.[0];
    handleFile(file);
  }

  // 🔥 drag handlers
  function onDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function onDragLeave(e) {
    e.preventDefault();
    setIsDragging(false);
  }

  function onDrop(e) {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  }

  async function handleSave() {
    try {
      const blob = await getCroppedImg(imageSrc, croppedAreaPixels);

      const previewUrl = URL.createObjectURL(blob);
      onPreview?.(previewUrl);

      await startUpload([
        new File([blob], "cover.jpg", { type: "image/jpeg" }),
      ]);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      {/* 🔥 Drag & Drop Area */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          rounded-xl border border-dashed p-8 text-center cursor-pointer transition
          ${isDragging ? "border-brand bg-brand/5" : "hover:bg-muted/40"}
        `}
      >
        <p className="text-sm font-medium">
          {isDragging ? "Drop image here" : "Drag & drop or click to upload"}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Supports JPG, PNG, WEBP
        </p>

        <input
          ref={fileInputRef}
          type="file"
          hidden
          accept="image/*"
          onChange={onFileChange}
        />
      </div>

      {/* 🔥 Crop Modal */}
      {imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 rounded-2xl">
          <div className="w-full max-w-3xl rounded-2xl bg-background p-4 shadow-2xl">
            <div className="relative h-[320px] w-full overflow-hidden rounded-xl bg-muted">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={aspect}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
              />
            </div>

            <div className="mt-4 flex items-center justify-end gap-3">
              <Button
                variant="ghost"
                onClick={() => setImageSrc(null)}
                disabled={isUploading}
              >
                Cancel
              </Button>

              <Button
                className="bg-brand hover:bg-brand/90"
                onClick={handleSave}
                disabled={isUploading}
              >
                {isUploading ? "Uploading…" : "Save cover"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}