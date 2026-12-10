"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  Fragment,
  createContext,
  useCallback,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { DragEvent, MouseEvent, ReactNode, RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { FieldError } from "./field.tsx";
import type { FieldErrorProps } from "./field.tsx";
import { Progress } from "./progress.tsx";

/** Why a file was not added: a type that `accept` does not allow, too big, or one too many. */
export type FileUploadRejectionReason = "type" | "size" | "count";

export interface FileUploadRejection {
  file: File;
  reason: FileUploadRejectionReason;
}

/** The limits of a file upload, for writing your own messages. */
export interface FileUploadLimits {
  accept: string | undefined;
  maxFiles: number;
  maxSize: number | undefined;
}

/** A change to the files, for writing your own announcement. */
export type FileUploadChange =
  | { type: "add"; files: File[] }
  | { type: "remove"; file: File };

const sizeUnits = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;

/**
 * A file size in the units people know, such as "2.4 MB". It counts in thousands, as phones and
 * Finder do.
 */
export const formatFileSize = (
  bytes: number,
  locale?: Intl.LocalesArgument
) => {
  let size = bytes;
  let unit = 0;

  while (size >= 1000 && unit < sizeUnits.length - 1) {
    size /= 1000;
    unit += 1;
  }

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: unit > 1 ? 1 : 0,
    style: "unit",
    unit: sizeUnits[unit],
    unitDisplay: unit === 0 ? "long" : "short",
  }).format(size);
};

/* Whether a file matches `accept`, as the browser's file dialog does: `.png`, `image/png`, or `image/*`. */
const matchesAccept = (file: File, accept: string | undefined) => {
  if (accept === undefined || accept.trim() === "") {
    return true;
  }

  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .some((token) => {
      if (token.startsWith(".")) {
        return name.endsWith(token);
      }

      if (token.endsWith("/*")) {
        return type.startsWith(token.slice(0, -1));
      }

      return type === token;
    });
};

const sameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

const defaultErrorMessage = (
  rejections: FileUploadRejection[],
  { maxFiles, maxSize }: FileUploadLimits,
  words: Messages["fileUpload"],
  locale: string | undefined
) => {
  const byReason = (reason: FileUploadRejectionReason) =>
    rejections.filter((rejection) => rejection.reason === reason);

  const messages: string[] = [];
  const type = byReason("type");
  const size = byReason("size");

  if (type.length > 0) {
    messages.push(
      type.length === 1
        ? words.typeOne(type[0]?.file.name ?? "")
        : words.typeMany(type.length)
    );
  }

  if (size.length > 0 && maxSize !== undefined) {
    const limit = formatFileSize(maxSize, locale);

    messages.push(
      size.length === 1
        ? words.sizeOne(size[0]?.file.name ?? "", limit)
        : words.sizeMany(size.length, limit)
    );
  }

  if (byReason("count").length > 0) {
    messages.push(maxFiles === 1 ? words.countOne : words.countMany(maxFiles));
  }

  return messages.join(" ");
};

interface SortOptions {
  files: File[];
  multiple: boolean;
  accept: string | undefined;
  maxSize: number | undefined;
  maxFiles: number;
}

/* Splits a pick into the files to add and the files to reject, with the reason for each. */
const sortPick = (
  picked: File[],
  { files, multiple, accept, maxSize, maxFiles }: SortOptions
) => {
  const kept = multiple ? files : [];
  const added: File[] = [];
  const rejected: FileUploadRejection[] = [];

  for (const file of picked) {
    if (!matchesAccept(file, accept)) {
      rejected.push({ file, reason: "type" });
    } else if (maxSize !== undefined && file.size > maxSize) {
      rejected.push({ file, reason: "size" });
    } else if (
      [...kept, ...added].some((existing) => sameFile(existing, file))
    ) {
      // The same file again adds nothing, and is not an error.
    } else if (kept.length + added.length >= maxFiles) {
      rejected.push({ file, reason: "count" });
    } else {
      added.push(file);
    }
  }

  return { added, kept, rejected };
};

