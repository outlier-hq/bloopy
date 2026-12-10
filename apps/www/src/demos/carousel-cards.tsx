import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from "@/components/ui/carousel";

const lessons = [
  { minutes: 5, title: "Greetings", unit: "Unit 1" },
  { minutes: 7, title: "At the café", unit: "Unit 1" },
  { minutes: 6, title: "Numbers to 20", unit: "Unit 2" },
  { minutes: 8, title: "Asking the way", unit: "Unit 2" },
];

export const Demo = () => (
  <Carousel aria-label="Lessons for today" className="w-full max-w-sm">
    <CarouselContent className="gap-3">
      {lessons.map((lesson) => (
        <CarouselItem
          key={lesson.title}
          className="chunky-static bg-card mb-1 flex basis-4/5 flex-col gap-2 rounded-xl border-2 border-transparent p-4"
        >
          <span className="text-muted-foreground text-sm font-semibold">
            {lesson.unit}
          </span>
          <span className="font-display text-lg font-semibold">
            {lesson.title}
          </span>
          <Badge variant="soft" className="self-start">
            {lesson.minutes} min
          </Badge>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselDots />
  </Carousel>
);
