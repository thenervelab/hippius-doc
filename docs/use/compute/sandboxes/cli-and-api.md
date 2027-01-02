---
id: cli-and-api
title: Sandbox CLI and REST API Reference
sidebar_label: CLI and REST API
slug: /use/compute/sandboxes/cli-and-api
displayed_sidebar: docsSidebar
description: Install Hippius CLI 0.29+ via pip install hippius, install.sh, or Homebrew (or connect coding agents via hippius mcp), authenticate with opt-in sandbox PAT scopes, launch ephemeral or persistent (--persistent, stop/start) sandboxes from $0.020/hr (nano), promote sandboxes to full Confidential VMs (convert-to-vm), run 512 MiB chunked file transfers, detached background jobs, encrypted port forwarding, and offline execution receipts, and integrate with the /api/compute/sandboxes/ REST API.
---

import Unordered from '@site/src/components/Unordered';

Manage Confidential Sandboxes from any terminal, minimal agent container, CI runner, or autonomous agent with [`hippius`](/cli/usage) (`0.29+`) — with **zero VPN or daemon installation required** — connect coding agents in one line via the [Hippius MCP Server (`hippius mcp`)](/cli/mcp), drive them programmatically via the [Python & TypeScript SDKs](/use/compute/sandboxes/sdk), or integrate directly with the control-plane REST API at `https://api.hippius.com/api/compute/sandboxes/`.

Confidential Sandboxes separate the **control plane** (`api.hippius.com` — lifecycle, `Idempotency-Key` replay safety, billing, quotas, attestation, and single-use `30s` L4 tunnel tickets) from the **data plane** (end-to-end `:8443` TLS 1.3 mTLS Ed25519 directly with the attested VM over the default **encrypted L4 byte tunnel** `wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`, or over an **isolated private network** at `https://<wt0_ip>:8443` when passing `--direct`). There are **no** `exec`, `files`, `forward`, or `env` endpoints on `api.hippius.com`.

## Zero-Friction Installation (PyPI, MCP, `install.sh` & Homebrew)

Install the Hippius CLI (`0.29+`) using whichever channel fits your workstation, CI workflow, coding agent, or minimal container:

```bash
# 1. Signed installer: works on a fresh Linux or macOS machine. It prints a PATH line if you need one.
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh
#    It verifies Sigstore cosign when installed; without cosign it falls back to HTTPS
#    SHA256SUMS with a stderr warning. Set HIPPIUS_INSTALL_REQUIRE_COSIGN=1 to require Sigstore.

# 2. If you already have uv or pipx: the PyPI wheel (macOS arm64/x86_64, static musl Linux x86_64/aarch64)
uv tool install hippius
#    (or: pipx install hippius, or pip install hippius inside a virtualenv. System pip on Ubuntu,
#    Debian and Homebrew Python refuses with externally-managed-environment.)

# 3. One-line MCP server setup in Claude Code (also works in Cursor, Claude Desktop, Windsurf & Codex CLI)
claude mcp add hippius -- uvx --from hippius hippius mcp
#    (or via Node.js 20+: claude mcp add hippius -- npx -y github:thenervelab/hippius-mcp#v0.30.0)

# 4. Homebrew (macOS and Linux)
brew trust thenervelab/tap
brew install thenervelab/tap/hippius
```

For coding agents, see [Hippius MCP Server (`hippius mcp`)](/cli/mcp); for programmatic Python or TypeScript workflows, install the [official Sandbox SDKs](/use/compute/sandboxes/sdk) from `thenervelab/hippius-cli` on GitHub.

---

## Authentication and Opt-In PAT Scopes

Confidential Sandboxes enforce dedicated **explicit opt-in** Personal Access Token (`hipc_pat_...`) scopes: `"sandbox"` and `"sandbox:read"`. Headless Bittensor agents can also authenticate directly with hotkey-signed `btauth/1` requests or mint a `sandbox`-scoped PAT via `btcli service key create --netuid 75` (see [Pay with Gamma](/use/pay-with-gamma)).

:::warning Explicit opt-in required — not covered by `compute` or `read`
- `hippius auth login --web` requests `billing,compute,dns,read,registry,storage` by default and **does not** include `sandbox` or `sandbox:read`.
- A scoped PAT carrying `"compute"` or `"read"` does **not** grant access to `/api/compute/sandboxes/` and is refused with `403 Forbidden` (`required_scope: "sandbox"` or `"sandbox:read"`).
:::

### Sign In with Sandbox Scopes

Include `sandbox` (or `sandbox:read` for read-only inventory tokens) when signing in with `hippius`:

```bash
# Full everyday CLI profile plus sandbox access
hippius auth login --web --scopes billing,compute,read,registry,storage,sandbox

# Least-privilege token dedicated strictly to sandbox lifecycle + zero-install L4 tunnel (ideal for CI, containers, and AI agents)
hippius auth login --no-browser --scopes sandbox --label sandbox-worker

# Read-only monitoring token (list and inspect sandbox lifecycle/attestation only)
hippius auth login --no-browser --scopes sandbox:read --label sandbox-monitor

# Verify active token ID, label, and granted scopes
hippius auth status
```

For headless or REST integrations, pass the token in the `Authorization` header (and add `X-Hippius-Account: acct_...` when acting in a [shared account](/use/console/team)):

```bash
Authorization: Token hipc_pat_YOUR_SCOPED_TOKEN
```

### PAT Scope Matrix (Control Plane)

`sandbox:read` tokens and non-owner actors (shared-account members acting via `X-Hippius-Account`) use a separate rate-limit pool capped at **half** the standard per-minute limit (with a `10 / min` floor) so they cannot drain the account owner's rate-limit budget.

| Endpoint | Accepted PAT Scope(s) | Shared Account Role |
|---|---|---|
| `GET /api/compute/public-prices/` | *Public (no auth)* | Any |
| `GET /api/compute/sandboxes/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `GET /api/compute/sandboxes/<id>/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `POST /api/compute/sandboxes/` | `sandbox` *(plus `compute` or `account` only if requesting a `--direct` client device setup key)* | `vms` admin |
| `POST /api/compute/sandboxes/<id>/tunnel-ticket/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/extend/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/stop/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/start/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/convert-to-vm/` | `sandbox` *and* `compute` | `vms` admin |
| `DELETE /api/compute/sandboxes/<id>/` | `sandbox` | `vms` admin |

---

## Sandbox Data Plane: Zero-Install L4 mTLS Tunnel {#sandbox-data-plane-zero-install-l4-mtls-tunnel}

By default in the Hippius CLI (`0.29+`), all workload operations (`exec`, `jobs`, `cp`, `ls`, `rm`, `forward`, and `create --env` / `POST /v1/secrets`) run over an **encrypted L4 byte tunnel** carrying **end-to-end TLS 1.3 mTLS (Ed25519)** directly to the guest `sandbox-agent` (`:8443`) — with **zero VPN daemon, kernel TUN device, or root access required**:

