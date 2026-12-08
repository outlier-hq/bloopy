import { Mascot } from "@/components/ui/mascot";

export const Demo = () => (
  <div className="flex flex-wrap items-end justify-center gap-4">
    <Mascot className="size-24" mood="happy" animated label="Bloop, happy" />
    <Mascot
      className="size-20"
      mood="cheer"
      color="bubblegum"
      label="Bloop, cheering"
    />
    <Mascot className="size-20" mood="wow" color="sky" label="Bloop, amazed" />
    <Mascot
      className="size-20"
      mood="sad"
      color="tangerine"
      label="Bloop, sad"
    />
    <Mascot
      className="size-20"
      mood="sleepy"
      color="mint"
      label="Bloop, sleepy"
    />
  </div>
);