const defaultAnnouncement = (
  change: FileUploadChange,
  words: Messages["fileUpload"]
) => {
  if (change.type === "remove") {
    return words.removed(change.file.name);
  }

  return change.files.length === 1
    ? words.added(change.files[0]?.name ?? "")
    : words.addedMany(change.files.length);
};

/* A key for each file, so list items keep their state when files before them are removed. */
const fileKeys = new WeakMap<File, number>();
let nextFileKey = 0;

const keyOf = (file: File) => {
  let key = fileKeys.get(file);

  if (key === undefined) {
    nextFileKey += 1;
    key = nextFileKey;
    fileKeys.set(file, key);
  }

  return key;
};

interface FileUploadContextValue {
  files: File[];
  disabled: boolean;
  /** The message about the last files that were not added, or `null`. */
  error: string | null;
  /** Counts each pick that had a rejection, so the error shakes again. */
  errorCount: number;
  /** The file names, which the trigger gives to its `Field`. */
  names: string;
  triggerRef: RefObject<HTMLElement | null>;
  open: () => void;
  add: (picked: File[]) => void;
  remove: (file: File) => void;
  getRemoveLabel: (file: File) => string;
}

const FileUploadContext = createContext<FileUploadContextValue | null>(null);

const useFileUploadContext = (part: string) => {
  const context = use(FileUploadContext);

  if (context === null) {
    throw new Error(`${part} must be inside a FileUpload.`);
  }

  return context;
};

/** The files of the nearest `FileUpload`, for a list you build yourself. */
export const useFileUpload = () => {
  const { files, remove, open } = useFileUploadContext("useFileUpload");

  return { files, open, remove };
};

export type FileUploadProps = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** The file types people can pick, as in `<input accept>`, such as `"image/*"` or `".pdf,.docx"`. */
  accept?: string;
  /** Lets people pick more than one file. Each pick adds to the files already there. */
  multiple?: boolean;
  /** The most files people can add. It is 1 without `multiple`. */
  maxFiles?: number;
  /** The biggest file people can add, in bytes. For 5 MB, pass `5_000_000`. */
  maxSize?: number;
  /** Submits the files with a native form, under this name. */
  name?: string;
  /** The files, when you control them. */
  value?: File[];
  /** The files at the start, when the upload controls itself. */
  defaultValue?: File[];
  /** Called with all the files after people add or remove some. */
  onValueChange?: (files: File[]) => void;
  /** Called with the files that were not added, and why. */
  onFileReject?: (rejections: FileUploadRejection[]) => void;
  /**
   * Opens the camera on a phone instead of the file list: `"user"` for the front camera, and
   * `"environment"` for the back one. People can then only take a new photo.
   */
  capture?: "user" | "environment";
  disabled?: boolean;
  /** Plays a pop when files are added, and the error cue when some are not. Needs a FeedbackProvider. */
  cue?: boolean;
  /** The message for files that were not added. Pass it to translate the words. */
  getErrorMessage?: (
    rejections: FileUploadRejection[],
    limits: FileUploadLimits
  ) => string;
  /** What screen readers hear when files are added or removed. Pass it to translate the words. */
  getAnnouncement?: (change: FileUploadChange) => string;
  /** The name of each remove button. By default, "Remove photo.png". */
  getRemoveLabel?: (file: File) => string;
};

/**
 * Lets people add files, such as a profile photo or homework. It is a real `<input type="file">`,
 * opened by a big `FileUploadTrigger` button, with drag and drop on a desktop as an extra. It
 * checks the type, the size, and the count, and says why a file was not added. It does not upload:
 * your app sends the files and passes the progress to each `FileUploadItem`.
 */