<Unordered>
  <li><strong>Automatic owner key management:</strong> <code>hippius</code> generates an Ed25519 owner key pair at <code>~/.config/hippius/sandbox_owner.key</code> (permissions <code>0600</code>, overridable via <code>--owner-key-file &lt;PATH&gt;</code>) and passes its 64-hex public key (<code>owner_ed25519_pk</code>) in <code>POST /api/compute/sandboxes/</code>. That public key is measured into the VM's kernel command line (<code>hippius.sandbox_owner_pk</code>) and bound by AMD SEV-SNP attestation.</li>
  <li><strong>Single-use 30-second L4 tunnel tickets:</strong> for each data-plane connection, <code>hippius</code> calls <code>POST /api/compute/sandboxes/&lt;id&gt;/tunnel-ticket/</code> (authenticated with your <code>sandbox</code> PAT or <code>btauth/1</code>) to mint a single-use <code>30s</code> <code>&#123;ticket, ws_url, expires_in&#125;</code> and opens an authenticated binary WebSocket L4 byte tunnel to <code>wss://api.hippius.com/ws/compute/sandboxes/&lt;id&gt;/tunnel/?ticket=&lt;ticket&gt;</code>.</li>
  <li><strong>Local hardware verification before any data flows:</strong> before sending a single command, secret, port-forward request, or file byte, <code>hippius</code> locally verifies the sandbox's 1184-byte AMD SEV-SNP report against pinned AMD <code>ARK -&gt; ASK -&gt; VCEK</code> certificates, recomputes the 64-byte <code>REPORT_DATA</code> digest (<code>SHA-512("HIPPIUS_SANDBOX_AGENT_V1" || u16_be(len(vm_id)) || vm_id || agent_ed25519_pk || ratls_spki_sha256 || secrets_kem_pk || attest_nonce)</code>), checks the launch measurement and <code>hippius.sandbox_owner_pk</code> in <code>measured_cmdline</code>, and completes an <strong>inner end-to-end TLS 1.3 mTLS (Ed25519)</strong> handshake inside the raw L4 byte stream pinned to <code>ratls_spki_sha256</code>.</li>
  <li><strong>Zero inner TLS termination &amp; zero plaintext visibility:</strong> neither Cloudflare, nor the isolated <code>sandbox-tunnel</code> gateway, nor <code>sandbox-bridge</code> terminates the inner TLS 1.3 mTLS session or holds any keys. Hippius sees only connection metadata (authenticated user, target sandbox, open/close timestamps) and encrypted TLS ciphertext byte volume/timing — never plaintext commands, <code>stdin</code>/<code>stdout</code>/<code>stderr</code>, environment variables, secrets, port-forwarded HTTP traffic, or files.</li>
</Unordered>

### Optional: Direct Private-Network Mode (`--direct`) {#optional-direct-private-network-mode-direct}

Advanced users who prefer zero relay hop can enroll their workstation in their **isolated private network** (WireGuard overlay) and pass `--direct` to `hippius sandbox create`, `exec`, `jobs`, `cp`, `ls`, `rm`, or `forward` to connect straight to `https://<wt0_ip>:8443` without calling `tunnel-ticket/`. Once a sandbox reaches `ready`, `GET /api/compute/sandboxes/<id>/` attempts non-blocking `t+0s` hydration of `wt0_ip` and `agent_endpoint` (`https://<wt0_ip>:8443`), leaving both `null` until peer resolution succeeds without conflict:

1. **Request a one-off setup key** when launching a sandbox (requires `compute` or `account` PAT scope alongside `sandbox`, capped at `6` setup keys/hour per account, returned in `netbird_setup` with `Cache-Control: no-store`):
   ```bash
   hippius sandbox create --template python-3.12 --request-netbird-setup-key --yes
   ```
2. **Enroll your workstation once** using the `netbird_setup` key returned in the `201 Created` response:
   ```bash
   sudo netbird up --setup-key <SETUP_KEY> --management-url https://vpn.hippius.network
   ```
3. **Pass `--direct`** on data-plane commands to connect directly to `https://<wt0_ip>:8443` over WireGuard using the exact same local SEV-SNP verification and end-to-end TLS 1.3 mTLS Ed25519 handshake:
   ```bash
   hippius sandbox exec <sandbox_id> --direct -- python3 -c "print('direct WireGuard mTLS')"
   hippius sandbox cp ./job.py <sandbox_id>:/workspace/job.py --direct
   ```

---

## `hippius sandbox` CLI Reference (`0.29+`)

Commands that start, pause, resume, promote, or extend billed compute (`create`, `stop`, `start`, `convert-to-vm`, `extend`), terminate a background job (`jobs kill`), or destroy a sandbox (`delete`) require `--yes` in non-interactive scripts. Add `--json` (`--output json`) to force machine-readable JSON output in interactive terminals (`hippius` switches to JSON automatically on pipes, in CI, or when `AI_AGENT` is set), or `--dry-run` to preview requests without sending them.

### `hippius sandbox create`

Launch a dedicated AMD SEV-SNP sandbox VM (ephemeral by default, or resumable with `--persistent`), register your local `owner_ed25519_pk`, poll `GET /api/compute/sandboxes/<id>/` every `1.5s` until `status` reaches `ready` (stopping immediately if `status` enters `failed` or `stopped`), verify the SEV-SNP attestation report locally, and — if `--env` flags are provided — deliver them directly to the guest over end-to-end TLS 1.3 mTLS (`POST /v1/secrets`).

```bash
hippius sandbox create \
  [--template ubuntu-24.04|python-3.12|node-22] \
  [--flavor nano|small|medium|large] \
  [--region <CC>] \
  [--ttl <60..86400>] \
  [--persistent] \
  [--env KEY=VALUE ...] \
  [--idempotency-key <KEY>] \
  [--owner-key-file <PATH>] \
  [--direct] \
  [--request-netbird-setup-key] \
  [--wait | --no-wait] \
  [--wait-timeout <1..3600>] \
  --yes
```

- `--template`: guest template (`ubuntu-24.04` default, `python-3.12`, or `node-22`).
- `--flavor`: sandbox size (`nano` `$0.020/hr` · `$0.0000054/sec`, `small` default `$0.039/hr` · `$0.0000109/sec`, `medium` `$0.078/hr` · `$0.0000216/sec`, or `large` `$0.155/hr` · `$0.0000429/sec`). Promo-credit trial accounts can launch `nano` or `small` (`<= 3600s` TTL).
- `--region`: optional two-letter ISO 3166-1 country code (for example `DE` or `FR`).
- `--ttl`: active runtime window in seconds (`60..86400`, server default `900`; capped at `3600` on promo-trial sandboxes). On `--persistent` sandboxes, reaching `expires_at` auto-pauses (`stop`) the sandbox instead of deleting its VM and disk.
- `--persistent`: create a persistent sandbox (CLI `0.29+`, Full GA accounts; refused on promo-trial accounts with `403 trial_persistent_restricted`) that supports `hippius sandbox stop` (pausing CPU billing while retaining the encrypted disk) and `hippius sandbox start`.
- `--env`: environment variable or secret `KEY=VALUE` (repeatable up to `64` entries / `16 KiB` total; conflicts with `--no-wait`), delivered end-to-end encrypted to the attested guest's `:8443` (`/v1/secrets`) over TLS 1.3 mTLS — never sent in plaintext to `api.hippius.com`.
- `--idempotency-key`: client idempotency key (`1..128` printable non-space ASCII `0x21..0x7e`) sent as `Idempotency-Key` (`24h` replay window) so a retried `create` replays the stored `201` response instead of launching twice.
- `--owner-key-file`: path to a mode-`0600` Ed25519 owner key file (default `~/.config/hippius/sandbox_owner.key`, auto-generated after confirmation if missing).
- `--direct`: deliver `--env` secrets directly to `https://<wt0_ip>:8443` over your isolated private network instead of the default zero-install encrypted L4 byte tunnel.
- `--request-netbird-setup-key`: optional flag for `--direct` mode only — asks the control plane to mint a short-lived (`600s`) one-off client device setup key in `netbird_setup` (`compute` or `account` scope required).
- `--wait` / `--no-wait`: wait until `status` is `ready` (default) or return immediately after `201 Created` without polling (`--no-wait` conflicts with `--env` and `--wait-timeout`).
- `--wait-timeout`: client poll deadline in seconds (`1..3600`, default `180`).

