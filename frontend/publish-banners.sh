#!/usr/bin/env bash
# For the Puri and Pattachitra homepage build only.
set -euo pipefail
cd "$(dirname "$0")"
root="$HOME/domains/mahaprabhutech.online"
live="$root/public_html"
manifest="$PWD/banner-release.sha256"
if [ ! -s "$live/index.html" ] || [ -L "$live/index.html" ]; then
  echo "Cannot find the existing front page in $live. Stopping." >&2
  exit 1
fi
cd dist
sha256sum --check --strict --quiet "$manifest" || {
  echo "Release files are missing or different. Restore this ZIP's dist files before publishing." >&2
  exit 1
}
for folder in assets art art/pattachitra; do
  if [ -L "$live/$folder" ]; then echo "Unexpected link at $folder. Stopping."; exit 1; fi
  mkdir -p -m 755 "$live/$folder"
done
mkdir -p "$root/website_backups"
backup=$(mktemp -d "$root/website_backups/banners-XXXXXXXX")
echo "Backup of replaced files: $backup"
cp -p "$live/index.html" "$backup/"
tmp=''
trap 'if [[ -n "$tmp" ]]; then rm -f -- "$tmp"; fi' EXIT
publish_file() {
  local path="$1" dest="$live/$1"
  if [[ -L "$dest" || -d "$dest" ]]; then echo "Unexpected target $dest"; exit 1; fi
  if [[ -f "$dest" ]]; then
    if cmp -s "$path" "$dest" && [[ "$(stat -c %a "$dest")" == 644 ]]; then return 0; fi
    mkdir -p "$backup/$(dirname "$path")"
    cp -p "$dest" "$backup/$path"
  fi
  tmp=$(mktemp "$(dirname "$dest")/.banner-XXXXXXXX")
  install -m 644 "$path" "$tmp"
  mv -fT "$tmp" "$dest"
  tmp=''
}
while read -r hash path; do
  if [[ "$path" == index.html ]]; then continue; fi
  if [[ ! "$path" =~ ^(assets|art|art/pattachitra)/[A-Za-z0-9_-]+[.A-Za-z0-9_-]*\.(js|css|woff2|webp|svg)$ ]]; then
    echo "Unexpected release path $path. Stopping." >&2
    exit 1
  fi
  publish_file "$path"
done < "$manifest"
publish_file index.html
(cd "$live" && sha256sum --check --strict --quiet "$manifest")
echo "Published and verified the homepage files in $live"
echo "Open https://mahaprabhutech.online/ and scroll to Pattachitra."