export const FileUpload = definePart(
  "FileUpload",
  ({
    accept,
    multiple = false,
    maxFiles: maxFilesProp,
    maxSize,
    name,
    value,
    defaultValue,
    onValueChange,
    onFileReject,
    capture,
    disabled = false,
    cue = true,
    getErrorMessage: getErrorMessageProp,
    getAnnouncement: getAnnouncementProp,
    getRemoveLabel: getRemoveLabelProp,
    className,
    children,
    render,
    ...props
  }: FileUploadProps) => {
    const { play } = useFeedback();
    const { locale, messages } = useLocale();
    const words = messages.fileUpload;

    const getErrorMessage = useCallback(
      (rejected: FileUploadRejection[], limits: FileUploadLimits) =>
        getErrorMessageProp?.(rejected, limits) ??
        defaultErrorMessage(rejected, limits, words, locale),
      [getErrorMessageProp, words, locale]
    );

    const getAnnouncement = useCallback(
      (change: FileUploadChange) =>
        getAnnouncementProp?.(change) ?? defaultAnnouncement(change, words),
      [getAnnouncementProp, words]
    );

    const getRemoveLabel = useCallback(
      (file: File) => getRemoveLabelProp?.(file) ?? words.remove(file.name),
      [getRemoveLabelProp, words]
    );

    const inputRef = useRef<HTMLInputElement>(null);
    const triggerRef = useRef<HTMLElement>(null);
    const [own, setOwn] = useState<File[]>(defaultValue ?? []);
    const [rejections, setRejections] = useState<FileUploadRejection[]>([]);
    const [errorCount, setErrorCount] = useState(0);
    const [announcement, setAnnouncement] = useState("");
    const files = value ?? own;
    const maxFiles = multiple ? (maxFilesProp ?? Number.POSITIVE_INFINITY) : 1;

    // The native input holds the same files, so a native form submits them.
    useLayoutEffect(() => {
      const input = inputRef.current;

      if (input === null) {
        return;
      }

      if (typeof DataTransfer === "undefined") {
        // Without DataTransfer the input cannot hold the list. Clear it, so people can pick the
        // same file again after they remove it.
        input.value = "";

        return;
      }

      const transfer = new DataTransfer();

      for (const file of files) {
        transfer.items.add(file);
      }

      input.files = transfer.files;
    }, [files]);

    const context = useMemo<FileUploadContextValue>(() => {
      const limits: FileUploadLimits = { accept, maxFiles, maxSize };

      const setFiles = (next: File[]) => {
        setOwn(next);
        onValueChange?.(next);
      };

      return {
        add: (picked) => {
          if (disabled || picked.length === 0) {
            return;
          }

          const { added, kept, rejected } = sortPick(picked, {
            accept,
            files,
            maxFiles,
            maxSize,
            multiple,
          });

          setRejections(rejected);

          if (added.length > 0) {
            setFiles([...kept, ...added]);
          }

          if (rejected.length > 0) {
            setErrorCount((count) => count + 1);
            onFileReject?.(rejected);
            setAnnouncement(getErrorMessage(rejected, limits));

            if (cue) {
              play("error");
            }
          } else if (added.length > 0) {
            setAnnouncement(getAnnouncement({ files: added, type: "add" }));

            if (cue) {
              play("pop");
            }
          }
        },
        disabled,
        error:
          rejections.length > 0 ? getErrorMessage(rejections, limits) : null,
        errorCount,
        files,
        getRemoveLabel,
        names: files.map((file) => file.name).join(", "),
        open: () => {
          if (!disabled) {
            inputRef.current?.click();
          }
        },
        remove: (file) => {
          setRejections([]);
          setFiles(files.filter((existing) => existing !== file));
          setAnnouncement(getAnnouncement({ file, type: "remove" }));
        },
        triggerRef,
      };
    }, [
      accept,
      cue,
      disabled,
      errorCount,
      files,
      getAnnouncement,
      getErrorMessage,
      getRemoveLabel,
      maxFiles,
      maxSize,
      multiple,
      onFileReject,
      onValueChange,
      play,
      rejections,
    ]);

    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              <input
                ref={inputRef}
                type="file"
                hidden
                name={name}
                accept={accept}
                multiple={multiple}
                capture={capture}
                disabled={disabled}
                onChange={(event) => {
                  context.add([...(event.currentTarget.files ?? [])]);
                }}
              />
              {children}
              <span aria-live="polite" className="sr-only">
                {announcement}
              </span>
            </>
          ),
          className: cn("flex w-full flex-col gap-3", className),
        },
        props
      ),
      render,
      state: { disabled },
    });

    return <FileUploadContext value={context}>{element}</FileUploadContext>;
  }
);

