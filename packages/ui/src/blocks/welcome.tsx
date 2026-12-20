"use client";

import { useId } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Button } from "../components/button.tsx";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  useCarousel,
} from "../components/carousel.tsx";
import { Mascot } from "../components/mascot.tsx";
import type { MascotColor, MascotMood } from "../components/mascot.tsx";
import { cn } from "../lib/cn.ts";

export interface WelcomeSlide {
  title: ReactNode;
  text: ReactNode;
  /** The picture on the slide. The default is Bloop with `mood` and `color`. */
  art?: ReactNode;
  mood?: MascotMood;
  color?: MascotColor;
}

export interface WelcomeProps extends Omit<ComponentProps<"section">, "title"> {
  /** The slides, from first to last. Keep it to three or four. */
  slides?: WelcomeSlide[];
  /** What screen readers call the carousel. */
  label?: string;
  nextLabel?: ReactNode;
  getStartedLabel?: ReactNode;
  signInLabel?: ReactNode;
  /** Called when the person presses the main button on the last slide. */
  onGetStarted?: () => void;
  /** Called when the person says they already have an account. Leave it out to hide the button. */
  onSignIn?: () => void;
}

export const defaultWelcomeSlides: WelcomeSlide[] = [
  {
    color: "grape",
    mood: "happy",
    text: "Short lessons that fit in a coffee break.",
    title: "Learn a little every day",
  },
  {
    color: "sky",
    mood: "wow",
    text: "Answer, slip up, and try again. Mistakes are part of it.",
    title: "Practice out loud",
  },
  {
    color: "bubblegum",
    mood: "cheer",
    text: "Keep your streak, earn XP, and climb the league.",
    title: "Win as you go",
  },
];

/*
 * One button that reads Next, then the last label. It stays the same element, so keyboard focus
 * stays on it while the slides move.
 */
const Footer = ({
  nextLabel,
  getStartedLabel,
  signInLabel,
  onGetStarted,
  onSignIn,
}: Pick<
  WelcomeProps,
  "nextLabel" | "getStartedLabel" | "signInLabel" | "onGetStarted" | "onSignIn"
>) => {
  const { index, count, scrollTo } = useCarousel();
  const last = count === 0 || index >= count - 1;

  return (
    <div className="pb-safe-offset-4 flex flex-col gap-3 px-5 pt-2">
      <CarouselDots className="mb-3" />
      <Button
        block
        size="lg"
        onClick={() => {
          if (last) {
            onGetStarted?.();
          } else {
            scrollTo(index + 1);
          }
        }}
      >
        {last ? getStartedLabel : nextLabel}
      </Button>
      {onSignIn === undefined ? null : (
        <Button block size="lg" variant="ghost" onClick={onSignIn}>
          {signInLabel}
        </Button>
      )}
    </div>
  );
};

/**
 * The first screen of an app: a few slides that say what it does, with Bloop on each. People
 * swipe, tap a dot, or press Next. On the last slide the main button starts sign-up. It fills the
 * screen and keeps clear of the notch and the home indicator.
 */
export const Welcome = ({
  slides = defaultWelcomeSlides,
  label = "Welcome",
  nextLabel = "Next",
  getStartedLabel = "Get started",
  signInLabel = "I already have an account",
  onGetStarted,
  onSignIn,
  className,
  ...props
}: WelcomeProps) => {
  const headingId = useId();

  return (
    <Carousel
      aria-label={label}
      className={cn(
        "bg-background text-foreground pt-safe-offset-6 flex h-dvh w-full flex-col gap-0",
        className
      )}
      {...props}
    >
      <CarouselContent className="min-h-0 flex-1">
        {slides.map((slide, index) => (
          <CarouselItem
            // Slides are a fixed list from props, so the index is a stable key.
            key={index}
            aria-labelledby={`${headingId}-${index}`}
            className="flex flex-col items-center justify-center gap-5 px-8 text-center"
          >
            <div className="animate-pop-in flex size-44 items-center justify-center motion-reduce:animate-none">
              {slide.art ?? (
                <Mascot
                  mood={slide.mood ?? "happy"}
                  color={slide.color}
                  className="size-40"
                />
              )}
            </div>
            <h2
              id={`${headingId}-${index}`}
              className="font-display text-primary-ink text-3xl leading-tight font-semibold text-balance"
            >
              {slide.title}
            </h2>
            <p className="text-muted-foreground max-w-xs text-lg font-bold text-pretty">
              {slide.text}
            </p>
          </CarouselItem>
        ))}
      </CarouselContent>
      <Footer
        nextLabel={nextLabel}
        getStartedLabel={getStartedLabel}
        signInLabel={signInLabel}
        onGetStarted={onGetStarted}
        onSignIn={onSignIn}
      />
    </Carousel>
  );
};
