import { useState } from "react";

import { Welcome } from "@/components/welcome";

export const Demo = () => {
  // Get started plays the slides again here. In your app, go to sign-up instead.
  const [round, setRound] = useState(0);

  return (
    <Welcome
      key={round}
      className="h-full"
      onGetStarted={() => {
        setRound((count) => count + 1);
      }}
      onSignIn={() => {
        setRound((count) => count + 1);
      }}
    />
  );
};
