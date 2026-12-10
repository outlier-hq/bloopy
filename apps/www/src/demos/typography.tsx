import { Heading, Text } from "@/components/ui/typography";

export const Demo = () => (
  <div className="flex w-full max-w-md flex-col gap-3">
    <Text size="sm" tone="primary" className="font-semibold">
      Unit 3 · Food
    </Text>
    <Heading level={1}>Order at a café</Heading>
    <Text size="lg">
      Learn ten words for food and drink, then order a croissant without
      pointing.
    </Text>
    <Heading level={2} size="md" className="mt-3">
      What you will learn
    </Heading>
    <Text>Asking for the menu, ordering, and paying the bill.</Text>
    <Text size="sm" tone="neutral">
      About 12 minutes · 5 lessons
    </Text>
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      <Text asChild size="sm" tone="success">
        <span>3 done</span>
      </Text>
      <Text asChild size="sm" tone="xp">
        <span>+60 XP</span>
      </Text>
      <Text asChild size="sm" tone="streak">
        <span>5 day streak</span>
      </Text>
      <Text asChild size="sm" tone="destructive">
        <span>1 to review</span>
      </Text>
    </div>
  </div>
);
