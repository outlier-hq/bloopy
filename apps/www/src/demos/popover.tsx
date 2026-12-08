import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export const Demo = () => (
  <Popover>
    <PopoverTrigger render={<Button variant="soft" />}>
      What is a gem?
    </PopoverTrigger>
    <PopoverContent>
      <PopoverTitle>Gems</PopoverTitle>
      <PopoverDescription>
        You earn gems for perfect lessons. Spend them on streak freezes.
      </PopoverDescription>
    </PopoverContent>
  </Popover>
);
