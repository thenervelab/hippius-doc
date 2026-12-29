---
id: sdk
title: Python and TypeScript Sandbox SDKs
sidebar_label: Python & TypeScript SDKs
slug: /use/compute/sandboxes/sdk
displayed_sidebar: docsSidebar
description: Drive hardware-attested AMD SEV-SNP Confidential Sandboxes programmatically with the official Python (hippius-sandbox) and TypeScript (@hippius/sandbox) SDKs — typed ephemeral and persistent (persistent=True, stop/start) lifecycle, zero-knowledge VM promotion (convert_to_vm / convertToVm), 512 MiB chunked file transfers, detached background jobs, and execution receipts.
---

import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Hippius provides official typed **Python (`hippius-sandbox`)** and **TypeScript (`@hippius/sandbox`)** SDKs for driving Confidential Sandboxes from AI agent loops, evaluation harnesses, CI pipelines, and backend services. For interactive coding agents in Claude Code, Cursor, Claude Desktop, Windsurf, or OpenAI Codex CLI, you can also attach the built-in [Hippius MCP Server (`hippius mcp`)](/cli/mcp) with zero SDK code (`claude mcp add hippius -- uvx --from hippius hippius mcp`).

## Why Both SDKs Drive the Hippius CLI (`0.29+`)

Every workload operation on a Confidential Sandbox requires local cryptographic verification of the 1184-byte AMD SEV-SNP hardware report (`ARK -> ASK -> VCEK`), 64-byte `REPORT_DATA` binding, `measured_cmdline` owner-key pinning, and an inner end-to-end **TLS 1.3 mTLS (Ed25519)** handshake over the zero-install encrypted L4 byte tunnel (or `--direct` WireGuard).

Instead of re-implementing SEV-SNP attestation and RA-TLS SPKI pinning in Python or Node.js userland, both official SDKs invoke `hippius --output json --no-input` under the hood (CLI `0.29+`), passing tokens exclusively via environment variables (never process `argv`) and preserving the exact same hardware root-of-trust verification, symlink-safe `0600` file guards, `12 MiB` chunked transfers (up to `512 MiB`), and offline execution receipt signing as the Rust CLI.

## Installation and Authentication

### 1. Install the Hippius CLI (`0.29+`) and Your SDK

<Tabs groupId="sandbox-sdk-install">
<TabItem value="python" label="Python (hippius-sandbox, Python 3.10+)" default>

```bash
# 1. Use a virtualenv: system pip on Ubuntu, Debian and Homebrew Python refuses to install.
#    (On Ubuntu/Debian `venv` needs the python3-venv package.)
python3 -m venv .venv && . .venv/bin/activate
# Install Hippius CLI 0.29+ (PyPI native binary wheel, Homebrew, or signed installer)
pip install --upgrade hippius
# (or via Homebrew or install.sh: https://docs.hippius.com/cli)

# 2. Install the official typed Python SDK from a thenervelab/hippius-cli checkout (or git+https)
git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && pip install ./hippius-cli/sdk/python
# (or directly: pip install "git+https://github.com/thenervelab/hippius-cli.git#subdirectory=sdk/python")
```

</TabItem>
<TabItem value="typescript" label="TypeScript (@hippius/sandbox, Node.js 22.6+)">

```bash
# 1. Install Hippius CLI 0.29+
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh
# (or, if you have them: uv tool install hippius, or Homebrew: https://docs.hippius.com/cli)

# 2. Clone and install the official TypeScript SDK from GitHub
git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && npm install ./hippius-cli/sdk/typescript
# (or with pnpm: pnpm add ./hippius-cli/sdk/typescript)
```

</TabItem>
</Tabs>

### 2. Configure a `sandbox`-Scoped Token

Authenticate once locally via browser device code, or inject `HIPPIUS_TOKEN` in headless containers and CI runners (or pass `token="..."` in SDK options — both SDKs forward it via `HIPPIUS_TOKEN` in the child environment, never on CLI `argv`):

