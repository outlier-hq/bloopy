import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Demo = () => (
  <Sheet>
    <SheetTrigger render={<Button variant="secondary" />}>
      Open the sheet
    </SheetTrigger>
    <SheetContent>
      <SheetTitle>Nice work!</SheetTitle>
      <SheetDescription>
        Sheets slide up from the bottom, where thumbs can reach. Swipe down to
        close.
      </SheetDescription>
      <SheetClose render={<Button block variant="success" />}>
        Continue
      </SheetClose>
    </SheetContent>
  </Sheet>
);
