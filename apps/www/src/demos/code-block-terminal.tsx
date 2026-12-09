import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const command = "npm create vite@latest my-quiz -- --template react-ts";

export const Demo = () => (
  <CodeBlock code={command} language="bash" className="w-full max-w-lg">
    <CodeBlockHeader>
      <CodeBlockTitle>Terminal</CodeBlockTitle>
      <CodeBlockCopyButton />
    </CodeBlockHeader>
    <CodeBlockContent />
  </CodeBlock>
);
