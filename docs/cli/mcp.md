---
title: Hippius MCP Server (hipc mcp)
sidebar_label: MCP Server
slug: /cli/mcp
displayed_sidebar: docsSidebar
description: Connect Claude Code, Cursor, Claude Desktop, Windsurf, OpenAI Codex CLI, and any Model Context Protocol client to the Hippius cloud via hipc mcp (0.29+) or @hippius/mcp.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Unordered from '@site/src/components/Unordered';

# Hippius MCP Server (`hipc mcp`)

The official **Hippius Model Context Protocol (MCP) Server** gives coding agents and IDE assistants native, safety-gated access to the entire Hippius cloud — including [Confidential Sandboxes](/use/compute/sandboxes), [Confidential VMs](/use/virtual-machines) and [Sealed VMs](/use/compute/sealed-customer-keys), [Object Storage](/use/quickstart), [Hippius Hub](/registry), [Authoritative DNS](/use/dns), [CDN & WAF](/use/cdn), Managed Kubernetes, Managed PostgreSQL, and Billing.

It ships natively inside **`hipc` (`0.29+`)** as a `stdio` JSON-RPC 2.0 MCP server (`hipc mcp`, including `--read-only` mode) and is also wrapped by the zero-dependency Node.js 20+ launcher **`@hippius/mcp`** (`thenervelab/hippius-mcp`, mirrored in `sdk/mcp` of [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli)).

:::warning Install `hippius` on PyPI, never `pip install hipc`
On PyPI, native `hipc` binary wheels for macOS (`arm64`, `x86_64`) and static `musl` Linux (`x86_64`, `aarch64`) are published under the official **`hippius`** package (`pip install --upgrade hippius`, `uv tool install hippius`, or `pipx install hippius`), superseding the retired `0.2.x` IPFS Python SDK (`hippius==0.2.77`). Do **not** run `pip install hipc` — `hipc` on PyPI is an unrelated third-party HPC package.
:::

---

## One-Line Setup in Coding Agents

Pick your agent or editor below. Using `uvx --from hippius hipc mcp` or `npx -y github:thenervelab/hippius-mcp#v0.28.0` requires zero manual CLI installation beforehand.

<Tabs groupId="mcp-client">
<TabItem value="claude-code" label="Claude Code" default>

```bash
# Recommended: zero-install via uvx (fetches the native PyPI `hippius` binary wheel)
claude mcp add hippius -- uvx --from hippius hipc mcp

# Alternative: zero-dependency Node.js 20+ launcher (@hippius/mcp)
claude mcp add hippius -- npx -y github:thenervelab/hippius-mcp#v0.28.0

# Alternative: when `hipc` (0.29+) is already installed on PATH
claude mcp add hippius -- hipc mcp
```

To enforce read-only inspection across the session, append `--read-only`:

```bash
claude mcp add hippius -- uvx --from hippius hipc mcp --read-only
```

</TabItem>
<TabItem value="cursor-desktop-windsurf" label="Cursor / Claude Desktop / Windsurf">

Add `"hippius"` to your MCP configuration file (`.cursor/mcp.json`, Windsurf `mcp_config.json`, or Claude Desktop `claude_desktop_config.json`):

```json title="mcp.json (via uvx — zero pre-install)"
{
  "mcpServers": {
    "hippius": {
      "command": "uvx",
      "args": ["--from", "hippius", "hipc", "mcp"]
    }
  }
}
```

Or use Node.js 20+ (`npx`) or an existing `hipc` (`0.29+`) binary on `PATH`:

```json title="mcp.json (via npx @hippius/mcp or local hipc)"
{
  "mcpServers": {
    "hippius": {
      "command": "npx",
      "args": ["-y", "github:thenervelab/hippius-mcp#v0.28.0"]
    }
  }
}
```

```json title="mcp.json (pre-installed hipc)"
{
  "mcpServers": {
    "hippius": {
      "command": "hipc",
      "args": ["mcp"]
    }
  }
}
```

</TabItem>
<TabItem value="codex" label="OpenAI Codex CLI">

Add `[mcp_servers.hippius]` to `~/.codex/config.toml`:

```toml title="~/.codex/config.toml"
[mcp_servers.hippius]
command = "hipc"
args = ["mcp"]
```

Or run zero-install through `uvx` without installing `hipc` globally:

```toml title="~/.codex/config.toml (via uvx)"
[mcp_servers.hippius]
command = "uvx"
args = ["--from", "hippius", "hipc", "mcp"]
```

