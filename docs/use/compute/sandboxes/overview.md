---
id: overview
title: Confidential Sandboxes
sidebar_label: Overview
slug: /use/compute/sandboxes
displayed_sidebar: docsSidebar
description: Launch single-use hardware-isolated AMD SEV-SNP confidential virtual machines on demand via hipc 0.23+ or REST with zero VPN installation, connect over an encrypted L4 byte tunnel with end-to-end TLS 1.3 mTLS (or optional --direct isolated private network), and pay per second starting only after hardware attestation succeeds.
---

import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Confidential Sandboxes give every untrusted script, build, or isolated task its own single-use AMD SEV-SNP confidential virtual machine. Unlike container or user-space kernel sandboxes that share a host kernel across tenants, each Hippius sandbox boots one dedicated confidential VM per sandbox with no shared guest kernel, an immutable `dm-verity` root filesystem, and an ephemeral LUKS2 disk whose key exists only in SEV-SNP encrypted guest RAM and is destroyed on teardown.

:::info Account Requirements
Confidential Sandboxes are open to every Hippius account that meets both billing requirements below (inspect active sandboxes in the console at [console.hippius.com/dashboard/sandboxes](https://console.hippius.com/dashboard/sandboxes) or manage them via [`hipc sandbox`](/use/compute/sandboxes/cli-and-api)):

1. **Settled real-money payment history (`>= $1.00`)** — at least `$1.00` equivalent in settled, non-disputed, non-refunded credit purchases (card, crypto, TAO, USDC, Bitcoin, Apple/Google Pay, BTCPay, x402, or Gamma). Promotional, gift, or free credits do not unlock sandbox creation (`402 payment_history_required`), unless explicitly overridden by staff approval.
2. **Positive compute credit runway** — your balance must satisfy the [24-hour balance requirement](/use/compute/billing#the-24-hour-balance-requirement) for active compute resources plus the sandbox being launched (`402 compute_runway`).
:::

:::tip Zero-Install End-to-End Encrypted Data Plane (`hipc 0.23+`)
Confidential Sandboxes work out of the box from any macOS, Linux, or Windows terminal, unprivileged Docker container, CI runner (GitHub Actions), serverless function, or autonomous AI agent — **only `hipc` (`0.23+`) is required, with zero VPN or root daemon installation**:

- **Control plane (`api.hippius.com`)** handles **only** lifecycle, billing, quotas, attestation metadata, and single-use `30s` L4 tunnel tickets (`POST /api/compute/sandboxes/<id>/tunnel-ticket/`). There are **no** `exec`, `files`, or `env` endpoints on `api.hippius.com`.
- **Zero-install encrypted L4 byte tunnel (default)** opens an authenticated binary WebSocket byte stream (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`) and runs an **end-to-end TLS 1.3 mTLS (Ed25519)** session directly between `hipc` and the attested guest `sandbox-agent` (`:8443`), pinned to the AMD SEV-SNP hardware report. Neither Cloudflare nor Hippius relay pods (`sandbox-tunnel`, `sandbox-bridge`) terminate the inner TLS 1.3 mTLS session or hold any keys — Hippius never sees plaintext commands, outputs, `env` variables, secrets, or files.
- **Optional `--direct` mode** lets advanced users who want zero relay hop enroll a workstation in their **isolated private network** and pass `--direct` to connect directly to `https://<wt0_ip>:8443` over WireGuard.

Read [Security and Networking](/use/compute/sandboxes/security) for the full trust model and honest boundaries.
:::

## Quickstart: Launch, Execute, Copy, and Destroy

Get from install to running code inside an attested SEV-SNP sandbox over end-to-end TLS 1.3 mTLS (`:8443`) in minutes — no VPN client installation or network daemon setup required.

<Tabs groupId="sandbox-client">
<TabItem value="cli" label="hipc CLI (0.23+, Zero-Install)" default>

```bash
# 1. Install hipc 0.23+ (macOS/Linux Homebrew or standalone binary; no VPN client needed)
brew install thenervelab/tap/hipc

# 2. Sign in and explicitly opt in to the "sandbox" PAT scope
hipc auth login --web --scopes billing,compute,read,registry,storage,sandbox

# 3. Launch a Python 3.12 confidential sandbox and wait for SEV-SNP attestation
#    hipc automatically creates ~/.config/hippius/sandbox_owner.key (0600) and binds its
#    public key into the VM's measured launch parameters
hipc sandbox create --template python-3.12 --flavor small --ttl 900 --yes

# 4. Run a command over the encrypted L4 byte tunnel (end-to-end TLS 1.3 mTLS to :8443)
hipc sandbox exec sbx_0123456789abcdef01234567 -- python3 -c "import platform; print(platform.node())"

# 5. Upload a local file over end-to-end mTLS and execute it
printf 'print(6 * 7)\n' > job.py
hipc sandbox cp job.py sbx_0123456789abcdef01234567:/workspace/job.py
hipc sandbox exec sbx_0123456789abcdef01234567 -- python3 /workspace/job.py

# 6. Destroy the sandbox immediately to stop per-second billing and crypto-erase its disk
hipc sandbox delete sbx_0123456789abcdef01234567 --yes
```

</TabItem>
<TabItem value="curl" label="Control-Plane REST API (curl)">

```bash
export API="https://api.hippius.com/api/compute/sandboxes"
export HIPPIUS_PAT="hipc_pat_YOUR_SCOPED_TOKEN"
export OWNER_PK="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"  # 64-hex Ed25519 public key

# 1. Launch and wait up to 30s for hardware attestation (control plane only)
curl -sS -X POST "$API/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0" \
  -H "Content-Type: application/json" \
  -d "{
    \"template\": \"python-3.12\",
    \"size\": \"small\",
    \"ttl_seconds\": 900,
    \"owner_ed25519_pk\": \"$OWNER_PK\",
    \"wait\": true,
    \"wait_timeout_s\": 30
  }"

# 2. Fetch full attestation bundle once status is "ready"
curl -sS "$API/sbx_0123456789abcdef01234567/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"

# 3. Mint a single-use 30s L4 tunnel ticket ({ticket, ws_url, expires_in}), verify the SEV-SNP
#    report + ratls_spki_sha256 locally, and run end-to-end TLS 1.3 mTLS over ws_url to :8443
#    (hipc 0.23+ handles attestation verification, tunnel-ticket, and mTLS automatically)
curl -sS -X POST "$API/sbx_0123456789abcdef01234567/tunnel-ticket/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"

# 4. Destroy the sandbox immediately
curl -sS -X DELETE "$API/sbx_0123456789abcdef01234567/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"
```

</TabItem>
</Tabs>

:::tip Opt-in PAT scope required
`hipc auth login --web` does **not** request `sandbox` by default, and tokens with `compute` or `read` scopes are refused on `/api/compute/sandboxes/`. Always include `sandbox` (or `sandbox:read` for read-only status checks) in `--scopes`. With zero-install mode (`hipc 0.23+`), a least-privilege token carrying **only** `--scopes sandbox` is sufficient for full lifecycle and workload execution. See [Authentication and Opt-In PAT Scopes](/use/compute/sandboxes/cli-and-api#authentication-and-opt-in-pat-scopes).
:::

## How Control Plane and Data Plane Separate

1. **Owner key generation (`hipc`):** on first use, `hipc` generates a local Ed25519 key pair at `~/.config/hippius/sandbox_owner.key` (`0600`, overridable via `--owner-key-file`) and sends only the 64-hex public key (`owner_ed25519_pk`) when calling `POST /api/compute/sandboxes/`.
2. **Hardware-measured pinning:** `owner_ed25519_pk` is passed in the VM's measured kernel command line (`hippius.sandbox_owner_pk`) and covered by the AMD SEV-SNP launch measurement.
3. **Local hardware attestation verification:** `hipc` fetches the full attestation bundle (including `attest_nonce`, `snp_report_b64`, `vcek_cert_b64`, `ratls_spki_sha256`, and `measured_cmdline`) from `GET /api/compute/sandboxes/<id>/` and locally verifies the 1184-byte AMD SEV-SNP report (`ARK -> ASK -> VCEK`), 64-byte `REPORT_DATA` binding, launch measurement, and `hippius.sandbox_owner_pk` before sending any workload bytes.
4. **Zero-install L4 byte tunnel & end-to-end mTLS (or optional `--direct`):** by default (`hipc 0.23+`), `hipc` calls `POST /api/compute/sandboxes/<id>/tunnel-ticket/` for a single-use `30s` `{ticket, ws_url, expires_in}`, opens a raw binary WebSocket L4 byte tunnel (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`), and completes an **end-to-end TLS 1.3 mTLS (Ed25519)** handshake directly with the guest `sandbox-agent` (`:8443`) for `exec`, `cp`, `ls`, `rm`, and `--env` (`POST /v1/secrets`). Neither Cloudflare nor Hippius relay pods terminate the inner TLS session or hold keys. Advanced users who prefer zero relay hop can optionally enroll in their isolated private network and pass `--direct` to connect straight to `https://<wt0_ip>:8443` over WireGuard (see [Optional: Direct Private-Network Mode (`--direct`)](/use/compute/sandboxes/cli-and-api#optional-direct-private-network-mode-direct)).

## Templates and Sizes

Every sandbox boots on NVMe storage from one of three measured guest templates and one of three hardware sizes.

### Templates

| Template | Default | Runtime Environment |
|---|---|---|
| `ubuntu-24.04` | Yes | Ubuntu 24.04 LTS (`x86_64`) minimal base environment with writable `/workspace`. |
| `python-3.12` | No | Ubuntu 24.04 LTS + Python 3.12 runtime with writable `/workspace`. |
| `node-22` | No | Ubuntu 24.04 LTS + Node.js 22 LTS runtime with writable `/workspace`. |

All templates boot a read-only `dm-verity` verified squashfs root filesystem paired with an ephemeral writable LUKS2 volume mounted for `/workspace` and scratch directories.

### Sizes

| Size (`flavor`) | vCPUs | Memory | Ephemeral Disk |
|---|---|---|---|
| `small` *(default)* | 1 vCPU | 4 GiB | 6 GiB NVMe |
| `medium` | 2 vCPUs | 8 GiB | 8 GiB NVMe |
| `large` | 4 vCPUs | 16 GiB | 8 GiB NVMe |

You can optionally pin placement to a two-letter ISO 3166-1 country code (such as `DE` or `FR`) via `--region` / `"region"`, or omit it to let the scheduler pick any available verified host.

## Lifecycle States and Boot Phases

A sandbox uses eight lifecycle states (`status`), with `ready` and `suspended` able to transition back and forth if the guest agent reconnects:

| Status | Meaning | Billed? |
|---|---|---|
| `pending` | Admission checks passed; placement and VM provisioning queued. | No |
| `booting` | Dedicated SEV-SNP VM is launching on a verified compute host. | No |
| `attesting` | Guest daemon connected; control plane is verifying the AMD SEV-SNP hardware report, VCEK certificate chain, TCB floors, and launch measurement. | No |
| `ready` | Hardware attestation verified, in-RAM agent identity pinned, and `wt0_ip` (`agent_endpoint`) assigned. Ready for end-to-end TLS 1.3 mTLS connections over the encrypted L4 byte tunnel (or optional `--direct` isolated private network). | **Yes** (from `ready_at`) |
| `suspended` | Guest agent heartbeat silent for more than `45s`, detected within about a minute; non-destructive transition from `ready` (VM is kept alive and returns to `ready` on reconnect/heartbeat). `extend` returns `409 sandbox_suspended`. | **Yes** (remains billed until its end; no automatic refund or credit — contact [Support](/use/console/support) for manual credit review) |
| `stopping` | Reserved / unused in v1 (`DELETE` / `hipc sandbox delete` transitions active sandboxes directly to `stopped`). | No (stopped at `teardown_requested_at`) |
| `stopped` | VM destroyed and ephemeral LUKS2 key erased (via `hipc sandbox delete` / `DELETE` or TTL expiration). Terminal state. | Finalized |
| `failed` | Boot timeout, host placement refusal, failed SEV-SNP attestation, or a confirmed VM failure after `ready`. Terminal state. | `0` if `ready_at` was never reached; time run before the failure is billed if `ready_at` was reached |

Every `GET /api/compute/sandboxes/<id>/` (`hipc sandbox get <id>`) response includes timestamped `phases` and `phase_durations` so you can inspect placement, image/verity staging, SEV-SNP launch, attestation, and agent readiness latency per sandbox.

## Limits, Rate Limits, and Anti-Abuse Protections

Account-level limits protect your balance from runaway loops and enforce platform abuse controls.

### Concurrency, Lifetime (TTL), and Daily Caps

| Limit | Default | Range / Ceiling | Behavior When Reached |
|---|---|---|---|
| **Concurrent active sandboxes** | `3` per account | `0..50` (configurable per account via [Support](/use/console/support)) | Refused with `429 concurrency_limit`. Setting `0` disables sandboxes on the account (`403 sandboxes_disabled_for_account`) and schedules teardown of active sandboxes. Active sandboxes also count against your account [compute quotas](/use/compute/billing#quotas). |
| **Sandbox TTL (`ttl_seconds`)** | `900s` (15 min) | Min `60s`, max `86,400s` (24 hours) | Hard lifetime ceiling is anchored strictly to `created_at`: `extend` calls cannot push `expires_at` past `created_at + 86,400s` (or your account's configured `max_ttl_seconds`; `400 ttl_ceiling_exceeded`). TTL expiration teardown is enforced automatically alongside heartbeat and incoming API request checks (while billing always caps at `expires_at`). |
| **Daily sandbox spend limit** | `25` credits/day | Configurable via [Support](/use/console/support) | Refused on create or extend with `402 daily_spend_limit_reached` when UTC-day sandbox spend plus committed TTL cost exceeds the cap. Project spend budgets also apply (`402 project_budget_exceeded`). |
| **Daily sandbox creations** | `50` / UTC day | `250` / UTC day for staff-approved accounts | Refused with `429 daily_creation_limit_reached`. |
| **15-minute rapid-churn circuit breaker** | `10` teardowns `< 30s` | Sliding `900s` (15-minute) window | Refused with `429 sandbox_churn_blocked` when `>= 10` sandboxes terminate within `30` seconds of creation (or are torn down before reaching `ready`) in a 15-minute window (failed boots do not count toward churn). Wait for the window to clear before launching new sandboxes. |

### Control-Plane API Rate Limits

Rate limits apply per account on `api.hippius.com` (`sandbox:read` tokens and non-owner actors in shared accounts use a separate rate-limit pool capped at half the standard per-minute limit, with a `10 / min` floor, so they cannot drain the account owner's budget):

| Bucket | Operations Covered | Limit |
|---|---|---|
| **Create** | `POST /api/compute/sandboxes/` | `10 / min` |
| **Client setup key** | Optional `--direct` client setup-key issuance in `netbird_setup` (`POST /api/compute/sandboxes/` with `request_netbird_setup_key=true`) | `6 / hour` |
| **Read** | `GET /api/compute/sandboxes/`, `GET /api/compute/sandboxes/<id>/` | `120 / min` |
| **Lifecycle & tunnel ticket** | `DELETE /api/compute/sandboxes/<id>/`, `POST /api/compute/sandboxes/<id>/extend/`, `POST /api/compute/sandboxes/<id>/tunnel-ticket/` | `60 / min` (lifecycle) |

Once an end-to-end TLS 1.3 mTLS session (`:8443`) is open — over the default encrypted L4 byte tunnel or over `--direct` isolated private-network mode — workload streams (`exec`, `cp`, `ls`, `rm`, `/v1/secrets`) talk directly to the guest `sandbox-agent`.

## Per-Second Billing

Sandboxes are metered per second from your Hippius compute balance using the same hourly ledger pipeline as [Virtual Machines and Runners](/use/compute/billing):

<Unordered>
  <li><strong>Billed strictly from <code>ready_at</code>.</strong> Billing never starts at <code>created_at</code> or during VM boot. The clock starts only at <code>ready_at</code>, after the AMD SEV-SNP hardware attestation report passes cryptographic verification.</li>
  <li><strong>Failed boots and failed attestations cost <code>0</code>.</strong> Any sandbox that fails placement, times out during boot, fails SEV-SNP attestation, or is destroyed before reaching <code>ready</code> records <code>billed_seconds: 0</code> and <code>0</code> cost.</li>
  <li><strong>60-second minimum once ready.</strong> Once a sandbox reaches <code>ready</code>, usage is billed per whole second up to <code>teardown_requested_at</code> (when destroyed with <code>hipc sandbox delete</code> / <code>DELETE</code>) or <code>expires_at</code> (when its TTL elapses), with a <code>60-second</code> minimum charge.</li>
  <li><strong>Suspended sandboxes remain billed.</strong> A suspended sandbox remains billed until its end; there is no automatic refund or credit; contact <a href="/use/console/support">Support</a> for manual credit review.</li>
  <li><strong>Live per-second pricing.</strong> Each sandbox size (<code>sandbox-small</code>, <code>sandbox-medium</code>, <code>sandbox-large</code>) is priced pro-rata per second at its active NVMe sandbox rate. Read active rates via the authenticated endpoint <code>GET /api/compute/prices/</code> (or directly from each sandbox's <code>estimated_cost</code> field and <a href="https://console.hippius.com/dashboard/billing/compute#prices">Compute Usage</a> in the console) rather than hardcoding rates in client code.</li>
  <li><strong>Real-time cost visibility.</strong> Every <code>GET /api/compute/sandboxes/&lt;id&gt;/</code> and <code>hipc sandbox get &lt;id&gt;</code> response reports both <code>billed_seconds</code> and <code>estimated_cost</code> in credits. Closed hours settle automatically against your account balance.</li>
</Unordered>

## Next Steps

<Unordered>
  <li><a href="/use/compute/sandboxes/cli-and-api">CLI and REST API Reference</a>: opt-in <code>sandbox</code> / <code>sandbox:read</code> PAT scopes, every <code>hipc sandbox</code> (<code>0.23+</code>) command, zero-install encrypted L4 byte tunnel tickets, optional <code>--direct</code> isolated private-network mode, and control-plane lifecycle endpoints.</li>
  <li><a href="/use/compute/sandboxes/security">Security and Networking</a>: AMD SEV-SNP hardware guarantees, end-to-end TLS 1.3 mTLS over the zero-install L4 byte tunnel and optional <code>--direct</code> mode, two-layer one-way firewalling, and honest trust boundaries.</li>
</Unordered>
