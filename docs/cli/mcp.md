---
title: Hippius MCP Server
sidebar_label: MCP Server
slug: /cli/mcp
displayed_sidebar: docsSidebar
description: Connect Claude Code, Cursor, Claude Desktop, Windsurf, OpenAI Codex CLI, and any Model Context Protocol client to Hippius with the official MCP server. Use it when the agent has no shell; an agent with a shell uses the CLI.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Unordered from '@site/src/components/Unordered';

# Hippius MCP Server (`hippius mcp`)

The official **Hippius Model Context Protocol (MCP) Server** gives coding agents and IDE assistants native, safety-gated access to the entire Hippius cloud — including [Confidential Sandboxes](/use/compute/sandboxes), [Confidential VMs](/use/virtual-machines) and [Sealed VMs](/use/compute/sealed-customer-keys), [Object Storage](/use/quickstart), [Hippius Hub](/registry), [Authoritative DNS](/use/dns), [CDN & WAF](/use/cdn), Managed Kubernetes, Managed PostgreSQL, and Billing.

It ships inside **the Hippius CLI** (`hippius` 0.29.0 and later) as a `stdio` JSON-RPC 2.0 MCP server (`hippius mcp`, including `--read-only` mode) and is also wrapped by the zero-dependency Node.js 20+ launcher **`@hippius/mcp`** (`thenervelab/hippius-mcp`, mirrored in `sdk/mcp` of [github.com/thenervelab/hippius-cli](https://github.com/thenervelab/hippius-cli)).

## MCP or the command line? {#mcp-or-cli}

<Unordered>
  <li><strong>The agent has no shell</strong> (a chat app, or a hosted assistant that can't run commands): use this MCP server.</li>
  <li><strong>The agent can run commands</strong> (Claude Code, Codex, Cursor's agent): install the <a href="/cli">command line</a> and point the agent at <a href="/cli/agents">Hippius CLI for agents</a>. It can filter a list before it reads it and open one page of help at a time. In our test on the same tasks, the MCP server used about 70% more context.</li>
  <li><strong>You want the guard rails</strong>: the MCP server also suits an agent with a shell when you want its confirmation step, its read-only mode, or its refusal to show secrets.</li>
</Unordered>

:::info Command name
Version 0.29.0 and later name the command line `hippius`; 0.28.0 and earlier named it `hipc`. The `npx` launcher pinned to `hippius-mcp#v0.30.0` runs an installed `hippius` 0.29.0 or later, and otherwise downloads `hippius` 0.30.0.
:::

---

## One-Line Setup in Coding Agents

Pick your agent or editor below. Using `uvx --from hippius hippius mcp` or `npx -y github:thenervelab/hippius-mcp#v0.30.0` requires zero manual CLI installation beforehand.

<Tabs groupId="mcp-client">
<TabItem value="claude-code" label="Claude Code" default>

```bash
# Recommended: zero-install via uvx (fetches the native PyPI `hippius` binary wheel)
claude mcp add hippius -- uvx --from hippius hippius mcp

# Alternative: the Node.js 20+ launcher, installed from GitHub (@hippius/mcp is not on npm)
claude mcp add hippius -- npx -y github:thenervelab/hippius-mcp#v0.30.0

# Alternative: when `hippius` is already installed on PATH
claude mcp add hippius -- hippius mcp
```

To enforce read-only inspection across the session, append `--read-only`:

```bash
claude mcp add hippius -- uvx --from hippius hippius mcp --read-only
```

</TabItem>
<TabItem value="cursor-desktop-windsurf" label="Cursor / Claude Desktop / Windsurf">

Add `"hippius"` to your MCP configuration file (`.cursor/mcp.json`, Windsurf `mcp_config.json`, or Claude Desktop `claude_desktop_config.json`):

```json title="mcp.json (via uvx — zero pre-install)"
{
  "mcpServers": {
    "hippius": {
      "command": "uvx",
      "args": ["--from", "hippius", "hippius", "mcp"]
    }
  }
}
```

Or use Node.js 20+ (`npx`) or an installed `hippius` on `PATH`:

```json title="mcp.json (via the hippius-mcp launcher or local hippius)"
{
  "mcpServers": {
    "hippius": {
      "command": "npx",
      "args": ["-y", "github:thenervelab/hippius-mcp#v0.30.0"]
    }
  }
}
```

```json title="mcp.json (pre-installed hippius)"
{
  "mcpServers": {
    "hippius": {
      "command": "hippius",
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
command = "hippius"
args = ["mcp"]
```

Or run zero-install through `uvx` without installing `hippius` globally:

```toml title="~/.codex/config.toml (via uvx)"
[mcp_servers.hippius]
command = "uvx"
args = ["--from", "hippius", "hippius", "mcp"]
```

</TabItem>
</Tabs>

---

## Authentication

`hippius mcp` reuses your standard [`hippius` authentication](/cli/usage) and Personal Access Token (`hipc_pat_...`) scopes — raw tokens never need to be pasted into chat prompts.

### 1. Workstation Login (Recommended)

Sign in once in your terminal via RFC 8628 browser device code. The default scopes leave out `account` and `sandbox`. Add `account` so the agent can read the account, its team and its projects, and `sandbox` if it will use [Confidential Sandboxes](/use/compute/sandboxes):

```bash
# Install the command line (other ways: https://docs.hippius.com/cli)
pip install --upgrade hippius

# Sign in with every scope the tools use; leave out the ones your agent does not need
hippius auth login --scopes billing,compute,dns,read,registry,storage,sandbox,account

# Verify stored credentials and granted scopes
hippius auth status
```

### 2. Scoped `HIPPIUS_TOKEN` for Headless or Per-Project Configs

For headless containers, CI agents, or project-scoped least-privilege tokens (such as `--scopes sandbox` alone for a sandbox runner or `--scopes dns` for DNS automation), pass `HIPPIUS_TOKEN` in the MCP server environment:

```json title="mcp.json with least-privilege HIPPIUS_TOKEN"
{
  "mcpServers": {
    "hippius": {
      "command": "uvx",
      "args": ["--from", "hippius", "hippius", "mcp"],
      "env": {
        "HIPPIUS_TOKEN": "hipc_pat_YOUR_SCOPED_TOKEN"
      }
    }
  }
}
```

---

## Architecture: Curated First-Class Tools + Universal CLI Discovery

Following a Cloudflare-style single-server architecture, `hippius mcp` combines a set of curated tools for common work with two tools, `hippius_cli_search` and `hippius_cli_run`, that reach every other `hippius` command. The tool list stays short, and nothing is out of reach.

### Curated First-Class Tools

| Category | MCP Tool(s) | Capabilities |
|---|---|---|
| **Account & Status** | `hippius_status` | Inspect active account identity, shared-account context (`X-Hippius-Account`), token scopes, and CLI/API health. |
| **Billing & Pricing** | `hippius_billing` | Check credit balance, compute runway, active subscriptions, and live public prices across Compute, Sandboxes, DNS, CDN, S3, Drive, and Hub. |
| **Object Storage (S3)** | `hippius_s3_buckets`, `hippius_s3_tokens` | Create, list, inspect and delete buckets on `s3.hippius.com`, list their objects, and read per-bucket daily storage usage and cost (`action: "usage"`, active and deleted buckets, project-scoped); mint, rotate, and revoke master and bucket-scoped `hip_` tokens (writing secrets to `0600` local files). |
| **Hub Registry** | `hippius_hub` | Read plans and the subscription, read or create the namespace, and manage scoped Hub keys for `hub.hippius.com` and `registry.hippius.com`. |
| **Confidential Sandboxes** | `hippius_sandbox_create`, `hippius_sandbox_manage`, `hippius_sandbox_exec`, `hippius_sandbox_files`, `hippius_sandbox_jobs`, `hippius_sandbox_convert_to_vm` | Launch AMD SEV-SNP sandboxes (`nano` `$0.020/hr`, `small` `$0.039/hr`, `medium` `$0.078/hr`, `large` `$0.155/hr`, ephemeral or `--persistent` `stop`/`start`), run foreground commands or detached background jobs, transfer files up to `512 MiB` over hardware-attested `:8443` RA-TLS mTLS, verify execution receipts, and promote sandboxes to full Confidential VMs (`convert-to-vm`). |
| **Confidential VMs** | `hippius_compute_vms` | List sizes and images, and launch (`--sealed` included), inspect, start, stop, reboot and delete AMD SEV-SNP Virtual Machines. |
| **Authoritative DNS** | `hippius_dns_zones`, `hippius_dns_records` | Claim, verify and delete zones on `*.ns.hippiusdns.com`, and manage `A`, `AAAA`, `CNAME`, `ALIAS`, `MX`, `TXT`, `SRV`, `CAA`, `NS`, `TLSA`, and proxied/native-target records. |
| **CDN & WAF** | `hippius_cdn` | List and create CDN zones and custom domains, read traffic stats, and read or update the WAF, including 1-click Managed Agentic Offensive Frameworks (AOF) Shield (`action: "waf_update"` with `aof_shield`: `off\|log\|block` and `aof_enum_rate_limit` against `ARTEX`, `Cairn`, `CyberStrike`, `CyberStrike AI`, `HexStrike`, `PentAGI`, `RedAmon`, `RedCell`, `ScopeWeaver`, `Strix`, and `Xalgorix`). Purges, cache rules and spend caps go through `hippius_cli_run`. |

### Universal Discovery & Execution (`hippius_cli_search` + `hippius_cli_run`)

For specialized products and administrative workflows not covered by the curated tools above, agents use two tools over every `hippius` command:

- **`hippius_cli_search`** — searches command paths, descriptions, flags, and JSON schemas across every `hippius` service without executing anything.
- **`hippius_cli_run`** — executes any validated `hippius` command in structured JSON mode (`--output json --no-input`) with full safety gating, covering:
  - **Managed Kubernetes** (`compute kubernetes` — clusters, worker pools, kubeconfigs, etcd/Velero backups)
  - **Managed PostgreSQL** (`compute databases` — single-node and 3-node HA instances, backups, restores)
  - **App Engine RA-TLS** (`compute app-engine` — compose validation, remote hardware measurement `verify`, `logs`, and zero-knowledge `push-secrets`)
  - **Sealed Self-Custody VMs** (`compute seal` — vault status, local 6-gate SEV-SNP unlock, encrypted backup export)
  - **GitHub Actions Confidential Runners** (`compute runners` — NVMe and SSD runner pools and usage)
  - **Isolated Private Networks** (`network` — peers, one-off setup keys, ACLs)
  - **Top-Ups** (`billing` — card and Bitcoin checkout links, hAlpha, and Bittensor SN75 Gamma hotkey linking)
  - **RBAC Projects, Shared Accounts & Support** (`account projects`, `account members`, `support tickets`)

---

## Built-In Safety Guarantees

Autonomous coding agents can make mistakes or hallucinate tool arguments. `hippius mcp` enforces three defense-in-depth guardrails at the protocol boundary:

### 1. Explicit `"confirm": true` & `"dry_run": true` on Mutating/Billable Calls

Every tool call that creates billed resources, modifies production routing, rotates credentials, or deletes data requires `"confirm": true` in its tool arguments (or `"dry_run": true` to preview the exact API request and validation result without spending credits or mutating state). Calls omitting `"confirm": true` fail closed with a structured preview prompt so the agent or user can verify intent first.

### 2. Server-Level `--read-only` Mode

Start the server with `hippius mcp --read-only` (supported identically via `uvx --from hippius hippius mcp --read-only` and `npx -y github:thenervelab/hippius-mcp#v0.30.0 --read-only`) to disable **all** mutating and billable tools at startup. In `--read-only` mode, even if an agent passes `"confirm": true` or calls `hippius_cli_run` on a write subcommand, the server rejects the request locally before any network call is made.

### 3. Zero Raw One-Time Secrets in LLM Context (`secret_file`)

Raw one-time secret flags (`--reveal`) are blocked inside `hippius mcp` so newly minted S3 secret keys, Hub keys, database passwords, and PATs never enter the LLM context window, chat history, or third-party model logs. Instead, token and credential creation tools write secrets directly to a mode-`0600` local file path specified via `secret_file` and return only non-secret metadata (token ID, prefix, scopes, and file path) to the model.

---

## Related Guides

<Unordered>
  <li><a href="/cli/usage">Command Line Tools and SDKs</a>: installing <code>hippius</code> via PyPI (<code>pip install --upgrade hippius</code>), <code>install.sh</code>, or Homebrew.</li>
  <li><a href="/use/compute/sandboxes">Confidential Sandboxes</a>: launch dedicated AMD SEV-SNP sandboxes from <code>$0.020/hr</code> (<code>nano</code>) and <code>$0.039/hr</code> (<code>small</code>), pause/resume with <code>--persistent</code>, or promote to a full Confidential VM (<code>convert-to-vm</code>).</li>
  <li><a href="/use/compute/sandboxes/sdk">Python &amp; TypeScript Sandbox SDKs</a>: programmatic <code>hippius-sandbox</code> and <code>@hippius/sandbox</code> libraries for custom agent harnesses.</li>
  <li><a href="/use/api">Hippius Management API</a>: underlying OpenAPI 3.0 control-plane specification.</li>
</Unordered>
