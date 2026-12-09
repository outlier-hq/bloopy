import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";

const code = `<button class="start">Start lesson</button>

<style>
  .start {
    background: gold;
    border-radius: 999px;
    box-shadow: 0 4px 0 darkgoldenrod; /* the edge it sinks into */
  }
</style>
`;

export const Demo = () => (
  <CodeBlock code={code} language="html" className="w-full max-w-lg">
    <CodeBlockHeader>
      <CodeBlockTitle>index.html</CodeBlockTitle>
      <CodeBlockCopyButton />
    </CodeBlockHeader>
    <CodeBlockContent lineNumbers highlightLines={[5, 6, 7]} />
  </CodeBlock>
);
