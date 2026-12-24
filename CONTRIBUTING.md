# Contributing

Thank you for your interest in Bloopy. The project is in early exploration, so large changes may be declined while the style is still settling. Open a [GitHub issue](https://github.com/outlier-hq/bloopy/issues/new/choose) first to discuss a new component or a design change.

Everyone who takes part in the project follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Report a bug or propose a change

Open a [new issue](https://github.com/outlier-hq/bloopy/issues/new/choose) and pick a form:

- **Bug report**: a component does not work as it should. Give the Bloopy version, the component, the browser and device, and the steps to reproduce the bug.
- **Proposal**: a new component, a change to a component, documentation, a translation, or another idea.

Each form adds the `needs-triage` label. A maintainer then sorts the issue.

Do not report a security problem in a public issue. Follow the [security policy](SECURITY.md) instead.

## Set up

1. Install [Vite+](https://viteplus.dev) and Node.js 24.
2. Run `vp install`.
3. Run `vp run dev` to start the playground.

## Make a change

1. Create a branch from `main`.
2. Make the change. Keep components on Base UI and the shared tokens. For a new component, follow [Add a component](docs/engineering/adding-a-component.md).
3. Run `vp run ready`.
4. Add a changeset with `vp run changeset` when a package changes.
5. Open a pull request. The title follows Conventional Commits, for example `feat(ui): add switch`.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
