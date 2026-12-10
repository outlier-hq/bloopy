import { SkipLink } from "@/components/ui/skip-link";

export const Demo = () => (
  <div className="border-border relative flex w-full max-w-sm flex-col gap-3 rounded-2xl border-2 p-4 pt-16">
    {/* The sentence comes first, so a click on it puts the next Tab on the skip link. */}
    <p className="text-muted-foreground text-sm font-semibold">
      Click this sentence, then press Tab. The link shows at the top of this
      box.
    </p>
    <SkipLink href="#skip-link-demo" className="focus:absolute" />
    <nav aria-label="Demo" className="flex gap-3 text-sm font-semibold">
      <a href="#skip-link-demo" className="focus-ring rounded-md underline">
        Learn
      </a>
      <a href="#skip-link-demo" className="focus-ring rounded-md underline">
        Quests
      </a>
    </nav>
    <div
      id="skip-link-demo"
      className="bg-muted focus-ring rounded-xl p-4 font-semibold"
    >
      The main content
    </div>
  </div>
);
