---
id: cli-and-api
title: Sandbox CLI and REST API Reference
sidebar_label: CLI and REST API
slug: /use/compute/sandboxes/cli-and-api
displayed_sidebar: docsSidebar
description: Authenticate with opt-in sandbox and sandbox:read personal access token scopes, manage zero-install confidential sandboxes with hipc 0.23+ over an encrypted L4 byte tunnel (:8443 end-to-end TLS 1.3 mTLS Ed25519) or optional --direct isolated private network, and integrate with the /api/compute/sandboxes/ control-plane REST API.
---

import Unordered from '@site/src/components/Unordered';

Manage Confidential Sandboxes from any terminal, container, CI runner, or autonomous agent with [`hipc`](/cli/usage) (`0.23+`) — with **zero VPN or daemon installation required** — or integrate directly with the control-plane REST API at `https://api.hippius.com/api/compute/sandboxes/`.

Confidential Sandboxes separate the **control plane** (`api.hippius.com` — lifecycle, billing, quotas, attestation, and single-use `30s` L4 tunnel tickets) from the **data plane** (end-to-end `:8443` TLS 1.3 mTLS Ed25519 directly with the attested VM over the default **encrypted L4 byte tunnel** `wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`, or over an **isolated private network** at `https://<wt0_ip>:8443` when passing `--direct`). There are **no** `exec`, `files`, or `env` endpoints on `api.hippius.com`.

## Authentication and Opt-In PAT Scopes

Confidential Sandboxes enforce dedicated **explicit opt-in** Personal Access Token (`hipc_pat_...`) scopes: `"sandbox"` and `"sandbox:read"`. Headless Bittensor agents can also authenticate directly with hotkey-signed `btauth/1` requests or mint a `sandbox`-scoped PAT via `btcli service key create --netuid 75` (see [Pay with Gamma](/use/pay-with-gamma)).

:::warning Explicit opt-in required — not covered by `compute` or `read`
- `hipc auth login --web` requests `billing,compute,read,registry,storage` by default and **does not** include `sandbox` or `sandbox:read`.
- A scoped PAT carrying `"compute"` or `"read"` does **not** grant access to `/api/compute/sandboxes/` and is refused with `403 Forbidden` (`required_scope: "sandbox"` or `"sandbox:read"`).
:::

### Sign In with Sandbox Scopes

Include `sandbox` (or `sandbox:read` for read-only inventory tokens) when signing in with `hipc`:

```bash
# Full everyday CLI profile plus sandbox access
hipc auth login --web --scopes billing,compute,read,registry,storage,sandbox

# Least-privilege token dedicated strictly to sandbox lifecycle + zero-install L4 tunnel (ideal for CI, containers, and AI agents)
hipc auth login --no-browser --scopes sandbox --label sandbox-worker

# Read-only monitoring token (list and inspect sandbox lifecycle/attestation only)
hipc auth login --no-browser --scopes sandbox:read --label sandbox-monitor

# Verify active token ID, label, and granted scopes
hipc auth status
```

For headless or REST integrations, pass the token in the `Authorization` header (and add `X-Hippius-Account: acct_...` when acting in a [shared account](/use/console/team)):

```bash
Authorization: Token hipc_pat_YOUR_SCOPED_TOKEN
```

### PAT Scope Matrix (Control Plane)

`sandbox:read` tokens and non-owner actors (shared-account members acting via `X-Hippius-Account`) use a separate rate-limit pool capped at **half** the standard per-minute limit (with a `10 / min` floor) so they cannot drain the account owner's rate-limit budget.

| Endpoint | Accepted PAT Scope(s) | Shared Account Role |
|---|---|---|
| `GET /api/compute/sandboxes/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `GET /api/compute/sandboxes/<id>/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `POST /api/compute/sandboxes/` | `sandbox` *(plus `compute` or `account` only if requesting a `--direct` client device setup key)* | `vms` admin |
| `POST /api/compute/sandboxes/<id>/tunnel-ticket/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/extend/` | `sandbox` | `vms` operator |
| `DELETE /api/compute/sandboxes/<id>/` | `sandbox` | `vms` admin |

---

## Sandbox Data Plane: Zero-Install L4 mTLS Tunnel {#sandbox-data-plane-zero-install-l4-mtls-tunnel}

