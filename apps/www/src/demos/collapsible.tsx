import { useState } from "react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export const Demo = () => {
  const [open, setOpen] = useState(false);

  return (
    <Card className="w-full max-w-sm">
      <CardTitle>Tip: silent letters</CardTitle>
      <CardDescription>
        In French, most letters at the end of a word are silent.
      </CardDescription>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger>
          {open ? "Show less" : "Show more"}
        </CollapsibleTrigger>
        <CollapsiblePanel className="text-muted-foreground text-sm font-semibold text-pretty">
          <p>“Petit” sounds like “puh-tee”, and “grand” sounds like “grahn”.</p>
          <p>
            The letters C, R, F, and L at the end are often spoken. Think of the
            word “careful” to remember them.
          </p>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
};
