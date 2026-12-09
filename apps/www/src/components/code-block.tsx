import {
  CodeBlock as BloopyCodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLanguage,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import type { CodeLanguage } from "@/components/ui/code-block";

export interface CodeBlockProps {
  code: string;
  language?: CodeLanguage;
  /** The name in the header. Shell commands are called "Terminal", and other code shows its language. */
  title?: string;
  className?: string;
}

/** The site's code block: the Bloopy `CodeBlock` with a header and a copy button. */
export const CodeBlock = ({
  code,
  language = "tsx",
  title,
  className,
}: CodeBlockProps) => {
  const name = title ?? (language === "shell" ? "Terminal" : undefined);

  return (
    <BloopyCodeBlock
      code={code.trim()}
      language={language}
      className={className}
    >
      <CodeBlockHeader>
        {name === undefined ? (
          <CodeBlockLanguage />
        ) : (
          <CodeBlockTitle>{name}</CodeBlockTitle>
        )}
        <CodeBlockCopyButton />
      </CodeBlockHeader>
      <CodeBlockContent />
    </BloopyCodeBlock>
  );
};

/** The shadcn command that installs a registry item. */
export const installCommand = (item: string) =>
  `npx shadcn@latest add ${__SITE_URL__}/r/${item}.json`;