By default in `hipc` (`0.23+`), all workload operations (`exec`, `cp`, `ls`, `rm`, and `create --env` / `POST /v1/secrets`) run over an **encrypted L4 byte tunnel** carrying **end-to-end TLS 1.3 mTLS (Ed25519)** directly to the guest `sandbox-agent` (`:8443`) — with **zero VPN daemon, kernel TUN device, or root access required**:

<Unordered>
  <li><strong>Automatic owner key management:</strong> <code>hipc</code> generates an Ed25519 owner key pair at <code>~/.config/hippius/sandbox_owner.key</code> (permissions <code>0600</code>, overridable via <code>--owner-key-file &lt;PATH&gt;</code>) and passes its 64-hex public key (<code>owner_ed25519_pk</code>) in <code>POST /api/compute/sandboxes/</code>. That public key is measured into the VM's kernel command line (<code>hippius.sandbox_owner_pk</code>) and bound by AMD SEV-SNP attestation.</li>
  <li><strong>Single-use 30-second L4 tunnel tickets:</strong> for each data-plane connection, <code>hipc</code> calls <code>POST /api/compute/sandboxes/&lt;id&gt;/tunnel-ticket/</code> (authenticated with your <code>sandbox</code> PAT or <code>btauth/1</code>) to mint a single-use <code>30s</code> <code>&#123;ticket, ws_url, expires_in&#125;</code> and opens an authenticated binary WebSocket L4 byte tunnel to <code>wss://api.hippius.com/ws/compute/sandboxes/&lt;id&gt;/tunnel/?ticket=&lt;ticket&gt;</code>.</li>
  <li><strong>Local hardware verification before any data flows:</strong> before sending a single command, secret, or file byte, <code>hipc</code> locally verifies the sandbox's 1184-byte AMD SEV-SNP report against pinned AMD <code>ARK -&gt; ASK -&gt; VCEK</code> certificates, recomputes the 64-byte <code>REPORT_DATA</code> digest (<code>SHA-512("HIPPIUS_SANDBOX_AGENT_V1" || u16_be(len(vm_id)) || vm_id || agent_ed25519_pk || ratls_spki_sha256 || secrets_kem_pk || attest_nonce)</code>), checks the launch measurement and <code>hippius.sandbox_owner_pk</code> in <code>measured_cmdline</code>, and completes an <strong>inner end-to-end TLS 1.3 mTLS (Ed25519)</strong> handshake inside the raw L4 byte stream pinned to <code>ratls_spki_sha256</code>. The guest agent in turn authenticates your client certificate against the measured <code>owner_ed25519_pk</code>.</li>
  <li><strong>Zero inner TLS termination &amp; zero plaintext visibility:</strong> neither Cloudflare, nor the isolated <code>sandbox-tunnel</code> gateway, nor <code>sandbox-bridge</code> terminates the inner TLS 1.3 mTLS session or holds any keys. Hippius sees only connection metadata (authenticated user, target sandbox, open/close timestamps) and encrypted TLS ciphertext byte volume/timing — never plaintext commands, <code>stdin</code>/<code>stdout</code>/<code>stderr</code>, environment variables, secrets, or files.</li>
  <li><strong>Runs anywhere:</strong> works out of the box from any macOS, Linux, or Windows terminal, unprivileged Docker container, CI runner (GitHub Actions), serverless function, or autonomous AI agent with only the <code>hipc</code> binary.</li>
</Unordered>

### Optional: Direct Private-Network Mode (`--direct`) {#optional-direct-private-network-mode-direct}

Advanced users who prefer zero relay hop can enroll their workstation in their **isolated private network** (WireGuard overlay) and pass `--direct` to `hipc sandbox create`, `exec`, `cp`, `ls`, or `rm` to connect straight to `https://<wt0_ip>:8443` without calling `tunnel-ticket/`:

1. **Request a one-off setup key** when launching a sandbox (requires `compute` or `account` PAT scope alongside `sandbox`, capped at `6` setup keys/hour per account, returned in `netbird_setup` with `Cache-Control: no-store`):
   ```bash
   hipc sandbox create --template python-3.12 --request-netbird-setup-key --yes
   ```
2. **Enroll your workstation once** using the `netbird_setup` key returned in the `201 Created` response:
   ```bash
   sudo netbird up --setup-key <SETUP_KEY> --management-url https://vpn.hippius.network
   ```