```bash
# Interactive workstation login (explicit opt-in to "sandbox" scope)
hippius auth login --web --scopes billing,compute,read,registry,storage,sandbox

# Headless container / CI / AI agent worker
export HIPPIUS_TOKEN="hipc_pat_YOUR_SANDBOX_SCOPED_TOKEN"
```

While the platform promo-trial runtime switch is enabled, non-disputed accounts holding promotional or gifted credits covering at least 1 hour of `nano` or `small` can launch `nano` (`$0.020/hr`) or `small` (`$0.039/hr`) Promo-Credit Trial sandboxes (up to `3,600s` TTL, `1` concurrent sandbox); accounts with `>= $1.00` in settled, non-disputed real-money top-ups (`USDC x402`, `Stripe`, `BTCPay`, `TAO`, `hAlpha`, or `SN75 Gamma`) and positive 24-hour compute runway can launch all sizes (`nano` `$0.020/hr`, `small` `$0.039/hr`, `medium` `$0.078/hr`, `large` `$0.155/hr`), persistent `--persistent` (`stop`/`start`), and concurrent sandboxes.

---

## Python SDK (`hippius-sandbox`)

### Quickstart with Context Manager

The example uploads an `evaluate.py` that writes `metrics.json`. A minimal one:

```bash
printf 'import json\njson.dump({"ok": True}, open("/workspace/metrics.json", "w"))\nprint("done")\n' > evaluate.py
```

Using `Sandbox.create(...)` as a context manager ensures the sandbox VM is destroyed (`hippius sandbox delete --yes`) and its in-RAM LUKS2 disk key is crypto-erased automatically when the `with` block exits — even if your code raises an exception.

```python
from hippius_sandbox import Sandbox

with Sandbox.create(
    template="python-3.12",
    flavor="small",
    ttl=1800,
    env={"PYTHONUNBUFFERED": "1"},
) as sbx:
    # Upload local code or datasets (up to 512 MiB in 12 MiB encrypted chunks)
    sbx.upload("./evaluate.py", "/workspace/evaluate.py")

    # Execute argv directly inside the attested SEV-SNP guest (no shell injection risk)
    result = sbx.exec(["python3", "/workspace/evaluate.py", "--seed", "42"])
    print("exit:", result.exit_code)
    print("stdout:", result.stdout)

    # List files in /workspace and download output artifacts (created locally with mode 0600)
    entries = sbx.list_files("/workspace")
    sbx.download("/workspace/metrics.json", "./metrics.json")
```

### Detached Background Jobs & Offline Receipt Verification in Python

Launch long-running servers, builds, or worker processes without holding an open foreground exec stream, and verify hardware-attested execution receipts offline:

```python
from hippius_sandbox import Sandbox

with Sandbox.create(template="python-3.12", flavor="medium", ttl=3600) as sbx:
    # Start a detached background process group under /tmp/.hippius-jobs/<job_id>/
    job = sbx.exec_detach(["python3", "-m", "http.server", "8000"], cwd="/workspace")
    print("started job:", job.job_id, "pid:", job.pid)

    # List active/completed background jobs and read captured stdout/stderr logs
    for item in sbx.jobs():
        print(item.job_id, item.status)

    log = sbx.job_logs(job.job_id, tail=50)
    print(log.output)

    # Stop the background job process group when finished
    sbx.kill_job(job.job_id)

    # Run a benchmark step and emit an offline-verifiable SEV-SNP execution receipt
    sbx.exec(
        ["python3", "-c", "print('verifiable output')"],
        receipt_out="./exec-receipt.json",  # must not exist yet
    )
    owner_pk = sbx.data["owner_ed25519_pk"]

# Verify the saved receipt completely offline (no API token or network needed)
# expected_owner_pk is required: the owner's owner_ed25519_pk (read from the sandbox above or
# `hippius sandbox get`), not taken from the receipt
verdict = Sandbox.verify_receipt("./exec-receipt.json", expected_owner_pk=owner_pk)
assert verdict.verified is True
print("verified measurement:", verdict.measurement, "stdout sha256:", verdict.stdout_sha256)
```

### Persistent Multi-Turn Sandboxes in Python (`persistent=True`, `.stop()` & `.start()`)

