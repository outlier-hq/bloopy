import { CopyButton } from "@/components/ui/copy-button";

const code = "BLOOP-7Q4K";

export const Demo = () => (
  <div className="chunky-static bg-card flex w-full max-w-sm flex-col items-center gap-4 rounded-[calc(var(--radius-lg)+1.25rem)] border-2 border-transparent p-5 text-center">
    <p className="text-muted-foreground text-sm font-semibold text-pretty">
      Invite a friend with this code. You both get 500 gems.
    </p>
    <p className="font-display text-3xl font-semibold tracking-wider select-all">
      {code}
    </p>
    <CopyButton value={code} label="Copy code" block />
  </div>
);