3. **Pass `--direct`** on data-plane commands to connect directly to `https://<wt0_ip>:8443` over WireGuard using the exact same local SEV-SNP verification and end-to-end TLS 1.3 mTLS Ed25519 handshake:
   ```bash
   hipc sandbox exec <sandbox_id> --direct -- python3 -c "print('direct WireGuard mTLS')"
   hipc sandbox cp ./job.py <sandbox_id>:/workspace/job.py --direct
   ```

---

## `hipc sandbox` CLI Reference

Install or upgrade `hipc` (`0.23+`, `github.com/thenervelab/hippius-cli`; see [CLI and SDKs](/cli/usage)). Commands that start or extend billed compute (`create`, `extend`) or destroy a sandbox (`delete`) require `--yes` in non-interactive scripts. Add `--json` to force machine-readable JSON output in interactive terminals (`hipc` switches to JSON automatically on pipes, in CI, or when `AI_AGENT` is set), or `--dry-run` to preview requests without sending them.

### `hipc sandbox create`

Launch a dedicated AMD SEV-SNP sandbox VM, register your local `owner_ed25519_pk`, poll `GET /api/compute/sandboxes/<id>/` every `1.5s` until `status` reaches `ready` (stopping immediately if `status` enters `failed` or `stopped`), verify the SEV-SNP attestation report locally, and — if `--env` flags are provided — deliver them directly to the guest over end-to-end TLS 1.3 mTLS (`POST /v1/secrets`) via the default encrypted L4 byte tunnel (or over your isolated private network when `--direct` is set).

```bash
hipc sandbox create \
  [--template ubuntu-24.04|python-3.12|node-22] \
  [--flavor small|medium|large] \
  [--region <CC>] \
  [--ttl <60..86400>] \
  [--env KEY=VALUE ...] \
  [--owner-key-file <PATH>] \
  [--direct] \
  [--request-netbird-setup-key] \
  [--wait | --no-wait] \
  [--wait-timeout <1..3600>] \
  --yes
```

- `--template`: guest template (`ubuntu-24.04` default, `python-3.12`, or `node-22`).
- `--flavor`: sandbox size (`small` default, `medium`, or `large`). Note: the CLI flag is `--flavor`; the REST API accepts either `"size"` or `"flavor"` plus `"metadata"`.
- `--region`: optional two-letter ISO 3166-1 country code (for example `DE` or `FR`).
- `--ttl`: lifetime in seconds from creation (`60..86400`, server default `900`).
- `--env`: environment variable or secret `KEY=VALUE` (repeatable up to `64` entries / `16 KiB` total; conflicts with `--no-wait`), delivered end-to-end encrypted to the attested guest's `:8443` (`/v1/secrets`) over TLS 1.3 mTLS — never sent in plaintext to `api.hippius.com`.
- `--owner-key-file`: path to a mode-`0600` Ed25519 owner key file (default `~/.config/hippius/sandbox_owner.key`, auto-generated after confirmation if missing).
- `--direct`: deliver `--env` secrets directly to `https://<wt0_ip>:8443` over your isolated private network instead of the default zero-install encrypted L4 byte tunnel.
- `--request-netbird-setup-key`: optional flag for `--direct` mode only — asks the control plane to mint a short-lived (`600s`) one-off client device setup key in `netbird_setup` (`compute` or `account` scope required). Not needed for default zero-install mode.
- `--wait` / `--no-wait`: wait until `status` is `ready` (default) or return immediately after `201 Created` without polling (`--no-wait` conflicts with `--env` and `--wait-timeout`).
- `--wait-timeout`: client poll deadline in seconds (`1..3600`, default `180`). Polling stops on `ready`, `failed`, or `stopped`; if polling times out or ends in `failed` or `stopped`, `hipc` still preserves the last sandbox JSON document so `sandbox_id` is never lost.

### `hipc sandbox list`

List your account's sandboxes via the control plane, ordered newest first.

```bash
hipc sandbox list \
  [--status pending|booting|attesting|ready|suspended|stopped|failed] \
  [--limit <1..50>]
```

- `--status`: optional lifecycle filter (includes `suspended`).
- `--limit`: maximum items requested (`1..50`, default `50`).

### `hipc sandbox get`

