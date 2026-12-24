---
title: Releases and deploys
status: draft
owner: Founder
updated: 2026-12-24
---

# Releases and deploys

This runbook explains how a change reaches people, and what to do when a deploy goes wrong.

## Two separate pipelines

| Pipeline | Workflow | Runs when | Result |
| --- | --- | --- | --- |
| Deploy | `.github/workflows/deploy-www.yml` | Every push to `main` | The site and the shadcn registry on GitHub Pages |
| Release | `.github/workflows/release.yml` | Every push to `main` | A version, a changelog entry, a tag, and a GitHub Release for `@bloopy/ui` |

A release does not control the deploy. The registry always serves the code on `main`, released or not. So merge to `main` only what is ready for people to install.

## Release a version

1. Each pull request that changes `packages/ui` adds a changeset. Run `vp run changeset` and write the entry for the people who use Bloopy.
2. Merge the pull request when CI is green. Auto-merge is off on this repository, so merge by hand.
3. The release workflow opens a pull request named "chore: version packages", or updates it. It collects every waiting changeset.
4. Read the version and the changelog in that pull request. CI does not run on it, because a bot opened it. Its changes are only versions and changelogs.
5. Merge it by hand. The release workflow then tags the version (for example `@bloopy/ui@0.1.0`) and creates a GitHub Release.

The `www` app is not versioned. Changesets ignores it.

## Pick the bump

Before 1.0, a minor release may break things. [ADR-0019](decision-records/0019-version-and-keep-the-api-stable-after-1-0.md) sets the rules from 1.0.0 on. It is `proposed` until the founder approves it. Under it, Bloopy follows Semantic Versioning, and one version covers the npm package and the registry. The ADR says:

- What the public API is: exports, props, parts, tokens and CSS variables, utilities, `data-*` attributes, `Messages` keys, registry items, and lint rules.
- Which changes need a major, minor, or patch release.
- How long a deprecated name stays: at least six months, and until the next major release.
- What a breaking change means for people who copy the source, and how they update a component they changed.
- How a changeset marks a change: start it with `**Breaking:**` or `**Deprecated:**`.

## Deploy

The deploy needs no action. Each push to `main` builds `apps/www` with `BLOOPY_URL` set and deploys `apps/www/dist` to GitHub Pages.

The site's changelog page (`/changelog`), `changelog.md`, and the RSS feed `changelog.xml` read `packages/ui/CHANGELOG.md` at build time. The feed dates each release from its git tag, so the deploy checks out the whole history. A release shows there after its "chore: version packages" pull request is merged and the deploy runs.

To deploy again without a new commit, open **Actions → Deploy www → Run workflow** on `main`.

## When something goes wrong

| Problem | What to do |
| --- | --- |
| The deploy build fails | Run `BLOOPY_URL=https://outlier-hq.github.io/bloopy vp run build` in `apps/www` to see the error. Fix it in a pull request. |
| A broken component or page is live | Revert the change in a pull request and merge it. The deploy runs again. |
| A bad version was released | Do not delete the tag. Fix the problem and release a new version. |
| The deploy job fails but the build works | Run the workflow again. Check the status of GitHub Pages and Actions. |

## Change the site URL

The registry, `llms.txt`, and the site base path all read `BLOOPY_URL`. To move the site, change `BLOOPY_URL` in `deploy-www.yml`, and the URLs in `skills/bloopy/SKILL.md`. A test fails when the skill points to another site. Install commands that use the old URL stop working, so tell people about the move. See [ADR-0003](decision-records/0003-host-on-github-pages-for-v0-1.md).

## Secrets and personal data

- The deploy and the release use only the built-in `GITHUB_TOKEN`. Bloopy has no other secrets. Secrets that come later go in Infisical, never in the repository.
- Bloopy stores no personal data. The site has no accounts, forms, or analytics, and it loads its fonts from its own files.