For multi-turn AI coding agents that pause between user prompts, pass `persistent=True` (Full GA tier; omit the `with` context manager so exiting the turn does not call `.delete()`), call `sbx.stop()` to pause CPU billing while keeping `/workspace`, and call `sbx.start()` on the next turn:

```python
import time

from hippius_sandbox import HippiusError, Sandbox

# Turn 1: create a persistent sandbox, write state to /workspace, then pause CPU billing
sbx = Sandbox.create(
    template="python-3.12",
    flavor="small",
    ttl=1800,
    persistent=True,
)
sandbox_id = sbx.sandbox_id
sbx.exec(["python3", "-c", "open('/workspace/session.txt', 'w').write('turn-1-complete')"])
sbx.stop()  # status -> "paused", CPU compute billing paused, encrypted disk retained

# Turn 2 (minutes or hours later): re-attach, resume & re-attest SEV-SNP, and continue
sbx = Sandbox.get(sandbox_id)
try:
    sbx.start()  # boots VM, waits for "ready", refreshes expires_at
except HippiusError as err:
    if err.code != "timeout":  # the resume can outlast the CLI's 30 s request timeout
        raise
    for _ in range(36):  # about 3 minutes
        if sbx.refresh().status == "ready":
            break
        time.sleep(5)
    else:
        raise
res = sbx.exec(["cat", "/workspace/session.txt"])
print(res.stdout)

# End of session: permanently destroy VM and crypto-erase the disk
sbx.delete()
```

### Promoting a Sandbox to a Full Confidential VM in Python (`sbx.convert_to_vm`, CLI `0.29+`)

When an AI agent or prototype outgrows a sandbox (needing `root`/`sudo`, OpenSSH, Web Terminal, scheduled backups, port exposure, or no 24-hour TTL), call `sbx.convert_to_vm(...)`. Under the hood, the Hippius CLI (`0.29+`) exports and `SHA-256`-verifies `/workspace` and `/home/sandbox` over hardware-attested RA-TLS mTLS, provisions a matching Ubuntu 24.04 LTS Confidential VM (`POST /api/compute/sandboxes/<id>/convert-to-vm/`, optionally in [Zero-KBS Sealed mode](/use/compute/sealed-customer-keys) with `sealed=True`), restores your files over end-to-end encrypted OpenSSH (`POST /api/compute/vms/<vm_id>/ssh-ticket/`), and deletes the source sandbox unless `keep_sandbox=True` (requires `sandbox` + `compute` PAT scopes and 24-hour VM compute runway):

```python
from hippius_sandbox import Sandbox

sbx = Sandbox.get("sbx_0123456789abcdef01234567")
promoted = sbx.convert_to_vm(
    name="agent-prod-vm",
    sealed=False,
    keep_sandbox=False,
)
print("Promoted VM ID:", promoted["vm_id"])
print("SSH command:", promoted["ssh_command"])  # hippius compute vms ssh <vm_id>
```

### Python `Sandbox` API Summary

