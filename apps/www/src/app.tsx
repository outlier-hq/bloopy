import {
  Avatar,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Choice,
  ChoiceGroup,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  FeedbackProvider,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  TabBar,
  TabBarItem,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  toast,
} from "@bloopy/ui";

const Home = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" />
  </svg>
);

/** The playground. It shows Bloopy components while they are built. */
export const App = () => (
  <FeedbackProvider sound>
    <TooltipProvider>
      <Toaster />
      <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-4 py-10">
        <div className="flex flex-wrap items-center gap-3">
          <Avatar name="Ada Lovelace" />
          <Avatar name="Bloop" size="lg" />
          <Avatar name="Grace Hopper" size="sm" />
          <Badge>New</Badge>
          <Badge tone="success">Correct</Badge>
          <Badge tone="xp" variant="solid">
            +20 XP
          </Badge>
          <Badge tone="streak">7 days</Badge>
          <Badge tone="destructive" variant="solid">
            3
          </Badge>
          <Badge tone="neutral">Draft</Badge>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Daily goal</CardTitle>
            <CardDescription>15 of 20 XP today</CardDescription>
          </CardHeader>
          <Progress value={75} tone="xp" aria-label="Daily goal" />
          <Progress value={40} label="Unit 2" showValue />
        </Card>
        <ChoiceGroup defaultValue="b" aria-label="Pick the fruit">
          <Choice value="a" marker="1">
            Carrot
          </Choice>
          <Choice value="b" marker="2">
            Apple
          </Choice>
          <Choice value="c" marker="3" status="correct">
            Banana
          </Choice>
          <Choice value="d" marker="4" status="incorrect">
            Potato
          </Choice>
        </ChoiceGroup>
        <Tabs defaultValue="learn">
          <TabsList>
            <TabsTab value="learn">Learn</TabsTab>
            <TabsTab value="practice">Practice</TabsTab>
            <TabsTab value="stories">Stories</TabsTab>
          </TabsList>
          <TabsPanel value="learn">Learn panel</TabsPanel>
          <TabsPanel value="practice">Practice panel</TabsPanel>
          <TabsPanel value="stories">Stories panel</TabsPanel>
        </Tabs>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger render={<Button variant="secondary" />}>
              Dialog
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Quit the lesson?</DialogTitle>
              <DialogDescription>
                You will lose the XP from this lesson.
              </DialogDescription>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary" />}>
                  Keep going
                </DialogClose>
                <DialogClose render={<Button variant="destructive" />}>
                  Quit
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger render={<Button variant="secondary" />}>
              Sheet
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>Nice work!</SheetTitle>
              <SheetDescription>
                You answered 9 of 10 correctly.
              </SheetDescription>
              <Button block size="lg">
                Continue
              </Button>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger render={<Button variant="secondary" />}>
              Popover
            </PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>manzana</PopoverTitle>
              <PopoverDescription>apple (noun)</PopoverDescription>
            </PopoverContent>
          </Popover>
          <Tooltip>
            <TooltipTrigger render={<Button variant="secondary" />}>
              Tooltip
            </TooltipTrigger>
            <TooltipContent>Hints cost 1 gem</TooltipContent>
          </Tooltip>
          <Button
            variant="success"
            onClick={() => {
              toast({
                type: "success",
                title: "Correct!",
                description: "Keep the streak going.",
              });
            }}
          >
            Toast
          </Button>
          <Button
            variant="warning"
            onClick={() => {
              toast({
                type: "reward",
                title: "+20 XP",
                description: "Lesson complete",
              });
            }}
          >
            Reward
          </Button>
        </div>
        <TabBar aria-label="Main" className="rounded-xl border-2">
          <TabBarItem icon={<Home />} label="Learn" active />
          <TabBarItem icon={<Home />} label="Practice" />
          <TabBarItem icon={<Home />} label="Profile" />
        </TabBar>
      </main>
    </TooltipProvider>
  </FeedbackProvider>
);
