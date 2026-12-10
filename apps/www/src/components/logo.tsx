import { Mascot } from "@/components/ui/mascot";
import { cn } from "@/lib/utils";

import { Link } from "../lib/router.tsx";

/** The Bloopy wordmark with Bloop. It links home. */
export const Logo = ({ className }: { className?: string }) => (
  <Link
    to="/"
    className={cn(
      "focus-ring group/logo font-display flex items-center gap-2 rounded-lg text-2xl font-semibold",
      className
    )}
  >
    <Mascot className="ease-spring size-9 transition-transform duration-(--duration-release) group-hover/logo:-rotate-12 group-active/logo:scale-[0.96]" />
    Bloopy
  </Link>
);
