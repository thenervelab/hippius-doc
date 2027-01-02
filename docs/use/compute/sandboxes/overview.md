---
id: overview
title: Confidential Sandboxes
sidebar_label: Overview
slug: /use/compute/sandboxes
displayed_sidebar: docsSidebar
description: Launch ephemeral or persistent (--persistent, stop/start) hardware-isolated AMD SEV-SNP confidential virtual machines on demand from $0.020/hr ($0.0000054/sec) via Hippius CLI 0.29+, hippius mcp (@hippius/mcp), Python (hippius-sandbox), TypeScript (@hippius/sandbox), or REST — try nano or small on promotional credits, unlock all sizes and persistence after any $1+ top-up, or promote any sandbox to a full Confidential VM (convert-to-vm).
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Confidential Sandboxes give every untrusted script, build, AI agent tool call, or multi-turn coding session its own hardware-isolated AMD SEV-SNP confidential virtual machine. Accounts with **`>= $1` paid in the last 365 days** (or real credit balance `>= $1`, 1 allowance per payer) get **`10 hours / month` of `nano` (`1 vCPU / 2 GiB RAM / 4 GiB encrypted NVMe`) free** as part of the monthly [Free Starter Allowance](/use/console/billing#free-starter-allowance) (and **Hippius Pro `$10/mo`** includes a `$5/mo` compute & sandboxes envelope). Beyond the free allowance, **`nano`** starts at **`$0.020 / hr` (`$0.0000054 / sec`, `$14.30 / mo`)** — half the price of **`small`** at `$0.039 / hr` — and Confidential Sandboxes are **~3× cheaper than E2B (`$0.115–$0.461/hr`) and Daytona (`$0.115–$0.461/hr`) at matched vCPU & RAM, with a dedicated hardware-attested AMD SEV-SNP confidential VM per sandbox** rather than shared-host containers or non-confidential microVMs.

Every sandbox is a **fresh confidential VM booted specifically for you**, with your Ed25519 owner key bound in the measured launch (`hippius.sandbox_owner_pk`) — Hippius never hands out pre-booted warm-pool machines. Cold boot happens **once** when the sandbox is created, and after that **each `hippius sandbox exec` command takes `0.3–0.7 s`**. Pass **`--persistent`** (CLI `0.29+`, Full GA) so you can **`stop`** (pause CPU compute billing while retaining the encrypted `/workspace` volume) and **`start`** across multi-hour or multi-day agent workflows, or promote any `ready` or `paused` sandbox to a full Ubuntu 24.04 LTS Confidential VM with **`hippius sandbox convert-to-vm`** (CLI `0.29+`).

:::info Account Eligibility: 10 h/month Free Starter Allowance, First-Run Protection & Full GA
Inspect active sandboxes at [console.hippius.com/dashboard/sandboxes](https://console.hippius.com/dashboard/sandboxes), drive them via [`hippius sandbox`](/use/compute/sandboxes/cli-and-api) or the [Hippius MCP Server (`hippius mcp`)](/cli/mcp), or integrate with the [Python & TypeScript SDKs](/use/compute/sandboxes/sdk). Uncredited `$0` accounts receive `403 active_account_required` with `how_to_activate` (`min_usd: 1`, `rails: ["x402", "gamma", "tao", "halpha", "card"]`):

1. **Monthly Free Starter Allowance (`10 h / month` `nano`) & First-Run Protection** — unlocked immediately by your first **`$1` payment on any rail** (`hippius billing top-up --method x402 --amount 1` with USDC on Base, `1.0` Bittensor SN75 Gamma, TAO, hAlpha, or `$5+` card; active while real payments in the last 365 days are `>= $1` or real balance is `>= $1`, 1 allowance per payer):
   - **First-run protection (`preemptible: false`):** your first free sandbox per payer runs non-preemptible for its entire 30 minutes so your initial session cannot be interrupted.
   - **Graceful preemption on subsequent free hours:** later free-allowance `nano` hours run on idle host capacity. If paid demand needs a slot, the free sandbox whose account has used the most free hours this month is evicted first — receiving `SIGTERM` plus a guest warning file **10–15 seconds (`12s`) before power-off** to save output, and returning `sandbox_preempted` with `retry_after_s` and `upgrade_url`.
   - **Hippius Pro (`$10 / month` all-inclusive)** adds a **`$5 / month` non-preemptible compute & sandboxes envelope** on top, and your first `$5+` deposit on any rail earns a **`$5 -> $10` 30-day welcome match**.
2. **Promo-Credit Trial Tier (`is_promo_trial: true`)** — while the platform promo-trial runtime switch is enabled, non-disputed, non-blocked accounts holding positive promotional or gifted credits covering at least a 1-hour `nano` or `small` run (before making a `$1.00+` settled real-money payment) can launch under strict trial caps:
   - **`nano` and `small` sizes** (`nano`: `1 vCPU · 2 GiB RAM · 4 GiB encrypted NVMe`, `$0.020/hr`; `small`: `1 vCPU · 4 GiB RAM · 6 GiB encrypted NVMe`, `$0.039/hr`; `403 trial_flavor_restricted` on `medium` or `large`)
   - **Up to 1 hour (`ttl_seconds <= 3600`)** total lifetime (`403 trial_ttl_restricted`; `extend` cannot push a promo-trial sandbox past `3,600s` total lifetime)
   - **Ephemeral only** (`--persistent` / `"persistent": true` is refused with `403 trial_persistent_restricted` so promo trials stay single-use)
   - **Max `1` concurrent active sandbox** per account (`429 trial_concurrency_limit`) and **max `3` promo-trial launches per rolling 24 hours** (`429 trial_daily_account_limit`), plus per-subnet hourly rate limits (`429 trial_subnet_rate_limit`) and a global daily circuit breaker (`503 trial_global_cap_reached`).
   - **Past `trial_daily_account_limit`:** a real-money top-up of `$1` or more moves the account to Full GA and lifts the limit. `hippius billing free-tier` can still report `paid_no_allowance` afterwards: that field does not reflect the sandbox tier (tracked in [hippius-cli#241](https://github.com/thenervelab/hippius-cli/issues/241)).
3. **Full GA Tier (all sizes, concurrency & persistent `stop`/`start`)** — unlocked when your account holds **`>= $1.00` in settled, non-disputed, non-refunded real-money credit purchases** (`x402` USDC on Base, SN75 Gamma, TAO, hAlpha, Stripe card, Apple/Google Pay, or BTCPay Bitcoin) combined with positive [24-hour compute credit runway](/use/compute/billing#the-24-hour-balance-requirement) (`402 compute_runway` once past your monthly free hours).
:::

:::tip Zero-Install End-to-End Encrypted Data Plane (CLI `0.29+` & `hippius mcp`)
Confidential Sandboxes work out of the box from any macOS or Linux terminal, minimal agent container, CI runner (GitHub Actions), serverless function, or autonomous AI coding agent — **only the Hippius CLI (`0.29+`) is required, with zero VPN or root daemon installation**:

- **Zero-`cosign`-blocker installation & MCP Server:** install via `uv tool install hippius` / `pipx install hippius` (or `pip install hippius` inside a virtualenv; system `pip` on Ubuntu, Debian and Homebrew Python refuses with `externally-managed-environment`) — native macOS `arm64`/`x86_64` and static `musl` Linux `x86_64`/`aarch64` wheels), `install.sh` (verifies Sigstore `cosign` signatures when `cosign` is installed, or HTTPS `SHA256SUMS` automatically in minimal containers without `cosign`; set `HIPPIUS_INSTALL_REQUIRE_COSIGN=1` to enforce Sigstore), or Homebrew (`brew trust thenervelab/tap` then `brew install thenervelab/tap/hippius`). Connect Claude Code, Cursor, Claude Desktop, Windsurf, or Codex CLI in one command via `claude mcp add hippius -- uvx --from hippius hippius mcp` (see [Hippius MCP Server](/cli/mcp)).
- **Control plane (`api.hippius.com`)** handles **only** lifecycle, `Idempotency-Key` replay safety, billing, quotas, attestation metadata, and single-use `30s` L4 tunnel tickets (`POST /api/compute/sandboxes/<id>/tunnel-ticket/`). There are **no** `exec`, `files`, or `env` endpoints on `api.hippius.com`.
- **Zero-install encrypted L4 byte tunnel (default)** opens an authenticated binary WebSocket byte stream (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`) and runs an **end-to-end TLS 1.3 mTLS (Ed25519)** session directly between `hippius` and the attested guest `sandbox-agent` (`:8443`), pinned to the AMD SEV-SNP hardware report — supporting foreground `exec`, detached background `jobs`, `512 MiB` chunked `cp`, encrypted local port `forward`, and offline-verifiable SEV-SNP execution receipts (`verify-receipt`). Neither Cloudflare nor Hippius relay pods (`sandbox-tunnel`, `sandbox-bridge`) terminate inner TLS or hold keys.
- **Optional `--direct` mode** lets advanced users who want zero relay hop enroll a workstation in their **isolated private network** and pass `--direct` to connect directly to `https://<wt0_ip>:8443` over WireGuard.

Read [Security and Networking](/use/compute/sandboxes/security) for the full trust model and honest boundaries.
:::

## Quickstart: Launch, Execute, Copy, and Destroy

Get from install to running code inside an attested SEV-SNP sandbox over end-to-end TLS 1.3 mTLS (`:8443`) in minutes — no VPN client installation or network daemon setup required.

<Tabs groupId="sandbox-client">
<TabItem value="cli" label="hippius CLI (0.29+, Zero-Install)" default>

```bash
# 1. Install the Hippius CLI (or, if you have them: uv tool install hippius, pipx, Homebrew).
#    Plain `pip install` is refused on Ubuntu, Debian and Homebrew Python (externally-managed-environment).
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh

# 2. Sign in and explicitly opt in to the "sandbox" PAT scope
hippius auth login --web --scopes billing,compute,read,registry,storage,sandbox

# 3. Launch a Python 3.12 confidential sandbox ($0.020/hr nano or $0.039/hr small default; 0s billed if boot fails)
#    hippius automatically creates ~/.config/hippius/sandbox_owner.key (0600) and binds its
#    public key into the VM's measured launch parameters
hippius sandbox create --template python-3.12 --flavor small --ttl 900 --yes

# 4. Run a command over the encrypted L4 byte tunnel and save a hardware-attested receipt
#    (use the sandbox_id that create printed; --receipt-out never overwrites a file)
hippius sandbox exec sbx_0123456789abcdef01234567 \
  --receipt-out ./receipt.json \
  -- python3 -c "import platform; print(platform.node())"
# owner_ed25519_pk is the public half of your sandbox owner key
hippius sandbox get sbx_0123456789abcdef01234567   # copy owner_ed25519_pk
hippius sandbox verify-receipt --receipt-file ./receipt.json --expected-owner-pk <OWNER_ED25519_PK>

# 5. Upload or download files up to 512 MiB (12 MiB chunks over pinned RA-TLS; download into
#    a private local directory such as ./... or $HOME/..., never world-writable /tmp),
#    launch detached background jobs, or forward a local port over mTLS
printf 'print(6 * 7)\n' > ./job.py
hippius sandbox cp ./job.py sbx_0123456789abcdef01234567:/workspace/job.py
hippius sandbox exec sbx_0123456789abcdef01234567 -- python3 /workspace/job.py

# 6. Destroy the sandbox immediately to stop per-second billing and crypto-erase its disk
hippius sandbox delete sbx_0123456789abcdef01234567 --yes
```

</TabItem>
<TabItem value="python" label="Python SDK (hippius-sandbox)">

```python
# Requires Hippius CLI 0.29+ on PATH and a sandbox-scoped sign-in. Install both in a virtualenv:
#   python3 -m venv .venv && . .venv/bin/activate    # Ubuntu/Debian: needs the python3-venv package
#   pip install hippius "git+https://github.com/thenervelab/hippius-cli.git#subdirectory=sdk/python"
# and create the file to upload:  printf 'print(6 * 7)\n' > job.py
from hippius_sandbox import Sandbox

with Sandbox.create(template="python-3.12", flavor="small", ttl=900) as sbx:
    sbx.upload("./job.py", "/workspace/job.py")
    res = sbx.exec(["python3", "/workspace/job.py"])
    print(res.exit_code, res.stdout)
# Exiting the context manager destroys the sandbox and crypto-erases its LUKS2 disk key
```

</TabItem>
<TabItem value="typescript" label="TypeScript SDK (@hippius/sandbox)">

```ts
// Requires Hippius CLI 0.29+ on PATH (install.sh, uv tool install hippius, or Homebrew), then:
// git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && npm install ./hippius-cli/sdk/typescript
// echo 'console.log(6 * 7)' > task.mjs, save this as quickstart.mjs, and run: node quickstart.mjs
import { Sandbox } from "@hippius/sandbox";

const sbx = await Sandbox.create({ template: "node-22", flavor: "small", ttl: 900 });
try {
  await sbx.upload("./task.mjs", "/workspace/task.mjs");
  const res = await sbx.exec(["node", "/workspace/task.mjs"]);
  console.log(res.stdout);
} finally {
  await sbx.delete();
}
```

</TabItem>
<TabItem value="curl" label="Control-Plane REST API (curl)">

```bash
export API="https://api.hippius.com/api/compute/sandboxes"
export HIPPIUS_PAT="hipc_pat_YOUR_SCOPED_TOKEN"
export OWNER_PK="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"  # replace with your own Ed25519 public key (64 hex)

# 0. Inspect live per-size sandbox rates anonymously (no auth required)
curl -sS https://api.hippius.com/api/compute/public-prices/ | jq '.sandboxes'

# 1. Idempotent launch (24h Idempotency-Key replay safety; wait up to 30s for attestation)
curl -sS -X POST "$API/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "Idempotency-Key: quickstart-run-$(date +%s)" \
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

# 2. Fetch full attestation bundle, hydrated wt0_ip, billed, failed_by & is_promo_trial
curl -sS "$API/sbx_0123456789abcdef01234567/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"

#    The create call can answer 201 while the sandbox is still `booting`: repeat the GET until `ready`.
#    Keep the answer private: it can hold a one-time secret.

# 3. Mint a single-use 30s L4 tunnel ticket ({ticket, ws_url, expires_in}), verify the SEV-SNP
#    report + ratls_spki_sha256 locally, and run end-to-end TLS 1.3 mTLS over ws_url to :8443
curl -sS -X POST "$API/sbx_0123456789abcdef01234567/tunnel-ticket/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"

# 4. Destroy the sandbox immediately (supports Idempotency-Key too)
curl -sS -X DELETE "$API/sbx_0123456789abcdef01234567/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "Idempotency-Key: quickstart-del-$(date +%s)" \
  -H "User-Agent: hippius-sandbox-quickstart/1.0"
```

</TabItem>
</Tabs>

:::tip Opt-in PAT scope required
`hippius auth login --web` does **not** request `sandbox` by default, and tokens with `compute` or `read` scopes are refused on `/api/compute/sandboxes/`. Always include `sandbox` (or `sandbox:read` for read-only status checks) in `--scopes`. With zero-install mode (CLI `0.29+`), a least-privilege token carrying **only** `--scopes sandbox` is sufficient for full lifecycle and workload execution. See [Authentication and Opt-In PAT Scopes](/use/compute/sandboxes/cli-and-api#authentication-and-opt-in-pat-scopes).
:::

## Reach a port inside a sandbox {#ports}

A sandbox's ports are not reachable from the internet. `hippius sandbox get` shows no public address, and a service bound to `0.0.0.0:8080` inside the sandbox does not answer from the internet, neither on the sandbox's outbound (NAT) address nor on its private-network (`wt0`) address, on port 8080 or 8443.

To reach a service running inside a sandbox, such as a dev server on port 8000, forward a port on your own machine to it:

```bash
hippius sandbox forward sbx_0123456789abcdef01234567 8080:8000
curl http://127.0.0.1:8080/
```

The forward relays to `127.0.0.1:8000` inside the sandbox over the same attested end-to-end mTLS session that `exec` uses, so it also reaches a service bound to `0.0.0.0`. It is not a general TCP tunnel:

<Unordered>
  <li><strong>Your machine only.</strong> The listener binds to <code>127.0.0.1</code>, or <code>::1</code> with <code>--bind ::1</code>. Any other address is refused. Every program and every user of your machine can connect to it, and their requests reach the sandbox as you.</li>
  <li><strong>One request per connection.</strong> Each connection carries one HTTP/1.x request of up to 4 MiB (or one burst of raw bytes) and one answer of up to 16 MiB, within 60 seconds. There is no keep-alive.</li>
  <li><strong>What does not work.</strong> WebSockets and other <code>Upgrade</code> requests (answered <code>501</code>), and protocols where the server speaks first, such as SSH or MySQL.</li>
  <li><strong>Host check.</strong> An HTTP request whose <code>Host</code> is not <code>localhost</code>, an address in <code>127.0.0.0/8</code> or <code>::1</code> is answered <code>403</code>. Pass <code>--allow-host app.localhost</code> (repeatable) to allow another name.</li>
  <li><strong>Errors.</strong> A request that cannot be relayed is answered <code>502</code>, or <code>504</code> when it runs out of time, and the forward keeps running.</li>
  <li><strong>In tests.</strong> <code>--max-connections N</code> exits <code>0</code> after <code>N</code> relayed requests. A connection that sends nothing, or is refused, does not count.</li>
</Unordered>

To put a service on the internet, [convert the sandbox to a VM](#converting-a-sandbox-to-a-vm), then publish its port on an HTTPS address:

```bash
hippius sandbox convert-to-vm sbx_0123456789abcdef01234567 --yes
hippius compute exposures create <vm_id> --port 8000 --yes
```

See [Publish a web service on an HTTPS address](/use/compute/networking#publish-a-web-service-on-an-https-address) and the [`forward` reference](/use/compute/sandboxes/cli-and-api#hippius-sandbox-forward).

## How Control Plane and Data Plane Separate

1. **Owner key generation (`hippius`):** on first use, `hippius` generates a local Ed25519 key pair at `~/.config/hippius/sandbox_owner.key` (`0600`, overridable via `--owner-key-file`) and sends only the 64-hex public key (`owner_ed25519_pk`) when calling `POST /api/compute/sandboxes/`.
2. **Hardware-measured pinning:** `owner_ed25519_pk` is passed in the VM's measured kernel command line (`hippius.sandbox_owner_pk`) and covered by the AMD SEV-SNP launch measurement.
3. **Local hardware attestation verification:** `hippius` fetches the full attestation bundle (including `attest_nonce`, `snp_report_b64`, `vcek_cert_b64`, `ratls_spki_sha256`, and `measured_cmdline`) from `GET /api/compute/sandboxes/<id>/` and locally verifies the 1184-byte AMD SEV-SNP report (`ARK -> ASK -> VCEK`), 64-byte `REPORT_DATA` binding, launch measurement, and `hippius.sandbox_owner_pk` before sending any workload bytes.
4. **Zero-install L4 byte tunnel & end-to-end mTLS (or optional `--direct`):** by default, `hippius` calls `POST /api/compute/sandboxes/<id>/tunnel-ticket/` for a single-use `30s` `{ticket, ws_url, expires_in}`, opens a raw binary WebSocket L4 byte tunnel (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`), and completes an **end-to-end TLS 1.3 mTLS (Ed25519)** handshake directly with the guest `sandbox-agent` (`:8443`) for `exec`, detached `jobs`, `512 MiB` chunked `cp`, `ls`, `rm`, local port `forward`, and `--env` (`POST /v1/secrets`). For `--direct` callers, `GET /api/compute/sandboxes/<id>/` attempts non-blocking `t+0s` hydration of `wt0_ip` and `agent_endpoint` (`https://<wt0_ip>:8443`) once `status` is `ready` (leaving both `null` until overlay peer resolution succeeds without conflict).

## Templates, Sizes, and Transparent Per-Second Pricing

Every sandbox boots on NVMe storage from one of three measured guest templates and one of four hardware sizes.

### Templates

| Template | Default | Runtime Environment |
|---|---|---|
| `ubuntu-24.04` | Yes | Ubuntu 24.04 LTS (`x86_64`) minimal base environment with writable `/workspace`. |
| `python-3.12` | No | Ubuntu 24.04 LTS + Python 3.12 runtime with writable `/workspace`. |
| `node-22` | No | Ubuntu 24.04 LTS + Node.js 22 LTS runtime with writable `/workspace`. |

All templates boot a read-only `dm-verity` verified squashfs root filesystem paired with an ephemeral writable LUKS2 volume mounted for `/workspace` and scratch directories.

### Sizes and Per-Second Rates

| Size (`flavor`) | vCPUs | Memory | Encrypted NVMe Disk | Hourly Rate | Per-Second Rate | Trial Eligibility |
|---|---|---|---|---|---|---|
| `nano` | 1 vCPU | 2 GiB | 4 GiB | **`10 h/mo` free**, then **`$0.020 / hr`** (`$0.019589 / hr` exact) | **`$0.0000054 / sec`** | `$1+` Free Starter Allowance (`10 h/mo`), Promo-Credit Trial & Full GA |
| `small` *(default)* | 1 vCPU | 4 GiB | 6 GiB | **`$0.039 / hr`** (`$0.039178 / hr` exact) | **`$0.0000109 / sec`** | Promo-Credit Trial (up to 1h) & `$1+` Full GA |
| `medium` | 2 vCPUs | 8 GiB | 8 GiB | **`$0.078 / hr`** | **`$0.0000216 / sec`** | `$1+` Full GA |
| `large` | 4 vCPUs | 16 GiB | 8 GiB | **`$0.155 / hr`** | **`$0.0000429 / sec`** | `$1+` Full GA |

- **Entry-level & competitive comparison:** `nano` (`$0.020/hr`, `$14.30/mo`) runs at half the price of `small`, while `small`, `medium`, and `large` are ~3× cheaper than E2B (`$0.115–$0.461/hr`) and Daytona (`$0.115–$0.461/hr`) at matched vCPU & RAM, with a dedicated hardware-attested AMD SEV-SNP confidential VM per sandbox — rather than shared-host containers or non-confidential microVMs.
- **Public machine-readable pricing (`GET /api/compute/public-prices/`, no auth):** returns the active `"sandboxes"` array (`flavor`, `vcpus`, `memory_mb`, `disk_gb`, `hourly_usd`, `per_second_usd`, `unit_price_base_units_per_hour`) computed dynamically from active `ComputeFlavor` (`SANDBOX_SIZE_FLAVORS`) and `ComputePrice` (`sandbox:<size>` or NVMe VM rate) rows (see [Public Price API](/use/api-prices)).
- **Region pinning:** optionally pin placement to a two-letter ISO 3166-1 country code (such as `DE` or `FR`) via `--region` / `"region"`, or omit it to let the scheduler pick any available verified host.

## Lifecycle States, Boot Phases, and Persistent Sandboxes

A sandbox exposes its lifecycle state in `status` (`ready` and `suspended` can transition back and forth on heartbeat recovery, while `persistent: true` sandboxes can transition between `ready` and `paused` via `stop` and `start`):

| Status | Meaning | Billed? |
|---|---|---|
| `pending` | Admission checks passed; placement and VM provisioning queued. | No (`billed: false`) |
| `booting` | Dedicated SEV-SNP VM is launching (or resuming after `start`) on a verified compute host. | No (`billed: false` during boot/resume) |
| `attesting` | Guest daemon connected; control plane is verifying the AMD SEV-SNP hardware report, VCEK certificate chain, TCB floors, and launch measurement. | No (`billed: false` until `ready`) |
| `ready` | Hardware attestation verified and in-RAM agent identity pinned (`GET` attempts non-blocking `t+0s` hydration of `wt0_ip` / `agent_endpoint`). Ready for end-to-end TLS 1.3 mTLS connections over the encrypted L4 byte tunnel (or optional `--direct` isolated private network once `wt0_ip` resolves). | **Yes** (from `ready_at`; `billed: true` unless cleared by a full suspension refund) |
| `paused` | **Persistent sandboxes only (`persistent: true`):** VM powered off via `hippius sandbox stop` (`POST .../stop/`) or TTL auto-pause; encrypted disk is retained and `paused_at` is set (`expires_at: null`). Non-terminal — resume with `hippius sandbox start` (`POST .../start/`) or destroy permanently with `hippius sandbox delete` (`DELETE`). | **No CPU compute billing while `paused`** (current compute billing interval closes on `stop` and resumes only when a subsequent `start` reaches `ready`) |
| `suspended` | Guest agent heartbeat silent for more than `45s`, detected within about a minute; non-destructive transition from `ready` (VM is kept alive and returns to `ready` on reconnect/heartbeat). `extend` returns `409 sandbox_suspended`. | **Yes** (remains billed until its end; no automatic refund or credit — contact [Support](/use/console/support) for manual credit review) |
| `stopping` | Reserved / transitional power-down state (`DELETE` / `hippius sandbox delete` transitions active sandboxes directly to `stopped`). | No (stopped at `teardown_requested_at`) |
| `stopped` | VM permanently destroyed and LUKS2 disk key erased (via `hippius sandbox delete` / `DELETE`, or TTL expiration on non-persistent sandboxes). Terminal state. | Finalized (`billed: true` when `billed_seconds > 0` and not fully refunded) |
| `failed` | Boot timeout, host placement refusal, failed SEV-SNP attestation, or a confirmed VM failure after `ready`. Exposes `failed_by` (`"platform"` or `"client"`). Terminal state. | `0` (`billed: false`, `failed_by: "platform"`) if `ready_at` was never reached; time run before the failure is billed if `ready_at` was reached (with `failed_by: "platform"` on host/VM failure or `"client"` on client-caused failure) |

Every `GET /api/compute/sandboxes/<id>/` (`hippius sandbox get <id>`) response includes `persistent` (`bool`), `paused_at` (`ISO-8601 | null`), `converted_vm_id` (`string | null`), `converted_at` (`ISO-8601 | null`), `billed`, `failed_by` (`"platform" | "client" | null`), `is_promo_trial`, and timestamped `phases` and `phase_durations` so you can inspect placement, image/verity staging, SEV-SNP launch, attestation, and agent readiness latency per sandbox.

### Persistent Sandboxes (`--persistent`, `stop` & `start`) {#persistent-sandboxes}

For multi-step coding agents, interactive notebooks, or stateful build caches that idle between user turns, launch a **Persistent Sandbox** (CLI `0.29+`, Full GA tier):

```bash
# 1. Create a persistent sandbox (Full GA accounts; refused on promo trials with 403 trial_persistent_restricted)
hippius sandbox create --template python-3.12 --flavor small --ttl 1800 --persistent --yes

# 2. Install packages or write state under /workspace, then pause CPU billing when idle
hippius sandbox exec sbx_0123456789abcdef01234567 -- python3 -c "open('/workspace/state.txt', 'w').write('turn-1\n')"
hippius sandbox stop sbx_0123456789abcdef01234567 --yes

# 3. Resume later — VM boots, re-attests SEV-SNP, restores /workspace, and refreshes expires_at
hippius sandbox start sbx_0123456789abcdef01234567 --yes --request-timeout 180
hippius sandbox exec sbx_0123456789abcdef01234567 -- cat /workspace/state.txt

# 4. Permanently delete VM and crypto-erase the disk when the session is finished
hippius sandbox delete sbx_0123456789abcdef01234567 --yes
```

<Unordered>
  <li><strong>Pauses CPU billing on <code>stop</code>:</strong> unlike standard <a href="/use/virtual-machines#start-stop-and-reboot">Virtual Machines</a> (which remain billed at their full rate while stopped), calling <code>hippius sandbox stop &lt;id&gt;</code> (<code>POST /api/compute/sandboxes/&lt;id&gt;/stop/</code>) closes the active compute billing interval, sets <code>status: "paused"</code> and <code>expires_at: null</code>, and retains your encrypted disk across turns. A file written before <code>stop</code> is still there after <code>start</code>. A resume can take longer than the CLI's 30-second request timeout: <code>hippius sandbox start</code> then exits with a <code>timeout</code> error although the resume goes on. Pass <code>--request-timeout 180</code>, or check <code>hippius sandbox get &lt;id&gt;</code> until <code>status</code> is <code>ready</code>.</li>
  <li><strong>Auto-pause on TTL expiry:</strong> if a <code>persistent: true</code> sandbox in <code>ready</code> reaches <code>expires_at</code>, the platform reaper automatically pauses it (<code>status: "paused"</code>) rather than deleting your workspace. Only <code>hippius sandbox delete &lt;id&gt; --yes</code> (<code>DELETE /api/compute/sandboxes/&lt;id&gt;/</code>) permanently destroys a persistent sandbox and its disk.</li>
  <li><strong>Console controls:</strong> persistent sandboxes display a <strong>Persistent</strong> badge on <a href="https://console.hippius.com/dashboard/sandboxes">console.hippius.com/dashboard/sandboxes</a> with one-click <strong>Pause</strong> and <strong>Start</strong> actions.</li>
</Unordered>

## Converting a Sandbox to a Full Confidential VM (CLI `0.29+`) {#converting-a-sandbox-to-a-vm}

Start fast in a sandbox when an AI agent or developer is prototyping untrusted code, then promote the workspace into a long-lived server once the project outgrows a locked-down sandbox.

| Capability | Confidential Sandbox | Full Confidential VM ([Virtual Machines](/use/virtual-machines)) |
|---|---|---|
| **Cold boot &amp; root filesystem** | About 30–75 s to `ready` (December 2026 test), from a read-only `dm-verity` verified squashfs rootfs + 4–8 GiB writable LUKS2 volume (`/workspace`, `/home/sandbox`, `/tmp`). | Full writable LUKS2 root disk (40 GiB+ by size) booting Ubuntu 24.04 LTS (`~2–4 min` initial provisioning). |
| **Privileges &amp; system packages** | Locked-down unprivileged user — **no `root`, no `sudo`, no `sshd`**, immutable system binaries. | Full **`root` / `sudo`** (`apt`, systemd services, [Docker &amp; Compose](/use/compute/docker), custom daemons). |
| **Interactive access** | `hippius sandbox exec`, `jobs`, `cp`, and loopback `forward` over `:8443` RA-TLS mTLS. | Full **OpenSSH** (zero-install `hippius compute vms ssh <vm_id>` or public/private IP) and browser **Web Terminal**. |
| **Lifetime, backups &amp; networking** | Active window up to `24h` (`86,400s`; pauses CPU billing on `--persistent` `stop`); no public IP or published ports; reach a port with [`hippius sandbox forward`](#ports). | **No 24-hour TTL**, scheduled encrypted [VM backups](/use/compute/vm-backups) &amp; [failover](/use/compute/vm-failover), optional public IPv4 &amp; firewall, published HTTPS ports, and optional [Zero-KBS Sealed customer-held disk keys (`--sealed`)](/use/compute/sealed-customer-keys). |

`hippius sandbox convert-to-vm <sandbox_id>` (CLI `0.29+`) promotes any `ready` or `paused` sandbox into a matching Ubuntu 24.04 LTS Confidential VM **end-to-end without Hippius ever seeing your plaintext files**:

<Ordered>
  <li><strong>Hardware-attested archive export (<code>SHA-256</code> verified):</strong> if the sandbox is <code>paused</code>, <code>hippius</code> automatically resumes it (<code>POST /api/compute/sandboxes/&lt;sandbox_id&gt;/start/</code>) and waits for <code>ready</code>. It then opens the hardware-attested RA-TLS mTLS (<code>:8443</code>) session using your local <code>owner_ed25519</code> key, streams a deterministic <code>.tgz</code> archive of <code>/workspace</code> and <code>/home/sandbox</code> into a mode-<code>0600</code> local temporary directory, deletes the temporary staging archive inside the sandbox, and verifies that the local <code>SHA-256</code> digest matches the enclave's <code>sha256sum</code>.</li>
  <li><strong>Confidential VM provisioning (<code>POST /api/compute/sandboxes/&lt;sandbox_id&gt;/convert-to-vm/</code>):</strong> <code>hippius</code> ensures an OpenSSH key for the new VM (using <code>--ssh-key-id</code>, reading <code>--ssh-identity-file</code>, or auto-generating <code>~/.config/hippius/vm_ssh/id_ed25519</code> with mode <code>0600</code> when absent) and provisions an active non-sandbox Ubuntu 24.04 LTS Confidential VM matching or exceeding the sandbox's vCPU, RAM, disk, and region (a <code>nano</code> sandbox promotes to a <code>small</code> Confidential VM — <code>1 vCPU / 4 GiB / 40 GiB</code> — by default when <code>--flavor</code> is omitted). When <code>--sealed</code> is passed, <code>hippius</code> binds the VM to your local 24-word BIP-39 vault (<a href="/use/compute/sealed-customer-keys"><code>key_mode="customer"</code></a>, <code>guardian_pubkey</code>) and automatically executes all 6 local SEV-SNP + anti-rollback verification gates to unlock the LUKS2 disk over HPKE on first boot.</li>
  <li><strong>End-to-end encrypted OpenSSH restore &amp; cleanup:</strong> once the new VM reaches <code>running</code>, <code>hippius</code> mints a single-use 60-second SSH relay ticket via <code>POST /api/compute/vms/&lt;vm_id&gt;/ssh-ticket/</code> (<code>hippius compute vms ssh-proxy</code>), streams the archive over end-to-end encrypted OpenSSH, verifies the archive <code>SHA-256</code> inside the new VM, restores <code>/workspace</code> (owned by the VM's login user, <code>ubuntu</code> on Ubuntu images) and <code>/home/sandbox</code> into that user's home directory (preserving its <code>.ssh/authorized_keys</code>), runs a best-effort runtime check for <code>python-3.12</code> or <code>node-22</code> templates, and tears down the source sandbox (<code>DELETE /api/compute/sandboxes/&lt;sandbox_id&gt;/</code>) so you are not double-billed — unless <code>--keep-sandbox</code> is passed.</li>
</Ordered>

<Tabs groupId="sandbox-convert-client">
<TabItem value="cli" label="hippius CLI (0.29+)" default>

```bash
# Requires a PAT with both "sandbox" and "compute" scopes, plus 24-hour VM compute runway:
# hippius auth login --web --scopes billing,compute,dns,read,registry,storage,sandbox

# 1. Promote a ready or paused sandbox to a full Ubuntu 24.04 Confidential VM
#    (exports /workspace & /home/sandbox over RA-TLS, boots VM, restores over E2EE SSH, deletes source sandbox)
hippius sandbox convert-to-vm sbx_0123456789abcdef01234567 --yes

# 2. Zero-KBS Customer-Held Key mode ("You Hold the Key" — Hippius KBS holds zero disk KEK;
#    requires an initialized local vault from `hippius compute seal init`)
hippius sandbox convert-to-vm sbx_0123456789abcdef01234567 --sealed --yes

# 3. Keep the original sandbox alive (or paused) instead of tearing it down after file migration
hippius sandbox convert-to-vm sbx_0123456789abcdef01234567 --keep-sandbox --yes

# 4. Connect to the promoted VM immediately via zero-install OpenSSH
#    (no paid public IPv4 and no local VPN or private-overlay client required)
hippius compute vms ssh <vm_id>

# Run a single remote command or forward a local port over zero-install SSH
hippius compute vms ssh <vm_id> -- ls -la /workspace
hippius compute vms ssh <vm_id> --port-forward 8080:127.0.0.1:8000
```

</TabItem>
<TabItem value="python" label="Python SDK (hippius-sandbox)">

```python
from hippius_sandbox import Sandbox

# Attach to an existing ready or paused sandbox (requires Hippius CLI 0.29+ and sandbox + compute token scopes)
sbx = Sandbox.get("sbx_0123456789abcdef01234567")

# Promote to a full Ubuntu 24.04 Confidential VM (pass sealed=True for customer-held LUKS2 key,
# or keep_sandbox=True to retain the original sandbox after migration)
promoted = sbx.convert_to_vm(
    name="agent-prod-vm",
    sealed=False,
    keep_sandbox=False,
)
print("New VM:", promoted["vm_id"])
print("Verified archive SHA-256:", promoted["archive_sha256"])
print("Connect with:", promoted["ssh_command"])  # hippius compute vms ssh <vm_id>
```

</TabItem>
<TabItem value="typescript" label="TypeScript SDK (@hippius/sandbox)">

```ts
import { Sandbox } from "@hippius/sandbox";

// Attach to an existing ready or paused sandbox (requires Hippius CLI 0.29+ and sandbox + compute token scopes)
const sbx = await Sandbox.get("sbx_0123456789abcdef01234567");

// Promote to a full Ubuntu 24.04 Confidential VM (pass sealed: true for customer-held LUKS2 key,
// or keepSandbox: true to retain the original sandbox after migration)
const promoted = await sbx.convertToVm({
  name: "agent-prod-vm",
  sealed: false,
  keepSandbox: false,
});
console.log("New VM:", promoted.vm_id);
console.log("Verified archive SHA-256:", promoted.archive_sha256);
console.log("Connect with:", promoted.ssh_command); // hippius compute vms ssh <vm_id>
```

</TabItem>
</Tabs>

### What moves to the VM, and what does not {#convert-what-moves}

<Unordered>
  <li><strong>Moves:</strong> <code>/workspace</code> to <code>/workspace</code>, and <code>/home/sandbox</code> to the login user's home directory, except <code>/home/sandbox/.ssh</code>.</li>
  <li><strong>Does not move:</strong> <code>/tmp</code>, running processes, detached <code>jobs</code>, and secrets you passed with <code>--env</code> or <code>--env-file</code>. Set those again on the VM.</li>
  <li><strong>File modes:</strong> files keep the mode they had in the sandbox, without write for group and others (<code>hippius</code> 0.32.0 and later).</li>
  <li><strong>Size limit:</strong> the compressed archive is downloaded the same way as <code>hippius sandbox cp</code>, which refuses files over <strong>512 MiB</strong>. The archive is made and downloaded before the VM is launched. To move more, pass <code>--skip-files</code> and copy your data another way, for example through <a href="/use/quickstart">Object Storage</a>.</li>
</Unordered>

### What it costs {#convert-cost}

The new VM is billed like any [VM](/use/compute/billing), from its first run until you delete it, running or stopped. Without `--flavor`, a `nano` sandbox ($0.020 an hour) becomes a Small VM (1 vCPU, 4 GB, 40 GB disk) at **$0.0438 an hour**, about $32 a month. With `--keep-sandbox` you pay for both until you delete the sandbox.

Converting a small sandbox with a few files takes about 1.5 to 2.5 minutes and returns `files_migrated: true`.

If you let `hippius` generate the SSH key, the conversion also saves its public key on your account (named `hipc-<date>`). Deleting the VM keeps it. To remove it:

```bash
hippius compute vms delete <vm_id> --yes
hippius compute ssh-keys list
hippius compute ssh-keys delete <key_id> --yes
```

### If it fails part way {#convert-failures}

<Unordered>
  <li><strong>The source sandbox could not be deleted:</strong> the conversion itself finished. The command exits with <code>partial_failure</code>; run <code>hippius sandbox delete &lt;sandbox_id&gt; --yes</code>.</li>
  <li><strong>The files could not be restored on the VM:</strong> the VM keeps running and is billed, and the sandbox is kept. Delete the VM with <code>hippius compute vms delete &lt;vm_id&gt; --yes</code> and convert again, or copy the files yourself.</li>
  <li><strong>A sealed VM could not be unlocked on first boot:</strong> the VM is launched and waits for its key. Run <code>hippius compute vms unlock &lt;vm_id&gt;</code>.</li>
  <li><strong><code>--sealed</code> lands on a host below the firmware (TCB) floor:</strong> the unlock is refused and the VM stays in <code>awaiting_guardian</code>. The sandbox is kept and nothing is lost. Delete the VM with <code>hippius compute vms delete &lt;vm_id&gt; --yes</code> and convert again (tracked in <a href="https://github.com/thenervelab/hippius-cli/issues/241">hippius-cli#241</a>).</li>
  <li><strong><code>409 already_converted</code>:</strong> the sandbox was already converted to a VM that is still active. Its id is <code>converted_vm_id</code> in <code>hippius sandbox get &lt;sandbox_id&gt;</code>. Use that VM, or pass <code>--force-new</code> to launch another VM.</li>
</Unordered>

:::warning If you interrupt a conversion
A Ctrl-C or SIGTERM after the VM launch was sent leaves a VM that can keep running and be billed. Since `hippius` 0.33.0 the command reports it before it exits (`130` on Ctrl-C, `143` on SIGTERM):

<Unordered>
  <li><strong>Before the launch answers:</strong> an <code>unavailable</code> error with <code>side_effects: partial</code>. Find the VM with <code>hippius compute vms list</code> and delete it with <code>hippius compute vms delete &lt;vm_id&gt; --yes</code>.</li>
  <li><strong>After it:</strong> the conversion document with the new VM's <code>vm_id</code> on stdout, and a <code>partial_failure</code> naming the VM, with the same commands in its hint.</li>
  <li><strong>While the source sandbox is being deleted:</strong> the sandbox may already be gone, and the VM may hold the only copy of your files, so don't delete the VM. The report gives <code>sandbox_deleted: null</code> and points to <code>hippius sandbox list</code> and <code>hippius compute vms get &lt;vm_id&gt;</code>.</li>
</Unordered>

The plaintext copy of your files in `$TMPDIR/hippius-promote-<uuid>/` is removed on the signal too, and the error names it if it can't be. Older versions exit without a report: look for the VM in `hippius compute vms list` and delete `/tmp/hippius-promote-<uuid>/` yourself. Fixed in [hippius-cli#239](https://github.com/thenervelab/hippius-cli/issues/239).
:::

All flags are in the [`convert-to-vm` reference](/use/compute/sandboxes/cli-and-api#hippius-sandbox-convert-to-vm).

:::info Scopes, billing runway & Console provenance
- **Scopes & paid VM runway:** because converting launches a standard Compute VM, your token must carry both `sandbox` and `compute` scopes (`vms` `admin` role in shared accounts), and your balance must satisfy the standard [24-hour compute balance requirement](/use/compute/billing#the-24-hour-balance-requirement) (promo-credit trial accounts without settled balance/runway are refused with `402`). Remember that once launched, a full Compute VM remains billed while stopped until deleted.
- **Console provenance:** on [console.hippius.com/dashboard/sandboxes](https://console.hippius.com/dashboard/sandboxes), any `ready` or `paused` sandbox offers a **Convert to VM** drawer with toggles for **You Hold the Key (`--sealed`)** and **Keep original sandbox (`--keep-sandbox`)**, and promoted sandboxes display a clickable **`Converted → <vm_id>`** badge linking directly to `/dashboard/vms/<vm_id>`.
:::

## Limits, Rate Limits, and Anti-Abuse Protections

Account-level limits protect your balance from runaway loops and enforce platform abuse controls.

### Full GA vs Promo-Credit Trial Caps

| Limit | Promo-Credit Trial (`is_promo_trial: true`) | Full GA (`>= $1.00` settled top-up) | Behavior When Reached |
|---|---|---|---|
| **Allowed sizes (`flavor`)** | `nano` and `small` | `nano`, `small`, `medium`, `large` | Trial `medium` or `large` refused with `403 trial_flavor_restricted`. |
| **Persistent mode (`--persistent`)** | Ephemeral only (`false`) | Supported (`stop` / `start` with disk retained & CPU billing paused) | Trial `persistent: true` refused with `403 trial_persistent_restricted`. |
| **Concurrent active sandboxes** | `1` per account | `3` default (`0..50`, configurable via [Support](/use/console/support)) | Trial refused with `429 trial_concurrency_limit`; Full GA refused with `429 concurrency_limit` (`0` disables sandboxes with `403 sandboxes_disabled_for_account`). Active sandboxes also count against account [compute quotas](/use/compute/billing#quotas). |
| **Sandbox TTL (`ttl_seconds`)** | Min `60s`, max **`3,600s` (1 hour)** total lifetime | Default `900s`, min `60s`, max **`86,400s` (24 hours)** | Trial `create` or `extend` past `3,600s` total lifetime is refused with `403 trial_ttl_restricted`; Full GA ceiling is anchored to `created_at + 86,400s` (`400 ttl_ceiling_exceeded`). |
| **Daily sandbox creations** | `3` / rolling 24h per account (plus `/24` IPv4 or `/56` IPv6 hourly subnet cap & global daily cap) | `50` / UTC day (`250` / UTC day for staff-approved accounts) | Trial refused with `429 trial_daily_account_limit`, `429 trial_subnet_rate_limit`, or `503 trial_global_cap_reached`; Full GA refused with `429 daily_creation_limit_reached`. |
| **Daily sandbox spend limit** | Covered by trial TTL & daily launch caps | `25` credits/UTC day (configurable via [Support](/use/console/support)) | Refused on create or extend with `402 daily_spend_limit_reached` (project budgets return `402 project_budget_exceeded`). |
| **15-minute rapid-churn circuit breaker** | `10` teardowns `< 30s` | `10` teardowns `< 30s` in sliding `900s` window | Refused with `429 sandbox_churn_blocked` when `>= 10` sandboxes terminate within `30s` of creation (or pre-`ready`; failed boots do not count). |

### Control-Plane API Rate Limits

Rate limits apply per account on `api.hippius.com` (`sandbox:read` tokens and non-owner actors in shared accounts use a separate rate-limit pool capped at half the standard per-minute limit, with a `10 / min` floor, so they cannot drain the account owner's budget):

| Bucket | Operations Covered | Limit |
|---|---|---|
| **Create** | `POST /api/compute/sandboxes/` | `10 / min` |
| **Client setup key** | Optional `--direct` client setup-key issuance in `netbird_setup` (`POST /api/compute/sandboxes/` with `request_netbird_setup_key=true`) | `6 / hour` |
| **Read** | `GET /api/compute/sandboxes/`, `GET /api/compute/sandboxes/<id>/` | `120 / min` |
| **Lifecycle & tunnel ticket** | `DELETE /api/compute/sandboxes/<id>/`, `POST /api/compute/sandboxes/<id>/extend/`, `POST /api/compute/sandboxes/<id>/stop/`, `POST /api/compute/sandboxes/<id>/start/`, `POST /api/compute/sandboxes/<id>/convert-to-vm/`, `POST /api/compute/sandboxes/<id>/tunnel-ticket/` | `60 / min` (lifecycle) |

Once an end-to-end TLS 1.3 mTLS session (`:8443`) is open — over the default encrypted L4 byte tunnel or over `--direct` isolated private-network mode — workload streams (`exec`, detached `jobs`, `512 MiB` chunked `cp`, `ls`, `rm`, local `forward`, `/v1/secrets`) talk directly to the guest `sandbox-agent`.

## Per-Second Billing

Sandboxes are metered per second from your Hippius compute balance using the same hourly ledger pipeline as [Virtual Machines and Runners](/use/compute/billing):

<Unordered>
  <li><strong>Billed strictly from <code>ready_at</code>.</strong> Billing never starts at <code>created_at</code> or during VM boot. The clock starts only at <code>ready_at</code>, after the AMD SEV-SNP hardware attestation report passes cryptographic verification.</li>
  <li><strong>Failed boots and failed attestations cost <code>0</code> (<code>billed: false</code>, <code>failed_by: "platform"</code>).</strong> Any sandbox that fails placement, times out during boot, fails SEV-SNP attestation, or is destroyed before reaching <code>ready</code> records <code>billed_seconds: 0</code>, <code>billed: false</code>, and <code>$0</code> cost.</li>
  <li><strong>60-second minimum once ready, and paused CPU billing on persistent <code>stop</code>.</strong> Once a sandbox reaches <code>ready</code>, usage is billed per whole second up to <code>teardown_requested_at</code> (when destroyed with <code>hippius sandbox delete</code> / <code>DELETE</code>), <code>paused_at</code> (when a <code>persistent: true</code> sandbox is paused via <code>hippius sandbox stop</code> / <code>POST .../stop/</code> or TTL auto-pause), or <code>expires_at</code> (when an ephemeral sandbox's TTL elapses), with a <code>60-second</code> minimum charge. While a persistent sandbox is in <code>status: "paused"</code>, CPU compute billing is paused and resumes only when a subsequent <code>hippius sandbox start</code> reaches <code>ready</code>.</li>
  <li><strong>Suspended sandboxes remain billed.</strong> A suspended sandbox remains billed until its end; there is no automatic refund or credit; contact <a href="/use/console/support">Support</a> for manual credit review.</li>
  <li><strong>Public &amp; authenticated pricing endpoints.</strong> Read live per-size rates (<code>$0.020/hr</code> <code>nano</code>, <code>$0.039/hr</code> <code>small</code>, <code>$0.078/hr</code> <code>medium</code>, <code>$0.155/hr</code> <code>large</code>) without authentication via <code>GET /api/compute/public-prices/</code> (under <code>"sandboxes"</code>), via authenticated <code>GET /api/compute/prices/</code>, or on <a href="https://hippius.com/sandboxes#pricing">hippius.com/sandboxes</a> and <a href="https://console.hippius.com/dashboard/billing/compute#prices">Compute Usage</a> in the console.</li>
  <li><strong>Real-time cost visibility.</strong> Every <code>GET /api/compute/sandboxes/&lt;id&gt;/</code> and <code>hippius sandbox get &lt;id&gt;</code> response reports <code>billed</code>, <code>billed_seconds</code>, and <code>estimated_cost</code> in credits. Closed hours settle automatically against your account balance.</li>
</Unordered>

## Next Steps

<Unordered>
  <li><a href="/cli/mcp">Hippius MCP Server (<code>hippius mcp</code>)</a>: one-line MCP setup for Claude Code, Cursor, Claude Desktop, Windsurf, and OpenAI Codex CLI (<code>claude mcp add hippius -- uvx --from hippius hippius mcp</code>).</li>
  <li><a href="/use/compute/sandboxes/cli-and-api">CLI and REST API Reference</a>: PyPI <code>hippius</code>, zero-<code>cosign</code>-blocker <code>install.sh</code> &amp; Homebrew install, opt-in <code>sandbox</code> / <code>sandbox:read</code> PAT scopes, <code>Idempotency-Key</code>, <code>512 MiB</code> chunked <code>cp</code>, detached background <code>jobs</code>, local port <code>forward</code>, zero-knowledge promotion (<code>hippius sandbox convert-to-vm</code>), and offline execution receipts (<code>verify-receipt</code>).</li>
  <li><a href="/use/compute/sandboxes/sdk">Python &amp; TypeScript SDKs</a>: typed <code>hippius-sandbox</code> (Python) and <code>@hippius/sandbox</code> (TypeScript) clients for agent loops, evals, VM promotion (<code>convert_to_vm</code> / <code>convertToVm</code>), and backend services.</li>
  <li><a href="/use/compute/sandboxes/security">Security and Networking</a>: AMD SEV-SNP hardware guarantees, offline-verifiable execution receipts, end-to-end TLS 1.3 mTLS over the zero-install L4 byte tunnel, two-layer one-way firewalling, and honest trust boundaries.</li>
  <li><a href="/use/compute/sealed-customer-keys">Sealed VMs — You Hold the Key</a>: promote a sandbox with <code>--sealed</code> into a Zero-KBS Confidential VM whose LUKS2 disk key is derived exclusively from your local 24-word BIP-39 vault, and connect via zero-install <code>hippius compute vms ssh &lt;vm_id&gt;</code>.</li>
</Unordered>
