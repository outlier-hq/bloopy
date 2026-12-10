import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";

export const Demo = () => (
  <Tabs defaultValue="week" className="w-full max-w-sm">
    <TabsList>
      <TabsTab value="week">This week</TabsTab>
      <TabsTab value="month">Month</TabsTab>
      <TabsTab value="all">All time</TabsTab>
    </TabsList>
    <TabsPanel value="week" className="font-semibold">
      You earned 340 XP this week.
    </TabsPanel>
    <TabsPanel value="month" className="font-semibold">
      You earned 1,280 XP this month.
    </TabsPanel>
    <TabsPanel value="all" className="font-semibold">
      You earned 9,415 XP in total.
    </TabsPanel>
  </Tabs>
);
