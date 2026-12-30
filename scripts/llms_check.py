#!/usr/bin/env python3
"""Check the Hippius agent index and the pages it sends agents to.

lenient (pull requests): docs.hippius.com links must answer. A leaf llms.txt
that is not on the default branch yet is a warning. The leaf pull requests
have to merge before strict mode can pass.

strict (Monday cron, and a manual run): every link answers, and each leaf
file still contains the facts an agent has to get right.
"""

import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
ROOT = REPO_ROOT / "static" / "llms.txt"
DRIVE = REPO_ROOT / "static" / "llms-drive.txt"
STATIC = REPO_ROOT / "static"
DOCS = REPO_ROOT / "docs"

URL_RE = re.compile(r"https://[^\s)>\]]+")

ROOT_FACTS = (
    "(https://docs.hippius.com/cli)",
    "## Instructions for agents",
    "hippius auth login",
    "https://docs.hippius.com/cli/agents",
    "hippius --help",
    "hippius schema",
    "https://s3.hippius.com",
    "hip_",
    "Free Starter Allowance",
    "Hippius Pro",
    "https://api.hippius.com/api/billing/x402/topup/?amount=1",
    "card ($5 min)",
    "$5 -> $10",
    "10 GiB",
    "100 GiB",
    "10 h/month",
    "huggingface_hub",
    "hippius mcp",
    "public_exposure_locked",
    "active_account_required",
    "how_to_activate",
    "Day 0",
    "Day 30",
    "Day 60",
    "plan_id",
    "/api/s3/subscription/",
    "/api/registry/subscribe/",
    "/api/billing/free-tier/",
    "/api/billing/pro/",
    "https://docs.hippius.com/cli/mcp",
    "https://docs.hippius.com/cli/usage",
    "https://docs.hippius.com/use/console/getting-started",
    "https://docs.hippius.com/use/drive",
    "https://docs.hippius.com/llms-drive.txt",
    "https://raw.githubusercontent.com/thenervelab/hippius-s3/staging/llms.txt",
    "https://raw.githubusercontent.com/thenervelab/hippius-mem/main/llms.txt",
    "https://raw.githubusercontent.com/thenervelab/arion/main/llms.txt",
    "distributed cloud",
    "Bitcoin",
    "USDC",
    "https://docs.hippius.com/storage/s3/advanced#make-a-bucket-or-object-public",
    "put-public-access-block",
    "https://api.hippius.com/api/support/tickets/",
    "https://www.linkedin.com/company/hippius",
)

# CLI 0.16.0 removed the access-key login, and the command is `hippius`: the index must not
# send an agent to a removed flag or an old command name.
ROOT_FORBIDDEN = (
    "eu-central-1",
    "us-east-1.hippius.com",
    "balance of at least $10",
    "https://raw.githubusercontent.com/thenervelab/hippius-hub/main/llms.txt",
    "REGISTRY_MIN_CREDITS",
    "--access-key",
    "--new-account",
    "hipc auth",
    "hipc schema",
    "hipc --help",
    "tap/hipc",
    "pip install hipc",
)

# An agent's fetch tool often cuts a page (llms_agent_eval.py cuts at 12,000 characters), so
# what every agent must know has to come before that, and the index has to stay small.
CONTRACT_CHARS = 12_000
CONTRACT_FACTS = (
    "You can run commands (a shell):",
    "You cannot run commands (no shell):",
    "https://docs.hippius.com/cli/agents",
    "https://docs.hippius.com/cli/mcp",
    "pip install --upgrade hippius",
    "brew trust thenervelab/tap",
    "hippius auth login",
    "--dry-run",
    "--yes",
    "--secret-file",
    "Never ask for an API token",
)
MAX_INDEX_BYTES = 20_480

