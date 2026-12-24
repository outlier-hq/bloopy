# Security policy

## Report a security problem

Do not report a security problem in a public issue, a pull request, or a discussion.

Report it privately with GitHub's private vulnerability reporting:

1. Open the [Security tab](https://github.com/outlier-hq/bloopy/security) of this repository.
2. Select **Report a vulnerability**.
3. Describe the problem, the affected component or file, the Bloopy version, and the steps to reproduce it.

Only the maintainers can read the report. We reply in the report.

## What we do

1. We confirm that we received the report.
2. We check the problem and tell you what we found.
3. If the problem is real, we fix it on `main` and release a new version of `@bloopy/ui`.
4. We publish a security advisory and credit you, unless you ask us not to.

Please give us time to release a fix before you tell anyone else about the problem.

## Supported versions

Bloopy is at version 0.x. Only the latest minor version gets security fixes.

| Version | Security fixes |
| --- | --- |
| The latest 0.x minor version | Yes |
| Older versions | No |

The shadcn registry always serves the code on `main`. You own the code that you copied, so a fix does not reach your app by itself. To get a fix, add the component again with `npx shadcn@latest add`.

## Scope

This policy covers the code in this repository: the `@bloopy/ui` components, the shadcn registry, and the website.
