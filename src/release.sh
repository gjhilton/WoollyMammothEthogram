#!/bin/sh
# Build the site from the local data and publish it to GitHub Pages.
# The built site is uploaded as a file on the "site" release (not committed to git);
# the Pages workflow (.github/workflows/pages.yml) downloads it and deploys it.
set -e
next build
tgz="${TMPDIR:-/tmp}/site.tgz"
tar -czf "$tgz" -C out .
gh release view site >/dev/null 2>&1 ||
  gh release create site --latest=false --title "Built site" --notes "Uploaded by pnpm release and deployed by the Pages workflow. Not source."
gh release upload site "$tgz" --clobber
rm "$tgz"
gh workflow run pages.yml
echo "Deploying. Watch with: gh run watch"