DRIVE_FACTS = (
    "https://docs.hippius.com/use/drive",
    "https://docs.hippius.com/use/desktop/getting-started",
    "https://docs.hippius.com/use/mobile/getting-started",
    "https://docs.hippius.com/use/drive/agents",
    "https://raw.githubusercontent.com/thenervelab/hippius-desktop/staging/llms.txt",
    "https://raw.githubusercontent.com/thenervelab/hippius-drive-sdk/main/llms.txt",
    "/api/drive/subscription/",
    "10 GiB",
    "https://drive.hippius.com",
    "https://docs.hippius.com/use/drive/web",
    "https://docs.hippius.com/use/captures",
    "https://docs.hippius.com/use/desktop/trash",
    "https://docs.hippius.com/use/mobile/drive",
    "recovery seed",
)

# Old Drive facts an agent must not be sent to: the desktop app has no wallet or staking,
# Drive has no "Hippius balance" and no "mnemonic seed", and Hippius Pro is not a Drive plan.
DRIVE_FORBIDDEN = (
    "via Desktop App",
    "Hippius balance",
    "0.6.4",
    "mnemonic seed",
    "includes `100 GiB` Drive",
)
FULL = REPO_ROOT / "static" / "llms-full.txt"

# Facts that must stay in the leaf file once it is on the default branch.
LEAF_FACTS = {
    "hippius-s3": (["https://s3.hippius.com", "decentralized", "hip_"], ["eu-central-1", "us-east-1.hippius.com"]),
    "hippius-desktop": (["desktop-app", "unlock password"], []),
    "hippius-mem": (["FOR-AGENTS.md"], []),
    "arion": (["running-miner"], []),
    "hippius-drive-sdk": (["recovery", "ciphertext"], []),
}