/* Whether a drag carries files, and not text or a link from the page. */
const hasFiles = (event: DragEvent) =>
  [...event.dataTransfer.types].includes("Files");

export type FileUploadDropzoneProps = useRender.ComponentProps<"div">;

/**
 * The area people drop files on, with a dashed edge. It holds the `FileUploadTrigger` and your
 * words. A click anywhere in it opens the file dialog too, so on a phone the whole area is one big
 * target. It lights up while files are dragged over it.
 */
export const FileUploadDropzone = definePart(
  "FileUploadDropzone",
  ({
    className,
    onClick,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
    render,
    ...props
  }: FileUploadDropzoneProps) => {
    const { add, disabled, error, open } =
      useFileUploadContext("FileUploadDropzone");

    const [dragging, setDragging] = useState(false);
    // Entering a child fires dragleave on the parent, so count the depth instead.
    const depth = useRef(0);

    const handleClick = (event: MouseEvent<HTMLDivElement>) => {
      onClick?.(event);

      // The trigger and any other control inside open or act on their own.
      const { target } = event;

      if (
        !event.defaultPrevented &&
        target instanceof Element &&
        target.closest("button, a, input, label, select, textarea") === null
      ) {
        open();
      }
    };

    const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
      onDragEnter?.(event);

      if (!hasFiles(event) || disabled) {
        return;
      }

      event.preventDefault();
      depth.current += 1;
      setDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
      onDragLeave?.(event);

      if (!hasFiles(event)) {
        return;
      }

      depth.current = Math.max(depth.current - 1, 0);

      if (depth.current === 0) {
        setDragging(false);
      }
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
      onDragOver?.(event);

      if (!hasFiles(event)) {
        return;
      }

      event.preventDefault();
      event.dataTransfer.dropEffect = disabled ? "none" : "copy";
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      onDrop?.(event);

      if (!hasFiles(event)) {
        return;
      }

      event.preventDefault();
      depth.current = 0;
      setDragging(false);
      add([...event.dataTransfer.files]);
    };

    return useRender({
      defaultTagName: "div",
      // A plain object, not `mergeProps`: each handler below calls the one from `props` itself.
      props: {
        ...props,
        className: cn(
          "border-input bg-card text-card-foreground relative flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-[3px] border-dashed px-5 py-6 text-center",
          "ease-spring transition-[scale,border-color,background-color] duration-(--duration-release)",
          "hover:border-[color-mix(in_oklch,var(--input),var(--primary)_45%)]",
          "data-dragging:border-primary data-dragging:bg-primary-soft motion-safe:data-dragging:scale-[1.02]",
          "data-invalid:border-destructive",
          "data-disabled:bg-muted data-disabled:hover:border-input data-disabled:cursor-not-allowed data-disabled:opacity-60",
          className
        ),
        onClick: handleClick,
        onDragEnter: handleDragEnter,
        onDragLeave: handleDragLeave,
        onDragOver: handleDragOver,
        onDrop: handleDrop,
      },
      render,
      state: { disabled, dragging, invalid: error !== null },
    });
  }
);

export type FileUploadTriggerProps = Omit<ButtonProps, "value" | "type">;

/**
 * The button that opens the file dialog, such as "Choose a photo". It is a Bloopy `Button`, and the
 * control of its `Field`: a `FieldLabel` names it, and `FieldDescription` and `FieldError` describe
 * it. Screen readers hear the label and the button text, such as "Profile photo, Choose a photo".
 */
