"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { createContext, use } from "react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

const colors = [
  "bg-grape text-primary-foreground",
  "bg-bubblegum text-candy-foreground",
  "bg-tangerine text-candy-foreground",
  "bg-lemon text-candy-foreground",
  "bg-mint text-candy-foreground",
  "bg-sky text-candy-foreground",
] as const;

export const avatarSizes = {
  sm: "size-8 text-xs border-2",
  md: "size-11 text-base border-[3px]",
  lg: "size-16 text-xl border-4",
  xl: "size-24 text-3xl border-4",
} as const;

export type AvatarSize = keyof typeof avatarSizes;

/* The size that an `AvatarGroup` gives the avatars inside it. */
export const AvatarSizeContext = createContext<AvatarSize | undefined>(
  undefined
);

/* The same name always gets the same candy color. */
const colorFor = (name: string) => {
  let hash = 0;

  for (const character of name) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % 9973;
  }

  return colors[hash % colors.length];
};

/* Splits text into what people see as one character, such as "🦄", "👩‍💻", or "é". */
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/* The first character of the first two words. A name that starts with an emoji keeps the whole emoji. */
const initials = (name: string) =>
  name
    .split(/\s+/u)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => [...graphemes.segment(part)][0]?.segment.toUpperCase())
    .join("");

export type AvatarProps = Omit<
  ComponentProps<typeof BaseAvatar.Root>,
  "className"
> & {
  className?: string;
  /** The person's name. It gives the image its alternative text and the fallback its initials and color. */
  name: string;
  src?: string;
  /** The diameter. Inside an `AvatarGroup`, it defaults to the group's size. */
  size?: AvatarSize;
};

/** A round picture of a person. Without a picture, it shows their initials on a candy color. */
export const Avatar = definePart(
  "Avatar",
  ({ className, name, src, size, ...props }: AvatarProps) => {
    const groupSize = use(AvatarSizeContext);

    return (
      <BaseAvatar.Root
        className={cn(
          "font-display relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[color:var(--avatar-ring,var(--card))] font-semibold select-none",
          avatarSizes[size ?? groupSize ?? "md"],
          colorFor(name),
          className
        )}
        {...props}
      >
        {src === undefined ? null : (
          <BaseAvatar.Image
            src={src}
            alt={name}
            // A thin outline inside the edge keeps a light photo apart from a light card.
            className="outline-foreground/10 size-full rounded-full object-cover outline -outline-offset-1"
          />
        )}
        <BaseAvatar.Fallback>
          <span aria-hidden="true">{initials(name)}</span>
          <span className="sr-only">{name}</span>
        </BaseAvatar.Fallback>
      </BaseAvatar.Root>
    );
  }
);
