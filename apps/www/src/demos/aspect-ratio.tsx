import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Mascot } from "@/components/ui/mascot";

const lessons = [
  { color: "sky", minutes: 4, title: "At the market" },
  { color: "mint", minutes: 6, title: "Ordering food" },
] as const;

const backgrounds = { mint: "bg-mint-soft", sky: "bg-sky-soft" } as const;

export const Demo = () => (
  <div className="grid w-full max-w-md grid-cols-2 gap-4">
    {lessons.map((lesson) => (
      <div key={lesson.title} className="flex flex-col gap-2">
        {/* A thumbnail: the picture inside fills the box, cropped to fit. */}
        <AspectRatio
          ratio={16 / 9}
          className="border-border rounded-xl border-2"
        >
          <div
            className={`relative flex items-center justify-center ${backgrounds[lesson.color]}`}
          >
            <Mascot color={lesson.color} className="size-14" />
            <Badge tone="neutral" className="absolute end-2 bottom-2">
              {lesson.minutes} min
            </Badge>
          </div>
        </AspectRatio>
        <p className="text-sm font-extrabold">{lesson.title}</p>
      </div>
    ))}
  </div>
);
