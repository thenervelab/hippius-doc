---
id: overview
title: Confidential Sandboxes (Beta)
sidebar_label: Overview
slug: /use/compute/sandboxes
unlisted: true
displayed_sidebar: docsSidebar
description: Launch single-use hardware-isolated AMD SEV-SNP confidential virtual machines on demand via hipc or REST, execute commands and transfer files, and pay per second starting only after hardware attestation succeeds.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Confidential Sandboxes give every untrusted script, build, or isolated task its own single-use AMD SEV-SNP confidential virtual machine. Unlike container or user-space kernel sandboxes that share a host kernel across tenants, each Hippius sandbox boots one dedicated hardware-encrypted VM (`1` CVM per sandbox, zero multi-tenant colocation) with an immutable `dm-verity` root filesystem and an ephemeral LUKS2 disk whose key exists only in SEV-SNP encrypted guest RAM and is destroyed on teardown.

:::info Private Beta
Confidential Sandboxes are currently in **Private Beta**. Launching a sandbox requires all three of the following on your account:

1. **Private beta eligibility** — staff approval or membership in the beta access group on your Hippius account (contact [Support](/use/console/support) to request access).
2. **Settled real-money payment history (`>= $1.00`)** — at least `$1.00` equivalent in settled, non-disputed, non-refunded credit purchases (card, crypto, TAO, USDC, Bitcoin, Apple/Google Pay, BTCPay, x402, or Gamma). Promotional, gift, or free credits do not unlock sandbox creation (`402 payment_history_required`), unless explicitly overridden by staff approval.
3. **Positive compute credit runway** — your balance must satisfy the [24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement) for active compute resources plus the sandbox being launched (`402 compute_runway`).
:::

:::warning v1 Control-Plane Visibility
The physical compute host and hypervisor **cannot** read guest memory or the writable ephemeral LUKS2 volume (`/workspace` and scratch directories); the public read-only base template image (`rootfs.img`) is not secret and is integrity-protected by `dm-verity`. However, in v1, `exec` commands, `stdin`/`stdout`/`stderr`, creation-time `env` variables, and `/files/` transfers traverse the Hippius API backend and Redis RPC relay over TLS 1.3. **Hippius Backend sees `exec` I/O and `/files/` payloads in transit**; never send high-value long-lived secrets through `env` or `POST /secrets/` (which rejects non-empty bodies with `400 plaintext_secrets_refused`). Read [Security and Networking](/use/compute/sandboxes/security) before handling sensitive data.
:::

## Quickstart: Launch, Execute, Copy, and Destroy

Get from sign-in to running code inside an attested SEV-SNP sandbox in five steps.

<Tabs groupId="sandbox-client">
<TabItem value="cli" label="hipc CLI" default>

```bash
# 1. Sign in and explicitly opt in to the "sandbox" PAT scope
hipc auth login --web --scopes billing,compute,read,registry,storage,sandbox

# 2. Launch a Python 3.12 confidential sandbox and wait until SEV-SNP attestation completes
hipc sandbox create --template python-3.12 --flavor small --ttl 900 --yes

# 3. Run a command directly as an argv vector inside /workspace (replace with your sandbox_id)
hipc sandbox exec sbx_0123456789abcdef01234567 -- python3 -c "import platform; print(platform.node())"

# 4. Upload a local file and inspect the output
printf 'print(6 * 7)\n' > job.py
hipc sandbox cp job.py sbx_0123456789abcdef01234567:/workspace/job.py
hipc sandbox exec sbx_0123456789abcdef01234567 -- python3 /workspace/job.py

# 5. Destroy the sandbox immediately to stop per-second billing and crypto-erase its disk
hipc sandbox kill sbx_0123456789abcdef01234567 --yes
```

</TabItem>
<TabItem value="curl" label="REST API (curl)">

```bash
export API="https://api.hippius.com/api/compute/sandboxes"
export HIPPIUS_PAT="hipc_pat_YOUR_SCOPED_TOKEN"

# 1. Launch and wait up to 30s on the initial request for hardware attestation
curl -sS -X POST "$API/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "template": "python-3.12",
    "size": "small",
    "ttl_seconds": 900,
    "wait": true,
    "wait_timeout_s": 30
  }'

# 2. Execute a command once status is "ready"
curl -sS -X POST "$API/sbx_0123456789abcdef01234567/exec/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d '{"cmd": ["python3", "-c", "print(6 * 7)"], "cwd": "/workspace"}'

# 3. Destroy the sandbox immediately
curl -sS -X DELETE "$API/sbx_0123456789abcdef01234567/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"
```

</TabItem>
</Tabs>