export const FileUploadTrigger = definePart(
  "FileUploadTrigger",
  ({
    variant = "soft",
    children,
    onClick,
    ...props
  }: FileUploadTriggerProps) => {
    const { disabled, names, open, triggerRef } =
      useFileUploadContext("FileUploadTrigger");

    const textId = useId();

    return (
      <BaseField.Control
        ref={triggerRef}
        value={names}
        disabled={disabled || props.disabled === true}
        render={(controlProps) => {
          const labelledBy = controlProps["aria-labelledby"];

          return (
            <Button
              {...controlProps}
              {...props}
              variant={variant}
              type="button"
              aria-labelledby={
                labelledBy === undefined ? undefined : `${labelledBy} ${textId}`
              }
              onClick={(event) => {
                onClick?.(event);

                if (!event.defaultPrevented) {
                  open();
                }
              }}
            >
              <span id={textId} className="contents">
                {children}
              </span>
            </Button>
          );
        }}
      />
    );
  }
);

export type FileUploadErrorProps = Omit<FieldErrorProps, "match">;

/**
 * Says why the last files were not added, such as "photo.heic is not a type of file you can add
 * here." It is a `FieldError`, so it describes the trigger. Leave out `children` to show the
 * message from `getErrorMessage`.
 */
export const FileUploadError = definePart(
  "FileUploadError",
  ({ children, ...props }: FileUploadErrorProps) => {
    const { error, errorCount } = useFileUploadContext("FileUploadError");

    return (
      <FieldError
        // A new key makes the message shake again for each pick that fails.
        key={errorCount}
        match={error !== null}
        {...props}
      >
        {children ?? error}
      </FieldError>
    );
  }
);

export type FileUploadListProps = Omit<
  useRender.ComponentProps<"ul">,
  "children"
> & {
  /**
   * Returns the item for a file, to add progress or an error, such as
   * `(file) => <FileUploadItem file={file} progress={progress[file.name]} />`. Leave it out to
   * show a plain `FileUploadItem` for each file.
   */
  renderItem?: (file: File, index: number) => ReactNode;
};

const defaultRenderItem = (file: File) => <FileUploadItem file={file} />;

/** The files that people added, one `FileUploadItem` each. It shows nothing when there are none. */
export const FileUploadList = definePart(
  "FileUploadList",
  ({
    className,
    renderItem = defaultRenderItem,
    render,
    ...props
  }: FileUploadListProps) => {
    const { files } = useFileUploadContext("FileUploadList");

    return useRender({
      defaultTagName: "ul",
      // Renders nothing until a file is added.
      enabled: files.length > 0,
      props: mergeProps<"ul">(
        {
          children: files.map((file, index) => (
            <Fragment key={keyOf(file)}>{renderItem(file, index)}</Fragment>
          )),
          className: cn("flex w-full flex-col gap-2", className),
        },
        props
      ),
      render,
    });
  }
);

/*
 * Shows a local copy of an image file in an `img`, before it is uploaded. The URL lives as long as
 * the element, and is freed when the element goes or the file changes.
 */
const useImagePreview = (file: File) =>
  useCallback(
    (image: HTMLImageElement | null) => {
      // React calls the cleanup when the element goes, instead of calling the ref with null.
      const url = URL.createObjectURL(file);

      if (image !== null) {
        image.src = url;
      }

      return () => {
        URL.revokeObjectURL(url);
      };
    },
    [file]
  );

/* Whether the browser can show a file as a thumbnail. */
const canPreview = (file: File) =>
  file.type.startsWith("image/") && "createObjectURL" in URL;

const FileIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-6"
    aria-hidden="true"
  >
    <path d="M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8Z" />
    <path d="M14 3v5h5" />
  </svg>
);

/* The remove button inside a list item. */
const removeButtonOf = (item: Element | null | undefined) =>
  item?.querySelector<HTMLElement>("[data-file-upload-remove]") ?? null;

export type FileUploadItemProps = Omit<
  useRender.ComponentProps<"li">,
  "children"
