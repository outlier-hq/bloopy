import { useState } from "react";

import { PurchaseSuccess } from "@/components/purchase-success";

export const Demo = () => {
  // Continue plays the screen again here. In your app, go back to where the person was.
  const [round, setRound] = useState(0);

  return (
    <PurchaseSuccess
      key={round}
      plan="Bloopy Plus"
      perks={[
        {
          description: "Make mistakes without waiting.",
          title: "Unlimited hearts",
        },
        { description: "Learn with nothing in the way.", title: "No ads" },
        {
          description: "Fix the words you miss most.",
          title: "Personal practice",
        },
      ]}
      note="Your plan renews on 20 January. Cancel any time in Settings."
      className="h-full"
      onContinue={() => {
        setRound((count) => count + 1);
      }}
    />
  );
};
