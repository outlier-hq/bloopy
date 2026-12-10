import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/ui/mascot";

export const Demo = () => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button variant="secondary">Quit lesson</Button>
    </AlertDialogTrigger>
    <AlertDialogContent className="items-center text-center">
      <Mascot mood="sad" />
      <AlertDialogTitle>Quit the lesson?</AlertDialogTitle>
      <AlertDialogDescription>
        You&apos;ll lose your progress in this lesson.
      </AlertDialogDescription>
      <AlertDialogFooter className="self-stretch">
        <AlertDialogClose asChild>
          <Button block>Keep going</Button>
        </AlertDialogClose>
        <AlertDialogClose asChild>
          <Button block variant="destructive">
            Quit
          </Button>
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
