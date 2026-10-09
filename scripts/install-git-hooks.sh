#!/bin/sh
# Once per clone: graphify's merge driver + post-checkout rebuild, and our
# pre-commit that puts the updated graph into every commit. graphify's own
# post-commit rebuild is removed: it ran after the commit and left the graph
# dirty in the tree instead of committed.
set -e
cd "$(git rev-parse --show-toplevel)"
HOOKS="$(git rev-parse --git-path hooks)"
graphify hook install
rm -f "$HOOKS/post-commit"
cp scripts/git-hooks/pre-commit "$HOOKS/pre-commit"
chmod +x "$HOOKS/pre-commit"
echo "Git hooks installed: pre-commit (graph in every commit), post-checkout, graph merge driver."
