import { useState } from "react";

import { Button } from "@/components/ui/button";
import { SlideToConfirm } from "@/components/ui/slide-to-confirm";

/* How long the pretend payment takes. */
const paymentTime = 1500;

export const Demo = () => {
  const [paid, setPaid] = useState(false);
  const [paying, setPaying] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <p className="font-display text-3xl font-semibold">$4.99</p>
      <SlideToConfirm
        label="Slide to pay"
        doneLabel={paying ? "Paying" : "Paid"}
        loadingLabel="Paying"
        done={paid}
        loading={paying}
        onConfirm={() => {
          setPaid(true);
          setPaying(true);
          // Stands in for a network request.
          setTimeout(() => {
            setPaying(false);
          }, paymentTime);
        }}
      />
      {paid && !paying && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setPaid(false);
          }}
        >
          Try it again
        </Button>
      )}
    </div>
  );
};