| Method | Description |
|---|---|
| `Sandbox.create(*, template="python-3.12", flavor="small", region=None, ttl=None, persistent=False, env=None, idempotency_key=None, wait=True, wait_timeout=None, ...)` | Provisions and locally attests a new SEV-SNP sandbox VM (`persistent=True` enables `.stop()` / `.start()` on Full GA accounts); supports `with Sandbox.create(...) as sbx:` automatic teardown on exit. |
| `Sandbox.get(sandbox_id, ...)` / `Sandbox.list(*, status=None, limit=None, ...)` | Fetches an existing sandbox or lists sandboxes on the account (`status` includes `"paused"`). |
| `Sandbox.verify_receipt(receipt_file, *, expected_owner_pk, expected_measurement=None)` | Offline verification (`auth: none`) of a `hippius.sandbox-exec-receipt.v1` JSON file; returns `ReceiptVerification`. |
| `sbx.exec(cmd, *, cwd=None, env=None, timeout=None, shell=False, receipt_out=None, check=True)` | Runs a foreground command over end-to-end `:8443` RA-TLS mTLS and returns `ExecResult` (`exit_code`, `stdout`, `stderr`, `duration_ms`, `timed_out`, `truncated`, `signal`). Pass `check=False` to return non-zero exit results without raising `HippiusError`. |
| `sbx.exec_detach(cmd, *, cwd=None, env=None, shell=False)` | Launches a detached background job inside `/tmp/.hippius-jobs/` and returns `DetachedJob` (`job_id`, `sandbox_id`, `pid`, `status`). |
| `sbx.jobs()` / `sbx.get_job(job_id)` | Lists all detached background jobs (`list[DetachedJob]`) or inspects a single job's live status and `exit_code`. |
| `sbx.job_logs(job_id, *, tail=None, stderr=False)` | Reads captured `stdout.log` (or `stderr.log` when `stderr=True`) and returns `JobLog` (`output`, `output_b64`, `stream`, `bytes`). |
| `sbx.kill_job(job_id)` | Terminates a running detached background job (`SIGTERM` -> `SIGKILL`). |
| `sbx.upload(local_path, remote_path, *, mode=None)` | Uploads a local regular file up to `512 MiB` (`12 MiB` chunks) and returns `TransferResult` (`bytes`, `chunks`). Leave `mode` unset: with CLI 0.33.0 any mode is refused. |
| `sbx.download(remote_path, local_path)` | Downloads a guest file up to `512 MiB` into a new mode-`0600` local file inside a private parent directory (`./...` or `$HOME/...`, not world-writable `/tmp`) and returns `TransferResult`. |
| `sbx.list_files(path="/workspace")` / `sbx.remove_file(path)` | Lists directory entries (`list[DirectoryEntry]`) or deletes a file under `/workspace`, `/home/sandbox`, or `/tmp`. |
| `sbx.stop()` / `sbx.start(*, wait=True, wait_timeout=None)` | Pauses a `ready` persistent sandbox (`status: "paused"`, CPU billing paused while encrypted disk is retained) or resumes a `paused` persistent sandbox back to `ready`. |
| `sbx.convert_to_vm(*, name=None, flavor=None, ssh_key_ids=None, ssh_identity_file=None, sealed=False, keep_sandbox=False, skip_files=False)` | Promotes a `ready` or `paused` sandbox (CLI `0.29+`, requires `sandbox` + `compute` scopes) into a full Ubuntu 24.04 LTS Confidential VM, transferring & `SHA-256`-verifying `/workspace` and `/home/sandbox` end-to-end encrypted (`{sandbox_id, vm_id, status, files_migrated, archive_sha256, sandbox_deleted, ssh_command}`). |
| `sbx.extend(ttl_seconds)` / `sbx.delete(*, idempotency_key=None)` | Extends sandbox TTL or permanently destroys the sandbox VM and crypto-erases its LUKS2 disk. |

---

## TypeScript SDK (`@hippius/sandbox`)

### Async Quickstart

Create the script it uploads (`echo 'console.log("worker ran")' > worker.mjs`), save the example as `quickstart.mjs` and run `node quickstart.mjs`.

`@hippius/sandbox` provides strictly typed async methods (zero `any`, plus `[Symbol.asyncDispose]()` support for `await using`) for Node.js 22.6+ and TypeScript 5+ services and agent frameworks. Wire documents returned by `exec`, `execDetach`, `jobLogs`, and `verifyReceipt` preserve `hippius --output json` field names (`exit_code`, `job_id`, `output`, `stdout_sha256`):

