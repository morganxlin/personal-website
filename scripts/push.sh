#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
if [ "$(git rev-parse --show-toplevel)" != "$(pwd -P)" ] || [ "$(git branch --show-current)" != main ]; then
  echo "Open the personal-website repository on main before publishing." >&2
  exit 1
fi

git status --short --branch --untracked-files=all
if [ -n "$(git ls-files --unmerged)" ]; then
  echo "Resolve merge conflicts before publishing." >&2
  exit 1
fi

pending=$(git log --oneline origin/main..HEAD)
if [ -n "$pending" ]; then
  printf '\nLocal commits waiting to be pushed\n%s\n' "$pending"
fi

if [ -n "$(git status --porcelain)" ]; then
  # Preview new files too, without touching the real staging area on cancel.
  temp=$(mktemp -d)
  trap 'rm -f "$temp/index" "$temp/index.lock"; rmdir "$temp"' EXIT
  preview=$(
    export GIT_INDEX_FILE="$temp/index"
    git read-tree HEAD
    git add --all -- .
    git write-tree
  )
  git --no-pager diff --stat --patch HEAD "$preview"
  printf '\nCommit and push to main. Enter a message, press Return for "Update website", or Ctrl+C to cancel\n> '
  IFS= read -r message
  npm run build
  git add --all -- .
  if [ "$(git write-tree)" != "$preview" ]; then
    echo "Files changed during the review. Run npm run push again to review them." >&2
    exit 1
  fi
  git commit -m "${message:-Update website}"
elif [ -n "$pending" ]; then
  printf '\nPress Return to push the commits above, or Ctrl+C to cancel. '
  IFS= read -r reply
else
  echo "No local changes to publish."
  exit 0
fi

git push origin main
echo "Pushed to GitHub. Check the deployment at https://vercel.com/ryanmarklin-7880/portfolio/deployments"
