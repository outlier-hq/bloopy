# Contributing

Thank you for your interest in Bloopy. The project is in early exploration, so large changes may be declined while the style is still settling. Open a [GitHub issue](https://github.com/outlier-hq/bloopy/issues) first to discuss a new component or a design change.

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
