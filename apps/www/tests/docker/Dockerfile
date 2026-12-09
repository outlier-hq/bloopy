# The pinned Linux environment for the visual tests. CI runs the same Playwright image.
# Keep the tag equal to the `playwright` version in pnpm-workspace.yaml, and VP_VERSION equal to
# the `vite-plus` version there.
FROM mcr.microsoft.com/playwright:v1.65.2-noble

ARG VP_VERSION=1.9.0
RUN curl -fsSL https://vite.plus | VP_VERSION=$VP_VERSION bash
ENV PATH=/root/.local/share/vite-plus/bin:$PATH
