import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const lessons = [
  "Greetings",
  "Food",
  "Travel",
  "Family",
  "Weather",
  "Shopping",
  "Hobbies",
  "Work",
  "Health",
  "Nature",
];

export const Demo = () => (
  <Sheet snapPoints={[0.5, 1]}>
    <SheetTrigger asChild>
      <Button variant="secondary">Pick a lesson</Button>
    </SheetTrigger>
    <SheetContent>
      <SheetTitle>Pick a lesson</SheetTitle>
      <SheetDescription>
        The sheet opens halfway. Drag it up to see every lesson.
      </SheetDescription>
      <ul className="flex flex-col gap-3">
        {lessons.map((lesson, index) => (
          <li key={lesson} className="flex flex-col">
            <SheetClose asChild>
              <Button variant="secondary">
                {index + 1}. {lesson}
              </Button>
            </SheetClose>
          </li>
        ))}
      </ul>
    </SheetContent>
  </Sheet>
);
