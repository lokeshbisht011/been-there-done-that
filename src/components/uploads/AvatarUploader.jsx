"use client";

import { useState } from "react";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { getCroppedImg } from "@/lib/cropImage";
import { useUploadThing } from "@/lib/uploadthing-client";
import Image from "next/image";
import { Pencil } from "lucide-react";

export default function AvatarUploader({ onPreview, onUploaded }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const { startUpload, isUploading } = useUploadThing("avatarImage", {
    onClientUploadComplete: (res) => {
      const file = res?.[0];
      if (!file) return;

      onUploaded(file.ufsUrl);
      setImageSrc(null);
    },
  });

  function onFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageSrc(URL.createObjectURL(file));
  }

  async function handleSave() {
    const blob = await getCroppedImg(imageSrc, croppedAreaPixels, {
      width: 512,
      height: 512,
    });

    const previewUrl = URL.createObjectURL(blob);
    onPreview(previewUrl);

    await startUpload([new File([blob], "avatar.jpg", { type: "image/jpeg" })]);
  }

  return (
    <>
      <label
        className="
    cursor-pointer
    inline-flex
    h-8 w-8
    items-center
    justify-center
    rounded-full
    bg-black/60
    text-white
    backdrop-blur
    hover:bg-black/70
  "
      >
        <Pencil className="h-4 w-4" />
        <input type="file" hidden accept="image/*" onChange={onFileChange} />
      </label>

      {imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-md rounded-xl bg-background p-4">
            <div className="relative h-[300px]">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setImageSrc(null)}>
                Cancel
              </Button>
              <Button
                className="bg-brand"
                onClick={handleSave}
                disabled={isUploading}
              >
                {isUploading ? "Uploading..." : "Save avatar"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
