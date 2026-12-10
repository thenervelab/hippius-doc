#!/usr/bin/env bash
# Run all Python examples against Hippius S3
#
# Expects a .env file in examples/ with HIPPIUS_ACCESS_KEY and HIPPIUS_SECRET_KEY.
# CI creates this from GitHub secrets. Locally, copy .env.example and fill in your keys.
set -euo pipefail

# A presigned URL is a credential: whoever holds it can fetch the object until
# it expires. The examples print one, and on a public repository the Actions
# log is public, so only the fact that a URL was produced is logged here.
redact_presigned() {
  sed -E 's#https?://[^[:space:]"]*[?&](X-Amz-|AWSAccessKeyId=|Signature=)[^[:space:]"]*#<presigned URL generated, not logged>#g'
}

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
EXAMPLES_ROOT="$SCRIPT_DIR/.."

if [ ! -f "$EXAMPLES_ROOT/.env" ]; then
  echo "No .env file found at $EXAMPLES_ROOT/.env"
  echo "Copy .env.example to .env and fill in your credentials."
  exit 1
fi

echo "=== Running Python examples ==="

cd "$EXAMPLES_ROOT"

echo "connect.py..."
python3 python/connect.py 2>&1 | redact_presigned

echo "connect_minio.py..."
python3 python/connect_minio.py 2>&1 | redact_presigned

echo "full_example.py..."
python3 python/full_example.py 2>&1 | redact_presigned

echo ""
echo "All Python examples passed."
