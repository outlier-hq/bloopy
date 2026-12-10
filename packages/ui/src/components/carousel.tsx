"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { IconButton } from "./button.tsx";
import type { IconButtonProps } from "./button.tsx";

interface CarouselContextValue {
  /** The slide at the start of the viewport, counted from 0. */
  index: number;
  /** The number of slides. */
  count: number;
  /** Scrolls the slide at `index` to the start of the viewport. */
  scrollTo: (index: number) => void;
  setViewport: (viewport: HTMLDivElement | null) => void;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

export interface CarouselState {
  /** The current slide, counted from 0. */
  index: number;
  /** The number of slides. */
  count: number;
  /** Scrolls to a slide, counted from 0. */
  scrollTo: (index: number) => void;
}

/**
 * The state of the nearest `Carousel`, for controls of your own, such as a "Get started" button
 * on the last slide.
 */
export const useCarousel = (): CarouselState => {
  const context = use(CarouselContext);

  if (context === null) {
    throw new Error("useCarousel must be used inside a Carousel.");
  }

  return {
    count: context.count,
    index: context.index,
    scrollTo: context.scrollTo,
  };
};

/*
 * Names each slide by its place, such as "2 of 3", unless it has a name of its own. The slides
 * are in the DOM, so this counts them as they are, however the app renders them.
 */
const nameSlides = (
  slides: HTMLElement[],
  slideLabel: (slide: number, count: number) => string
) => {
  for (const [index, slide] of slides.entries()) {
    if (slide.dataset.named === undefined) {
      slide.setAttribute("aria-label", slideLabel(index + 1, slides.length));
    }
  }
};

/* The slide whose start edge is nearest the start edge of the viewport. */
const findCurrent = (
  viewport: HTMLElement,
  slideLabel: (slide: number, count: number) => string
) => {
  const slides = [...viewport.children].filter(
    (slide) => slide instanceof HTMLElement
  );

  nameSlides(slides, slideLabel);

  const rtl = getComputedStyle(viewport).direction === "rtl";
  const box = viewport.getBoundingClientRect();
  const start = rtl ? box.right : box.left;
  let nearest = 0;
  let distance = Infinity;

  for (const [index, slide] of slides.entries()) {
    const slideBox = slide.getBoundingClientRect();
    const gap = Math.abs((rtl ? slideBox.right : slideBox.left) - start);

    if (gap < distance) {
      distance = gap;
      nearest = index;
    }
  }

  // When several slides fit at once, the last ones never reach the start. At the end of the
  // scroll, the last slide is the current one, so the dots and the Next button agree.
  const end = viewport.scrollWidth - viewport.clientWidth;

  if (end > 1 && Math.abs(viewport.scrollLeft) >= end - 1) {
    nearest = slides.length - 1;
  }

  return { count: slides.length, index: nearest };
};

export type CarouselProps = useRender.ComponentProps<"section"> & {
  /** Called when another slide becomes the current one, with its index from 0. */
  onIndexChange?: (index: number) => void;
};

/**
 * Slides that people swipe, such as welcome screens or a row of lesson cards. It scrolls with the
 * platform's own scroll snap, so a swipe feels native and mirrors right to left. It never moves
 * by itself. Name it with `aria-label`.
 */
export const Carousel = definePart(
  "Carousel",
  ({ className, onIndexChange, render, ...props }: CarouselProps) => {
    const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
    const [position, setPosition] = useState({ count: 0, index: 0 });
    const { count, index } = position;
    const onIndexChangeRef = useRef(onIndexChange);
    const { messages } = useLocale();
    const slideLabel = messages.carousel.slide;

    useEffect(() => {
      onIndexChangeRef.current = onIndexChange;
    }, [onIndexChange]);

    useEffect(() => {
      let frame = 0;
      let current = -1;

      const update = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (viewport === null) {
            return;
          }

          const next = findCurrent(viewport, slideLabel);

          setPosition(next);

          if (current !== -1 && next.index !== current) {
            onIndexChangeRef.current?.(next.index);
          }

          current = next.index;
        });
      };

      const children = new MutationObserver(update);

      const size =
        typeof ResizeObserver === "undefined"
          ? null
          : new ResizeObserver(update);

      if (viewport !== null) {
        update();
        viewport.addEventListener("scroll", update, { passive: true });
        children.observe(viewport, { childList: true });
        size?.observe(viewport);
      }

      return () => {
        cancelAnimationFrame(frame);
        viewport?.removeEventListener("scroll", update);
        children.disconnect();
        size?.disconnect();
      };
    }, [viewport, slideLabel]);

    const scrollTo = useCallback(
      (target: number) => {
        const slide = viewport?.children[target];

        // `inline: "start"` follows the reading direction, and the viewport's `scroll-behavior`
        // makes the scroll smooth, or instant with reduced motion.
        slide?.scrollIntoView({ block: "nearest", inline: "start" });
      },
      [viewport]
    );

    const value = useMemo(
      () => ({ count, index, scrollTo, setViewport }),
      [count, index, scrollTo]
    );

    const element = useRender({
      defaultTagName: "section",
      props: mergeProps<"section">(
        {
          "aria-roledescription": messages.carousel.roleDescription,
          className: cn("relative flex flex-col gap-4", className),
        },
        props
      ),
      render,
    });

    return <CarouselContext value={value}>{element}</CarouselContext>;
  }
);

