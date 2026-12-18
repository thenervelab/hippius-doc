#!/usr/bin/env bash
# Docs lint: fail when published text holds something that looks like a real
# credential, or shows a pattern that puts a secret on a command line.
#
# Scans the text files under docs/, blog/, static/ and examples/. Images are
# not scanned: review a screenshot by eye before committing it.
#
# A finding that is a placeholder or a public value goes in
# scripts/doc-secrets-allowlist.txt, one extended regex per line. Each regex
# is matched against the "path:line:text" of a finding.
#
# Usage: bash scripts/check-doc-secrets.sh [dir ...]
#   With no argument it scans docs blog static examples from the repo root.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ALLOWLIST="${DOC_SECRETS_ALLOWLIST:-$ROOT/scripts/doc-secrets-allowlist.txt}"

SCAN_DIRS=()
if [ "$#" -gt 0 ]; then
  SCAN_DIRS=("$@")
else
  cd "$ROOT"
  for d in docs blog static examples; do
    if [ -d "$d" ]; then SCAN_DIRS+=("$d"); fi
  done
fi

INCLUDES=()
for ext in md mdx txt html htm json yml yaml js mjs cjs ts tsx jsx py sh svg xml csv env example toml ini conf; do
  INCLUDES+=("--include=*.$ext")
done

allow_file="$(mktemp)"
findings="$(mktemp)"
trap 'rm -f "$allow_file" "$findings"' EXIT
if [ -f "$ALLOWLIST" ]; then
  grep -vE '^[[:space:]]*(#|$)' "$ALLOWLIST" > "$allow_file" || true
fi

# check <rule> <PCRE>: a matching line that the allowlist does not cover is a finding.
check() {
  local rule="$1" pattern="$2" hits
  hits="$(grep -rnIP "${INCLUDES[@]}" -e "$pattern" "${SCAN_DIRS[@]}" || true)"
  if [ -n "$hits" ] && [ -s "$allow_file" ]; then
    hits="$(printf '%s\n' "$hits" | grep -vEf "$allow_file" || true)"
  fi
  if [ -z "$hits" ]; then return 0; fi
  # Say where it is, not what it is: the Actions log of a public repo is public.
  printf '%s\n' "$hits" | awk -F: -v rule="$rule" '{ printf "%s:%s: [%s]\n", $1, $2, rule }' >> "$findings"
}

# --- real-looking credentials ------------------------------------------------
check hippius-access-key 'hip_[0-9a-f]{24}'
check vendor-token       '\b(sk|rk|pk)_live_[0-9A-Za-z]{8,}|\bgh[pousr]_[0-9A-Za-z]{30,}|\bgithub_pat_[0-9A-Za-z_]{20,}|\bglpat-[0-9A-Za-z_-]{16,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abprs]-[0-9A-Za-z-]{10,}|\bhf_[A-Za-z0-9]{30,}'
check jwt                '\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}'
check private-key-block  '-----BEGIN [A-Z ]*PRIVATE KEY-----'
check hex-seed           '(?i)(seed|secret|private|mnemonic|suri).*\b0x[0-9a-f]{64}\b|\b0x[0-9a-f]{64}\b.*(seed|secret|private|mnemonic|suri)'
# 40+ characters of base64url holding a digit, a lower-case and an upper-case
# letter, on a line that talks about a secret. Paths, URLs and slugs don't match.
check long-secret        '(?i:secret|token|password|passwd|api[_-]?key|private[_ -]?key|access[_-]?key|bearer|authorization).*(?<![A-Za-z0-9_/.=-])(?=[A-Za-z0-9_-]*[0-9])(?=[A-Za-z0-9_-]*[a-z])(?=[A-Za-z0-9_-]*[A-Z])[A-Za-z0-9_-]{40,}(?![A-Za-z0-9_/.-])'
# 12 to 24 lower-case words in a row inside quotes or backticks: a seed phrase.
check mnemonic           '["'"'"'`]([a-z]{3,8} ){11,23}[a-z]{3,8}["'"'"'`]'

# --- patterns that put a secret on a command line ----------------------------
# A JSON-RPC key insert with the payload inline. Send it from a file only the
# user can read: curl -d @file. (The multi-line form is checked further down.)
check insertkey-inline     '(-d|--data|--data-raw|--data-binary)\s*["'"'"'][^@].*author_insertKey'
# login -p <password> or --password <password>: use --password-stdin.
check login-password-flag  '\blogin\b[^|`]*\s(-p\s+\S|--password[ =](?!stdin))'
# secret_access_key=<literal> and scheme://user:password@host with a literal.
check s3-secret-literal    '(?i)secret_access_key["'"'"']?\s*[=:]\s*["'"'"']?[A-Za-z0-9/+=_-]{6,}'
check url-credentials      '\b[a-z][a-z0-9+.-]*://[^/\s:@"'"'"'<>`]+:[^/\s@"'"'"'<>`]+@[A-Za-z0-9\[]'

# The multi-line form of an inline key insert:  -d '{ ... author_insertKey ... }'
while IFS= read -r -d '' f; do
  perl -0ne '
    while (/(?:-d|--data(?:-raw|-binary)?)\s+\x27\{[^\x27]*?author_insertKey/g) {
      my $line = (substr($_, 0, $-[0]) =~ tr/\n//) + 1;
      print "$ARGV:$line: [insertkey-inline]\n";
    }' "$f" >> "$findings"
done < <(grep -rlIZ "${INCLUDES[@]}" -e 'author_insertKey' "${SCAN_DIRS[@]}" || true)

if [ -s "$findings" ]; then
  sort -u "$findings"
  {
    echo
    echo "check-doc-secrets: $(sort -u "$findings" | wc -l) finding(s)."
    echo "Replace real values with placeholders. If a finding is a placeholder or a public"
    echo "value, add a regex for it to scripts/doc-secrets-allowlist.txt and say why."
  } >&2
  exit 1
fi
echo "check-doc-secrets: no findings in ${SCAN_DIRS[*]}."