:::tip Opt-in PAT scope required
`hipc auth login --web` does **not** request `sandbox` by default, and tokens with `compute` or `read` scopes are refused on `/api/compute/sandboxes/`. Always include `sandbox` (or `sandbox:read` for read-only status checks) in `--scopes`. See [Authentication and Opt-In PAT Scopes](/use/compute/sandboxes/cli-and-api#authentication-and-opt-in-pat-scopes).
:::

## Templates and Sizes

Every sandbox boots on NVMe storage from one of three measured guest templates and one of three hardware sizes.

### Templates

| Template | Default | Pre-installed Runtime & Tooling |
|---|---|---|
| `ubuntu-24.04` | Yes | Ubuntu 24.04 LTS (`x86_64`) minimal base userspace, standard POSIX utilities, `bash`, `curl`, `ca-certificates`, writable `/workspace`. |
| `python-3.12` | No | Ubuntu 24.04 LTS + Python 3.12 and `uv` pre-installed for fast dependency resolution inside `/workspace`. |
| `node-22` | No | Ubuntu 24.04 LTS + Node.js 22 LTS runtime and package tooling. |

All templates boot a read-only `dm-verity` verified squashfs root filesystem paired with an ephemeral writable LUKS2 volume mounted for `/workspace` and scratch directories. Commands execute as an unprivileged guest user (`uid 1000`) with `NoNewPrivileges` enabled and no `sudo` access.

### Sizes

| Size (`flavor`) | vCPUs | Memory | Ephemeral Disk | Outbound Egress Cap |
|---|---|---|---|---|
| `small` *(default)* | 1 vCPU | 4 GiB | 6 GiB NVMe | 50 Mbit/s |
| `medium` | 2 vCPUs | 8 GiB | 8 GiB NVMe | 100 Mbit/s |
| `large` | 4 vCPUs | 16 GiB | 8 GiB NVMe | 250 Mbit/s |

You can optionally pin placement to a two-letter ISO 3166-1 country code (such as `DE` or `FR`) via `--region` / `"region"`, or omit it to let the scheduler pick any available verified host.

## Lifecycle States and Boot Phases

A sandbox moves monotonically through seven lifecycle states (`status`):

| Status | Meaning | Billed? |
|---|---|---|
| `pending` | Admission checks passed; placement and VM provisioning queued. | No |
| `booting` | Dedicated SEV-SNP VM is launching on a verified compute host. | No |
| `attesting` | Guest daemon connected; control plane is verifying the AMD SEV-SNP hardware report, VCEK certificate chain, TCB floors, and launch measurement. | No |
| `ready` | Hardware attestation verified and in-RAM Ed25519 agent identity pinned. Ready for `exec` and `files` operations. | **Yes** (from `ready_at`) |
| `stopping` | Teardown requested; VM termination and disk key destruction in progress. | No (stopped at `teardown_requested_at`) |
| `stopped` | VM destroyed and ephemeral LUKS2 key erased (via `kill` / `DELETE` or TTL expiration). Terminal state. | Finalized |
| `failed` | Boot timeout, host placement refusal, failed SEV-SNP attestation, or lost agent heartbeat. Terminal state. | `0` if `ready_at` was never reached |

Every `GET /api/compute/sandboxes/<id>/` (`hipc sandbox get <id>`) response includes timestamped `phases` and `phase_durations` so you can inspect placement, image/verity staging, SEV-SNP launch, attestation, and agent readiness latency per sandbox.

## Limits, Rate Limits, and Anti-Abuse Protections

Account-level limits protect your balance from runaway loops and enforce platform abuse controls.

### Concurrency, Lifetime (TTL), and Daily Caps

| Limit | Default | Range / Ceiling | Behavior When Reached |
|---|---|---|---|
| **Concurrent active sandboxes** | `3` per account | `0..50` (configurable per account via [Support](/use/console/support)) | Refused with `429 concurrency_limit`. Setting `0` disables sandboxes on the account (`403 sandboxes_disabled_for_account`) and schedules teardown of active sandboxes. Active sandboxes also count against your account [compute quotas](/use/compute/billing#quotas). |
| **Sandbox TTL (`ttl_seconds`)** | `900s` (15 min) | Min `60s`, max `86,400s` (24 hours) | Hard lifetime ceiling is anchored strictly to `created_at`: `extend` calls cannot push `expires_at` past `created_at + 86,400s` (or your account's configured `max_ttl_seconds`; `400 ttl_ceiling_exceeded`). TTL expiration teardown is enforced by a 1-minute periodic reconciler alongside heartbeat and incoming API request checks (while billing always caps at `expires_at`). |
| **Daily sandbox spend limit** | `25` credits/day | Configurable via [Support](/use/console/support) | Refused on create or extend with `402 daily_spend_limit_reached` when UTC-day sandbox spend plus committed TTL cost exceeds the cap. Project spend budgets also apply (`402 project_budget_exceeded`). |
| **Daily sandbox creations** | `50` / UTC day | `250` / UTC day for staff-approved accounts | Refused with `429 daily_creation_limit_reached`. |
| **15-minute rapid-churn circuit breaker** | `10` teardowns `< 30s` | Sliding `900s` (15-minute) window | Refused with `429 sandbox_churn_blocked` when `>= 10` sandboxes terminate within `30` seconds of creation in a 15-minute window (failed boots do not count toward churn). Wait for the window to clear before launching new sandboxes. |

### API Rate Limits and In-Flight RPC Bounds

Rate limits apply per account across 60-second windows:

| Bucket | Operations Covered | Limit |
|---|---|---|
| **Create** | `POST /api/compute/sandboxes/` | `30 / min` |
| **Read** | `GET /api/compute/sandboxes/`, `GET .../<id>/`, `GET .../<id>/exec/<exec_id>/` | `120 / min` |
| **Lifecycle** | `DELETE .../<id>/`, `POST .../<id>/extend/`, `POST .../<id>/secrets/` | `60 / min` |
| **RPC** | `POST .../<id>/exec/`, `GET .../<id>/files/`, `PUT .../<id>/files/`, `GET .../<id>/files/list/` | `180 / min` |
| **Concurrent in-flight RPCs** | Active synchronous or asynchronous `exec` and `files` operations | Max `16` per account (`429 too_many_concurrent_account_rpcs`), max `8` per sandbox (`429 too_many_concurrent_rpcs`) |

## Per-Second Billing

Sandboxes are metered per second from your Hippius compute balance using the same hourly ledger pipeline as [Virtual Machines and Runners](/use/compute/billing):

<Unordered>
  <li><strong>Billed strictly from <code>ready_at</code>.</strong> Billing never starts at <code>created_at</code> or during VM boot. The clock starts only at <code>ready_at</code>, after the AMD SEV-SNP hardware attestation report passes cryptographic verification.</li>
  <li><strong>Failed boots and failed attestations cost <code>0</code>.</strong> Any sandbox that fails placement, times out during boot, fails SEV-SNP attestation, or is destroyed before reaching <code>ready</code> records <code>billed_seconds: 0</code> and <code>0</code> cost.</li>
  <li><strong>60-second minimum once ready.</strong> Once a sandbox reaches <code>ready</code>, usage is billed per whole second up to <code>teardown_requested_at</code> (when destroyed with <code>hipc sandbox kill</code> / <code>DELETE</code>) or <code>expires_at</code> (when its TTL elapses), with a <code>60-second</code> minimum charge.</li>
  <li><strong>Live pricing from the Compute PriceBook.</strong> Each sandbox size (<code>sandbox-small</code>, <code>sandbox-medium</code>, <code>sandbox-large</code>) is priced pro-rata per second at its active NVMe flavor rate in the Compute PriceBook. Because <code>sandbox-*</code> flavors are unlisted internal flavors, they are omitted from <code>/api/compute/flavors/</code> and <a href="/use/api-prices"><code>/api/compute/public-prices/</code></a>; read active rates via the authenticated PriceBook endpoint <code>GET /api/compute/prices/</code> (or directly from each sandbox's <code>estimated_cost</code> field and <a href="https://console.hippius.com/dashboard/billing/compute#prices">Compute Usage</a> in the console) rather than hardcoding rates in client code.</li>
  <li><strong>Real-time cost visibility.</strong> Every <code>GET /api/compute/sandboxes/&lt;id&gt;/</code> and <code>hipc sandbox get &lt;id&gt;</code> response reports both <code>billed_seconds</code> and <code>estimated_cost</code> in credits. Closed hours settle automatically against your account balance.</li>
</Unordered>

## Next Steps

<Unordered>
  <li><a href="/use/compute/sandboxes/cli-and-api">CLI and REST API Reference</a>: opt-in <code>sandbox</code> / <code>sandbox:read</code> PAT scopes, every <code>hipc sandbox</code> command, and full <code>/api/compute/sandboxes/</code> endpoints including async <code>exec</code> polling and chunked file transfers.</li>
  <li><a href="/use/compute/sandboxes/security">Security and Networking</a>: AMD SEV-SNP hardware guarantees, v1 control-plane visibility boundaries, guest privilege isolation, zero inbound surface, and host-enforced outbound <code>nftables</code> egress filtering.</li>
</Unordered>
