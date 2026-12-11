---
id: cli-and-api
title: Sandbox CLI and REST API Reference
sidebar_label: CLI and REST API
slug: /use/compute/sandboxes/cli-and-api
unlisted: true
displayed_sidebar: docsSidebar
description: Authenticate with opt-in sandbox and sandbox:read personal access token scopes, manage confidential sandboxes with hipc sandbox, and integrate directly with the /api/compute/sandboxes/ v1 REST API.
---

import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Manage Confidential Sandboxes from the terminal with [`hipc`](/cli/usage) (`0.20+`) or directly over HTTPS at `https://api.hippius.com/api/compute/sandboxes/`. This page covers opt-in Personal Access Token (PAT) scopes, every `hipc sandbox` subcommand, and the complete REST API v1 contract.

## Authentication and Opt-In PAT Scopes

Confidential Sandboxes enforce dedicated **explicit opt-in** Personal Access Token (`hipc_pat_...`) scopes: `"sandbox"` and `"sandbox:read"`.

:::warning Explicit opt-in required — not covered by `compute` or `read`
- `hipc auth login --web` requests `billing,compute,read,registry,storage` by default and **does not** include `sandbox` or `sandbox:read`.
- A scoped PAT carrying `"compute"` or `"read"` does **not** grant access to `/api/compute/sandboxes/` and is refused with `403 Forbidden` (`required_scope: "sandbox"` or `"sandbox:read"`).
:::

### Sign In with Sandbox Scopes

Include `sandbox` (or `sandbox:read` for read-only inventory tokens) when signing in with `hipc`:

```bash
# Full everyday CLI profile plus sandbox execution access
hipc auth login --web --scopes billing,compute,read,registry,storage,sandbox

# Least-privilege token dedicated strictly to sandbox execution (for CI or workers)
hipc auth login --no-browser --scopes sandbox --label sandbox-worker

# Read-only monitoring token (list and inspect sandboxes only; cannot exec or read guest files)
hipc auth login --no-browser --scopes sandbox:read --label sandbox-monitor

# Verify active token ID, label, and granted scopes
hipc auth status
```

For headless or REST integrations, pass the token in the `Authorization` header (and add `X-Hippius-Account: acct_...` when acting in a [shared account](/use/console/team)):

```bash
Authorization: Token hipc_pat_YOUR_SCOPED_TOKEN
```

### PAT Scope Matrix

Note that reading files inside the guest (`GET .../files/`, `GET .../files/list/`) and polling asynchronous execution output (`GET .../exec/<exec_id>/`) require the full **`sandbox`** scope — never `sandbox:read` — because guest files and command output can contain sensitive runtime data inside the VM. `sandbox:read` tokens and non-owner actors (shared-account members acting via `X-Hippius-Account`) also use a separate rate-limit bucket at **half** the standard limit.

| Endpoint | Accepted PAT Scope(s) | Shared Account Role |
|---|---|---|
| `GET /api/compute/sandboxes/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `GET /api/compute/sandboxes/<id>/` | `sandbox:read` or `sandbox` | `vms` viewer |
| `POST /api/compute/sandboxes/` | `sandbox` | `vms` admin |
| `DELETE /api/compute/sandboxes/<id>/` | `sandbox` | `vms` admin |
| `POST /api/compute/sandboxes/<id>/extend/` | `sandbox` | `vms` operator |
| `POST /api/compute/sandboxes/<id>/exec/` | `sandbox` | `vms` operator |
| `GET /api/compute/sandboxes/<id>/exec/<exec_id>/` | `sandbox` *(not `sandbox:read`)* | `vms` operator |
| `PUT /api/compute/sandboxes/<id>/files/` | `sandbox` | `vms` operator |
| `GET /api/compute/sandboxes/<id>/files/` | `sandbox` *(not `sandbox:read`)* | `vms` operator |
| `GET /api/compute/sandboxes/<id>/files/list/` | `sandbox` *(not `sandbox:read`)* | `vms` operator |
| `POST /api/compute/sandboxes/<id>/secrets/` | `sandbox` | `vms` operator |

---

## `hipc sandbox` CLI Reference

Install or upgrade `hipc` (`github.com/thenervelab/hippius-cli`; see [CLI and SDKs](/cli/usage)). Commands that start or extend billed compute (`create`, `extend`) or destroy data (`kill`) require `--yes` in non-interactive scripts. Add `--json` to force machine-readable JSON output in interactive terminals (`hipc` switches to JSON automatically on pipes or in CI).

### `hipc sandbox create`

Launch a dedicated AMD SEV-SNP sandbox VM and poll `GET /api/compute/sandboxes/<id>/` every `1.5s` until `status` reaches `ready` (stopping immediately if `status` enters `failed` or `stopped`).

```bash
hipc sandbox create \
  [--template ubuntu-24.04|python-3.12|node-22] \
  [--flavor small|medium|large] \
  [--ttl <60..86400>] \
  [--region <CC>] \
  [--env KEY=VALUE ...] \
  [--wait | --no-wait] \
  [--wait-timeout <1..3600>] \
  --yes
