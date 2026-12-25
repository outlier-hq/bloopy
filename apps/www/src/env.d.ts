/** The production site URL, without a trailing slash. Set in vite.config.ts. */
declare const __SITE_URL__: string;

/** The version of `@bloopy/ui`, for example `0.2.0`. Set in vite.config.ts from its package.json. */
declare const __BLOOPY_VERSION__: string;

/** The paid registry and its previews, such as `https://blocks.example.com`. Empty until it exists. */
declare const __BLOOPY_BLOCKS_URL__: string;

/** The Polar checkout link for Bloopy Blocks. Empty until the product is on sale. */
declare const __BLOOPY_CHECKOUT_URL__: string;

/** The text of each component page, one chunk for each page. Made by vite.config.ts. */
declare module "virtual:component-docs" {
  export const componentPages: Map<
    string,
    () => Promise<{
      default: {
        doc: import("./docs/components.ts").ComponentDoc;
        /** What the component is not for, from the "Pick the right component" table in DESIGN.md. */
        picks: import("./docs/pickers.ts").Pick[];
      };
    }>
  >;
}
