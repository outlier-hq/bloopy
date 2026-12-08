import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Demo = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="destructive" />}>
      Quit lesson
    </DialogTrigger>
    <DialogContent>
      <DialogTitle>Leave so soon?</DialogTitle>
      <DialogDescription>
        You will lose the XP from this lesson if you quit now.
      </DialogDescription>
      <DialogFooter>
        <DialogClose render={<Button block />}>Keep going</DialogClose>
        <DialogClose render={<Button block variant="ghost" />}>
          Quit anyway
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
