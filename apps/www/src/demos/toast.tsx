import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

// Render <Toaster /> once near the root of your app.
export const Demo = () => (
  <div className="flex flex-wrap justify-center gap-3">
    <Button
      variant="success"
      onClick={() => {
        toast({
          description: "Your answer was right.",
          title: "Correct!",
          type: "success",
        });
      }}
    >
      Success
    </Button>
    <Button
      variant="destructive"
      onClick={() => {
        toast({
          description: "Check your connection.",
          title: "Could not save",
          type: "destructive",
        });
      }}
    >
      Error
    </Button>
    <Button
      variant="info"
      onClick={() => {
        toast({ title: "New lesson unlocked", type: "info" });
      }}
    >
      Info
    </Button>
    <Button
      variant="warning"
      onClick={() => {
        toast({
          description: "You reached level 5.",
          title: "+50 XP",
          type: "reward",
        });
      }}
    >
      Reward
    </Button>
  </div>
);