def curl(url: str) -> tuple[int, str, str]:
    proc = subprocess.run(
        [
            "curl",
            "-sS",
            "-L",
            "--max-time",
            "30",
            "-A",
            "hippius-llms-check",
            "-w",
            "\n__LLMS_META__%{http_code} %{content_type}",
            url,
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0 and "__LLMS_META__" not in proc.stdout:
        raise SystemExit(f"curl failed for {url}\n{proc.stderr.strip()}")
    body, _, meta = proc.stdout.rpartition("\n__LLMS_META__")
    code_str, _, content_type = meta.strip().partition(" ")
    return int(code_str), content_type, body


def urls_in(text: str) -> list[str]:
    found = []
    seen = set()
    for raw in URL_RE.findall(text):
        url = raw.rstrip(".,);")
        if url not in seen:
            seen.add(url)
            found.append(url)
    return found


def host_of(url: str) -> str:
    return url.split("://", 1)[1].split("/", 1)[0].split(":", 1)[0]


def repo_of(url: str) -> str | None:
    marker = "https://raw.githubusercontent.com/thenervelab/"
    if not url.startswith(marker) or not url.endswith("/llms.txt"):
        return None
    rest = url[len(marker):]
    return rest.split("/", 1)[0]


def page_in_checkout(url: str) -> bool:
    """A docs.hippius.com page or static asset whose source is in this checkout.

    A pull request that adds a page or static file and links it from llms.txt
    cannot pass otherwise: the file is not on the live site until the PR merges.
    """
    if host_of(url) != "docs.hippius.com":
        return False
    path = url.split("docs.hippius.com", 1)[1].split("#", 1)[0].strip("/")
    if not path:
        return False
    if (STATIC / path).is_file():
        return True
    if any(
        (DOCS / f"{path}{suffix}").is_file()
        for suffix in (".md", ".mdx", "/index.md", "/index.mdx")
    ):
        return True
    for suffix in ("/overview.md", "/overview.mdx"):
        candidate = DOCS / f"{path}{suffix}"
        if candidate.is_file():
            head = candidate.read_text(encoding="utf-8")[:1024]
            if re.search(rf"^slug:\s*/?{re.escape(path)}\s*$", head, MULTILINE := re.MULTILINE):
                return True
    # A page whose file name differs from its URL, such as docs/use/drive/web/get-started.md
    # with `slug: /use/drive/web`.
    slug_re = re.compile(rf"^slug:\s*/?{re.escape(path)}/?\s*$", re.MULTILINE)
    for candidate in DOCS.rglob("*.md*"):
        if slug_re.search(candidate.read_text(encoding="utf-8")[:1024]):
            return True
    return False


def main() -> None:
    mode = "lenient"
    if len(sys.argv) == 3 and sys.argv[1] == "--mode" and sys.argv[2] in ("lenient", "strict"):
        mode = sys.argv[2]
    elif len(sys.argv) != 1:
        raise SystemExit("usage: llms_check.py [--mode lenient|strict]")

    text = ROOT.read_text()
    drive_text = DRIVE.read_text()
    failures = []
    warnings = []

    for fact in ROOT_FACTS:
        if fact not in text:
            failures.append(f"root llms.txt is missing {fact!r}")
    for banned in ROOT_FORBIDDEN:
        if banned in text:
            failures.append(f"root llms.txt advertises {banned}")

    for fact in CONTRACT_FACTS:
        if fact not in text[:CONTRACT_CHARS]:
            failures.append(f"root llms.txt lacks {fact!r} in its first {CONTRACT_CHARS} characters")
    size = len(text.encode("utf-8"))
    if size > MAX_INDEX_BYTES:
        failures.append(f"root llms.txt is {size} bytes, over {MAX_INDEX_BYTES}")

    for fact in DRIVE_FACTS:
        if fact not in drive_text:
            failures.append(f"llms-drive.txt is missing {fact!r}")
    for banned in ROOT_FORBIDDEN + DRIVE_FORBIDDEN:
        if banned in drive_text:
            failures.append(f"llms-drive.txt advertises {banned}")
    if "\u2014" in drive_text or "\u2013" in drive_text:
        failures.append("llms-drive.txt has an em or en dash")
    full_text = FULL.read_text()
    for banned in DRIVE_FORBIDDEN:
        if banned in full_text:
            failures.append(f"llms-full.txt advertises {banned}")

    all_urls: list[str] = []
    seen_urls: set[str] = set()
    for candidate in urls_in(text) + urls_in(drive_text):
        if candidate not in seen_urls:
            seen_urls.add(candidate)
            all_urls.append(candidate)

    for url in all_urls:
        code, content_type, body = curl(url)
        repo = repo_of(url)
        leaf = repo is not None
        # Anonymous GET of the S3 API root is refused. 403 means the host answered.
        if code == 403 and host_of(url) == "s3.hippius.com":
            print(f"ok 403 {url}")
            continue
        # Account API routes exist and require a token. 401 means the host answered.
        if code == 401 and host_of(url) == "api.hippius.com":
            print(f"ok 401 {url}")
            continue
        # LinkedIn rate-limits datacenter clients. 403, 429 and 999 mean the
        # company page refused the runner (its bot wall). A missing page still fails.
        if code in (403, 429, 999) and host_of(url) == "www.linkedin.com":
            print(f"ok {code} {url}")
            continue
        if code != 200:
            message = f"{code} {url}"
            if leaf and mode == "lenient":
                warnings.append(message + " (leaf not merged yet)")
            elif mode == "lenient" and page_in_checkout(url):
                warnings.append(message + " (page added here, not deployed yet)")
            else:
                failures.append(message)
            continue
        if leaf and "text/html" in content_type:
            failures.append(f"leaf is HTML, not markdown: {url}")
            continue
        if repo in LEAF_FACTS:
            need, forbid = LEAF_FACTS[repo]
            missing = [item for item in need if item not in body]
            present = [item for item in forbid if item in body]
            if missing or present:
                detail = f"{repo}: missing {missing} forbidden {present}"
                if mode == "lenient":
                    warnings.append(detail + " (leaf PR not updated yet)")
                else:
                    failures.append(detail)
        print(f"ok {code} {url}")

    for warning in warnings:
        print(f"WARNING {warning}")
    if failures:
        for failure in failures:
            print(f"FAIL {failure}")
        raise SystemExit(1)
    print(f"llms check passed ({mode}), {len(warnings)} warning(s)")


if __name__ == "__main__":
    main()