```

- `--template`: guest template (`ubuntu-24.04` default, `python-3.12`, or `node-22`).
- `--flavor`: sandbox size (`small` default, `medium`, or `large`). Note: the CLI flag is `--flavor`; the REST API accepts either `"size"` or `"flavor"` plus `"metadata"`.
- `--ttl`: lifetime in seconds from creation (`60..86400`, server default `900`).
- `--region`: optional two-letter ISO 3166-1 country code (for example `DE` or `FR`).
- `--env`: non-secret environment variable `KEY=VALUE` (`^[A-Za-z_][A-Za-z0-9_]{0,127}$`), repeatable up to `64` entries (`<= 16 KiB` total). Never pass secrets here.
- `--no-wait`: return immediately after `201 Created` without polling for `ready`.
- `--wait-timeout`: client poll deadline in seconds (`1..3600`, default `180`). Polling stops on `ready`, `failed`, or `stopped`; if polling times out or ends in `failed` or `stopped`, `hipc` still preserves the last sandbox JSON document so `sandbox_id` is never lost.

### `hipc sandbox list`

List your account's sandboxes, ordered newest first.

```bash
hipc sandbox list \
  [--status pending|booting|attesting|ready|suspended|stopped|failed] \
  [--limit <1..50>]
```

- `--status`: optional lifecycle filter (includes `suspended`).
- `--limit`: maximum items requested (`1..50`, default `50`).

### `hipc sandbox get`

Fetch full details for one sandbox, including timestamped `phases`, `phase_durations`, `billed_seconds`, `estimated_cost`, and the complete `attestation` bundle (1184-byte SEV-SNP report `snp_report_b64`, AMD `vcek_cert_b64`, 48-byte hex `measurement`, `product`, `ratls_cert_b64`, `ratls_spki_sha256`, `secrets_kem_pk_b64`, and pinned `agent_ed25519_pk`).

```bash
hipc sandbox get <sandbox_id>
```

### `hipc sandbox exec`

Execute a command inside a `ready` sandbox. Commands with `--timeout <= 25` (the default) return synchronously in a single `200 OK` response; commands with `--timeout > 25` (`26..300`s) are automatically dispatched asynchronously by the API (`202 Accepted`) and polled transparently by `hipc` until completion.

```bash
# Direct argv execution (recommended — no shell quoting or injection risks)
hipc sandbox exec <sandbox_id> \
  [--cwd <ABS_PATH>] \
  [--env KEY=VALUE ...] \
  [--timeout <1..300>] \
  -- <PROG> [<ARGS>...]

# Shell execution under /bin/bash -lc (timeout > 25s auto-dispatches 202 and polls transparently)
hipc sandbox exec <sandbox_id> \
  [--cwd /workspace] \
  [--timeout 120] \
  --shell -- "python3 -m unittest discover -s tests"
