#!/usr/bin/env bash
# Build dist/ and publish it to the gh-pages branch of the GitHub repo.
# Usage: scripts/deploy-pages.sh [owner/repo]
set -euo pipefail

REPO="${1:-sujinnn999/peter-parker-phone}"
export PATH=/workspace/.local/node/bin:$PATH
cd "$(dirname "$0")/.."

REPO_NAME="${REPO#*/}"
export VITE_BASE="/${REPO_NAME}/"
npm run build
cp dist/index.html dist/404.html
: > dist/.nojekyll

if [ ! -d .git ]; then
  git init -q
  git checkout -q -b main
fi

git add -A
if ! git diff --cached --quiet; then
  git -c user.name="sujinnn999" -c user.email="sujinnn999@users.noreply.github.com" \
    commit -q -m "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/${REPO}.git"
fi

# gh-pages branch carries only the built site at its root
git branch -D gh-pages 2>/dev/null || true
git subtree split --prefix dist -b gh-pages >/dev/null
git push origin gh-pages
echo "pushed gh-pages → https://github.com/${REPO}"
echo "Pages: https://${REPO%%/*}.github.io/${REPO#*/}/"