Fetch full control-plane details for one sandbox, including `wt0_ip`, `agent_endpoint` (`https://<wt0_ip>:8443`), `owner_ed25519_pk`, timestamped `phases`, `phase_durations`, `billed_seconds`, `estimated_cost`, and the complete `attestation` bundle (`verified`, `verdict`, `attested_at`, `product`, 96-hex `measurement`, `agent_ed25519_pk`, `ratls_spki_sha256`, `ratls_cert_b64`, `secrets_kem_pk_b64`, 1184-byte SEV-SNP report `snp_report_b64`, AMD `vcek_cert_b64`, 64-hex `attest_nonce`, and `measured_cmdline`).

```bash
hipc sandbox get <sandbox_id>
```

### `hipc sandbox exec`

Execute a command inside a `ready` sandbox over end-to-end TLS 1.3 mTLS (`:8443`) using the default zero-install encrypted L4 byte tunnel (or directly to `https://<wt0_ip>:8443` when `--direct` is passed).

```bash
# Direct argv execution (recommended — no shell quoting or injection risks)
hipc sandbox exec <sandbox_id> \
  [--cwd <ABS_PATH>] \
  [--env KEY=VALUE ...] \
  [--timeout <1..3600>] \
  [--owner-key-file <PATH>] \
  [--direct] \
  -- <PROG> [<ARGS>...]

# Shell execution under /bin/bash -lc
hipc sandbox exec <sandbox_id> \
  [--cwd /workspace] \
  [--timeout 120] \
  [--owner-key-file <PATH>] \
  [--direct] \
  --shell -- "python3 -m unittest discover -s tests"
```

