import {
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

const weeks = [
  { date: "2026-11-16", label: "Week 1", state: "done" },
  { date: "2026-11-23", label: "Week 2", state: "done" },
  { date: "2026-11-30", label: "Week 3", state: "current" },
  { date: "2026-12-07", label: "Week 4", state: "upcoming" },
] as const;

export const Demo = () => (
  <Timeline
    orientation="horizontal"
    aria-label="Course plan"
    className="w-full max-w-md"
  >
    {weeks.map((week) => (
      <TimelineItem key={week.label} state={week.state}>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>{week.label}</TimelineTitle>
          <TimelineTime dateTime={week.date}>
            {new Date(week.date).toLocaleDateString("en", {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
            })}
          </TimelineTime>
        </TimelineContent>
      </TimelineItem>
    ))}
  </Timeline>
);
