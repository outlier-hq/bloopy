import { Link } from "@/components/ui/link";

export const Demo = () => (
  <div className="flex max-w-sm flex-col gap-4 text-base font-semibold">
    <p className="text-pretty">
      Finish one lesson a day to keep your streak. Read{" "}
      <Link href="#how-streaks-work">how streaks work</Link>, or{" "}
      <Link href="https://www.w3.org/WAI/tips/" external>
        the accessibility tips
      </Link>
      .
    </p>
    <p className="text-muted-foreground text-sm">
      <Link href="#reset" tone="neutral">
        Forgot password?
      </Link>
    </p>
    <p className="text-sm">
      <Link href="#delete" tone="destructive">
        Delete my account
      </Link>
    </p>
  </div>
);
