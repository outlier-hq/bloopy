import { useRef } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import {
  TableOfContents,
  useHeadings,
} from "@/components/ui/table-of-contents";
import { Prose } from "@/components/ui/typography";

export const Demo = () => {
  const article = useRef<HTMLDivElement>(null);
  // Reads the h2 and h3 elements of the article, as it would read rendered Markdown.
  const headings = useHeadings(article);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4 lg:flex-row-reverse lg:items-start">
      <TableOfContents items={headings} className="lg:w-52 lg:shrink-0" />
      <ScrollArea className="border-border bg-card h-96 min-w-0 rounded-xl border-2 lg:flex-1">
        <Prose asChild ref={article} className="p-5 pb-60">
          <article>
            <h2 id="toc-goal">Your daily goal</h2>
            <p>
              A daily goal is the XP you aim to earn each day. Small goals that
              you meet beat big goals that you skip.
            </p>
            <h3 id="toc-pick">Pick a goal</h3>
            <p>
              Casual is 10 XP, about one lesson. Serious is 30 XP. Intense is 50
              XP, for people with time to spare.
            </p>
            <h3 id="toc-change">Change it later</h3>
            <p>
              Open Settings, then Daily goal. The new goal starts tomorrow, so
              today&apos;s streak is safe.
            </p>
            <h2 id="toc-streaks">Streaks</h2>
            <p>
              Meet your goal on a day to keep your streak. Miss a day, and it
              starts again from one, unless you have a streak freeze.
            </p>
            <h2 id="toc-leagues">Leagues</h2>
            <p>
              Each week you join a league of 30 learners. The top ten move up,
              and the last five move down.
            </p>
          </article>
        </Prose>
      </ScrollArea>
    </div>
  );
};
