#!/usr/bin/env bash
# Screenshots every page of <base-ref> and compares the current checkout against them.
# Usage: pnpm test:visual [base-ref]
set -euo pipefail

base_ref=${1:-origin/main}
base_dir=$(mktemp -d)
trap 'git worktree remove --force "$base_dir"' EXIT

git worktree add --detach "$base_dir" "$base_ref"
(cd "$base_dir" && HUSKY=0 pnpm install --frozen-lockfile && pnpm build)
pnpm build

rm -rf .e2e
mkdir .e2e
cp -r "$base_dir/dist" .e2e/base-dist

# both runs take the page list from the base, so a page that disappears fails the comparison
export E2E_PAGES_DIST=.e2e/base-dist

E2E_DIST=.e2e/base-dist pnpm exec playwright test --project='visual-*' --update-snapshots=all --reporter=dot
pnpm exec playwright test --project='visual-*'