export type CarouselContentProps = useRender.ComponentProps<"div">;

/**
 * The row of slides that people swipe. Put one `CarouselItem` per slide in it.
 */
export const CarouselContent = definePart(
  "CarouselContent",
  ({ className, render, ...props }: CarouselContentProps) => {
    const context = use(CarouselContext);

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "focus-ring flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth focus-visible:-outline-offset-4 motion-reduce:scroll-auto",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            className
          ),
          // A scroller must take focus, or Safari does not let the keyboard scroll it (axe `scrollable-region-focusable`).
          tabIndex: 0,
        },
        props
      ),
      ref: context?.setViewport,
      render,
    });
  }
);

export type CarouselItemProps = useRender.ComponentProps<"div">;

/**
 * One slide. It fills the row by default. Give it a basis such as `basis-4/5` to let the next
 * slide peek in. It is named by its place, such as "2 of 3", unless you pass `aria-label`.
 */
export const CarouselItem = definePart(
  "CarouselItem",
  ({ className, render, ...props }: CarouselItemProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-roledescription": messages.carousel.slideRoleDescription,
          className: cn(
            "min-w-0 shrink-0 grow-0 basis-full snap-start",
            className
          ),
          // The WAI-ARIA carousel pattern makes each slide a group with the "slide" role description.
          role: "group",
        },
        props
      ),
      render,
      // Sets `data-named` when the slide has its own name.
      state: { named: props["aria-label"] !== undefined },
    });
  }
);

/* Points to the next slide, or back with `back`. It mirrors right to left. */
const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="rtl:-scale-x-100"
  >
    <path d={back ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
  </svg>
);

export type CarouselButtonProps = Omit<IconButtonProps, "aria-label"> & {
  /** The accessible name. */
  "aria-label"?: string;
};

/** Scrolls back one slide. It is disabled on the first slide. */
export const CarouselPrevious = definePart(
  "CarouselPrevious",
  ({
    variant = "secondary",
    size = "sm",
    children,
    disabled,
    onClick,
    "aria-label": ariaLabel,
    render,
    ...props
  }: CarouselButtonProps) => {
    const context = use(CarouselContext);
    const { messages } = useLocale();
    const index = context?.index ?? 0;

    return (
      <IconButton
        variant={variant}
        size={size}
        aria-label={ariaLabel ?? messages.carousel.previous}
        disabled={disabled === true || index <= 0}
        onClick={(event) => {
          onClick?.(event);
          context?.scrollTo(index - 1);
        }}
        {...props}
      >
        {children ?? <Chevron back />}
      </IconButton>
    );
  }
);

/** Scrolls on one slide. It is disabled on the last slide. */
export const CarouselNext = definePart(
  "CarouselNext",
  ({
    variant = "secondary",
    size = "sm",
    children,
    disabled,
    onClick,
    "aria-label": ariaLabel,
    ...props
  }: CarouselButtonProps) => {
    const context = use(CarouselContext);
    const { messages } = useLocale();
    const index = context?.index ?? 0;
    const count = context?.count ?? 0;

    return (
      <IconButton
        variant={variant}
        size={size}
        aria-label={ariaLabel ?? messages.carousel.next}
        disabled={disabled === true || index >= count - 1}
        onClick={(event) => {
          onClick?.(event);
          context?.scrollTo(index + 1);
        }}
        {...props}
      >
        {children ?? <Chevron />}
      </IconButton>
    );
  }
);

export type CarouselDotsProps = useRender.ComponentProps<"div"> & {
  /** The accessible name of each dot. It gets the slide number from 1. */
  getDotLabel?: (slide: number) => string;
};

/**
 * A row of dots, one per slide. The current dot fills and grows. Each dot is a button that
 * scrolls to its slide.
 */
export const CarouselDots = definePart(
  "CarouselDots",
  ({ className, getDotLabel, render, ...props }: CarouselDotsProps) => {
    const context = use(CarouselContext);
    const { messages } = useLocale();
    const count = context?.count ?? 0;
    const current = context?.index ?? 0;

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              {Array.from({ length: count }, (_, index) => (
                <button
                  // The dots are a fixed list of positions, so the index is a stable key.
                  key={index}
                  type="button"
                  aria-label={(getDotLabel ?? messages.carousel.goTo)(
                    index + 1
                  )}
                  aria-current={index === current ? "true" : undefined}
                  onClick={() => context?.scrollTo(index)}
                  className={cn(
                    "focus-ring hit-area relative size-3 shrink-0 cursor-pointer rounded-full [-webkit-tap-highlight-color:transparent]",
                    "ease-spring transition-[scale,background-color] duration-(--duration-release)",
                    index === current
                      ? "bg-primary ring-primary-soft scale-150 ring-2"
                      : "bg-muted shadow-[inset_0_0_0_2px_var(--input)]"
                  )}
                />
              ))}
            </>
          ),
          className: cn("flex items-center justify-center gap-3", className),
        },
        props
      ),
      render,
    });
  }
);