```ts
import { Sandbox } from "@hippius/sandbox";

const sbx = await Sandbox.create({
  template: "node-22",
  flavor: "small",
  ttl: 1800,
  env: { NODE_ENV: "production" },
});

try {
  // Upload local script or bundle (up to 512 MiB in 12 MiB chunks).
  // Leave out the 3rd argument (octal mode): CLI 0.33.0 refuses it.
  await sbx.upload("./worker.mjs", "/workspace/worker.mjs");

  // Foreground execution over end-to-end :8443 RA-TLS mTLS (with optional execution receipt)
  const res = await sbx.exec(["node", "/workspace/worker.mjs"], {
    receiptOut: "./receipt.json",
  });
  console.log(res.exit_code, res.stdout);

  // Detached background job management
  const job = await sbx.execDetach(["node", "-e", "setInterval(() => {}, 1000)"]);
  const jobs = await sbx.jobs();
  console.log("active jobs:", jobs.length);
  const log = await sbx.jobLogs(job.job_id, { tail: 25 });
  console.log(log.output);
  await sbx.killJob(job.job_id);

  // List & download output artifacts
  const files = await sbx.listFiles("/workspace");
  console.log(files);
} finally {
  // Stop per-second billing and crypto-erase the guest LUKS2 volume
  await sbx.delete();
}

// Verify the saved receipt offline without an API token
// expectedOwnerPk is required: the owner's owner_ed25519_pk (hippius sandbox get), not taken from the receipt
const ownerPk = String(sbx.data["owner_ed25519_pk"]);
const verdict = await Sandbox.verifyReceipt("./receipt.json", { expectedOwnerPk: ownerPk });
console.log(verdict.verified, verdict.measurement);
```

### Persistent Multi-Turn Sandboxes in TypeScript (`persistent: true`, `.stop()` & `.start()`)

```ts
import { HippiusError, Sandbox } from "@hippius/sandbox";

// Turn 1: launch a persistent sandbox, store workspace artifacts, then pause CPU billing
const sbx = await Sandbox.create({
  template: "node-22",
  flavor: "small",
  ttl: 1800,
  persistent: true,
});
const sandboxId = sbx.sandboxId;
await sbx.exec(["node", "-e", "require('node:fs').writeFileSync('/workspace/state.json', '{\"turn\":1}')"]);
await sbx.stop(); // status -> "paused", CPU compute billing paused, encrypted disk retained

// Turn 2: re-attach, resume back to "ready", and inspect preserved /workspace
const resumed = await Sandbox.get(sandboxId);
try {
  await resumed.start();
} catch (err) {
  // the resume can outlast the CLI's 30 s request timeout
  if (!(err instanceof HippiusError) || err.code !== "timeout") throw err;
  for (let i = 0; (await resumed.refresh()).status !== "ready"; i++) {
    if (i === 36) throw err; // about 3 minutes
    await new Promise((r) => setTimeout(r, 5000));
  }
}
const out = await resumed.exec(["cat", "/workspace/state.json"]);
console.log(out.stdout);

// End of session: permanently destroy VM & disk
await resumed.delete();
```

### Promoting a Sandbox to a Full Confidential VM in TypeScript (`await sbx.convertToVm`, CLI `0.29+`)

Promote any `ready` or `paused` sandbox into a full Ubuntu 24.04 LTS Confidential VM without Hippius ever seeing plaintext files (CLI `0.29+`, requires `sandbox` + `compute` PAT scopes and 24-hour VM compute runway):

```ts
import { Sandbox } from "@hippius/sandbox";

const sbx = await Sandbox.get("sbx_0123456789abcdef01234567");
const promoted = await sbx.convertToVm({
  name: "agent-prod-vm",
  sealed: false,      // set true to bind customer-held LUKS2 disk key from local 24-word vault
  keepSandbox: false, // set true to keep the original sandbox after migration
});
console.log("Promoted VM ID:", promoted.vm_id);
console.log("SSH command:", promoted.ssh_command); // hippius compute vms ssh <vm_id>
```

### TypeScript `Sandbox` API Summary