```

- `--cwd`: working directory inside the guest (absolute normalized POSIX path without `..`, strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`; default `/workspace`).
- `--env`: per-command non-secret `KEY=VALUE` overrides (repeatable up to `64` entries, `<= 16 KiB`).
- `--timeout`: execution timeout in seconds (`1..300`, server default `25`). When `--timeout > 25`, the server automatically returns `202 Accepted` and `hipc` polls `GET .../exec/<exec_id>/` transparently until the command finishes.
- `--shell`: joins trailing arguments and runs them under `/bin/bash -lc` (`<= 64 KiB`). Without `--shell`, trailing arguments (`1..256` items, `<= 64 KiB`) execute directly as an `argv` vector without a shell.
- **Output & exit status**: in text mode at a terminal, guest `stdout` writes directly to stdout, guest `stderr` lines are noted on stderr, and a non-zero exit code or timeout exits `1`. In JSON mode (`--json` or non-TTY), a command with `exit_code == 0` prints the exec JSON document (`exit_code`, `signal`, `timed_out`, `truncated`, `stdout`, `stderr`, `stdout_b64`, `stderr_b64`, `duration_ms`) on `stdout` and exits `0`; a non-zero exit code, terminating signal, or timeout leaves `stdout` empty, writes a structured error JSON object on `stderr` with the full exec document under `error.details`, and exits `1`. Synchronous `exec` (`timeout <= 25s`) captures up to `4 MiB` of combined output, while asynchronous `exec` (`timeout > 25s`) is capped at `256 KiB` with a per-account retention ceiling of `2 MiB` (reserved up front in base64-encoded size + `512` bytes, yielding `5` concurrent retained async execs at the default `256 KiB` cap, up to `8` when smaller `max_output_bytes` are requested; `429 async_exec_budget_exceeded`). For `stdin` payloads, custom `max_output_bytes`, or manual async polling, use [`POST /api/compute/sandboxes/<id>/exec/`](#execute-a-command-sync-or-async).

### `hipc sandbox cp`

Copy regular files between your local machine and a `ready` sandbox. Exactly one side must be `<sandbox_id>:/abs/path` (strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`) and the other a local file path (prefix local filenames containing `:` with `./`).

```bash
# Upload a local file (up to 512 MiB, chunked automatically in 1.5 MiB PUTs)
hipc sandbox cp ./script.py sbx_0123456789abcdef01234567:/workspace/script.py --mode 0755

# Download a remote file (up to 4 MiB, created locally with mode 0600)
hipc sandbox cp sbx_0123456789abcdef01234567:/workspace/result.json ./result.json
```

<Unordered>
  <li><strong>Chunked uploads (<code>&lt;= 512 MiB</code>):</strong> reads regular local files up to <code>512 MiB</code> and uploads raw <code>application/octet-stream</code> chunks of <code>1.5 MiB</code> (<code>1,572,864</code> bytes) each, sending <code>?append=false</code> on the first chunk and <code>?append=true</code> on subsequent chunks with <code>mkdirs=true</code> and optional octal <code>--mode</code> (<code>0000..7777</code>, default <code>0644</code>). Automatically paces and retries <code>429</code> responses across the 60-second RPC rate-limit window.</li>
  <li><strong>Local &amp; guest file safety guards:</strong> locally, <code>hipc</code> walks parent directories with <code>O_DIRECTORY | O_NOFOLLOW</code> so symbolic links (including ancestor directory symlinks) are strictly rejected, and refuses local credential files (your <code>hipc</code> <code>config.toml</code> and AWS CLI credential/config files). Inside the guest, file operations are confined to <code>/workspace</code>, <code>/home/sandbox</code>, and <code>/tmp</code> and reject non-regular files and character/block devices.</li>
  <li><strong>Safe downloads (<code>&lt;= 4 MiB</code>):</strong> fetches up to the API's <code>4 MiB</code> single-file download ceiling and creates the destination exclusively with permissions <code>0600</code>, refusing to overwrite an existing local file or follow a symlink.</li>
</Unordered>

### `hipc sandbox ls`

List entries (`name`, `type`, `size`, `mode`, `mtime`) inside a guest directory confined to `/workspace`, `/home/sandbox`, or `/tmp` (default `/workspace`).

```bash
hipc sandbox ls <sandbox_id> [<ABS_PATH>]
```

### `hipc sandbox extend`

Add `--ttl <60..86400>` seconds to an active sandbox's `expires_at` timestamp, up to the account's total lifetime ceiling (`<= 86,400s` anchored from `created_at`). Requires `--yes`.

```bash
hipc sandbox extend <sandbox_id> --ttl <60..86400> --yes
```

### `hipc sandbox kill`

Immediately terminate the sandbox VM, stop per-second billing, and destroy the in-RAM LUKS2 disk key. Requires `--yes`.

```bash
hipc sandbox kill <sandbox_id> --yes
```

---

## REST API v1 (`/api/compute/sandboxes/`)

All endpoints live under `https://api.hippius.com/api/compute/sandboxes/` and expect `Authorization: Token <hipc_pat_...>`.

:::note Set a custom `User-Agent`
Always send an explicit `User-Agent` header (for example `my-runner/1.0`) on REST API requests.
:::

### Create a Sandbox

`POST /api/compute/sandboxes/` — requires `sandbox` scope. Returns `201 Created`.

| Field | Type | Default | Constraints |
|---|---|---|---|
| `template` | string | `"ubuntu-24.04"` | `"ubuntu-24.04"`, `"python-3.12"`, or `"node-22"`. |
| `size` *(or `flavor`)* | string | `"small"` | `"small"`, `"medium"`, or `"large"`. If both are sent, they must match. |
| `region` | string | `""` *(any)* | Optional 2-letter ISO 3166-1 country code (`"DE"`, `"FR"`, ...). |
| `ttl_seconds` | integer | `900` | `60..86400` (capped by account `max_ttl_seconds`). |
| `env` | object | `{}` | Map of up to `64` non-secret `KEY: "VALUE"` strings (`<= 16 KiB` UTF-8 total). Wiped from control-plane storage upon first `ready`. |
| `metadata` | object | `{}` | Map of up to `32` keys (`1..64` chars) to scalar JSON values (`str`, `int`, `float`, `bool`, `null`), `<= 8 KiB` serialized. |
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
    "agent_ed25519_pk": "8d1c...64_hex_chars...",
    "ratls_spki_sha256": "e3b0...64_hex_chars..."
  },
  "billed_seconds": 60,
  "estimated_cost": "0.000731",
  "error": "",
  "refusal": {}
}
```

:::note Dynamic `estimated_cost`
`estimated_cost` in the example above is illustrative: at runtime it is computed dynamically from `billed_seconds` and the active compute rate for the sandbox flavor (`sandbox-small`, `sandbox-medium`, or `sandbox-large`). Query the authenticated endpoint `GET /api/compute/prices/` (or read `estimated_cost` directly) for live rates.
:::

### List and Inspect Sandboxes

- **`GET /api/compute/sandboxes/?status=ready&limit=50`** (`sandbox:read` or `sandbox`): returns `{"sandboxes": [...]}` ordered newest-first (`limit`: `1..50`, default `50`). List items omit the four large base64 attestation blobs (`ratls_cert_b64`, `secrets_kem_pk_b64`, `snp_report_b64`, `vcek_cert_b64`).
- **`GET /api/compute/sandboxes/<id>/`** (`sandbox:read` or `sandbox`): returns the full sandbox object, including `attestation.snp_report_b64`, `attestation.vcek_cert_b64`, `attestation.ratls_cert_b64`, and `attestation.secrets_kem_pk_b64` so callers can independently verify the AMD SEV-SNP hardware report offline.

### Destroy a Sandbox

`DELETE /api/compute/sandboxes/<id>/` — requires `sandbox` scope. Transitions active sandboxes (`pending`, `booting`, `attesting`, `ready`, `suspended`) directly to `stopped`, freezes `billed_seconds` at `teardown_requested_at` (subject to the 60-second minimum if `ready_at` was reached), schedules immediate VM destruction and ephemeral LUKS2 key erasure, and returns `200 OK` with the final sandbox object. Calling `DELETE` on an already terminal sandbox is idempotent and preserves its terminal status (`stopped` or `failed`).

### Execute a Command (Sync or Async)

`POST /api/compute/sandboxes/<id>/exec/` — requires `sandbox` scope and `status == "ready"` (`409 sandbox_not_ready` while booting or `suspended`; `410 sandbox_expired` once `expires_at` passes).

| Field | Type | Default | Constraints |
|---|---|---|---|
| `cmd` *(or `argv`)* | `string` or `string[]` | *required* | Non-empty string (`<= 64 KiB`, executed via `/bin/bash -lc`), or array of `1..256` strings (`<= 64 KiB` total, executed directly as `argv` with no shell). |
| `cwd` | string | `"/workspace"` | Absolute POSIX path (`1..1024` chars, starting with `/`, no `..` segments), strictly confined to `/workspace`, `/home/sandbox`, or `/tmp`. |
| `env` | object | `{}` | Up to `64` per-command `KEY: "VALUE"` entries (`<= 16 KiB`). |
| `stdin` / `stdin_b64` | string | `""` | Optional stdin payload (UTF-8 `stdin` or base64 `stdin_b64`, mutually exclusive, `<= 1 MiB` decoded; `413 stdin_too_large` above `1 MiB`). |
| `timeout_s` | integer | `25` | `1..300` seconds. Runs synchronously (`200 OK`) for `1..25` seconds when `async` is omitted or `false`; automatically dispatches asynchronously (`202 Accepted` + `poll_url`) for `26..300` seconds unless `"async": false` is explicitly passed (`400 async_required`). Timed-out processes are terminated and return `timed_out: true`. |
| `max_output_bytes` | integer | `4194304` (sync) / `262144` (async) | `1024..4194304` (`1 KiB..4 MiB` combined `stdout + stderr`) for **synchronous** `exec` only. **Asynchronous** `exec` (`timeout_s > 25` or `"async": true`) is capped at **`256 KiB`** (`262,144` bytes). The `2 MiB` per-account async retention budget is reserved up front in base64-encoded size + `512` bytes, yielding **`5` concurrent retained async execs** at the default `256 KiB` cap (up to `8` when smaller `max_output_bytes` are requested; `429 async_exec_budget_exceeded`). Excess output sets `truncated: true`. |
| `async` | boolean | `false` | Also accepted as `?async=true`. When omitted or `false` with `timeout_s <= 25`, blocks and returns `200 OK` with output. Passing `"async": false` explicitly with `timeout_s > 25` is refused with `400 async_required`. When `true` — or when `async` is omitted and `timeout_s > 25` — dispatches immediately and returns `202 Accepted` with `exec_id` and `poll_url`. |

:::info 25-second synchronous threshold & Phase 2 streaming
Commands run synchronously (`200 OK`) for `timeout_s` in `1..25`s. For `timeout_s` in `26..300`s (when `async` is omitted or `true`), or whenever `"async": true` is set, the API dispatches asynchronously and returns `202 Accepted` with a `poll_url` (`GET /api/compute/sandboxes/<id>/exec/<exec_id>/`) so HTTP workers are never held open beyond 25 seconds (`hipc sandbox exec` handles `202 Accepted` polling transparently; explicitly passing `"async": false` with `timeout_s > 25` returns `400 async_required`). Passing `"stream": true` returns `400 streaming_not_supported` in v1 (scheduled for Phase 2).
:::

<Tabs groupId="exec-mode">
<TabItem value="sync" label="Synchronous (200 OK)" default>

```bash
curl -sS -X POST "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/exec/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "cmd": ["python3", "-c", "import sys; print(sys.stdin.read().upper())"],
    "cwd": "/workspace",
    "stdin": "hello confidential world\n",
    "timeout_s": 25,
    "max_output_bytes": 65536
  }'
