import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLanguage,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const code = `# Lesson 3: say hello to every friend
friends = ["Ana", "Ben", "Chen"]

for name in friends:
    print(f"Hi {name}! You earned {10 * len(name)} XP.")
`;

export const Demo = () => (
  <CodeBlock code={code} language="python" className="w-full max-w-lg">
    <CodeBlockHeader>
      <CodeBlockTitle>hello.py</CodeBlockTitle>
      <CodeBlockLanguage />
      <CodeBlockCopyButton />
    </CodeBlockHeader>
    <CodeBlockContent />
  </CodeBlock>
);
