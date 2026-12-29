---
title: Command Line Tools and SDKs
sidebar_label: CLI and SDKs
description: Which command line tool or SDK to use for Hippius Drive, Object Storage and miner operations, and which old Hippius CLI and SDK packages no longer store files.
---

# Command Line Tools and SDKs

Hippius has a different tool for each product. This page tells you which one to install, and which older packages to avoid.

## For Drive

From a shell, use [`hippius`](/cli) with its Drive extension, `hippius-drive`. `hippius` itself handles the Drive plan (`hippius drive plans`, `hippius drive subscription`, billing). The extension uploads, downloads, lists, searches, moves and deletes files in the same end-to-end encrypted Drive you use in the console and the apps, encrypting each file on your machine: `hippius drive files ...` and `hippius drive key ...` run it. Install it once:

```bash
hippius drive install     # asks first; add --yes where nobody can answer
hippius drive files list
```

Until it is installed, `hippius drive files` and `hippius drive key` exit 2 with `extension_missing` and the hint to run `hippius drive install`. It downloads the signed build from the [hippius-drive-sdk releases](https://github.com/thenervelab/hippius-drive-sdk/releases) into `~/.hippius/extensions/drive/`, for Linux x86_64 and arm64 with glibc 2.35 or later and for macOS on Apple silicon. [Drive files](/cli#drive-files) covers the token, the drive keys and the options.

For Python code, the `hippius-drive` SDK from [github.com/thenervelab/hippius-drive-sdk](https://github.com/thenervelab/hippius-drive-sdk) also does shares and shared drives, which the extension doesn't yet. It is not on PyPI yet. Use Python 3.10 to 3.13: on 3.14 the `login` extra fails to build.

```bash
pip install "hippius-drive[login] @ git+https://github.com/thenervelab/hippius-drive-sdk"
```

[AI Agents and Scripts](/use/drive/agents) walks through both and keeping your keys safe.

## For Object Storage

Use any S3-compatible client, such as the AWS CLI, rclone, boto3 or the AWS SDK for JavaScript. See the [Object Storage Quickstart](/use/quickstart) for setup instructions.

Object Storage and Drive are separate: files in one never appear in the other.

## For your account, billing and compute

Use [`hippius`](/cli), the Hippius command line, from [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli). It does what the [console](https://console.hippius.com) does: accounts and teams, headless wallet auth (`hippius auth wallet`), billing, `x402` USDC top-ups, Free Starter Allowance status, and Hippius Pro (`hippius billing`), S3 buckets, keys, and daily usage (`hippius s3`), the Hub registry (`hippius hub`), VMs (including zero-install `hippius compute vms ssh <vm_id>` and [Sealed VMs](/use/compute/sealed-customer-keys)), App Engine, [Confidential Sandboxes](/use/compute/sandboxes) (`hippius sandbox`, `10 h/month` `nano` free after `$1`, then from `$0.020/hr`, including zero-knowledge promotion via `hippius sandbox convert-to-vm`), Authoritative DNS (`hippius dns`), managed Kubernetes and PostgreSQL, GitHub Actions runners, CDN, Hermes agent instances (`hippius hermes`), support, and the built-in [Hippius MCP Server](/cli/mcp) (`hippius mcp`). Apart from direct sandbox files (`hippius sandbox cp`, up to `512 MiB` chunked; `hippius sandbox convert-to-vm` archive migration), encrypted VM backup exports (`hippius compute backups export`), and support attachments, it does not upload or download storage files itself: use an S3 client for objects, and its Drive extension (`hippius drive install`, then `hippius drive files`) for Drive.

```bash
# PyPI native binary wheel (macOS arm64/x86_64 and static musl Linux x86_64/aarch64)
pip install --upgrade hippius
# (or isolated: uv tool install hippius / pipx install hippius)
# On Debian and Ubuntu 23.04+, pip outside a venv stops with
# externally-managed-environment: use uv, pipx or the installer there

# Or the release installer, into ~/.local/bin (no root; checks the SHA-256 hash, and the Sigstore
# signature when cosign is installed; HIPPIUS_INSTALL_REQUIRE_COSIGN=1 requires the signature)
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh

# Or via Homebrew (macOS and Linux)
brew trust thenervelab/tap
brew install thenervelab/tap/hippius

hippius version
hippius auth login
```

:::warning Install `hippius` on PyPI, never `pip install hipc`
On PyPI, the command line is the official **`hippius`** package (`pip install --upgrade hippius`, `uv tool install hippius`, or `pipx install hippius`). `hippius` 0.2.x was the IPFS-era Python SDK (`hippius==0.2.77`), and the upgrade replaces it. Do **not** run `pip install hipc` (`hipc` on PyPI is an unrelated third-party HPC package).
:::

### Connect an agent that has no shell (`hippius mcp`)

An agent that can run commands uses the command line itself: see [Hippius CLI for agents](/cli/agents). For one that can't, the CLI includes the official [Hippius MCP Server](/cli/mcp) (`stdio` JSON-RPC 2.0, plus the zero-dependency Node.js 20+ launcher `@hippius/mcp`) for Claude Code, Cursor, Claude Desktop, Windsurf, and OpenAI Codex CLI:

```bash
# One-line setup in Claude Code (via uvx — zero pre-install)
claude mcp add hippius -- uvx --from hippius hippius mcp

# Or via Node.js 20+ (the hippius-mcp launcher, installed from GitHub) or a local hippius installation
claude mcp add hippius -- npx -y github:thenervelab/hippius-mcp#v0.30.0
claude mcp add hippius -- hippius mcp
```

See [Hippius MCP Server (`hippius mcp`)](/cli/mcp) for Cursor / Claude Desktop / Windsurf `mcp.json` and Codex `~/.codex/config.toml` snippets, curated tools, universal `hippius_cli_search` + `hippius_cli_run` discovery across every `hippius` command, `--read-only` mode, and `0600` `secret_file` isolation.

For programmatic [Confidential Sandboxes](/use/compute/sandboxes/sdk) workflows in Python or TypeScript, install the official typed SDKs directly from [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli) alongside `hippius` (they are not published on PyPI or npm yet):

```bash
# Python SDK (hippius_sandbox, Python 3.10+)
pip install "git+https://github.com/thenervelab/hippius-cli.git#subdirectory=sdk/python"

# TypeScript / Node.js SDK (@hippius/sandbox, Node.js 22.6+)
git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && npm install ./hippius-cli/sdk/typescript
# (or with pnpm: pnpm add ./hippius-cli/sdk/typescript)
```

`hippius auth login` signs in via browser device code (or `--paste` / `--token-file` for an API token from console [Settings](https://console.hippius.com/dashboard/settings)).

## For Miner Operations

If you're registering or managing miner nodes, see the [Miner Setup guide](/earn/arion/running-blockchain-node).

## Older CLI and SDK packages

:::warning Deprecated
The old IPFS-based Hippius CLI and SDKs no longer store or fetch files, because Hippius storage now runs on Arion. That includes the old `hipc` (versions 0.0.x and 0.1.x, with commands such as `hipc storage pin`), `hippius-sdk`, `hippius-sdk-ts` and `hippius-rust-sdk`, and the file commands of the `hippius` Python package on PyPI.
:::

The current command line, `hippius` from [thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli), is not deprecated. If `hippius --help` doesn't list `compute` and `sandbox`, an old 0.2.x Python package is first on your `PATH`: upgrade it as shown above.

On PyPI, `hippius` 0.29.0 and later installs the `hippius` command (0.28.x installed it as `hipc`), and only the command line; use `hippius drive install` for Drive files or an S3 client for Object Storage bytes. Legacy storage-miner chain registration that requires the old `0.2.x` Python CLI must pin `pip install "hippius==0.2.77"` (Python 3.10 to 3.13, in its own virtual environment): see [Registering in the Hippius Blockchain](/earn/register-in-blockchain).