> & {
  file: File;
  /**
   * The upload progress from 0 to 100, which your app passes while it sends the file. Leave it out
   * when nothing is uploading.
   */
  progress?: number;
  /** Shows a thumbnail of an image file. Other files show a file icon. */
  preview?: boolean;
  /** A message in place of the size, such as "Upload failed". It turns the item red. */
  error?: ReactNode;
  /** Shows the remove button. */
  removable?: boolean;
  /** Extra content at the end, before the remove button, such as a Retry button. */
  children?: ReactNode;
};

/*
 * Splits "holiday photo.jpeg" into "holiday photo" and ".jpeg". A name with no dot, a name that
 * starts with its only dot (".gitignore"), or a long tail after the dot has no extension.
 */
const splitExtension = (name: string): [string, string] => {
  const dot = name.lastIndexOf(".");

  return dot > 0 && name.length - dot <= 8
    ? [name.slice(0, dot), name.slice(dot)]
    : [name, ""];
};

/**
 * One file in a `FileUploadList`: a thumbnail, the name, the size, an optional progress bar, and a
 * remove button. Removing a file moves focus to the next remove button, or to the trigger.
 */
export const FileUploadItem = definePart(
  "FileUploadItem",
  ({
    file,
    progress,
    preview = true,
    error,
    removable = true,
    className,
    children,
    render,
    ...props
  }: FileUploadItemProps) => {
    const { disabled, getRemoveLabel, remove, triggerRef } =
      useFileUploadContext("FileUploadItem");

    const { locale } = useLocale();

    const imageRef = useImagePreview(file);
    const [stem, extension] = splitExtension(file.name);
    const hasError = error !== undefined && error !== null && error !== false;

    return useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          children: (
            <>
              <span className="bg-muted text-muted-foreground flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                {preview && canPreview(file) ? (
                  <img
                    ref={imageRef}
                    alt=""
                    className="size-full object-cover"
                  />
                ) : (
                  <FileIcon />
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                {/*
                 * A file name is the person's own text, so it keeps its own direction. A long name
                 * cuts off before its extension, so people still see the type of file, and shows in
                 * full on hover. Screen readers read the whole name once, from the hidden copy.
                 */}
                <span
                  dir="auto"
                  title={file.name}
                  className="flex min-w-0 text-start text-base font-semibold"
                >
                  {extension === "" ? (
                    <span className="truncate">{file.name}</span>
                  ) : (
                    <>
                      <span aria-hidden="true" className="truncate">
                        {stem}
                      </span>
                      <span aria-hidden="true" className="shrink-0">
                        {extension}
                      </span>
                      <span className="sr-only">{file.name}</span>
                    </>
                  )}
                </span>
                {hasError ? (
                  <span className="text-destructive-ink text-sm font-semibold">
                    {error}
                  </span>
                ) : (
                  <span className="text-muted-foreground text-sm font-medium tabular-nums">
                    {formatFileSize(file.size, locale)}
                  </span>
                )}
                {progress === undefined || hasError ? null : (
                  <Progress
                    value={progress}
                    aria-label={file.name}
                    tone={progress >= 100 ? "success" : "primary"}
                  />
                )}
              </span>
              {children}
              {removable ? (
                <button
                  type="button"
                  data-file-upload-remove=""
                  aria-label={getRemoveLabel(file)}
                  disabled={disabled}
                  className="focus-ring hit-area text-muted-foreground hover:bg-muted relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,scale] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={(event) => {
                    // Move focus before the item goes, so it does not fall to the page.
                    const item = event.currentTarget.closest("li");

                    const next =
                      removeButtonOf(item?.nextElementSibling) ??
                      removeButtonOf(item?.previousElementSibling) ??
                      triggerRef.current;

                    next?.focus();
                    remove(file);
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              ) : null}
            </>
          ),
          className: cn(
            "chunky-static bg-card text-card-foreground flex min-h-16 w-full items-center gap-3 rounded-xl border-2 border-transparent p-2 pe-3",
            "data-invalid:border-destructive data-invalid:bg-destructive-soft",
            className
          ),
        },
        props
      ),
      render,
      state: { invalid: hasError },
    });
  }
);
