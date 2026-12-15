---
title: Command Line Tools and SDKs
sidebar_label: CLI and SDKs
description: Which command line tool or SDK to use for Hippius Drive, Object Storage and miner operations, and which old Hippius CLI and SDK packages no longer store files.
---

# Command Line Tools and SDKs

Hippius has a different tool for each product. This page tells you which one to install, and which older packages to avoid.

## For Drive

Use the `hippius-drive` Python SDK and its command line tool of the same name, from [github.com/thenervelab/hippius-drive-sdk](https://github.com/thenervelab/hippius-drive-sdk). They upload, download, list, move and share files in the same end-to-end encrypted Drive you use in the console and the apps, and they work well for scripts and AI agents.

```bash
pip install "hippius-drive[login] @ git+https://github.com/thenervelab/hippius-drive-sdk"
hippius-drive --version
```

They are not on PyPI yet, so install them from GitHub as shown. [AI Agents and Scripts](/use/drive/agents) walks through signing in, your first commands and keeping your keys safe.

## For Object Storage

Use any S3-compatible client, such as the AWS CLI, rclone, boto3 or the AWS SDK for JavaScript. See the [Object Storage Quickstart](/use/quickstart) for setup instructions.

Object Storage and Drive are separate: files in one never appear in the other.

## For your account, billing and compute

Use `hipc`, the Hippius command line (`0.29+`), from [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli). It does what the [console](https://console.hippius.com) does: accounts and teams, headless wallet auth (`hipc auth wallet`), billing, `x402` USDC top-ups, Free Starter Allowance status, and Hippius Pro (`hipc billing`), S3 buckets, keys, and daily usage (`hipc s3`), the Hub registry (`hipc hub`), VMs (including zero-install `hipc compute vms ssh <vm_id>` and [Sealed VMs](/use/compute/sealed-customer-keys)), App Engine, [Confidential Sandboxes](/use/compute/sandboxes) (`hipc sandbox`, `10 h/month` `nano` free after `$1`, then from `$0.020/hr`, including zero-knowledge promotion via `hipc sandbox convert-to-vm`), Authoritative DNS (`hipc dns`), managed Kubernetes and PostgreSQL, GitHub Actions runners, CDN, support, and the built-in [Hippius MCP Server](/cli/mcp) (`hipc mcp`). Apart from direct sandbox files (`hipc sandbox cp`, up to `512 MiB` chunked; `hipc sandbox convert-to-vm` archive migration), encrypted VM backup exports (`hipc compute backups export`), and support attachments, it does not upload or download storage files: use an S3 client or `hippius-drive` for that.

```bash
# PyPI native binary wheel (macOS arm64/x86_64 and static musl Linux x86_64/aarch64)
pip install --upgrade hippius
# (or isolated: uv tool install hippius / pipx install hippius)

# Or release installer — Linux / macOS / CI / minimal containers (no root or cosign required;
# verifies Sigstore cosign when installed, or HTTPS SHA256SUMS automatically without cosign;
# set HIPC_INSTALL_REQUIRE_COSIGN=1 to require Sigstore)
curl -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh

# Or via Homebrew (macOS and Linux)
brew install thenervelab/tap/hipc

hipc version
hipc auth login
```

:::warning Install `hippius` on PyPI, never `pip install hipc`
On PyPI, `hipc` (`0.29+`) is published under the official **`hippius`** package (`pip install --upgrade hippius`, `uv tool install hippius`, or `pipx install hippius`), superseding the retired `0.2.x` IPFS Python SDK (`hippius==0.2.77`). Do **not** run `pip install hipc` (`hipc` on PyPI is an unrelated third-party HPC package).
:::

### Connect Coding Agents via MCP (`hipc mcp`)

`hipc` (`0.29+`) includes the official [Hippius MCP Server](/cli/mcp) (`stdio` JSON-RPC 2.0, plus the zero-dependency Node.js 20+ launcher `@hippius/mcp`) for Claude Code, Cursor, Claude Desktop, Windsurf, and OpenAI Codex CLI:

```bash
# One-line setup in Claude Code (via uvx — zero pre-install)
claude mcp add hippius -- uvx --from hippius hipc mcp

# Or via Node.js 20+ (@hippius/mcp) or a local hipc installation
claude mcp add hippius -- npx -y github:thenervelab/hippius-mcp#v0.28.0
claude mcp add hippius -- hipc mcp
```

See [Hippius MCP Server (`hipc mcp`)](/cli/mcp) for Cursor / Claude Desktop / Windsurf `mcp.json` and Codex `~/.codex/config.toml` snippets, curated tools, universal `hippius_cli_search` + `hippius_cli_run` discovery across all ~200 `hipc` commands, `--read-only` mode, and `0600` `secret_file` isolation.

For programmatic [Confidential Sandboxes](/use/compute/sandboxes/sdk) workflows in Python or TypeScript, install the official typed SDKs directly from [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli) alongside `hipc` (they are not published on PyPI or npm yet):

```bash
# Python SDK (hippius_sandbox, Python 3.10+)
pip install "git+https://github.com/thenervelab/hippius-cli.git#subdirectory=sdk/python"

# TypeScript / Node.js SDK (@hippius/sandbox, Node.js 22.6+)
git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && npm install ./hippius-cli/sdk/typescript
# (or with pnpm: pnpm add ./hippius-cli/sdk/typescript)
```

`hipc auth login` signs in via browser device code (or `--paste` / `--token-file` for an API token from console [Settings](https://console.hippius.com/dashboard/settings)).

## For Miner Operations

If you're registering or managing miner nodes, see the [Miner Setup guide](/earn/arion/running-blockchain-node).

## Older CLI and SDK packages

:::warning Deprecated
The old IPFS-based Hippius CLI and SDKs no longer store or fetch files, because Hippius storage now runs on Arion. That includes the old `hipc` (versions 0.0.x and 0.1.x, with commands such as `hipc storage pin`), `hippius-sdk`, `hippius-sdk-ts` and `hippius-rust-sdk`, and the file commands of the `hippius` Python package on PyPI.
:::

The current `hipc` (0.17 and later) is not deprecated. If `hipc --help` lists `storage` or `miner`, you have the old one: remove it and install the current one as shown above.

On PyPI, `hippius` (`0.29.0` and later) installs the `hipc` CLI binary; use `hippius-drive` for Drive or an S3 client for Object Storage bytes. Legacy storage-miner chain registration that requires the old `0.2.x` Python CLI must pin `pip install "hippius==0.2.77"`: see [Registering in the Hippius Blockchain](/earn/register-in-blockchain).
