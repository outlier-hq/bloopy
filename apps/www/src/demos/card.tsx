import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const Demo = () => (
  <Card className="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Unit 3: Space</CardTitle>
      <CardDescription>
        Planets, moons, and how far away everything is.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <Progress value={60} label="4 of 7 lessons" showValue />
    </CardContent>
    <CardFooter>
      <Button block>Continue</Button>
    </CardFooter>
  </Card>
);
