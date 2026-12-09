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
    <AlertDialogTrigger render={<Button variant="secondary" />}>
      Quit lesson
    </AlertDialogTrigger>
    <AlertDialogContent className="items-center text-center">
      <Mascot mood="sad" />
      <AlertDialogTitle>Quit the lesson?</AlertDialogTitle>
      <AlertDialogDescription>
        You&apos;ll lose your progress in this lesson.
      </AlertDialogDescription>
      <AlertDialogFooter className="self-stretch">
        <AlertDialogClose render={<Button block />}>
          Keep going
        </AlertDialogClose>
        <AlertDialogClose render={<Button block variant="destructive" />}>
          Quit
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