| Method | Description |
|---|---|
| `Sandbox.create(options?)` | Provisions and attests a new SEV-SNP sandbox (`template`, `flavor`, `region`, `ttl`, `persistent`, `env`, `idempotencyKey`, `wait`, `waitTimeout`). Implements `[Symbol.asyncDispose]()` for `await using`. |
| `Sandbox.get(sandboxId, options?)` / `Sandbox.list(options?)` | Fetches an existing sandbox or lists sandboxes (`status`, `limit`). |
| `Sandbox.verifyReceipt(receiptFile, options)` | Offline verification (`auth: none`) of a `hippius.sandbox-exec-receipt.v1` JSON file (`expectedOwnerPk` required, `expectedMeasurement` optional). |
| `sbx.exec(cmd, options?)` | Executes `cmd` (`readonly string[] \| string`) in the foreground over `:8443` mTLS (`cwd`, `env`, `timeout`, `shell`, `receiptOut`, `check`) and returns `ExecResult` (`exit_code`, `stdout`, `stderr`, `duration_ms`). |
| `sbx.execDetach(cmd, options?)` | Starts a detached background job inside `/tmp/.hippius-jobs/` and returns `DetachedJob` (`job_id`, `sandbox_id`, `pid`, `status`). |
| `sbx.jobs()` / `sbx.getJob(jobId)` | Lists detached background jobs (`DetachedJob[]`) or fetches one job's live status. |
| `sbx.jobLogs(jobId, options?)` | Reads `stdout.log` (or `stderr.log` with `{ stderr: true, tail }`) and returns `JobLog` (`output`, `output_b64`, `stream`, `bytes`). |
| `sbx.killJob(jobId)` | Terminates a detached background job (`hippius sandbox jobs kill --yes`). |
| `sbx.upload(localPath, remotePath, mode?)` | Uploads a local file up to `512 MiB` (`12 MiB` chunks) over pinned RA-TLS mTLS. Leave `mode` unset: with CLI 0.33.0 any mode is refused. |
| `sbx.download(remotePath, localPath)` | Downloads a guest file up to `512 MiB` to a new `0600` local file inside a private parent directory (`./...` or `$HOME/...`, not world-writable `/tmp`). |
| `sbx.listFiles(path?)` / `sbx.removeFile(path)` | Lists directory entries or deletes a file under `/workspace`, `/home/sandbox`, or `/tmp`. |
| `sbx.stop()` / `sbx.start(options?)` | Pauses a `ready` persistent sandbox (`status: "paused"`, CPU billing paused while encrypted disk is retained) or resumes a `paused` persistent sandbox back to `ready`. |
| `sbx.convertToVm(options?)` | Promotes a `ready` or `paused` sandbox (CLI `0.29+`, `name`, `flavor`, `sshKeyIds`, `sshIdentityFile`, `sealed`, `keepSandbox`, `skipFiles`; requires `sandbox` + `compute` scopes) into a full Ubuntu 24.04 LTS Confidential VM (`{sandbox_id, vm_id, status, files_migrated, archive_sha256, sandbox_deleted, ssh_command}`). |
| `sbx.extend(ttlSeconds)` / `sbx.delete(idempotencyKey?)` | Extends sandbox TTL or permanently destroys the sandbox VM (`hippius sandbox delete --yes`) and stops billing immediately. |

## Related Guides

<Unordered>
  <li><a href="/cli/mcp">Hippius MCP Server (<code>hippius mcp</code>)</a>: one-line MCP integration for Claude Code, Cursor, Claude Desktop, Windsurf, and Codex CLI.</li>
  <li><a href="/use/compute/sandboxes">Confidential Sandboxes Overview</a>: per-second pricing (<code>$0.020/hr</code> <code>nano</code>, <code>$0.039/hr</code> <code>small</code>, <code>$0.078/hr</code> <code>medium</code>, <code>$0.155/hr</code> <code>large</code>), Promo-Credit Trial tier rules, templates, quotas, and <a href="/use/compute/sandboxes#converting-a-sandbox-to-a-vm">converting a sandbox to a full Confidential VM</a>.</li>
  <li><a href="/use/compute/sandboxes/cli-and-api">CLI and REST API Reference</a>: complete <code>hippius sandbox</code> command flags, local port forwarding (<code>hippius sandbox forward</code>), offline receipt verification (<code>hippius sandbox verify-receipt</code>), and REST schemas.</li>
  <li><a href="/use/compute/sandboxes/security">Security and Networking</a>: AMD SEV-SNP hardware attestation, execution receipt guarantees, and honest trust boundaries.</li>
  <li><a href="/use/compute/sealed-customer-keys">Sealed VMs — You Hold the Key</a>: customer-held Zero-KBS LUKS2 disk keys (<code>--sealed</code>) and zero-install SSH (<code>hippius compute vms ssh &lt;vm_id&gt;</code>).</li>
</Unordered>
