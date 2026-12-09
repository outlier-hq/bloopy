import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";

export const Demo = () => (
  <Timeline aria-label="Order status" className="w-full max-w-sm">
    <TimelineItem state="done" tone="success">
      <TimelineDot />
      <TimelineContent>
        <TimelineTitle>Order placed</TimelineTitle>
        <TimelineTime dateTime="2026-12-07T09:12">Dec 7, 9:12</TimelineTime>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem state="done" tone="success">
      <TimelineDot />
      <TimelineContent>
        <TimelineTitle>Packed</TimelineTitle>
        <TimelineTime dateTime="2026-12-08T14:30">Dec 8, 14:30</TimelineTime>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem state="current">
      <TimelineDot />
      <TimelineContent>
        <TimelineTitle>On the way</TimelineTitle>
        <TimelineDescription>
          Your plush Bloop left the warehouse this morning.
        </TimelineDescription>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem state="upcoming">
      <TimelineDot />
      <TimelineContent>
        <TimelineTitle>Delivered</TimelineTitle>
        <TimelineTime dateTime="2026-12-11">Expected Dec 11</TimelineTime>
      </TimelineContent>
    </TimelineItem>
  </Timeline>
);