```

```json title="200 OK"
{
  "exit_code": 0,
  "signal": null,
  "timed_out": false,
  "truncated": false,
  "stdout": "HELLO CONFIDENTIAL WORLD\n",
  "stderr": "",
  "stdout_b64": "SEVMTE8gQ09ORklERU5USUFMIFdPUkxECg==",
  "stderr_b64": "",
  "duration_ms": 19
}
```

</TabItem>
<TabItem value="async" label="Asynchronous (202 Accepted + Poll)">

```bash
# 1. Dispatch non-blocking execution -> 202 Accepted
curl -sS -X POST "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/exec/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0" \
  -H "Content-Type: application/json" \
  -d '{
    "cmd": "pytest -q",
    "cwd": "/workspace",
    "timeout_s": 180,
    "async": true
  }'
```

```json title="202 Accepted"
{
  "exec_id": "exc_89abcdef0123456789abcdef",
  "sandbox_id": "sbx_0123456789abcdef01234567",
  "status": "running",
  "poll_url": "/api/compute/sandboxes/sbx_0123456789abcdef01234567/exec/exc_89abcdef0123456789abcdef/"
}
```

```bash
# 2. Poll GET .../exec/<exec_id>/ (requires "sandbox" scope; retained 120s after completion, readable once)
curl -sS "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/exec/exc_89abcdef0123456789abcdef/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0"
```

While running, the poll endpoint returns `200 OK` with `"status": "running"`. When finished, it returns `200 OK` with `"status": "completed"` alongside `exit_code`, `signal`, `timed_out`, `truncated`, `stdout`, `stderr`, `stdout_b64`, `stderr_b64`, and `duration_ms` (or `502 Bad Gateway` with `"status": "failed"` if the sandbox stopped or disconnected mid-command). Completed results are retained for **`120` seconds after completion** and are **readable once**; subsequent polls or expired results return `404 exec_not_found`.

</TabItem>
</Tabs>

### Upload, Download, and List Files

All file routes require the **`sandbox`** PAT scope and an absolute POSIX `path` (`1..1024` chars, starting with `/`, no `..` traversal segments) strictly confined to **`/workspace`**, **`/home/sandbox`**, or **`/tmp`**. Inside the guest, file operations reject non-regular files (such as FIFOs, sockets, or character and block devices).

#### Upload File or Chunk (`PUT .../files/`)

`PUT /api/compute/sandboxes/<id>/files/?path=/workspace/app.py&append=false&mode=0644&mkdirs=true`

- **Max decoded payload per `PUT`:** `2 MiB` (`2,097,152` bytes; larger chunks return `413 file_chunk_too_large`). To upload larger files, split into `<= 2 MiB` chunks (`1.5 MiB` recommended) with `append=false` on chunk `0` and `append=true` on subsequent chunks.
- **Two request encodings supported:**
  1. Raw bytes (`Content-Type: application/octet-stream`) with query parameters `path`, `append` (`false` default), `mode` (`0644` default on create/overwrite; preserved automatically on `append=true` when `mode` is omitted), and `mkdirs` (`true` default).
  2. JSON (`Content-Type: application/json`) carrying `{"content": "utf8 text"}` or `{"content_b64": "..."}` (plus optional `path`, `append`, `mode`, `mkdirs`).
- **Response (`200 OK`):** `{"ok": true, "path": "/workspace/app.py", "size": 1024, "append": false}`.

#### Download File (`GET .../files/`)

`GET /api/compute/sandboxes/<id>/files/?path=/workspace/output.bin`

- **Max download size:** `4 MiB` (`4,194,304` bytes; files larger than `4 MiB` return `413 too_large`).
- **Default response (`200 OK`):** raw file bytes as `application/octet-stream` with `X-Hippius-File-Size` and `X-Hippius-File-Mode` (octal string, e.g. `0644`) headers.
- **JSON envelope (`?format=json`):** returns `{"ok": true, "path": "/workspace/output.bin", "size": 3, "mode": 420, "content_b64": "b2sK"}` (where `"b2sK"` decodes to the 3-byte payload `ok\n` and `420` is `0644` octal).

#### List Directory (`GET .../files/list/`)

`GET /api/compute/sandboxes/<id>/files/list/?path=/workspace&max_entries=1000`

- `path`: defaults to `"/workspace"`.
- `max_entries`: `1..5000` (default `1000`).
- **Response (`200 OK`):** `{"ok": true, "path": "/workspace", "entries": [{"name": "app.py", "type": "file", "size": 1024, "mode": 420, "mtime": 1765360815}]}`.

### Extend Sandbox TTL

`POST /api/compute/sandboxes/<id>/extend/` — requires `sandbox` scope.

```bash
curl -sS -X POST "https://api.hippius.com/api/compute/sandboxes/sbx_0123456789abcdef01234567/extend/" \
  -H "Authorization: Token $HIPPIUS_PAT" \
  -H "User-Agent: my-runner/1.0" \
  -H "Content-Type: application/json" \
  -d '{"add_seconds": 600}'
