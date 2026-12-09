import { Separator } from "@/components/ui/separator";

const stats = [
  ["12", "Lessons"],
  ["340", "XP"],
  ["7", "Day streak"],
];

export const Demo = () => (
  <div className="border-border bg-card flex w-full max-w-sm flex-col gap-4 rounded-xl border-2 p-5">
    <div className="flex flex-col gap-1">
      <span className="font-display text-lg font-semibold">This week</span>
      <span className="text-muted-foreground text-sm font-semibold">
        Monday to Sunday
      </span>
    </div>
    <Separator />
    <div className="flex items-center justify-around gap-3">
      {stats.map(([value, label], index) => (
        <div key={label} className="contents">
          {index > 0 ? <Separator orientation="vertical" /> : null}
          <div className="flex flex-col items-center">
            <span className="text-xl font-extrabold tabular-nums">{value}</span>
            <span className="text-muted-foreground text-sm font-semibold">
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);
