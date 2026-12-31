#!/usr/bin/env bash
# What .github/workflows/stored-projects.yml kept under a name. Only what a run on main kept counts.
#   kept.sh fetch <name> <folder>   unpacks the newest one into <folder>; fails when there is none
#   kept.sh delete <name>           deletes all of them
set -euo pipefail
action=$1 name=$2 repo=${GITHUB_REPOSITORY:?}
ids=$(gh api "repos/$repo/actions/artifacts?per_page=100&name=stored-$name" --jq '[.artifacts[] | select(.expired | not) | select(.workflow_run.head_branch == "main")] | sort_by(.created_at) | reverse | .[].id')
if [ "$action" = delete ]; then
  for id in $ids; do gh api -X DELETE "repos/$repo/actions/artifacts/$id"; echo "deleted $id"; done
  exit 0
fi
first=$(head -n1 <<<"$ids")
[ -n "$first" ] || { echo "nothing is kept under the name $name"; exit 1; }
mkdir -p "$3"
gh api "repos/$repo/actions/artifacts/$first/zip" > /tmp/kept.zip
unzip -p /tmp/kept.zip kept.tar.gz | tar -C "$3" -xz
echo "fetched $first"
