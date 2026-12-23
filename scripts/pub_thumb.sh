#!/bin/zsh
# Make a first-page image of a paper for the Publications page.
#
# Usage:   scripts/pub_thumb.sh <paper.pdf> <name>
# Example: scripts/pub_thumb.sh ~/Downloads/verbeke2024.pdf comms_bio_2024
#
# Writes images/publications/<name>.jpg (700 px wide). Then set
#   image: "publications/<name>.jpg"
# on that paper's entry in _data/publications.yml.
#
# Uses sips, which is built into macOS. The PDF itself is not copied into the
# website.
set -e

if [[ $# -ne 2 ]]; then
  echo "Usage: scripts/pub_thumb.sh <paper.pdf> <name>" >&2
  exit 1
fi

pdf="$1"
name="${2%.jpg}"
out_dir="${0:A:h}/../images/publications"
out="$out_dir/$name.jpg"

if [[ ! -f "$pdf" ]]; then
  echo "No such file: $pdf" >&2
  exit 1
fi

mkdir -p "$out_dir"
sips -s format jpeg -s formatOptions 80 --resampleWidth 700 "$pdf" --out "$out" >/dev/null
echo "Wrote ${out:A}"
echo "Now set   image: \"publications/$name.jpg\"   in _data/publications.yml"
