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
    <DialogTrigger asChild>
      <Button variant="destructive">Quit lesson</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogTitle>Leave so soon?</DialogTitle>
      <DialogDescription>
        You will lose the XP from this lesson if you quit now.
      </DialogDescription>
      <DialogFooter>
        <DialogClose asChild>
          <Button block>Keep going</Button>
        </DialogClose>
        <DialogClose asChild>
          <Button block variant="ghost">
            Quit anyway
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