```

Accepts `{"add_seconds": <int >= 60>}` (or `{"ttl_seconds": <int >= 60>}`). Verifies that `expires_at + add_seconds` does not exceed `created_at + 86,400s` (or your account's `max_ttl_seconds`), re-checks your daily sandbox spend limit, project budget, and credit balance for the remaining lifetime, notifies the guest daemon of the new deadline, and returns `200 OK` with the updated sandbox object.

### Secrets Handshake Metadata (`POST .../secrets/`)

`POST /api/compute/sandboxes/<id>/secrets/` — requires `sandbox` scope and an **empty body** (or `{}`).

:::danger Never send secret values to `POST .../secrets/`
The Hippius control plane refuses to receive secret material on this endpoint. Sending any non-empty secret payload returns **`400 Bad Request`** with `"code": "plaintext_secrets_refused"`.

When called with an empty body (`{}`) on an attested `ready` sandbox, `POST .../secrets/` returns `200 OK` with `sandbox_id`, `vm_id`, `"mode": "owner_secrets_direct"`, the guest's attested `ratls` identity (`{cert_b64, spki_sha256}`), its `hpke` encryption key (`{kem: "X25519-HKDF-SHA256", aead: "ChaCha20Poly1305", public_key_b64}`), and `attestation` (`{product, measurement, agent_ed25519_pk, snp_report_b64, vcek_cert_b64}`) bound inside the SEV-SNP `REPORT_DATA` for Phase 2 direct client-to-CVM RA-TLS secret delivery. See [Security and Networking](/use/compute/sandboxes/security#secrets-and-phase-2-ra-tls-delivery).
:::

---

## Common Error and Refusal Codes

| HTTP Status | `code` | Cause & Resolution |
|---|---|---|
| `400` | `async_required` | `"async": false` was passed explicitly with `timeout_s > 25`. Use `timeout_s <= 25` for synchronous `exec`, or omit `async` / pass `"async": true` for `26..300`s commands. |
| `400` | `invalid_status` / `invalid_limit` | Invalid `--status` / `?status=` filter value or `?limit=` outside `1..50`. |
| `400` | `plaintext_secrets_refused` | Non-empty payload sent to `POST .../secrets/`. Send an empty body (`{}`). |
| `400` | `ttl_ceiling_exceeded` / `invalid_ttl` | `ttl_seconds` outside `60..86400`, or `extend` would push `expires_at` past `created_at + max_ttl_seconds`. |
| `400` | `streaming_not_supported` | `"stream": true` passed to `exec` in v1. Omit `stream` or use `"async": true`. |
| `402` | `payment_history_required` | Account has no settled real-money credit purchase `>= $1.00`. Top up on [Billing](/use/console/billing). |
| `402` | `compute_runway` / `compute_arrears` | Balance is below the 24-hour compute runway or has unpaid compute usage. Top up your balance. |
| `402` | `daily_spend_limit_reached` | Account reached its UTC-day sandbox spend cap (`25` credits/day default). Contact support to raise it. |
| `403` | `account_blocked` | Account or actor is deactivated, locked for deletion, or restricted by platform abuse enforcement. |
| `403` | `sandbox_beta_access` | Account is not enrolled in the Confidential Sandboxes Private Beta yet. Contact support. |
| `403` | `sandboxes_disabled_for_account` | Account sandbox concurrency limit is set to `0`. |
| `404` | `exec_not_found` | Asynchronous `exec_id` does not exist, already had its completed result read once, or expired past the 120-second post-completion retention window. |
| `409` | `billing_model` | Account is not configured for per-second metered compute billing. Contact support. |
| `409` | `billing_account_changed` | Account billing configuration changed incompatibly during the operation. Retry or contact support. |
| `409` | `sandbox_not_active` | Operation requires an active sandbox, but the sandbox is already in a terminal state (`stopped` or `failed`). |
| `409` | `sandbox_not_ready` | `exec`, `files`, or `secrets` called while status is `pending`, `booting`, `attesting`, or `suspended`. Wait for `ready`. |
| `409` | `sandbox_suspended` | `POST .../extend/` called while the sandbox is `suspended` (guest heartbeat silent `> 45s`). Wait for reconnect to `ready` or destroy the sandbox. |
| `409` | `sandbox_not_attested` | `POST .../secrets/` called before hardware SEV-SNP attestation completed. |
| `410` | `sandbox_expired` | Sandbox TTL elapsed and the VM was torn down. Launch a new sandbox. |
| `413` | `file_chunk_too_large` / `too_large` | `PUT /files/` chunk exceeded `2 MiB` decoded (use `?append=true` chunks) or `GET /files/` target exceeded `4 MiB`. |
| `429` | `concurrency_limit` | Active sandboxes reached account `max_concurrent` (`3` default). Kill finished sandboxes or request a higher limit. |
| `429` | `daily_creation_limit_reached` | Reached `50` sandbox creations in the current UTC day (`250` for staff-approved accounts). |
| `429` | `sandbox_churn_blocked` | `>= 10` rapid teardowns (`< 30s` lifetime) within 15 minutes (`900s`); failed boots do not count. Wait for the 15-minute window to clear. |
| `429` | `async_exec_budget_exceeded` | Account exceeded the retained async `exec` budget (`2 MiB` per account reserved up front in base64-encoded size + `512` bytes — yielding `5` concurrent retained async execs at the default `256 KiB` cap, up to `8` at smaller caps). Poll and consume completed results before dispatching more. |
| `429` | `rate_limited` / `too_many_concurrent_account_rpcs` / `too_many_concurrent_rpcs` / `too_many_concurrent_global_rpcs` | Per-minute request rate (half limit for `sandbox:read` tokens and non-owner actors) or in-flight RPC concurrency (`8`/account, `8`/sandbox, `64` platform-wide for synchronous calls) exceeded. Back off and retry. |
| `502` | `agent_disconnected` / `agent_protocol_error` | Guest agent disconnected mid-RPC or returned an invalid protocol frame. Retry once the sandbox is `ready`. |
| `503` | `sandboxes_disabled` | Confidential Sandboxes are currently turned off at the platform feature flag. |
| `503` | `flavor_unavailable` | No active compute flavor is configured for the requested sandbox size. |
| `503` | `balance_unavailable` / `cache_unavailable` | Account balance verification or control-plane cache is temporarily unavailable (fail-closed). Retry shortly. |
| `503` | `rate_limiter_unavailable` / `rpc_limiter_unavailable` | Rate-limiting or RPC concurrency-limiting subsystem is temporarily unavailable (fail-closed). Retry shortly. |
| `504` | `agent_rpc_timeout` | The guest agent did not respond to the RPC before the gateway timeout. |

---

## Complete Python REST Example

A self-contained Python 3 script using only the standard library (`urllib.request`) that launches an attested `python-3.12` sandbox, polls until `ready` if needed, uploads a file, executes it, reads back an artifact, and destroys the sandbox in a `finally` block:

```python title="run_sandbox.py"
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request

