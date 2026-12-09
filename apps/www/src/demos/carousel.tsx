import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselPrevious,
  useCarousel,
} from "@/components/ui/carousel";
import { Mascot } from "@/components/ui/mascot";
import type { MascotColor, MascotMood } from "@/components/ui/mascot";

const slides: {
  title: string;
  text: string;
  mood: MascotMood;
  color: MascotColor;
}[] = [
  {
    color: "grape",
    mood: "happy",
    text: "Short lessons that fit in a coffee break.",
    title: "Learn a little every day",
  },
  {
    color: "sky",
    mood: "wow",
    text: "Answer, get it wrong, and try again. Mistakes are part of it.",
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
 * One button that reads Next, then Get started on the last slide. It stays the same button, so
 * keyboard focus stays on it.
 */
const Footer = () => {
  const { index, count, scrollTo } = useCarousel();
  const last = index === count - 1;

  return (
    <div className="flex items-center justify-between gap-3">
      <CarouselPrevious />
      <CarouselDots />
      <Button
        size="sm"
        onClick={() => {
          if (!last) {
            scrollTo(index + 1);
          }
        }}
      >
        {last ? "Get started" : "Next"}
      </Button>
    </div>
  );
};

export const Demo = () => (
  <Carousel aria-label="Welcome" className="w-full max-w-sm">
    <CarouselContent>
      {slides.map((slide) => (
        <CarouselItem
          key={slide.title}
          className="bg-card border-border flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center"
        >
          <Mascot className="size-24" mood={slide.mood} color={slide.color} />
          <h3 className="font-display text-xl font-semibold text-balance">
            {slide.title}
          </h3>
          <p className="text-muted-foreground font-semibold text-pretty">
            {slide.text}
          </p>
        </CarouselItem>
      ))}
    </CarouselContent>
    <Footer />
  </Carousel>
);
