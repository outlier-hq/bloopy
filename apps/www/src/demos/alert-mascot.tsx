import {
  Alert,
  AlertAction,
  AlertContent,
  AlertDescription,
  AlertMascot,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export const Demo = () => (
  <div className="flex w-full max-w-md flex-col gap-4">
    <Alert tone="destructive">
      <AlertMascot />
      <AlertContent>
        <AlertTitle>No hearts left</AlertTitle>
        <AlertDescription>
          Practice a past lesson to earn one back, or wait 4 hours.
        </AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="destructive">
          Practice
        </Button>
      </AlertAction>
    </Alert>
    <Alert tone="success">
      <AlertMascot />
      <AlertContent>
        <AlertTitle>Daily goal met!</AlertTitle>
        <AlertDescription>
          Come back tomorrow to keep your streak.
        </AlertDescription>
      </AlertContent>
    </Alert>
  </div>
);