The answer can hold a one-time secret. Keep the output out of shared logs.

### `hippius sandbox list`

List your account's sandboxes via the control plane, ordered newest first.

```bash
hippius sandbox list \
  [--status pending|booting|attesting|ready|paused|suspended|stopped|failed] \
  [--limit <1..50>]
```

### `hippius sandbox get`

Fetch full control-plane details for one sandbox, including `persistent`, `paused_at`, `converted_vm_id`, `converted_at`, `wt0_ip`, `agent_endpoint` (`https://<wt0_ip>:8443`), `owner_ed25519_pk`, `billed`, `failed_by` (`"platform" | "client" | null`), `is_promo_trial`, timestamped `phases`, `phase_durations`, `billed_seconds`, `estimated_cost`, and the complete `attestation` bundle.

```bash
hippius sandbox get <sandbox_id>
```

### `hippius sandbox exec`

Execute a command inside a `ready` sandbox over end-to-end TLS 1.3 mTLS (`:8443`) — in the foreground, detached in the background (`--detach`), or with an offline-verifiable hardware-attested execution receipt (`--receipt-out`).

```bash
# Foreground direct argv execution (recommended — no shell quoting or injection risks)
hippius sandbox exec <sandbox_id> \
  [--cwd <ABS_PATH>] \
  [--env KEY=VALUE ...] \
  [--env-file <PATH> ...] \
  [--timeout <1..3600>] \
  [--receipt-out <NEW_PATH>] \
  [--owner-key-file <PATH>] \
  [--direct] \
  -- <PROG> [<ARGS>...]

# Detached background job (returns job_id & pid immediately)
hippius sandbox exec <sandbox_id> \
  --detach \
  [--cwd <ABS_PATH>] \
  [--env KEY=VALUE ...] \
  [--env-file <PATH> ...] \
  [--shell] \
  [--owner-key-file <PATH>] \
  [--direct] \
  -- <PROG> [<ARGS>...]
```

- `--cwd`: working directory inside the guest (absolute normalized POSIX path without `..`, strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`; default `/workspace`).
- `--env`: per-command `KEY=VALUE` overrides (repeatable up to `64` entries) sent inside end-to-end TLS 1.3 mTLS to the guest.
- `--env-file`: a mode-`0600` JSON object of variable names to string values, sent the same way as `--env` without putting a value on the command line. Use it for secrets. Repeatable; a name given twice, in `--env` or in a file, is refused.
- `--timeout`: foreground execution timeout in seconds (`1..3600`, default `60`; conflicts with `--detach`).
- `--shell`: joins trailing arguments and runs them under `/bin/bash -lc`. Without `--shell`, trailing arguments execute directly as an `argv` vector without a shell.
- `--detach`: launches `CMD` in a detached background process group recorded under `/tmp/.hippius-jobs/<job_id>/` (`0700`) inside the guest and returns `{"job_id": "job_...", "sandbox_id": "...", "pid": 1234, "status": "running"}` immediately (conflicts with `--timeout` and `--receipt-out`).
- `--receipt-out` *(alias `--receipt-file`)*: writes a mode-`0600` Ed25519-signed `hippius.sandbox-exec-receipt.v1` JSON receipt to a new local path (exclusive create, refuses existing files and symlinks; conflicts with `--detach`).
- `--owner-key-file` / `--direct`: Ed25519 owner key path and optional direct private-network transport.

`hippius` exits `1` when the command in the sandbox exits non-zero, whatever its code. The command's own code is in the error message and in `error.details.exit_code`, with its `stdout` and `stderr`. A command that runs past `--timeout` is stopped and reported as a `timeout` error.

The `--env-file` must sit in a directory only you can write. On Linux distributions whose new directories are group-writable, run `chmod 700 .` first.

Interrupting a foreground `exec` (Ctrl-C or SIGTERM) does not stop the command: it keeps running in the sandbox until it exits or `--timeout` ends it. Since `hippius` 0.33.0 the CLI says so before it exits: an `unavailable` error with `side_effects: partial`, `sandbox_id` and `timeout_s` in `details`, and a hint to find the command with `hippius sandbox exec <sandbox_id> -- ps -eo pid,etime,args` and stop it with `hippius sandbox exec <sandbox_id> -- kill <pid>`. Older versions exit silently.

### `hippius sandbox jobs` (`list` | `get` | `logs` | `kill`)

Manage detached background jobs started with `hippius sandbox exec <sandbox_id> --detach` inside `/tmp/.hippius-jobs/` over end-to-end TLS 1.3 mTLS:

```bash
# List all detached jobs in the sandbox (job_id, pid, status, exit_code, cmd, cwd, started_at, log byte sizes)
hippius sandbox jobs list <sandbox_id> [--owner-key-file <PATH>] [--direct]

# Inspect live status (running | succeeded | failed | killed | lost) and exit_code of one job
# (lost: the job is gone with no exit code and was not stopped by `jobs kill`; CLI 0.31.0+)
hippius sandbox jobs get <sandbox_id> <job_id> [--owner-key-file <PATH>] [--direct]

# Read captured stdout.log (or stderr.log with --stderr), optionally limited to the last N lines
hippius sandbox jobs logs <sandbox_id> <job_id> \
  [--tail <1..100000>] \
  [--stderr] \
  [--owner-key-file <PATH>] \
  [--direct]

# Terminate a running background job's process group (SIGTERM -> SIGKILL; alias `cancel`, requires --yes)
hippius sandbox jobs kill <sandbox_id> <job_id> [--owner-key-file <PATH>] [--direct] --yes
```

### `hippius sandbox forward`

Bind a local loopback listener (`127.0.0.1` or `::1`) and tunnel traffic over your verified end-to-end `:8443` RA-TLS mTLS connection to `127.0.0.1:<remote_port>` inside the guest CVM — with **zero public IP or inbound port exposed on the sandbox**.

```bash
# Shorthand LOCAL_PORT:REMOTE_PORT mapping
hippius sandbox forward <sandbox_id> 8080:8000 \
  [--bind 127.0.0.1] \
  [--max-connections <1..1000000>] \
  [--allow-host <HOST> ...] \
  [--owner-key-file <PATH>] \
  [--direct]

# Explicit flags (--local-port 0 lets the OS assign a free local loopback port)
hippius sandbox forward <sandbox_id> \
  --local-port 0 \
  --remote-port 8000 \
  [--max-connections 10]
```

- `<LOCAL_PORT>:<REMOTE_PORT>` *(or `--local-port <0..65535> --remote-port <1..65535>`)*: local loopback port (`0` picks an ephemeral OS port) mapped to `127.0.0.1:<REMOTE_PORT>` inside the sandbox.
- `--bind`: local loopback IP address (`127.0.0.1` default, or `::1`; non-loopback addresses are refused so forwarded services are never exposed to your LAN).
- `--max-connections`: stop and exit `0` after relaying `N` requests (`1..1,000,000`); a connection that sends nothing or is refused does not count. Useful in tests and health probes.
- `--allow-host` *(repeatable)*: an HTTP request is relayed only when its `Host` is `localhost`, an address in `127.0.0.0/8`, or `::1` (any port), or a name given here, such as `app.localhost`; any other `Host` gets `403`. Requests with no `Host` and non-HTTP bytes are relayed.

Each connection carries one request and one answer (up to 4 MiB in, 16 MiB out, within 60 seconds), with no keep-alive; WebSockets get `501`, and SSH or MySQL do not work. See [Reach a port inside a sandbox](/use/compute/sandboxes#ports).

### `hippius sandbox verify-receipt`

Verify a `hippius.sandbox-exec-receipt.v1` JSON receipt **completely offline (`auth: none`, zero network requests, no API token required)**:

```bash
hippius sandbox verify-receipt \
  --receipt-file ./receipt.json \
  --expected-owner-pk <64_LOWERCASE_HEX> \
  [--expected-measurement <96_LOWERCASE_HEX>]
```

- Verifies the embedded AMD `ARK -> ASK -> VCEK` hardware certificate chain against compiled-in AMD Milan, Genoa, and Turin root certificates.
- Verifies the ECDSA P-384 signature on `snp_report_b64` (`VMPL == 0`, `policy.debug == 0`, `policy.migrate_ma == 0`, and strict TCB SPL floors).
- Recomputes the 64-byte `REPORT_DATA` binding to `ratls_spki_sha256` and `vm_id`, checks `hippius.sandbox_owner_pk` and `hippius.vm_id` in `measured_cmdline`, and verifies the owner's Ed25519 `HIPPIUS_SANDBOX_EXEC_RECEIPT_V1` signature over `argv`, `stdin_sha256`, `stdout_sha256`, `stderr_sha256`, `exit_code`, `duration_ms`, and `executed_at`.
- `--expected-owner-pk` is required (CLI `0.29+`): the Ed25519 public key of the sandbox owner whose receipt this must be (`owner_ed25519_pk` in `hippius sandbox get`), taken from that owner, not from the receipt. Without it the command exits `2` (`usage`). Add `--expected-measurement` to pin the launch measurement too. Exits `0` when valid and `1` on any tamper or mismatch.

### `hippius sandbox cp` (`512 MiB` Chunked Uploads & Downloads)

Copy regular files up to **`512 MiB`** in either direction between your local machine and a `ready` sandbox over end-to-end TLS 1.3 mTLS (`:8443`). Exactly one side must be `<sandbox_id>:/abs/path` (strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`) and the other a local file path (prefix local filenames containing `:` with `./`).

