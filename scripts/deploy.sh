#!/usr/bin/env bash
# Builds the site and publishes it to the gh-pages branch (GitHub Pages).
set -euo pipefail
REPO_NAME="bongai-living"
cd "$(dirname "$0")/.."
npx ng build --base-href "/${REPO_NAME}/"
OUT=dist/musikiri/browser
cp "$OUT/index.html" "$OUT/404.html"   # lets deep links like /product/aurelia work
touch "$OUT/.nojekyll"
REMOTE=$(git remote get-url origin)
cd "$OUT"
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f -q "$REMOTE" gh-pages
rm -rf .git
echo "Deployed to gh-pages"
