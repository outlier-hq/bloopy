import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const courses = [
  { description: "Greetings, food, and travel.", title: "Spanish" },
  { description: "Start with the hiragana.", title: "Japanese" },
  { description: "Talk about your day.", title: "French" },
  { description: "Count, shop, and order.", title: "Korean" },
];

const learn = [
  { description: "Five minutes a day keeps your streak.", title: "Daily goal" },
  { description: "Practice the words you miss most.", title: "Review" },
  { description: "Climb the league with friends.", title: "Leagues" },
];

export const Demo = () => (
  <NavigationMenu aria-label="Site">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid gap-1 sm:w-[30rem] sm:grid-cols-2">
            {courses.map((course) => (
              <li key={course.title}>
                <NavigationMenuLink
                  href={`#${course.title.toLowerCase()}`}
                  active={course.title === "Spanish"}
                >
                  <span>{course.title}</span>
                  <span>{course.description}</span>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid gap-1 sm:w-80">
            {learn.map((item) => (
              <li key={item.title}>
                <NavigationMenuLink href={`#${item.title.toLowerCase()}`}>
                  <span>{item.title}</span>
                  <span>{item.description}</span>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink variant="trigger" href="#pricing">
          Pricing
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);