```bash
# Upload a local file (up to 512 MiB, streamed in 12 MiB chunks over a single verified RA-TLS pin)
hippius sandbox cp ./dataset.parquet sbx_0123456789abcdef01234567:/workspace/dataset.parquet \
  [--owner-key-file <PATH>] \
  [--direct]

# Download a remote file up to 512 MiB (<= 16 MiB single read, automatic 12 MiB chunked fallback up to 512 MiB)
hippius sandbox cp sbx_0123456789abcdef01234567:/workspace/model.bin ./model.bin \
  [--owner-key-file <PATH>] \
  [--direct]
```

`--mode` doesn't work in `hippius` 0.33.0: the upload is refused with `invalid files/write JSON body`. Upload without it, then `hippius sandbox exec <sandbox_id> -- chmod 755 /workspace/<file>`.

<Unordered>
  <li><strong>Single-attestation <code>12 MiB</code> streaming chunks:</strong> <code>hippius</code> verifies the AMD SEV-SNP <code>ARK -&gt; ASK -&gt; VCEK</code> chain and pins <code>ratls_spki_sha256</code> once at the start of <code>cp</code>, reusing the verified endpoint across all <code>12 MiB</code> upload or download chunks up to <code>512 MiB</code>.</li>
  <li><strong>Local &amp; guest file safety guards:</strong> locally, <code>hippius</code> walks parent directories with <code>O_DIRECTORY | O_NOFOLLOW</code> so symbolic links are strictly rejected, and refuses local credential files (<code>config.toml</code>, <code>sandbox_owner.key</code>, and AWS CLI credentials). Inside the guest, paths are confined to <code>/workspace</code>, <code>/home/sandbox</code>, and <code>/tmp</code> with symlink-escape and regular-file checks enforced before chunked reads.</li>
  <li><strong>Atomic private downloads:</strong> writes downloaded bytes atomically to a new local file with mode <code>0600</code> inside a parent directory private to the current user (use <code>./&lt;file&gt;</code> or <code>$HOME/...</code>, never a world-writable <code>01777</code> directory such as <code>/tmp</code>), refusing to overwrite an existing file or follow a symlink.</li>
</Unordered>

### `hippius sandbox ls`

List entries (`name`, `type`, `size`, `mode`, `mtime`) inside a guest directory confined to `/workspace`, `/home/sandbox`, or `/tmp` (default `/workspace`) over end-to-end TLS 1.3 mTLS.

```bash
hippius sandbox ls <sandbox_id> [<ABS_PATH>] [--owner-key-file <PATH>] [--direct]
```

### `hippius sandbox rm`

Delete a file inside `/workspace`, `/home/sandbox`, or `/tmp` over end-to-end TLS 1.3 mTLS. The file cannot be restored, so the command needs `--yes`.

```bash
hippius sandbox rm <sandbox_id> <ABS_PATH> [--owner-key-file <PATH>] [--direct] --yes
```

### `hippius sandbox stop`

Pause a `ready` persistent sandbox (`--persistent` / `persistent: true`) via `POST /api/compute/sandboxes/<sandbox_id>/stop/`. Powers off the underlying SEV-SNP VM, closes the active compute billing interval (**pausing CPU compute billing while retaining the encrypted disk**), sets `status` to `"paused"` and `paused_at` to the current timestamp, and clears `expires_at` (`null`). Requires `--yes` in non-interactive runs.

```bash
hippius sandbox stop <sandbox_id> --yes
```

### `hippius sandbox start`

Resume a `paused` persistent sandbox via `POST /api/compute/sandboxes/<sandbox_id>/start/`. Checks account balance and compute runway, boots the SEV-SNP VM back up, waits for the guest agent to reconnect and re-attest (`status` reaching `"ready"`, unless `--no-wait` is passed), and sets a fresh active window `expires_at = now + ttl_seconds`. Per-second compute billing resumes once `status` reaches `"ready"`. Requires `--yes` in non-interactive runs.

```bash
hippius sandbox start <sandbox_id> \
  [--wait | --no-wait] \
  [--wait-timeout <1..3600>] \
  --request-timeout 180 \
  --yes
```

A resume can take longer than the default 30-second request timeout (`--request-timeout`). `start` then exits with a `timeout` error, but the sandbox keeps resuming: check `hippius sandbox get <sandbox_id>` before you retry.

### `hippius sandbox extend`

Add `--ttl <60..86400>` seconds to an active sandbox's `expires_at` timestamp via the control plane, up to the account's total lifetime ceiling (`<= 86,400s` from `created_at` on Full GA accounts, or `<= 3,600s` total lifetime on promo-trial sandboxes). Requires `--yes`.