- `--cwd`: working directory inside the guest (absolute normalized POSIX path without `..`, strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`; default `/workspace`).
- `--env`: per-command `KEY=VALUE` overrides (repeatable up to `64` entries) sent inside end-to-end TLS 1.3 mTLS to the guest (never visible to `api.hippius.com`).
- `--timeout`: execution timeout in seconds (`1..3600`, default `60`).
- `--shell`: joins trailing arguments and runs them under `/bin/bash -lc`. Without `--shell`, trailing arguments execute directly as an `argv` vector without a shell.
- `--owner-key-file`: mode-`0600` Ed25519 owner key file (default `~/.config/hippius/sandbox_owner.key`).
- `--direct`: connect directly to `https://<wt0_ip>:8443` over your isolated private network instead of the default encrypted L4 byte tunnel.
- **Output & exit status**: in text mode at a terminal, guest `stdout` writes directly to stdout, guest `stderr` lines are written to stderr, and a non-zero exit code or timeout exits `1`. In JSON mode (`--json` or non-TTY), a command with `exit_code == 0` prints the exec JSON document (`exit_code`, `signal`, `timed_out`, `truncated`, `duration_ms`, `stdout`, `stderr`, `stdout_b64`, `stderr_b64`) on `stdout` and exits `0`; a non-zero exit code, terminating signal, or timeout writes a structured error JSON object (including the exec document in `error.details`) on `stderr` and exits `1`.

### `hipc sandbox cp`

Copy regular files between your local machine and a `ready` sandbox over end-to-end TLS 1.3 mTLS (`:8443`) using the default zero-install encrypted L4 byte tunnel (or directly via `https://<wt0_ip>:8443` with `--direct`). Exactly one side must be `<sandbox_id>:/abs/path` (strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`) and the other a local file path (prefix local filenames containing `:` with `./`).

```bash
# Upload a local file (up to 512 MiB, streamed in <= 1 MiB chunks) over end-to-end mTLS
hipc sandbox cp ./script.py sbx_0123456789abcdef01234567:/workspace/script.py \
  [--mode <0000..7777>] \
  [--owner-key-file <PATH>] \
  [--direct]

# Download a remote file over end-to-end mTLS (created locally with mode 0600)
hipc sandbox cp sbx_0123456789abcdef01234567:/workspace/result.json ./result.json \
  [--owner-key-file <PATH>] \
  [--direct]
```

<Unordered>
  <li><strong>Local &amp; guest file safety guards:</strong> locally, <code>hipc</code> walks parent directories with <code>O_DIRECTORY | O_NOFOLLOW</code> so symbolic links (including ancestor directory symlinks) are strictly rejected, and refuses local credential files (your <code>hipc</code> <code>config.toml</code>, <code>sandbox_owner.key</code>, and AWS CLI credential/config files). Inside the guest, file operations are confined to <code>/workspace</code>, <code>/home/sandbox</code>, and <code>/tmp</code> and reject non-regular files and character/block devices.</li>
  <li><strong>Safe downloads:</strong> creates the destination exclusively with permissions <code>0600</code>, refusing to overwrite an existing local file or follow a symlink.</li>
</Unordered>

### `hipc sandbox ls`

List entries (`name`, `type`, `size`, `mode`, `mtime`) inside a guest directory confined to `/workspace`, `/home/sandbox`, or `/tmp` (default `/workspace`) over end-to-end TLS 1.3 mTLS (via the default encrypted L4 byte tunnel or `--direct`).

```bash
hipc sandbox ls <sandbox_id> [<ABS_PATH>] [--owner-key-file <PATH>] [--direct]
```

### `hipc sandbox rm`

Delete a file inside `/workspace`, `/home/sandbox`, or `/tmp` over end-to-end TLS 1.3 mTLS (via the default encrypted L4 byte tunnel or `--direct`).

```bash
hipc sandbox rm <sandbox_id> <ABS_PATH> [--owner-key-file <PATH>] [--direct]
```

### `hipc sandbox extend`

Add `--ttl <60..86400>` seconds to an active sandbox's `expires_at` timestamp via the control plane, up to the account's total lifetime ceiling (`<= 86,400s` anchored from `created_at`). Requires `--yes`.

```bash
hipc sandbox extend <sandbox_id> --ttl <60..86400> --yes
```

### `hipc sandbox delete`

Immediately terminate the sandbox VM via the control plane, stop per-second billing, and destroy the in-RAM LUKS2 disk key. Requires `--yes`.

```bash
hipc sandbox delete <sandbox_id> --yes
```

---

## Control-Plane REST API (`/api/compute/sandboxes/`)

All control-plane endpoints live under `https://api.hippius.com/api/compute/sandboxes/` and accept `Authorization: Token <hipc_pat_...>` (or hotkey-signed `btauth/1` headers; see [Pay with Gamma](/use/pay-with-gamma#sign-requests)). Only lifecycle, billing, quota, attestation, and single-use L4 tunnel-ticket operations exist on `api.hippius.com`; all `exec`, file, and `env`/secret traffic travels end-to-end encrypted inside TLS 1.3 mTLS (Ed25519) to guest `:8443` over the encrypted L4 byte tunnel (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`) or over your isolated private network (`https://<wt0_ip>:8443` in `--direct` mode).

:::note Set a custom `User-Agent`
Always send an explicit `User-Agent` header (for example `my-runner/1.0`) on REST API requests.
:::

### Control-Plane Rate Limits (GA)

| Setting / Bucket | Operations Covered | GA Limit |
|---|---|---|
| `SANDBOX_CREATE_RATE_PER_MIN` | `POST /api/compute/sandboxes/` | `10 / min` |
| `SANDBOX_CLIENT_SETUP_KEY_MAX_PER_HOUR` | Optional `--direct` client setup-key issuance in `netbird_setup` (`POST /api/compute/sandboxes/`) | `6 / hour` |
| `SANDBOX_READ_RATE_PER_MIN` | `GET /api/compute/sandboxes/`, `GET /api/compute/sandboxes/<id>/` | `120 / min` |
| `SANDBOX_LIFECYCLE_RATE_PER_MIN` | `DELETE /api/compute/sandboxes/<id>/`, `POST /api/compute/sandboxes/<id>/extend/` | `60 / min` |

`sandbox:read` tokens and non-owner actors in shared accounts use an isolated rate-limit pool capped at half the per-minute limit (`min(limit, max(limit // 2, 10))`).

### Create a Sandbox

`POST /api/compute/sandboxes/` (`operationId: compute_sandboxes_create`) — requires `sandbox` scope. Returns `201 Created` (with `Cache-Control: no-store` whenever `netbird_setup` is included).

| Field | Type | Default | Constraints |
|---|---|---|---|
| `owner_ed25519_pk` | string | *required* | 64-character hex Ed25519 public key (32 bytes, normalized to lowercase). Measured into the VM's kernel command line (`hippius.sandbox_owner_pk`) to authenticate your end-to-end TLS 1.3 mTLS connections on `:8443` (both over the encrypted L4 byte tunnel and in `--direct` mode). |
| `template` | string | `"ubuntu-24.04"` | `"ubuntu-24.04"`, `"python-3.12"`, or `"node-22"`. |
| `size` *(or `flavor`)* | string | `"small"` | `"small"`, `"medium"`, or `"large"`. If both are sent, they must match. |
| `region` | string | `""` *(any)* | Optional 2-letter ISO 3166-1 country code (`"DE"`, `"FR"`, ...). |
| `ttl_seconds` | integer | `900` | `60..86400` (capped by account `max_ttl_seconds`). |
| `request_netbird_setup_key` | boolean | `false` | Optional (`--direct` mode only): mint a fresh one-off `600s` client device setup key in `netbird_setup` (requires `network:admin` authority and `compute` or `account` PAT scope; capped at `6 / hour`). Leave `false` for default zero-install L4 tunnel usage. |
| `metadata` | object | `{}` | Map of up to `32` keys (`1..64` chars) to finite scalar JSON values (`str`, `int`, `float`, `bool`, `null`), `<= 8 KiB` serialized. Non-secret organizational labels only (`"env"` is rejected with `400 env_not_supported_via_api`). |
| `wait` | boolean | `false` | Also accepted as query parameter `?wait=true`. Holds the HTTP request up to `wait_timeout_s` waiting for `ready`, `failed`, or `stopped`. |
| `wait_timeout_s` | integer | `30` | `1..30` seconds server-side wait ceiling on the initial `POST`. If still `booting` or `attesting` when `wait_timeout_s` elapses, `201 Created` returns the current state; poll `GET /api/compute/sandboxes/<id>/` until `ready`. |

```json title="201 Created — POST /api/compute/sandboxes/"
{
  "id": "sbx_0123456789abcdef01234567",
  "sandbox_id": "sbx_0123456789abcdef01234567",
  "vm_id": "vm_9f8e7d6c5b4a3210",
  "status": "ready",
  "template": "python-3.12",
  "size": "small",
  "flavor": "sandbox-small",
  "disk_tier": "nvme",
  "region": "DE",
  "ttl_seconds": 900,
  "owner_ed25519_pk": "0123...64_hex_chars...",
  "wt0_ip": "100.64.12.34",
  "agent_endpoint": "https://100.64.12.34:8443",
  "metadata": { "job_id": "run-42" },
  "created_at": "2026-12-10T10:00:00.120000+00:00",
  "launched_at": "2026-12-10T10:00:01.050000+00:00",
  "ready_at": "2026-12-10T10:00:14.410000+00:00",
  "expires_at": "2026-12-10T10:15:00.120000+00:00",
  "last_heartbeat_at": "2026-12-10T10:00:14.410000+00:00",
  "teardown_requested_at": null,
  "stopped_at": null,
  "phases": {
    "launch_requested": "2026-12-10T10:00:00.120000Z",
    "launched": "2026-12-10T10:00:01.050000Z",
    "guest.agent_ready": "2026-12-10T10:00:14.405000Z",
    "ready": "2026-12-10T10:00:14.410000Z"
  },
  "phase_durations": {
    "control_plane_launch": 0.93,
    "total_ready": 14.285
  },
  "attestation": {
    "verified": true,
    "verdict": "attested",
    "attested_at": "2026-12-10T10:00:14.405000+00:00",
    "product": "Milan",
    "measurement": "4b9f...96_hex_chars...",
    "agent_ed25519_pk": "89ab...64_hex_chars...",
    "ratls_spki_sha256": "e3b0...64_hex_chars..."
  },
  "billed_seconds": 60,
  "estimated_cost": "0.000731",
  "error": "",
  "refusal": {},
  "netbird_setup": {
    "enrolled": true,
    "setup_key": null
  }
}
```

:::note Dynamic `estimated_cost`
`estimated_cost` in the example above is illustrative: at runtime it is computed dynamically from `billed_seconds` and the active compute rate for the sandbox flavor (`sandbox-small`, `sandbox-medium`, or `sandbox-large`). Query the authenticated endpoint `GET /api/compute/prices/` (or read `estimated_cost` directly) for live rates.
:::

### List and Inspect Sandboxes

- **`GET /api/compute/sandboxes/?status=ready&limit=50`** (`operationId: api_compute_sandboxes_list`, scope `sandbox:read` or `sandbox`): returns `{"sandboxes": [...]}` ordered newest-first (`limit`: `1..50`, default `50`; `status` accepts `pending`, `booting`, `attesting`, `ready`, `suspended`, `stopped`, `failed`). List items omit the full attestation evidence blobs (`ratls_cert_b64`, `secrets_kem_pk_b64`, `snp_report_b64`, `vcek_cert_b64`, `attest_nonce`, `measured_cmdline`).
- **`GET /api/compute/sandboxes/<id>/`** (`operationId: compute_sandboxes_retrieve`, scope `sandbox:read` or `sandbox`): returns the full sandbox object, including `wt0_ip`, `agent_endpoint` (`https://<wt0_ip>:8443`), `owner_ed25519_pk`, and the complete `attestation` object so clients can independently verify the AMD SEV-SNP hardware report, `REPORT_DATA` challenge binding, and `measured_cmdline` before opening an end-to-end TLS 1.3 mTLS session over the encrypted L4 byte tunnel (or `agent_endpoint` in `--direct` mode):

```json title="attestation object in GET /api/compute/sandboxes/<id>/"
"attestation": {
  "verified": true,
  "verdict": "attested",
  "attested_at": "2026-12-10T10:00:14.405000+00:00",
  "product": "Milan",
  "measurement": "4b9f...96_hex_chars...",
  "agent_ed25519_pk": "89ab...64_hex_chars...",
  "ratls_spki_sha256": "e3b0...64_hex_chars...",
  "ratls_cert_b64": "MIIB...",
  "secrets_kem_pk_b64": "MCow...",
  "snp_report_b64": "AgAA...",
  "vcek_cert_b64": "MIIE...",
  "attest_nonce": "f1e2...64_hex_ws_challenge_nonce...",
  "measured_cmdline": "console=ttyS0 ... hippius.sandbox_owner_pk=0123..."
}
```

Here `attest_nonce` is the 64-character lowercase hex (32-byte) control-plane WebSocket challenge nonce bound into the guest's 64-byte SEV-SNP `REPORT_DATA` (`SHA-512("HIPPIUS_SANDBOX_AGENT_V1" || u16_be(len(vm_id)) || vm_id || agent_ed25519_pk || ratls_spki_sha256 || secrets_kem_pk || attest_nonce)`).

### Mint a Zero-Install L4 Tunnel Ticket

`POST /api/compute/sandboxes/<id>/tunnel-ticket/` — requires `sandbox` PAT scope (`vms` operator role in shared accounts) or hotkey-signed `btauth/1`.

```bash
curl -sS -X POST "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/tunnel-ticket/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0"
```

Issues a single-use, 30-second L4 WebSocket tunnel ticket (`Cache-Control: no-store`) for a `ready` sandbox:

```json title="Response — POST /api/compute/sandboxes/<id>/tunnel-ticket/"
{
  "ticket": "tkt_0123456789abcdef...",
  "ws_url": "wss://api.hippius.com/ws/compute/sandboxes/sbx_0123456789abcdef01234567/tunnel/?ticket=tkt_0123456789abcdef...",
  "expires_in": 30
}
```

To connect a custom client without `hipc`:
1. Fetch `GET /api/compute/sandboxes/<id>/` and verify the 1184-byte AMD SEV-SNP hardware report (`ARK -> ASK -> VCEK`), 64-byte `REPORT_DATA` (`attest_nonce` + `ratls_spki_sha256`), allowlisted launch `measurement`, and `hippius.sandbox_owner_pk` in `measured_cmdline`.
2. Call `POST /api/compute/sandboxes/<id>/tunnel-ticket/` and open a binary WebSocket connection to `ws_url` (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`) within `30` seconds. The ticket is consumed on first connect.
3. Run a **TLS 1.3 mTLS (Ed25519)** client handshake directly over the binary WebSocket byte stream to the guest `sandbox-agent` (`:8443`), pinning the server certificate SPKI SHA-256 to `ratls_spki_sha256` and presenting your `owner_ed25519_pk` client certificate. Neither Cloudflare nor Hippius relay pods terminate this inner TLS 1.3 session.

### Extend Sandbox TTL

`POST /api/compute/sandboxes/<id>/extend/` (`operationId: compute_sandboxes_extend_create`) — requires `sandbox` scope.

```bash
curl -sS -X POST "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/extend/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0" \
  -H "Content-Type: application/json" \
  -d '{"add_seconds": 600}'
```

Accepts `{"add_seconds": <int >= 60>}` (or `{"ttl_seconds": <int >= 60>}`, not both). Verifies that `expires_at + add_seconds` does not exceed `created_at + 86,400s` (or your account's `max_ttl_seconds`), re-checks your settled payment eligibility, daily sandbox spend limit, project budget, and credit balance for the remaining lifetime, and returns `200 OK` with the updated sandbox object. Extending a `suspended` sandbox is refused with `409 sandbox_suspended`.

### Destroy a Sandbox

`DELETE /api/compute/sandboxes/<id>/` (`operationId: compute_sandboxes_destroy`) — requires `sandbox` scope. Transitions active sandboxes (`pending`, `booting`, `attesting`, `ready`, `suspended`) directly to `stopped`, freezes `billed_seconds` at `teardown_requested_at` (subject to the 60-second minimum if `ready_at` was reached), schedules immediate VM destruction, overlay peer cleanup, and ephemeral LUKS2 key erasure, and returns `200 OK` with the final sandbox object. Calling `DELETE` on an already terminal sandbox is idempotent and preserves its terminal status (`stopped` or `failed`).

---

## Common Error and Refusal Codes

| HTTP Status | `code` | Cause & Resolution |
|---|---|---|
| `400` | `invalid_status` / `invalid_limit` | Invalid `--status` / `?status=` filter value or `?limit=` outside `1..50`. |
| `400` | `ttl_ceiling_exceeded` / `invalid_ttl` | `ttl_seconds` outside `60..86400`, or `extend` would push `expires_at` past `created_at + max_ttl_seconds`. |
| `400` | `env_not_supported_via_api` | `"env"` was sent in `POST /api/compute/sandboxes/`; deliver environment variables and secrets directly over `:8443` mTLS (`hipc sandbox create --env ...` or `POST /v1/secrets`). |
| `402` | `payment_history_required` | Account has no settled real-money credit purchase `>= $1.00`. Top up on [Billing](/use/console/billing) or via [Gamma](/use/pay-with-gamma) / x402. |
| `402` | `compute_runway` / `compute_arrears` | Balance is below the 24-hour compute runway or has unpaid compute usage. Top up your balance. |
| `402` | `daily_spend_limit_reached` | Account reached its UTC-day sandbox spend cap (`25` credits/day default). Contact support to raise it. |
| `403` | `account_blocked` | Account or actor is deactivated, locked for deletion, or restricted by platform abuse enforcement. |
| `403` | `sandbox_beta_access` | Returned only when platform beta gating is active and the account is not allowlisted (inactive during general availability). |
| `403` | `sandboxes_disabled_for_account` | Account sandbox concurrency limit is set to `0`. |
| `409` | `billing_model` | Account is not configured for per-second metered compute billing. Contact support. |
| `409` | `billing_account_changed` | Account billing configuration changed incompatibly during the operation. Retry or contact support. |
| `409` | `sandbox_not_active` | Operation requires an active sandbox, but the sandbox is already in a terminal state (`stopped` or `failed`). |
| `409` | `sandbox_suspended` | `POST .../extend/` called while the sandbox is `suspended` (guest heartbeat silent `> 45s`). Wait for reconnect to `ready` or destroy the sandbox. |
| `410` | `sandbox_expired` | Sandbox TTL elapsed and the VM was torn down. Launch a new sandbox. |
| `429` | `concurrency_limit` | Active sandboxes reached account `max_concurrent` (`3` default). Delete finished sandboxes (`hipc sandbox delete <id> --yes`) or request a higher limit. |
| `429` | `daily_creation_limit_reached` | Reached `50` sandbox creations in the current UTC day (`250` for staff-approved accounts). |
| `429` | `sandbox_churn_blocked` | `>= 10` rapid teardowns (`< 30s` lifetime, or pre-`ready` teardowns) within 15 minutes (`900s`); failed boots do not count. Wait for the 15-minute window to clear. |
| `429` | `rate_limited` | Per-minute control-plane request rate exceeded (`10/min` create, `120/min` read, `60/min` lifecycle; separate half-rate pool with `10/min` floor for `sandbox:read` tokens and non-owner actors). Back off and retry. |
| `503` | `sandboxes_disabled` | Confidential Sandboxes are currently turned off at the platform feature flag. |
| `503` | `flavor_unavailable` | No active compute flavor is configured for the requested sandbox size. |
| `503` | `balance_unavailable` / `cache_unavailable` | Account balance verification or control-plane cache is temporarily unavailable (fail-closed). Retry shortly. |
| `503` | `rate_limiter_unavailable` | Rate-limiting subsystem is temporarily unavailable (fail-closed). Retry shortly. |
