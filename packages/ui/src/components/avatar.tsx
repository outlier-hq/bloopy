import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

const colors = [
  "bg-grape text-primary-foreground",
  "bg-bubblegum text-candy-foreground",
  "bg-tangerine text-candy-foreground",
  "bg-lemon text-candy-foreground",
  "bg-mint text-candy-foreground",
  "bg-sky text-candy-foreground",
] as const;

const sizes = {
  sm: "size-8 text-xs border-2",
  md: "size-11 text-base border-[3px]",
  lg: "size-16 text-xl border-4",
  xl: "size-24 text-3xl border-4",
} as const;

/* The same name always gets the same candy color. */
const colorFor = (name: string) => {
  let hash = 0;

  for (const character of name) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) % 9973;
  }

  return colors[hash % colors.length];
};

const initials = (name: string) =>
  name
    .split(/\s+/u)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export type AvatarProps = Omit<
  ComponentProps<typeof BaseAvatar.Root>,
  "className"
> & {
  className?: string;
  /** The person's name. It gives the image its alternative text and the fallback its initials and color. */
  name: string;
  src?: string;
  size?: keyof typeof sizes;
};

/** A round picture of a person. Without a picture, it shows their initials on a candy color. */
export const Avatar = ({
  className,
  name,
  src,
  size = "md",
  ...props
}: AvatarProps) => (
  <BaseAvatar.Root
    className={cn(
      "border-card font-display relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold select-none",
      sizes[size],
      colorFor(name),
      className
    )}
    {...props}
  >
    {src === undefined ? null : (
      <BaseAvatar.Image
        src={src}
        alt={name}
        className="size-full object-cover"
      />
    )}
    <BaseAvatar.Fallback>
      <span aria-hidden="true">{initials(name)}</span>
      <span className="sr-only">{name}</span>
    </BaseAvatar.Fallback>
  </BaseAvatar.Root>
);
