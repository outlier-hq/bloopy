import { useEffect, useRef, useState } from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadError,
  FileUploadItem,
  FileUploadList,
  FileUploadTrigger,
} from "@/components/ui/file-upload";

const CameraIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-primary size-10"
    aria-hidden="true"
  >
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1.3-2h6l1.3 2h1.2A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5Z" />
    <circle cx="12" cy="12.5" r="3.5" />
  </svg>
);

export const Demo = () => {
  const [photos, setPhotos] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [photo] = photos;

  // A stand-in for your upload. It fills the progress bar over two seconds.
  const upload = (next: File[]) => {
    setPhotos(next);
    setProgress(0);
    clearInterval(timer.current);

    timer.current = setInterval(() => {
      setProgress((value) => Math.min(value + 10, 100));
    }, 200);
  };

  useEffect(
    () => () => {
      clearInterval(timer.current);
    },
    []
  );

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel nativeLabel={false} render={<div />}>
        Profile photo
      </FieldLabel>
      <FileUpload
        accept="image/png,image/jpeg,image/webp"
        maxSize={5_000_000}
        value={photos}
        onValueChange={upload}
      >
        <FileUploadDropzone>
          <CameraIcon />
          <FileUploadTrigger block>
            {photo === undefined ? "Choose a photo" : "Choose another photo"}
          </FileUploadTrigger>
          <p className="text-muted-foreground text-sm font-semibold">
            PNG, JPG, or WebP, up to 5 MB
            <span className="pointer-coarse:hidden">. Or drop it here.</span>
          </p>
        </FileUploadDropzone>
        <FileUploadError />
        <FileUploadList
          renderItem={(file) => (
            <FileUploadItem file={file} progress={progress} />
          )}
        />
      </FileUpload>
      <FieldDescription>Friends see it next to your name.</FieldDescription>
    </Field>
  );
};
