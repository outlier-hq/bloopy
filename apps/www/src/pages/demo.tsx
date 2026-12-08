import { useEffect } from "react";

import { PhoneFrame } from "../components/phone-frame.tsx";
import { QuizApp } from "../demo-app/quiz-app.tsx";

/** The demo app on its own. On a phone, it fills the screen. */
export const DemoPage = () => {
  useEffect(() => {
    document.title = "Demo app | Bloopy";
  }, []);

  return (
    <main
      id="main"
      className="flex flex-col items-center gap-6 sm:px-4 sm:py-10"
    >
      <header className="hidden max-w-md flex-col gap-2 text-center sm:flex">
        <h1 className="font-display text-4xl font-semibold">Daily quiz</h1>
        <p className="text-muted-foreground text-lg font-semibold">
          A small app made only of Bloopy components. Turn on sound in the
          header for the full effect.
        </p>
      </header>
      <PhoneFrame bare>
        <QuizApp />
      </PhoneFrame>
    </main>
  );
};