```bash
hippius sandbox extend <sandbox_id> --ttl <60..86400> --yes
```

### `hippius sandbox convert-to-vm` (`0.29+`) {#hippius-sandbox-convert-to-vm}

Promote a `ready` or `paused` sandbox into a full Ubuntu 24.04 LTS Confidential VM (`root`/`sudo`, OpenSSH, Web Terminal, scheduled encrypted backups, port exposure, and no 24h TTL) end-to-end without Hippius ever seeing plaintext files. Requires `--yes` in non-interactive runs (supports `--dry-run`), a PAT with both `sandbox` and `compute` scopes, and standard paid VM 24-hour compute runway.

```bash
hippius sandbox convert-to-vm <sandbox_id> \
  [--name <NAME>] \
  [--flavor <FLAVOR>] \
  [--ssh-key-id <ID> ...] \
  [--ssh-identity-file <PATH>] \
  [--sealed] \
  [--passphrase-stdin] \
  [--keep-sandbox] \
  [--skip-files] \
  [--force-new] \
  [--no-wait] \
  [--wait-timeout <1..3600>] \
  [--owner-key-file <PATH>] \
  [--direct] \
  --yes
```

- `--name`: optional name (`<= 64` chars) for the created VM (defaults to `metadata.name` or `from-<sandbox_id_prefix>`).
- `--flavor`: optional non-sandbox VM flavor (when omitted, automatically selects the best active public VM flavor matching or exceeding the sandbox's vCPU, memory, and disk in the same disk tier — a `nano` sandbox promotes to a `small` Confidential VM, `1 vCPU / 4 GiB / 40 GiB`, by default).
- `--ssh-key-id` / `--ssh-identity-file`: saved account SSH key ID(s) or local OpenSSH private key path. When omitted, `hippius` uses (or auto-generates with mode `0600`) `~/.config/hippius/vm_ssh/id_ed25519` and passes its `.pub` key in `POST /api/compute/sandboxes/<sandbox_id>/convert-to-vm/` so conversion works with zero pre-uploaded SSH keys.
- `--sealed` / `--passphrase-stdin`: launch the new VM in [Zero-KBS Customer-Held Key mode](/use/compute/sealed-customer-keys) (`key_mode="customer"`, `guardian_pubkey` from `~/.config/hippius/seal_vault.json`) and automatically run the 6-gate local SEV-SNP + anti-rollback HPKE unlock when the VM reaches `awaiting_guardian`.
- `--keep-sandbox`: keep the source sandbox instead of calling `DELETE /api/compute/sandboxes/<sandbox_id>/` after file restoration completes.
- `--skip-files`: provision the matching Confidential VM without exporting or restoring `/workspace` and `/home/sandbox`.
- `--force-new`: launch a new VM even if this sandbox was already converted to a VM that is still active (otherwise the API answers `409 already_converted`).
- `--no-wait`: return right after the VM is requested, without waiting for `running` or deleting the source sandbox. It **requires `--skip-files`**, because moving the files needs a running VM; without it the command exits `2` (`usage`).
- `--wait-timeout`: how many seconds to wait for the new VM to reach `running`, `1` to `3600` (default `300`).
- `--owner-key-file`: the mode-`0600` sandbox owner key used to export the files (default `~/.config/hippius/sandbox_owner.key`).
- `--direct`: export the files over your enrolled private network (`https://<wt0_ip>:8443`) instead of the default L4 tunnel.

What moves, what it costs and what to do when a step fails: see [Converting a sandbox to a VM](/use/compute/sandboxes#converting-a-sandbox-to-a-vm). The compressed archive must be 512 MiB or less, the same limit as `hippius sandbox cp`.

Unless `--skip-files` is set, `hippius` automatically starts a `paused` sandbox, exports a deterministic `.tgz` archive of `/workspace` and `/home/sandbox` over hardware-attested RA-TLS mTLS (`:8443`), verifies the archive `SHA-256` locally inside a `0600` temp directory, deletes the temporary archive in the sandbox, waits for the new VM to reach `running`, streams the archive over end-to-end encrypted OpenSSH (`ProxyCommand="hippius compute vms ssh-proxy <vm_id>"` via single-use `POST /api/compute/vms/<vm_id>/ssh-ticket/`), verifies `sha256sum` inside the new VM, extracts `/workspace` (owned by the VM's login user, `ubuntu` on Ubuntu images) and `/home/sandbox` into that user's home directory (preserving `~/.ssh/authorized_keys`), checks `python-3.12` / `node-22` runtime availability, and outputs:

```json title="Output — hippius sandbox convert-to-vm --output json"
{
  "sandbox_id": "sbx_0123456789abcdef01234567",
  "vm_id": "hipc-12-9a8b7c6d",
  "status": "running",
  "key_mode": "hippius",
  "files_migrated": true,
  "archive_sha256": "3a7bd3e2360a3d29eea436fcfb7e44c735d117c42d1c1835420b6b9942dd4f1b",
  "sandbox_deleted": true,
  "ssh_command": "hippius compute vms ssh hipc-12-9a8b7c6d"
}
```

Connect to the promoted VM (or any running Compute VM) with zero local VPN/private-overlay client and zero paid public IPv4 via **`hippius compute vms ssh`**:

```bash
hippius compute vms ssh <vm_id> \
  [--user <LOGIN>] \
  [--identity-file <PATH>] \
  [--port-forward <SPEC> ...] \
  [-- <REMOTE_CMD> ...]
```

A generated key is saved on your account. After you delete the VM, remove it with `hippius compute ssh-keys delete <key_id> --yes` (`hippius compute ssh-keys list` shows the id).

`hippius compute vms ssh <vm_id>` invokes your system `ssh` client with `-o ProxyCommand="<hippius> compute vms ssh-proxy <vm_id>"` (minting a single-use 60-second HMAC-signed ticket from `POST /api/compute/vms/<vm_id>/ssh-ticket/` without exposing any token in `argv`), defaults to `ubuntu` and `~/.config/hippius/vm_ssh/id_ed25519` (`0600`) when present, and pins the VM's SSH host key (`host_key_fingerprint` or mode-`0600` `~/.config/hippius/vm_ssh/known_hosts`).

### `hippius sandbox delete`

Immediately terminate the sandbox VM via the control plane, stop per-second billing, and destroy the in-RAM LUKS2 disk key. Supports optional `--idempotency-key` for safe deduplicated retries. Requires `--yes`.

```bash
hippius sandbox delete <sandbox_id> [--idempotency-key <KEY>] --yes
```

The delete can take longer than the 30-second default timeout. If it times out, run it again with `--request-timeout 180`, then check the status with `hippius sandbox list`.

---

## Control-Plane REST API (`/api/compute/sandboxes/` & `/api/compute/public-prices/`)

All lifecycle endpoints live under `https://api.hippius.com/api/compute/sandboxes/` and accept `Authorization: Token <hipc_pat_...>` (or hotkey-signed `btauth/1` headers; see [Pay with Gamma](/use/pay-with-gamma#sign-requests)). Always send an explicit `User-Agent` header (for example `my-runner/1.0`) on REST requests.

### Read Public Sandbox Prices (No Auth)

`GET https://api.hippius.com/api/compute/public-prices/` — anonymous (`Cache-Control: public, max-age=60`), includes the top-level `"sandboxes"` array computed dynamically from active `ComputeFlavor` (`SANDBOX_SIZE_FLAVORS`) and `ComputePrice` (`sandbox:<size>` or NVMe VM rate) rows:

```json title="sandboxes[] in GET /api/compute/public-prices/"
"sandboxes": [
  {
    "flavor": "nano",
    "vcpus": 1,
    "memory_mb": 2048,
    "disk_gb": 4,
    "hourly_usd": "0.019589",
    "per_second_usd": "0.000005441",
    "unit_price_base_units_per_hour": "19589041095890410"
  },
  {
    "flavor": "small",
    "vcpus": 1,
    "memory_mb": 4096,
    "disk_gb": 6,
    "hourly_usd": "0.039178",
    "per_second_usd": "0.000010883",
    "unit_price_base_units_per_hour": "39178082191780821"
  },
  {
    "flavor": "medium",
    "vcpus": 2,
    "memory_mb": 8192,
    "disk_gb": 8,
    "hourly_usd": "0.077808",
    "per_second_usd": "0.000021613",
    "unit_price_base_units_per_hour": "77808219178082191"
  },
  {
    "flavor": "large",
    "vcpus": 4,
    "memory_mb": 16384,
    "disk_gb": 8,
    "hourly_usd": "0.154521",
    "per_second_usd": "0.000042922",
    "unit_price_base_units_per_hour": "154520547945205479"
  }
]
```

### `Idempotency-Key` Replay Protection (`POST` & `DELETE`)

Both `POST /api/compute/sandboxes/` and `DELETE /api/compute/sandboxes/<id>/` accept an optional `Idempotency-Key` HTTP header (`1..128` printable non-space ASCII characters `0x21..0x7e`, retained for `24` hours per `(user, method, path)`):

- **Same `Idempotency-Key` + identical request payload:** replays the stored `(status_code, response_json)` without launching or deleting a second time.
- **Same `Idempotency-Key` + different request payload:** returns `409 Conflict` (`{"error": "idempotency_conflict", "detail": "Idempotency-Key was already used with a different request payload."}`).

### Control-Plane Rate Limits (GA)

| Setting / Bucket | Operations Covered | GA Limit |
|---|---|---|
| `SANDBOX_CREATE_RATE_PER_MIN` | `POST /api/compute/sandboxes/` | `10 / min` |
| `SANDBOX_CLIENT_SETUP_KEY_MAX_PER_HOUR` | Optional `--direct` client setup-key issuance in `netbird_setup` (`POST /api/compute/sandboxes/`) | `6 / hour` |
| `SANDBOX_READ_RATE_PER_MIN` | `GET /api/compute/sandboxes/`, `GET /api/compute/sandboxes/<id>/` | `120 / min` |
| `SANDBOX_LIFECYCLE_RATE_PER_MIN` | `DELETE /api/compute/sandboxes/<id>/`, `POST /api/compute/sandboxes/<id>/extend/`, `POST /api/compute/sandboxes/<id>/stop/`, `POST /api/compute/sandboxes/<id>/start/`, `POST /api/compute/sandboxes/<id>/convert-to-vm/`, `POST /api/compute/sandboxes/<id>/tunnel-ticket/` | `60 / min` |

### Create a Sandbox

`POST /api/compute/sandboxes/` (`operationId: compute_sandboxes_create`) — requires `sandbox` scope. Returns `201 Created` (with `Cache-Control: no-store` whenever `netbird_setup` is included).

| Field | Type | Default | Constraints |
|---|---|---|---|
| `owner_ed25519_pk` | string | *required* | 64-character hex Ed25519 public key (32 bytes, normalized to lowercase). Measured into the VM's kernel command line (`hippius.sandbox_owner_pk`) to authenticate your end-to-end TLS 1.3 mTLS connections on `:8443`. |
| `template` | string | `"ubuntu-24.04"` | `"ubuntu-24.04"`, `"python-3.12"`, or `"node-22"`. |
| `size` *(or `flavor`)* | string | `"small"` | `"nano"`, `"small"`, `"medium"`, or `"large"` (promo-trial accounts allowed `"nano"` or `"small"`). If both are sent, they must match. |
| `region` | string | `""` *(any)* | Optional 2-letter ISO 3166-1 country code (`"DE"`, `"FR"`, ...). |
| `ttl_seconds` | integer | `900` | `60..86400` (`60..3600` on promo-trial accounts). On `persistent: true` sandboxes, reaching `expires_at` auto-pauses (`stop`) the sandbox instead of deleting its VM. |
| `persistent` | boolean | `false` | Optional (CLI `0.29+`, Full GA accounts only; refused with `403 trial_persistent_restricted` on promo-trial accounts). Enables `POST .../stop/` (pausing CPU billing while retaining the encrypted disk) and `POST .../start/`. |
| `request_netbird_setup_key` | boolean | `false` | Optional (`--direct` mode only): mint a fresh one-off `600s` client device setup key in `netbird_setup` (requires `network:admin` authority and `compute` or `account` PAT scope; capped at `6 / hour`). Leave `false` for default zero-install L4 tunnel usage. |
| `metadata` | object | `{}` | Map of up to `32` keys (`1..64` chars) to finite scalar JSON values (`str`, `int`, `float`, `bool`, `null`), `<= 8 KiB` serialized. Non-secret organizational labels only (`"env"` is rejected with `400 env_not_supported_via_api`). |
| `wait` | boolean | `false` | Also accepted as query parameter `?wait=true`. Holds the HTTP request up to `wait_timeout_s` waiting for `ready`, `failed`, or `stopped`. |
| `wait_timeout_s` | integer | `30` | `1..30` seconds server-side wait ceiling on the initial `POST`. Poll `GET /api/compute/sandboxes/<id>/` if still `booting` or `attesting`. |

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
  "persistent": false,
  "paused_at": null,
  "converted_vm_id": null,
  "converted_at": null,
  "is_promo_trial": false,
  "billed": true,
  "failed_by": null,
  "owner_ed25519_pk": "0123...64_hex_chars...",
  "wt0_ip": "100.64.12.34",
  "agent_endpoint": "https://100.64.12.34:8443",
  "metadata": { "job_id": "run-42" },
  "created_at": "2026-12-13T10:00:00.120000+00:00",
  "launched_at": "2026-12-13T10:00:01.050000+00:00",
  "ready_at": "2026-12-13T10:00:14.410000+00:00",
  "expires_at": "2026-12-13T10:15:00.120000+00:00",
  "last_heartbeat_at": "2026-12-13T10:00:14.410000+00:00",
  "teardown_requested_at": null,
  "stopped_at": null,
  "phases": {
    "launch_requested": "2026-12-13T10:00:00.120000Z",
    "launched": "2026-12-13T10:00:01.050000Z",
    "guest.agent_ready": "2026-12-13T10:00:14.405000Z",
    "ready": "2026-12-13T10:00:14.410000Z"
  },
  "phase_durations": {
    "control_plane_launch": 0.93,
    "total_ready": 14.285
  },
  "attestation": {
    "verified": true,
    "verdict": "attested",
    "attested_at": "2026-12-13T10:00:14.405000+00:00",
    "product": "Milan",
    "measurement": "4b9f...96_hex_chars...",
    "agent_ed25519_pk": "89ab...64_hex_chars...",
    "ratls_spki_sha256": "e3b0...64_hex_chars..."
  },
  "billed_seconds": 60,
  "estimated_cost": "0.000653",
  "error": "",
  "refusal": {},
  "netbird_setup": {
    "enrolled": true,
    "setup_key": null
  }
}
```

Key billing and failure attribution fields on the serialized Sandbox object:
- **`billed`** (`boolean`): `true` when `billed_seconds > 0` and the sandbox has not received a full suspension refund (always `false` on unbilled platform boot or attestation failures).
- **`failed_by`** (`"platform" | "client" | null`): `null` unless `status == "failed"`; `"platform"` for unbilled boot, placement, or attestation failures (`billed_seconds == 0`) as well as post-`ready` host/VM failures, and `"client"` for client-caused failures.
- **`is_promo_trial`** (`boolean`): `true` when launched under the Promo-Credit Trial tier (`nano` or `small`, `<= 3600s` lifetime cap).
- **`converted_vm_id`** (`string | null`) & **`converted_at`** (`ISO-8601 | null`): populated once `POST /api/compute/sandboxes/<id>/convert-to-vm/` has provisioned a promoted Confidential VM from this sandbox.

### List and Inspect Sandboxes

- **`GET /api/compute/sandboxes/?status=ready&limit=50`** (`operationId: api_compute_sandboxes_list`, scope `sandbox:read` or `sandbox`): returns `{"sandboxes": [...]}` ordered newest-first (`limit`: positive integer clamped to `50` max on REST, default `50`; `status` accepts `pending`, `booting`, `attesting`, `ready`, `paused`, `suspended`, `stopped`, `failed`). List items omit the full attestation evidence blobs.
- **`GET /api/compute/sandboxes/<id>/`** (`operationId: compute_sandboxes_retrieve`, scope `sandbox:read` or `sandbox`): attempts non-blocking `t+0s` hydration of `wt0_ip` and `agent_endpoint` (`https://<wt0_ip>:8443`) when `status == "ready"` (leaving them `null` if peer resolution is not yet available or conflicts) and returns the complete `attestation` bundle (`ratls_cert_b64`, `secrets_kem_pk_b64`, `snp_report_b64`, `vcek_cert_b64`, `attest_nonce`, `measured_cmdline`).

### Mint a Zero-Install L4 Tunnel Ticket

`POST /api/compute/sandboxes/<id>/tunnel-ticket/` — requires `sandbox` PAT scope (`vms` operator role in shared accounts) or hotkey-signed `btauth/1`. Issues a single-use, 30-second L4 WebSocket tunnel ticket (`Cache-Control: no-store`) `{ticket, ws_url, expires_in}` for a `ready` sandbox.

### Extend Sandbox TTL

`POST /api/compute/sandboxes/<id>/extend/` (`operationId: compute_sandboxes_extend_create`) — requires `sandbox` scope. Accepts `{"add_seconds": <int >= 60>}` (or `{"ttl_seconds": <int >= 60>}`, not both). Refuses extending `is_promo_trial` sandboxes past `3,600s` total lifetime (`403 trial_ttl_restricted`), Full GA sandboxes past `created_at + 86,400s` (`400 ttl_ceiling_exceeded`), or `suspended` sandboxes (`409 sandbox_suspended`).

### Pause a Persistent Sandbox (`stop`)

`POST /api/compute/sandboxes/<id>/stop/` — requires `sandbox` scope (`vms` operator role in shared accounts), `persistent == true`, and `status == "ready"`. Powers off the underlying VM, closes the current compute billing interval (**CPU billing paused while the encrypted disk is retained**), sets `status = "paused"`, `paused_at = <now>`, and `expires_at = null`, and returns `200 OK` with the serialized sandbox. When a `persistent == true` sandbox in `ready` passes `expires_at`, the TTL expiry reaper performs this same auto-pause rather than deleting the VM.

### Resume a Persistent Sandbox (`start`)

`POST /api/compute/sandboxes/<id>/start/` — requires `sandbox` scope (`vms` operator role in shared accounts), `persistent == true`, and `status == "paused"`. Verifies account compute balance/runway, boots the underlying SEV-SNP VM (`status` transitions back to `"ready"` once the guest agent reconnects and re-attests), refreshes `expires_at = now + ttl_seconds`, and returns `200 OK` with the serialized sandbox.

### Destroy a Sandbox

`DELETE /api/compute/sandboxes/<id>/` (`operationId: compute_sandboxes_destroy`) — requires `sandbox` scope (supports `Idempotency-Key`). Permanently destroys both ephemeral and persistent sandboxes (`ready` or `paused`), transitions the sandbox to `stopped`, freezes `billed_seconds` at `teardown_requested_at` (subject to the 60-second minimum if `ready_at` was reached), and destroys the VM and its LUKS2 disk.

### Convert a Sandbox to a Full Confidential VM (`convert-to-vm`)

`POST /api/compute/sandboxes/<id>/convert-to-vm/` — requires `sandbox` and `compute` PAT scopes (`vms` `admin` role in shared accounts) or hotkey-signed `btauth/1`. Provisions a standard non-sandbox Confidential VM matching the `ready` or `paused` sandbox (`teardown_requested_at` must be `null`), running all standard Compute VM admission gates (arrears, quotas, and 24-hour paid compute runway), records `converted_vm_id` and `converted_at` on the sandbox, and returns `202 Accepted`. Note that this control-plane endpoint provisions the target VM only; use [`hippius sandbox convert-to-vm`](#hippius-sandbox-convert-to-vm) (or `sbx.convert_to_vm(...)` / `await sbx.convertToVm(...)`) to perform the end-to-end RA-TLS archive export, `POST /api/compute/vms/<vm_id>/ssh-ticket/` OpenSSH restoration, `SHA-256` verification, and source sandbox teardown.

| Field | Type | Default | Constraints |
|---|---|---|---|
| `name` | string | `metadata.name` or `"from-<id_prefix>"` | Optional VM name (`1..64` characters). |
| `flavor` | string | *auto-matched* | Optional active public non-sandbox `ComputeFlavor` (defaults to the best active flavor with `vcpus`, `memory_mb`, and `disk_gb` `>=` the sandbox in `os_disk_tier` — a `nano` sandbox promotes to `small`, `1 vCPU / 4 GiB / 40 GiB`, by default). |
| `image` | string | `"ubuntu"` | Optional Linux distribution image (`"ubuntu"` — Ubuntu 24.04 LTS; `sandbox-*` images are rejected). |
| `ssh_key_ids` | `integer[]` | `[]` | Optional IDs of saved `SSHKey` entries on the account (`GET /api/ssh-keys/`). At least one saved `ssh_key_ids` entry or `ssh_public_key` is required. |
| `ssh_public_key` | string | *optional* | Single OpenSSH public key (for example `"ssh-ed25519 AAAA..."`), validated and registered cleanly when the account has no pre-saved `SSHKey` rows. |
| `os_disk_tier` | string | `sbx.disk_tier` (`"nvme"`) | Optional OS disk tier (`"nvme"`, `"ssd"`, `"hdd"`). |
| `region` | string | `sbx.region` | Optional 2-letter ISO 3166-1 country code. |
| `key_mode` | string | `"hippius"` | `"hippius"`, `"customer"`, or `"split"` (see [Sealed VMs](/use/compute/sealed-customer-keys)). |
| `guardian_pubkey` | string | *required if `customer`/`split`* | 64-character lowercase hex Ed25519 guardian public key when `key_mode` is `"customer"` or `"split"`. |
| `public_ip` | boolean | `false` | Attach a dedicated public IPv4 (`$0.005/hr`). Leave `false` for zero-install `hippius compute vms ssh <vm_id>`. |
| `open_ssh` | boolean | `false` (`true` if `public_ip` is `true`) | Defaults to `false` when `public_ip` is `false`, and defaults to `true` when `public_ip` is `true` (matching `POST /api/compute/vms/`, so `{"public_ip": true}` opens TCP port `22` on the public IP unless `"open_ssh": false` is passed). |
| `backup_interval` | `string \| null` | `null` | Optional scheduled encrypted backup interval. |
| `force_new` | boolean | `false` | Set `true` to provision another VM if `converted_vm_id` already points to an active non-failed VM (otherwise returns `409 already_converted`). |

```json title="202 Accepted — POST /api/compute/sandboxes/<id>/convert-to-vm/"
{
  "sandbox_id": "sbx_0123456789abcdef01234567",
  "sandbox_template": "python-3.12",
  "converted_at": "2026-12-14T15:00:00.000000+00:00",
  "vm": {
    "vm_id": "hipc-12-9a8b7c6d",
    "name": "from-sbx_0123456789ab",
    "status": "pending",
    "flavor": "small",
    "image": "ubuntu",
    "key_mode": "hippius"
  }
}
```

### Mint a Single-Use VM SSH Relay Ticket (`ssh-ticket`)

`POST /api/compute/vms/<vm_id>/ssh-ticket/` — requires `compute` PAT scope (`vms` `operator` role in shared accounts; rate-limited to `<= 30 / min` per user). Requires a user-owned standard VM in `status == "running"` (`power_state != "stopped"`, private overlay address ready; returns `409 vm_not_ready` while still booting or stopped, and `404` on managed databases, Kubernetes nodes, runners, App Engine, or sandbox VMs). Mints a single-use, 60-second HMAC-SHA256 signed ticket (`{ticket, ws_url, vm_id, default_user, host_key_fingerprint, expires_in}`) consumed by `hippius compute vms ssh-proxy <vm_id>` over `wss://api.hippius.com/ws/compute/vms/<vm_id>/terminal/?ticket=<ticket>`.

---

## Common Error and Refusal Codes

| HTTP Status | `code` / `error` | Cause & Resolution |
|---|---|---|
| `400` | `invalid_status` / `invalid_limit` | Invalid `--status` / `?status=` filter value, or non-numeric / `<= 0` `?limit=` query parameter (values `> 50` on REST are clamped to `50`; CLI `--limit` enforces `1..50`). |
| `400` | `ttl_ceiling_exceeded` / `invalid_ttl` | `ttl_seconds` outside `60..86400`, or `extend` would push `expires_at` past `created_at + max_ttl_seconds`. |
| `400` | `env_not_supported_via_api` | `"env"` was sent in `POST /api/compute/sandboxes/`; deliver environment variables and secrets directly over `:8443` mTLS (`hippius sandbox create --env ...` or `POST /v1/secrets`). |
| `402` | `payment_history_required` | Account has no settled real-money purchase `>= $1.00` and does not qualify for Promo-Credit Trial. Top up `$1+` via [Billing](/use/console/billing), `x402` USDC, or [Gamma](/use/pay-with-gamma). |
| `402` | `compute_runway` / `compute_arrears` | Balance is below the 24-hour compute runway (or 1h `nano`/`small` promo-trial minimum) or has unpaid compute usage. Top up your balance. |
| `402` | `daily_spend_limit_reached` | Account reached its UTC-day sandbox spend cap (`25` credits/day default). Contact support to raise it. |
| `403` | `active_account_required` | Uncredited `$0` account blocked by the platform active-account gate. Returns `how_to_activate` (`min_usd: 1`, `rails: ["x402", "gamma", "tao", "halpha", "card"]`, `docs`); pay `$1+` on any crypto rail or `$5+` by card to unlock `10 h/month` free `nano` sandboxes and Full GA. |
| `409` / `503` | `sandbox_preempted` | Preemptible free-allowance `nano` sandbox evicted after a 12s guest `SIGTERM` warning to make room for paid demand (your first free sandbox per payer is protected with `preemptible: false` for 30 minutes). Includes `retry_after_s` and `upgrade_url`. |
| `403` | `trial_flavor_restricted` | Promo-Credit Trial account requested `medium` or `large` (`nano` and `small` allowed during trial; top up `$1+` to unlock all sizes). |
| `403` | `trial_ttl_restricted` | Promo-Credit Trial `ttl_seconds > 3600` or `extend` would exceed `3,600s` (1 hour) total lifetime. |
| `403` | `trial_persistent_restricted` | Promo-Credit Trial account requested `persistent: true` (`--persistent`). Promo trials are ephemeral only; top up `$1+` to unlock Persistent Sandboxes (`stop` / `start`). |
| `403` | `account_blocked` / `sandboxes_disabled_for_account` | Account is restricted or sandbox concurrency is set to `0`. |
| `409` | `idempotency_conflict` | `Idempotency-Key` was already used within the last `24h` with a different request payload. Generate a fresh key per distinct request. |
| `409` | `sandbox_not_active` / `sandbox_suspended` | Operation requires an active `ready` sandbox (`extend` refused while `suspended` or terminal). |
| `409` | `invalid_state` | `POST .../convert-to-vm/` called on a sandbox not in `ready` or `paused` (or already tearing down). |
| `409` | `already_converted` | Sandbox was already promoted to an active non-failed VM (`converted_vm_id` returned in response); pass `"force_new": true` to launch another VM. |
| `410` | `sandbox_expired` | Sandbox TTL elapsed and the VM was torn down. Launch a new sandbox. |
| `429` | `trial_concurrency_limit` | Promo-Credit Trial accounts allow `1` concurrent active sandbox. Delete the active sandbox or top up `$1+` for multi-sandbox concurrency. |
| `429` | `trial_daily_account_limit` / `trial_subnet_rate_limit` | Reached the Promo-Credit Trial rolling 24h account cap (`3` launches/24h) or rolling 1h `/24` IPv4 / `/56` IPv6 subnet cap (`5` launches/h). Top up `$1+` to unlock Full GA limits. |
| `429` | `concurrency_limit` / `daily_creation_limit_reached` | Reached Full GA account `max_concurrent` (`3` default) or `50` creations/UTC day (`250` staff-approved). |
| `429` | `sandbox_churn_blocked` | `>= 10` rapid teardowns (`< 30s` lifetime, or pre-`ready` teardowns) within 15 minutes (`900s`); failed boots do not count. |
| `429` | `rate_limited` | Per-minute control-plane request rate exceeded (`10/min` create, `120/min` read, `60/min` lifecycle). Back off and retry. |
| `503` | `trial_global_cap_reached` | Platform-wide 24h Promo-Credit Trial circuit breaker reached (`100` launches/24h). Any `$1+` top-up unlocks Full GA immediately without trial caps. |
| `503` | `sandboxes_disabled` / `flavor_unavailable` / `balance_unavailable` | Sandboxes feature flag disabled or transient fail-closed control-plane check. Retry shortly. |
