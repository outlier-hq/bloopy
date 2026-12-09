import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

import { BoltIcon, StarIcon, TrophyIcon } from "../components/icons.tsx";

export const Demo = () => (
  <Timeline aria-label="Learning history" className="w-full max-w-sm">
    <TimelineItem tone="xp">
      <TimelineDot>
        <BoltIcon />
      </TimelineDot>
      <TimelineContent>
        <TimelineTime dateTime="2026-12-10">Today</TimelineTime>
        <TimelineTitle>Earned 120 XP</TimelineTitle>
        <TimelineDescription>
          Three lessons in Spanish basics.
        </TimelineDescription>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem tone="streak">
      <TimelineDot>
        <StarIcon />
      </TimelineDot>
      <TimelineContent>
        <TimelineTime dateTime="2026-12-08">Monday</TimelineTime>
        <TimelineTitle>Reached a 30 day streak</TimelineTitle>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem>
      <TimelineDot>
        <TrophyIcon />
      </TimelineDot>
      <TimelineContent>
        <TimelineTime dateTime="2026-11-29">November 29</TimelineTime>
        <TimelineTitle>Moved up to the Ruby league</TimelineTitle>
      </TimelineContent>
    </TimelineItem>
  </Timeline>
);