API_BASE = "https://api.hippius.com/api/compute/sandboxes"
TOKEN = os.environ["HIPPIUS_PAT"]  # hipc_pat_... with "sandbox" scope


def api_request(method: str, path: str, body: bytes | dict | None = None, raw: bool = False):
    headers = {
        "Authorization": f"Token {TOKEN}",
        "User-Agent": "hippius-sandbox-example/1.0",
    }
    data = None
    if isinstance(body, dict):
        data = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"
    elif isinstance(body, bytes):
        data = body
        headers["Content-Type"] = "application/octet-stream"

    req = urllib.request.Request(f"{API_BASE}{path}", data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=75) as resp:
        payload = resp.read()
        return payload if raw else json.loads(payload.decode("utf-8"))


def main() -> None:
    sbx = api_request(
        "POST",
        "/",
        {
            "template": "python-3.12",
            "size": "small",
            "ttl_seconds": 300,
            "wait": True,
            "wait_timeout_s": 30,
        },
    )
    sandbox_id = sbx["sandbox_id"]
    try:
        deadline = time.monotonic() + 120
        while sbx["status"] not in ("ready", "failed", "stopped"):
            if time.monotonic() > deadline:
                raise TimeoutError(f"Sandbox {sandbox_id} did not reach ready in time")
            time.sleep(1.5)
            sbx = api_request("GET", f"/{sandbox_id}/")

        if sbx["status"] != "ready":
            raise RuntimeError(f"Sandbox {sandbox_id} ended in {sbx['status']}: {sbx.get('error')}")

        print(f"Ready: {sandbox_id} (SNP measurement: {sbx['attestation']['measurement']})")

        script = (
            "import hashlib, json, pathlib\n"
            "digest = hashlib.sha256(b'hippius-confidential-sandbox').hexdigest()\n"
            "pathlib.Path('/workspace/out.json').write_text(json.dumps({'sha256': digest}))\n"
            "print('computed:', digest)\n"
        ).encode("utf-8")

        query = urllib.parse.urlencode({"path": "/workspace/task.py", "mode": "0644"})
        api_request("PUT", f"/{sandbox_id}/files/?{query}", body=script)

        result = api_request(
            "POST",
            f"/{sandbox_id}/exec/",
            {"cmd": ["python3", "/workspace/task.py"], "cwd": "/workspace", "timeout_s": 25},
        )
        print("exit_code:", result["exit_code"], "stdout:", result["stdout"].strip())

        dl_query = urllib.parse.urlencode({"path": "/workspace/out.json"})
        artifact = api_request("GET", f"/{sandbox_id}/files/?{dl_query}", raw=True)
        print("downloaded artifact:", artifact.decode("utf-8"))
    finally:
        stopped = api_request("DELETE", f"/{sandbox_id}/")
        print(
            f"Destroyed {sandbox_id}: status={stopped['status']}, "
            f"billed_seconds={stopped['billed_seconds']}"
        )


if __name__ == "__main__":
    main()
```
