import { buttonStyles } from "@/components/ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateArt,
  EmptyStateDescription,
  EmptyStateTitle,
} from "@/components/ui/empty-state";

import { ArrowRightIcon } from "../components/icons.tsx";
import { Link } from "../lib/router.tsx";

/** The page for any path the site does not have. GitHub Pages serves it from 404.html. */
export const NotFoundPage = () => (
  <main
    id="main"
    className="mx-auto flex max-w-6xl justify-center px-4 py-16 sm:py-24"
  >
    <EmptyState>
      <EmptyStateArt mood="wow" color="sky" />
      {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- The title passes its children to the h1. */}
      <EmptyStateTitle render={<h1 />} className="text-4xl">
        Bloop looked everywhere
      </EmptyStateTitle>
      <EmptyStateDescription className="text-lg">
        There is no page at this address. It may have moved, or the link has a
        typo.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Link to="/docs/getting-started" className={buttonStyles({})}>
          Read the docs <ArrowRightIcon />
        </Link>
        <Link to="/" className={buttonStyles({ variant: "secondary" })}>
          Go to the home page
        </Link>
      </EmptyStateActions>
    </EmptyState>
  </main>
);
