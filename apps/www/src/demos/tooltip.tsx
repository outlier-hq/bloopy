import { IconButton } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const Demo = () => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <IconButton aria-label="Hint" variant="warning">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5a7 7 0 0 0-4.2 12.6c.7.5 1.2 1.3 1.2 2.2v.2h6v-.2c0-.9.5-1.7 1.2-2.2A7 7 0 0 0 12 2.5ZM9 19.5h6v.5a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 9 20Z" />
          </svg>
        </IconButton>
      </TooltipTrigger>
      <TooltipContent>Use a hint (1 left)</TooltipContent>
    </Tooltip>
  </TooltipProvider>
);
