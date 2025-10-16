#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUTPUT_DIR="$ROOT_DIR/dist"
WEB_ARCHIVE="$OUTPUT_DIR/goi-tho-web.zip"
MOBILE_ARCHIVE="$OUTPUT_DIR/goi-tho-mobile.zip"

rm -f "$WEB_ARCHIVE" "$MOBILE_ARCHIVE"
mkdir -p "$OUTPUT_DIR"

# Package static web landing page
(
  cd "$ROOT_DIR"
  zip -r "$WEB_ARCHIVE" index.html assets \
    -x "*.DS_Store" "__MACOSX" "*/.git*"
)

# Package Expo mobile project excluding heavy runtime folders
(
  cd "$ROOT_DIR"
  zip -r "$MOBILE_ARCHIVE" mobile \
    -x "mobile/node_modules/*" "mobile/.expo/*" "mobile/dist/*" \
       "mobile/.git*" "mobile/android/*" "mobile/ios/*" \
       "mobile/build/*" "*.DS_Store" "__MACOSX"
)

echo "Created packages:"
echo "  $WEB_ARCHIVE"
echo "  $MOBILE_ARCHIVE"
