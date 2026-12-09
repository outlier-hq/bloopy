import { ScrollArea } from "@/components/ui/scroll-area";

const words = [
  ["bonjour", "hello"],
  ["merci", "thank you"],
  ["s'il vous plaît", "please"],
  ["au revoir", "goodbye"],
  ["oui", "yes"],
  ["non", "no"],
  ["pomme", "apple"],
  ["pain", "bread"],
  ["fromage", "cheese"],
  ["eau", "water"],
  ["chat", "cat"],
  ["chien", "dog"],
  ["maison", "house"],
  ["livre", "book"],
  ["ami", "friend"],
];

export const Demo = () => (
  <ScrollArea className="border-border bg-card h-72 w-full max-w-xs rounded-xl border-2">
    <h3 className="font-display px-5 pt-4 pb-2 text-lg font-semibold">
      Words you know
    </h3>
    <ul className="flex flex-col pe-4 pb-3">
      {words.map(([word, meaning]) => (
        <li
          key={word}
          className="flex items-baseline justify-between gap-3 px-5 py-2"
        >
          <span className="font-extrabold">{word}</span>
          <span className="text-muted-foreground text-sm font-semibold">
            {meaning}
          </span>
        </li>
      ))}
    </ul>
  </ScrollArea>
);