</TabItem>
</Tabs>

---

## Authentication

`hipc mcp` reuses your standard [`hipc` authentication](/cli/usage) and Personal Access Token (`hipc_pat_...`) scopes — raw tokens never need to be pasted into chat prompts.

### 1. Workstation Login (Recommended)

Sign in once in your terminal via RFC 8628 browser device code. Include the explicit opt-in `sandbox` scope if your agent will launch or execute inside [Confidential Sandboxes](/use/compute/sandboxes):

```bash
# Install hipc 0.29+ if not using uvx
pip install --upgrade hippius
# (or isolated: uv tool install hippius / pipx install hippius, or brew install thenervelab/tap/hipc)

# Sign in with everyday scopes + Confidential Sandboxes
hipc auth login --web --scopes billing,compute,dns,read,registry,storage,sandbox

# Verify stored credentials and granted scopes
hipc auth status
```

### 2. Scoped `HIPPIUS_TOKEN` for Headless or Per-Project Configs

For headless containers, CI agents, or project-scoped least-privilege tokens (such as `--scopes sandbox` alone for a sandbox runner or `--scopes dns` for DNS automation), pass `HIPPIUS_TOKEN` in the MCP server environment:

```json title="mcp.json with least-privilege HIPPIUS_TOKEN"
{
  "mcpServers": {
    "hippius": {
      "command": "uvx",
      "args": ["--from", "hippius", "hipc", "mcp"],
      "env": {
        "HIPPIUS_TOKEN": "hipc_pat_YOUR_SCOPED_TOKEN"
      }
    }
  }
}
```

---

## Architecture: Curated First-Class Tools + Universal CLI Discovery

Following a Cloudflare-style single-server architecture, `hipc mcp` combines **15 curated first-class domain tools** for high-frequency agent workflows with **2 universal discovery and execution tools** spanning the entire `~200`-command `hipc` surface — keeping the LLM tool context compact without sacrificing coverage.

### Curated First-Class Tools

| Category | MCP Tool(s) | Capabilities |
|---|---|---|
| **Account & Status** | `hippius_status` | Inspect active account identity, shared-account context (`X-Hippius-Account`), token scopes, and CLI/API health. |
| **Billing & Pricing** | `hippius_billing` | Check credit balance, compute runway, active subscriptions, and live public prices across Compute, Sandboxes, DNS, CDN, S3, Drive, and Hub. |
| **Object Storage (S3)** | `hippius_s3_buckets`, `hippius_s3_tokens` | Create, list, configure, and query per-bucket daily storage usage & cost allocation (`action: "usage"`, active + deleted buckets, Project-scoped) on `s3.hippius.com`; mint, rotate, and revoke master and bucket-scoped `hip_` tokens (writing secrets to `0600` local files). |
| **Hub Registry** | `hippius_hub` | Manage namespaces, model/container repositories, plans, and scoped `hip_` Hub keys for `hub.hippius.com` and `registry.hippius.com`. |
| **Confidential Sandboxes** | `hippius_sandbox_create`, `hippius_sandbox_manage`, `hippius_sandbox_exec`, `hippius_sandbox_files`, `hippius_sandbox_jobs`, `hippius_sandbox_convert_to_vm` | Launch AMD SEV-SNP sandboxes (`nano` `$0.020/hr`, `small` `$0.039/hr`, `medium` `$0.078/hr`, `large` `$0.155/hr`, ephemeral or `--persistent` `stop`/`start`), run foreground commands or detached background jobs, transfer files up to `512 MiB` over hardware-attested `:8443` RA-TLS mTLS, verify execution receipts, and promote sandboxes to full Confidential VMs (`convert-to-vm`). |
| **Confidential VMs** | `hippius_compute_vms` | Provision, inspect, start, stop, resize, and manage AMD SEV-SNP Virtual Machines and SSH access tickets. |
| **Authoritative DNS** | `hippius_dns_zones`, `hippius_dns_records` | Claim and verify zones on `*.ns.hippiusdns.com`, enable ECDSA P-256 DNSSEC, and manage `A`, `AAAA`, `CNAME`, `ALIAS`, `MX`, `TXT`, `SRV`, `CAA`, `NS`, `TLSA`, and proxied/native-target records. |
| **CDN & WAF** | `hippius_cdn` | Manage CDN zones, custom domains, cache purges, spend caps, custom WAF rules/rate limits, and 1-click Managed Agentic Offensive Frameworks (AOF) Shield (`action: "waf_update"` with `aof_shield`: `off\|log\|block` and `aof_enum_rate_limit` against `ARTEX`, `Cairn`, `CyberStrike`, `CyberStrike AI`, `HexStrike`, `PentAGI`, `RedAmon`, `RedCell`, `ScopeWeaver`, `Strix`, and `Xalgorix`). |

