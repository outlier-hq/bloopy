#!/bin/sh
# Runs the visual tests in the pinned Linux image, so screenshots match the reference images and CI.
# Arguments go to `vp test`. Pass `--update` to write new reference images.
#
#   vp run test:visual
#   vp run test:visual --update
#   vp run test:visual -t "dark mode"
set -eu

here=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$here/../../../.." && pwd)
image=bloopy-visual-tests

# CI runs on x86-64 Linux. Chromium draws a few pixels differently on Arm, so match it.
platform=linux/amd64

docker build --quiet --platform "$platform" --tag "$image" - < "$here/Dockerfile" > /dev/null

# The host's node_modules hold binaries for the host, so the container keeps its own in volumes.
docker run --rm --init --ipc=host --platform "$platform" \
  --volume "$root:/work" \
  --volume bloopy-visual-modules:/work/node_modules \
  --volume bloopy-visual-modules-ui:/work/packages/ui/node_modules \
  --volume bloopy-visual-modules-www:/work/apps/www/node_modules \
  --volume bloopy-visual-cache:/root/.cache \
  --workdir /work \
  --env CI=true \
  "$image" \
  sh -c 'vp install --frozen-lockfile --ignore-scripts && cd apps/www && vp test --project visual "$@"' \
  sh "$@"
