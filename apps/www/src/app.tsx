import { Button } from "@bloopy/ui";

/** The playground. It shows Bloopy components while they are built. */
export const App = () => (
  <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-6 px-4 text-center">
    <h1 className="text-5xl font-black">Bloopy</h1>
    <p className="text-lg">UI that feels good to press.</p>
    <Button>Press me</Button>
  </main>
);