### Universal Discovery & Execution (`hippius_cli_search` + `hippius_cli_run`)

For specialized products and administrative workflows not covered by the curated tools above, agents use two structured meta-tools over all ~200 `hipc` commands:

- **`hippius_cli_search`** — searches command paths, descriptions, flags, and JSON schemas across every `hipc` service without executing anything.
- **`hippius_cli_run`** — executes any validated `hipc` command in structured JSON mode (`--output json --no-input`) with full safety gating, covering:
  - **Managed Kubernetes** (`compute kubernetes` — clusters, worker pools, kubeconfigs, etcd/Velero backups)
  - **Managed PostgreSQL** (`compute databases` — single-node and 3-node HA instances, backups, restores)
  - **App Engine RA-TLS** (`compute app-engine` — compose validation, remote hardware measurement `verify`, `logs`, and zero-knowledge `push-secrets`)
  - **Sealed Self-Custody VMs** (`compute seal` — vault status, local 6-gate SEV-SNP unlock, encrypted backup export)
  - **GitHub Actions Confidential Runners** (`compute runners` — NVMe and SSD runner pools and usage)
  - **Isolated Private Networks** (`network` — peers, one-off setup keys, ACLs)
  - **Programmatic Top-Ups** (`billing` — `x402` USDC on Base and Bittensor SN75 Gamma hotkey linking)
  - **RBAC Projects, Shared Accounts & Support** (`projects`, `team`, `support` tickets)

---

## Built-In Safety Guarantees

Autonomous coding agents can make mistakes or hallucinate tool arguments. `hipc mcp` enforces three defense-in-depth guardrails at the protocol boundary:

### 1. Explicit `"confirm": true` & `"dry_run": true` on Mutating/Billable Calls

Every tool call that creates billed resources, modifies production routing, rotates credentials, or deletes data requires `"confirm": true` in its tool arguments (or `"dry_run": true` to preview the exact API request and validation result without spending credits or mutating state). Calls omitting `"confirm": true` fail closed with a structured preview prompt so the agent or user can verify intent first.

### 2. Server-Level `--read-only` Mode

Start the server with `hipc mcp --read-only` (supported identically via `uvx --from hippius hipc mcp --read-only` and `npx -y github:thenervelab/hippius-mcp#v0.28.0 --read-only`) to disable **all** mutating and billable tools at startup. In `--read-only` mode, even if an agent passes `"confirm": true` or calls `hippius_cli_run` on a write subcommand, the server rejects the request locally before any network call is made.

### 3. Zero Raw One-Time Secrets in LLM Context (`secret_file`)

Raw one-time secret flags (`--reveal`) are blocked inside `hipc mcp` so newly minted S3 secret keys, Hub keys, database passwords, and PATs never enter the LLM context window, chat history, or third-party model logs. Instead, token and credential creation tools write secrets directly to a mode-`0600` local file path specified via `secret_file` and return only non-secret metadata (token ID, prefix, scopes, and file path) to the model.

---

## Related Guides

<Unordered>
  <li><a href="/cli/usage">Command Line Tools and SDKs</a>: installing <code>hipc</code> (<code>0.29+</code>) via PyPI (<code>pip install --upgrade hippius</code>), <code>install.sh</code>, or Homebrew.</li>
  <li><a href="/use/compute/sandboxes">Confidential Sandboxes</a>: launch dedicated AMD SEV-SNP sandboxes from <code>$0.020/hr</code> (<code>nano</code>) and <code>$0.039/hr</code> (<code>small</code>), pause/resume with <code>--persistent</code>, or promote to a full Confidential VM (<code>convert-to-vm</code>).</li>
  <li><a href="/use/compute/sandboxes/sdk">Python &amp; TypeScript Sandbox SDKs</a>: programmatic <code>hippius-sandbox</code> and <code>@hippius/sandbox</code> libraries for custom agent harnesses.</li>
  <li><a href="/use/api">Hippius Management API</a>: underlying OpenAPI 3.0 control-plane specification.</li>
</Unordered>
