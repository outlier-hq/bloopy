import { useSyncExternalStore } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

import { CodeBlock } from "../components/code-block.tsx";
import { PhoneFrame } from "../components/phone-frame.tsx";
import { Code, H1, H2, Lede, List, P } from "../components/prose.tsx";
import { docLinks } from "../docs/nav.ts";
import { packs } from "../docs/packs.ts";
import { Link } from "../lib/router.tsx";

/* Both are empty until the paid registry and the checkout exist. See ADR-0018. */
const blocksUrl = __BLOOPY_BLOCKS_URL__;
const checkoutUrl = __BLOOPY_CHECKOUT_URL__;

const linkClass =
  "focus-ring text-primary-ink rounded font-bold underline underline-offset-2";

const subscribeToMode = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);

  observer.observe(document.documentElement, { attributeFilter: ["class"] });

  return () => {
    observer.disconnect();
  };
};

const isDark = () => document.documentElement.classList.contains("dark");

/* The previews follow the site's light or dark mode. */
const useDark = () =>
  useSyncExternalStore(subscribeToMode, isDark, () => false);

const titleOf = (slug: string) =>
  docLinks.find((link) => link.slug === slug)?.title ?? slug;

const registrySnippet = `{
  "registries": {
    "@bloopy-blocks": {
      "url": "${blocksUrl === "" ? "https://blocks.example.com" : blocksUrl}/r/{name}.json",
      "headers": {
        "Authorization": "Bearer \${BLOOPY_LICENSE_KEY}"
      }
    }
  }
}`;

const Buy = () =>
  checkoutUrl === "" ? (
    <p className="flex flex-wrap items-center gap-3 font-semibold">
      <Badge tone="xp">Coming soon</Badge>
      The paid packs are not on sale yet. The free blocks are ready now.
    </p>
  ) : (
    <p className="flex flex-wrap items-center gap-4">
      <a href={checkoutUrl} className={buttonStyles({ size: "lg" })}>
        Buy Bloopy Blocks
      </a>
      <span className="text-muted-foreground font-semibold">
        Pay once. Every pack, and every block added later.
      </span>
    </p>
  );

const Preview = ({ name, title }: { name: string; title: string }) => {
  const dark = useDark();

  if (blocksUrl === "") {
    return null;
  }

  return (
    <PhoneFrame>
      <iframe
        title={`${title} preview`}
        src={`${blocksUrl}/preview/${dark ? "?mode=dark" : ""}#${name}`}
        loading="lazy"
        // The previews come from the blocks origin, not the site's, so keeping that origin does not
        // let them reach the site. Without it, their module scripts and fonts fail CORS.
        // oxlint-disable-next-line react/iframe-missing-sandbox -- See the note above.
        sandbox="allow-scripts allow-same-origin"
        className="size-full"
      />
    </PhoneFrame>
  );
};

/** The block packs: what each one holds, live previews of the paid blocks, and how to buy. */
export const BlocksPage = () => (
  <main
    id="main"
    className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-6 pb-24 lg:pt-10"
  >
    <header className="flex flex-col gap-4">
      <H1>Blocks</H1>
      <Lede>
        Whole screens built only from Bloopy components, ready to drop into an
        app. Each pack has one free block. The rest come with a Bloopy Blocks
        licence.
      </Lede>
      <Buy />
    </header>

    {packs.map((pack) => (
      <section
        key={pack.id}
        aria-labelledby={pack.id}
        className="border-border flex flex-col gap-6 border-t-2 pt-8"
      >
        <div className="flex flex-col gap-2">
          <H2 id={pack.id}>{pack.title}</H2>
          <P>
            Free block:{" "}
            <Link to={`/docs/${pack.free}`} className={linkClass}>
              {titleOf(pack.free)}
            </Link>
            . Paid blocks: {pack.blocks.length}.
          </P>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pack.blocks.map((block) => (
            <li key={block.name} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-xl font-semibold">
                  {block.title}
                </h3>
                <p className="text-muted-foreground font-semibold text-pretty">
                  {block.description}
                </p>
              </div>
              <Preview name={block.name} title={block.title} />
            </li>
          ))}
        </ul>
      </section>
    ))}

    <section
      aria-labelledby="install"
      className="border-border flex max-w-3xl flex-col gap-4 border-t-2 pt-8"
    >
      <H2 id="install">Install a paid block</H2>
      <P>
        Polar sells the licence and emails your key. Add the paid registry to{" "}
        <Code>components.json</Code>:
      </P>
      <CodeBlock
        code={registrySnippet}
        language="json"
        title="components.json"
      />
      <P>
        Put the key in <Code>.env.local</Code>, which git ignores. Then add a
        block. The CLI also installs the Bloopy components it uses.
      </P>
      <CodeBlock
        code={"BLOOPY_LICENSE_KEY=BLOOPY-...\n"}
        language="shell"
        title=".env.local"
      />
      <CodeBlock
        code="npx shadcn@latest add @bloopy-blocks/paywall"
        language="shell"
      />
    </section>

    <section
      aria-labelledby="licence"
      className="border-border flex max-w-3xl flex-col gap-4 border-t-2 pt-8"
    >
      <H2 id="licence">The licence</H2>
      <List
        items={[
          "One person, paid once. A team buys one licence for each person who builds with the blocks.",
          "Use the blocks in any number of your own projects and client projects, and change them as you like.",
          "Do not share or sell the blocks themselves, or put them in a kit, template, or registry for others.",
        ]}
      />
      <P>
        Bloopy and its free blocks stay MIT.{" "}
        <a
          href="https://github.com/outlier-hq/bloopy/blob/main/docs/engineering/decision-records/0018-sell-block-packs-through-a-private-registry.md"
          className={linkClass}
        >
          Why Bloopy sells blocks
        </a>
        .
      </P>
    </section>
  </main>
);
