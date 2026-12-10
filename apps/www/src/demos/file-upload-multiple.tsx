import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadError,
  FileUploadList,
  FileUploadTrigger,
} from "@/components/ui/file-upload";
import { Form } from "@/components/ui/form";

export const Demo = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [sent, setSent] = useState<number | null>(null);

  return (
    <Form
      className="max-w-sm"
      onFormSubmit={() => {
        // Your app sends `files`, or `new FormData(form)`, which holds them under "homework".
        setSent(files.length);
      }}
    >
      <Field name="homework">
        <FieldLabel asChild nativeLabel={false}>
          <div>Homework</div>
        </FieldLabel>
        <FileUpload
          name="homework"
          multiple
          maxFiles={4}
          maxSize={10_000_000}
          accept=".pdf,.docx,image/*"
          value={files}
          onValueChange={(next) => {
            setFiles(next);
            setSent(null);
          }}
        >
          <FileUploadDropzone>
            <p className="font-display text-lg font-semibold">
              Add up to 4 files
            </p>
            <p className="text-muted-foreground text-sm font-semibold">
              PDF, Word, or photos, up to 10 MB each
            </p>
            <FileUploadTrigger variant="secondary">
              Choose files
            </FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadError />
          <FileUploadList />
        </FileUpload>
      </Field>
      <Button type="submit" block disabled={files.length === 0}>
        Hand in
      </Button>
      <output className="text-success-ink text-sm font-semibold empty:hidden">
        {sent === null
          ? null
          : `Handed in ${sent === 1 ? "1 file" : `${sent} files`}. Nice work!`}
      </output>
    </Form>
  );
};
