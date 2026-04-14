"use client";

import { useState } from "react";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { getCroppedImg } from "@/lib/cropImage";
import { useUploadThing } from "@/lib/uploadthing-client";

export default function BannerUploader({ onPreview, onUploaded }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const { startUpload, isUploading } = useUploadThing("bannerImage", {
    onClientUploadComplete: (res) => {
      onUploaded(res[0].ufsUrl);
      setImageSrc(null);
    },
    onUploadError: (error) => {
      console.error(error);
      alert("Upload failed. Please try again.");
    },
  });

  function onFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageSrc(URL.createObjectURL(file));
  }

  async function handleSave() {
    try {
      const blob = await getCroppedImg(imageSrc, croppedAreaPixels);

      const previewUrl = URL.createObjectURL(blob);
      onPreview(previewUrl);

      await startUpload([
        new File([blob], "banner.jpg", { type: "image/jpeg" }),
      ]);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      <label className="cursor-pointer rounded bg-black/60 px-3 py-1 text-sm text-white">
        Edit banner
        <input type="file" hidden accept="image/*" onChange={onFileChange} />
      </label>

      {imageSrc && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="bg-background w-full max-w-3xl rounded-xl p-4">
            <div className="relative h-[300px]">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={4/3}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <Button
                variant="ghost"
                onClick={() => setImageSrc(null)}
                disabled={isUploading}
              >
                Cancel
              </Button>

              <Button
                className="bg-brand"
                onClick={handleSave}
                disabled={isUploading}
              >
                {isUploading ? "Uploading..." : "Save banner"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
