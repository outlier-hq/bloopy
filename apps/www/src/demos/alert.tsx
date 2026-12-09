import {
  Alert,
  AlertAction,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export const Demo = () => (
  <div className="flex w-full max-w-md flex-col gap-4">
    <Alert tone="info">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>Tip</AlertTitle>
        <AlertDescription>
          Say each word out loud. It helps you remember it.
        </AlertDescription>
      </AlertContent>
    </Alert>
    <Alert tone="warning">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>You are offline</AlertTitle>
        <AlertDescription>
          We will save your XP when you are back.
        </AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="secondary">
          Retry
        </Button>
      </AlertAction>
    </Alert>
    <Alert tone="success">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>Streak saved</AlertTitle>
        <AlertDescription>
          Your streak freeze kept your 12 days.
        </AlertDescription>
      </AlertContent>
    </Alert>
    <Alert tone="destructive">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>Your payment did not go through</AlertTitle>
        <AlertDescription>Check your card to keep your plan.</AlertDescription>
      </AlertContent>
    </Alert>
  </div>
);
