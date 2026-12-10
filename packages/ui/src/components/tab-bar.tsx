"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

export type TabBarProps = useRender.ComponentProps<"nav">;

/**
 * The bottom navigation bar of a mobile app. It sits above the home indicator. Give it an
 * `aria-label`, such as "Main".
 */
export const TabBar = definePart(
  "TabBar",
  ({ className, render, ...props }: TabBarProps) =>
    useRender({
      defaultTagName: "nav",
      props: mergeProps<"nav">(
        {
          className: cn(
            "border-border bg-card flex w-full items-stretch justify-around gap-1 border-t-2 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type TabBarItemProps = Omit<
  ComponentProps<typeof BaseButton>,
  "className"
> & {
  className?: string;
  icon: ReactNode;
  label: ReactNode;
  /** The current page. It gets a candy pill and `aria-current="page"`. */
  active?: boolean;
};

/**
 * One destination in a TabBar. It renders a button. To render a link, pass
 * `render={<a href="/learn" />}` and `nativeButton={false}`.
 */
export const TabBarItem = definePart(
  "TabBarItem",
  ({
    className,
    icon,
    label,
    active = false,
    render,
    ...props
  }: TabBarItemProps) => {
    const pressProps = usePress();

    return (
      <BaseButton
        aria-current={active ? "page" : undefined}
        data-active={active ? "" : undefined}
        className={cn(
          "group/tab focus-ring text-muted-foreground flex min-h-14 min-w-16 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold select-none [-webkit-tap-highlight-color:transparent]",
          "data-active:text-primary-ink",
          className
        )}
        {...mergeProps(pressProps, props)}
      >
        <span
          aria-hidden="true"
          className={cn(
            "ease-spring flex h-9 w-14 items-center justify-center rounded-full transition-[background-color,scale,translate] duration-(--duration-release) [&_svg]:size-6",
            "group-data-active/tab:bg-primary-soft group-data-pressed/tab:scale-[0.96]"
          )}
        >
          {icon}
        </span>
        <span>{label}</span>
      </BaseButton>
    );
  }
);
