---
id: verify
title: Verifying an app
sidebar_label: Verifying an app
slug: /use/compute/app-engine/verify
displayed_sidebar: docsSidebar
description: Check that a Hippius App Engine VM runs exactly a given docker compose, from a report signed by the AMD chip. Browser WebAssembly verifier, Hippius CLI RA-TLS verification, workload quote verification, owner logs and zero-knowledge owner secrets over RA-TLS, raw API relays, verdicts, residuals, and a procedure for AI agents.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Screenshot from '@site/src/components/Screenshot';

Anyone can check what an [app engine](/use/compute/app-engine) VM runs: the app's owner, its users or an auditor. The check rests on the AMD root keys, the published Hippius app image and the compose file you expect. It doesn't rest on Hippius's word or on the word of the server's owner.

:::warning Integrity and residuals
A verdict proves **integrity of what runs, rooted in AMD**. With the default `secrets_source: "bundle"`, Hippius can still read bundle secrets and unencrypted volume contents; to keep secret values out of Hippius's reach, use [`x-hippius.secrets_source: "owner"`](#zero-knowledge-owner-secrets-over-ra-tls) and encrypt sensitive volume data in your app (for example with keys derived via `/run/hippius/guest.sock`). Every verdict also lists its [residuals](#residuals), the attacks the checks don't close yet.
:::

## Three ways to verify

| Way | For | Needs | Independent of Hippius |
|---|---|---|---|
| [In the browser](#in-the-browser) | The app's owner, on the console | A console login on the app's account | The checks run in your browser in WebAssembly against pinned AMD and release keys, though the page itself comes from Hippius |
| [The CLI, `hippius`](#with-the-cli) | Anyone: owner, users, auditors, CI | `hippius`, the app's public IP (or a workload quote), the compose you expect | Yes (`hippius compute app-engine verify` and `verify-quote` need no Hippius account), apart from the release key you pin and, while the manifest bucket is private, the manifest and firmware you fetch through the relay. Over `tls://` it also binds your TLS 1.3 connection to the attested VM |
| [The raw API, with curl](#with-the-raw-api) | Scripts and AI agents that collect the inputs | An API token on the app's account | Collects inputs only: a verdict still needs a verifier |

Hippius never computes a verdict. Anything the API or the console fetches for you from the VM or from AMD is marked **not verified by Hippius** (`"verified": false` on `/runtime/` and `/evidence/` JSON responses, and `X-Hippius-Relay: unverified` on `/manifests/` and `/kds/` blob relays). Only a verifier, in the browser or on the command line, turns those documents into a verdict.

## What a verifier checks

All three ways end in the same verifier core: the CLI is written in Rust, and the browser runs the same core compiled to WebAssembly. Given the VM's evidence for a nonce it chose, it:

<Ordered>
  <li>Asks the VM for its evidence, with a fresh random value (a 32-byte nonce) that the report must answer, so an old report can't be replayed.</li>
  <li>Checks that the report is signed by a genuine AMD SEV-SNP processor: the chip's VCEK certificate, up to AMD's root key, which is built into the verifier.</li>
  <li>Checks the processor's firmware against a minimum security level (TCB), and that the VM can't be debugged.</li>
  <li>Finds the app image manifest the VM booted, among the manifests you trust, and recomputes the VM's launch measurement from that image's firmware, kernel, initrd and measured boot parameters. It must equal the signed one.</li>
  <li>Requires the compose hash in that measurement to equal the SHA-256 of your file, and checks your file against the <a href="/use/compute/app-engine/compose-rules">compose rules</a>.</li>
  <li>Checks that the report's <code>REPORT_DATA</code> binds your nonce, the VM's id, the compose hash, the runner's observation, and — on an RA-TLS connection — the TLS server public key (SPKI) of that handshake.</li>
  <li>Reads the runner's signed observation: which containers run, with which image digests, and that nothing else runs.</li>
</Ordered>

## In the browser

On the console, open the app, then its **Verify** tab, and click **Verify in your browser**.

<Screenshot src="/img/console/app-engine/verify-tab.png" alt="The app's Verify tab: the verification command, the verdicts and the residuals" dark raw />

The page runs the WebAssembly build of the app-engine verifier directly in your browser and shows each step as it runs:

<Ordered>
  <li><strong>Load the verifier and check its file:</strong> the WebAssembly binary's SHA-256 must match the hash pinned in the page before it runs.</li>
  <li><strong>Ask the VM for evidence on a fresh nonce:</strong> draws 32 random bytes in your browser and fetches the VM's evidence through <code>/api/compute/app-engine/apps/&lt;vm_id&gt;/evidence/?nonce=&lt;64 hex&gt;</code>.</li>
  <li><strong>Fetch the AMD certificate the report needs:</strong> if the evidence doesn't embed a VCEK, fetches it from AMD KDS through <code>/api/compute/app-engine/kds/...</code> and verifies its chain up to the built-in AMD root keys.</li>
  <li><strong>Check the image index against the pinned release key:</strong> fetches the signed index head (<code>manifests/index-head.json</code>) and the content-addressed index it names (<code>manifests/index-&lt;entries_sha256&gt;.json</code>), checks both against the Hippius release key pinned in the page, refuses any head older than 7 days or below the highest sequence number this browser has previously seen, and rejects withdrawn manifests.</li>
  <li><strong>Fetch the image manifests the index lists for this VM:</strong> downloads each candidate <code>manifests/&lt;sha256&gt;.json</code> and checks its SHA-256.</li>
  <li><strong>Fetch the firmware image the manifest names:</strong> downloads <code>manifests/artefacts/&lt;ovmf.sha256&gt;</code> and checks its SHA-256.</li>
  <li><strong>Verify the report in this browser:</strong> runs the full check and displays the <code>hippius.app-verdict.v1</code> verdict.</li>
</Ordered>

By default the page checks against the compose Hippius stored. For a check that doesn't take Hippius's copy of the compose, click **Use my own file** and drop in your own copy.

Your browser can't reach port `9080`, AMD KDS or the manifest store directly, so Hippius relays those bytes (`/evidence/`, `/kds/`, `/manifests/`). Every relay answer is **unverified**: the WebAssembly verifier checks every signature, certificate chain and SHA-256 itself, so tampered bytes fail verification.

What the browser check doesn't cover:

<Unordered>
  <li><strong>Web asset origin:</strong> the page, its pins and the WebAssembly file are served by Hippius. A check that trusts nothing served by Hippius runs the <a href="#with-the-cli">CLI</a> on your own machine.</li>
  <li><strong>Connection binding:</strong> a browser cannot inspect a raw self-signed RA-TLS handshake, so the browser verifier always checks the plain HTTP <code>:9080</code> evidence channel (<code>channel_bound: false</code>, <code>nonce_source: "caller"</code>). To bind a TLS 1.3 connection directly to the attested VM (<code>channel_bound: true</code>), run <code>hippius compute app-engine verify --url tls://&lt;ip&gt;:&lt;port&gt;</code> (or <code>hippius compute app-engine apps verify &lt;vm_id&gt;</code>).</li>
</Unordered>

## With the CLI

`hippius` embeds the Rust app-engine verifier with AMD's root keys built in. `hippius compute app-engine verify` and `hippius compute app-engine verify-quote` need **no Hippius account or API token** and talk directly to the VM over RA-TLS or plain HTTP (or verify a recorded evidence or quote file). For apps on your own account, `hippius compute app-engine apps verify <vm_id>` resolves the app and its manifest artefacts in one command, while `apps logs` and `apps push-secrets` authenticate owner actions over RA-TLS.

### Install

Install `hippius` via Homebrew, the release installer script or GitHub Releases (`github.com/thenervelab/hippius-cli`; see [Command Line Tools and SDKs](/cli/usage)):

```bash
# Homebrew (macOS and Linux)
brew trust thenervelab/tap
brew install thenervelab/tap/hippius

# Or the release installer script (Linux and macOS; verifies the Sigstore signature when cosign >= 3.0 is installed)
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh
hippius version
```

`install.sh` verifies the release tarball's SHA-256 hash, and its Sigstore signature against the `thenervelab/hippius-cli` release workflow when `cosign` 3.0 or later is on `PATH`. Set `HIPPIUS_INSTALL_REQUIRE_COSIGN=1` to refuse an install whose signature can't be checked, as you should before you rely on the verifier.

### The release key

Hippius signs the index of published app images (and its daily `index-head.json`) with an Ed25519 release key. The verifier has no built-in release key: you pin it yourself. Pin this key:

| | |
|---|---|
| Name | `v1` |
| Raw Ed25519 public key (hex) | `06f598500e78f0241737184c7fb12516b38b55d2259d1a02c98371b99e53b128` |
| `key_id` (SHA-256 of the raw key) | `59c8cc9dc60ab55578a7f03b4373f167b8cc42aecd02eb874abe7d691115eafe` |

Check the `key_id` yourself:

```bash
echo -n 06f598500e78f0241737184c7fb12516b38b55d2259d1a02c98371b99e53b128 | xxd -r -p | sha256sum
```

The console pins the same key in the browser verifier.

### Run it (RA-TLS, plain HTTP, or by VM ID)

If your compose configures `x-hippius.tls` (for example `port: 443`) or `x-hippius.secrets_source: "owner"`, verify over **RA-TLS** so the verdict binds your TLS 1.3 connection directly to the attested VM (`channel_bound: true`, `spki_bound: true`):

```bash
# Verify your app's TLS port (checks <tls.port> AND port 9443 share the attested key)
hippius compute app-engine verify \
  --url tls://203.0.113.7:443 \
  --compose-file docker-compose.yaml \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd

# Or verify the RA-TLS evidence port directly
hippius compute app-engine verify \
  --url tls://203.0.113.7:9443 \
  --compose-file docker-compose.yaml \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd
```

How `tls://` works:

<Unordered>
  <li>The CLI completes a full TLS 1.3 handshake (no resumption, no 0-RTT), verifies the server's <code>CertificateVerify</code> handshake signature under the self-signed end-entity certificate's key, and extracts that key's DER SubjectPublicKeyInfo SHA-256 (<code>spki_sha256</code>).</li>
  <li>When you pass <code>--url tls://&lt;ip&gt;:&lt;tls.port&gt;</code>, the CLI first handshakes with your app's TLS port to record its <code>spki_sha256</code>, then handshakes with the RA-TLS evidence port (<code>9443</code> by default via <code>--evidence-port</code>, requiring ALPN <code>hippius-evidence/1</code>, which <code>tls.port</code> unconditionally rejects to preserve redirect-relay isolation), fetches fresh evidence on that connection, checks the certificate's RA-TLS extension (<code>2.23.133.5.4.9</code>), and requires both ports' keys and the AMD report's bound SPKI to match. Both <code>hippius compute app-engine verify --url tls://&lt;ip&gt;:&lt;tls.port&gt; --compose-file docker-compose.yaml</code> (and <code>hipc</code>) and the console browser verifier work unchanged whether <code>x-hippius.tls.alpn</code> is omitted, <code>["h2", "http/1.1"]</code>, or <code>["h2"]</code>.</li>
  <li>A proxy or relay that terminates and re-encrypts TLS with another key fails at <code>binding</code>; a relay that forwards the VM's certificate without holding its private key fails the TLS 1.3 handshake.</li>
</Unordered>

Every app — with or without `x-hippius.tls` — also serves plain HTTP evidence on port `9080` (`channel_bound: false`):

```bash
hippius compute app-engine verify \
  --url http://203.0.113.7:9080 \
  --compose-file docker-compose.yaml \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd
```

If the app is on your Hippius account, `apps verify` resolves `<vm_id>`, fetches the published manifest and firmware through your account's relays while the artefact bucket is private, enforces a persisted monotonic `(seq, head_version)` floor per release key under `~/.hippius/app-engine/heads/` plus the newest indexed `guest_release` by default (`--min-guest-release <N>` to override), checks against your local `--compose-file` (or `--compose-sha256 <64 hex>`, or `--trust-api-compose` when you explicitly want to verify against the API-returned compose and TLS port), and connects over RA-TLS automatically whenever `x-hippius.tls` or `x-hippius.secrets_source: "owner"` is active:

```bash
hippius compute app-engine apps verify <vm_id> --compose-file docker-compose.yaml
```

The console shows `tls_verify_command` (when `x-hippius.tls` is set), `verify_command`, and `push_secrets_command` (when `x-hippius.secrets_source: "owner"` is set) on the **Verify** tab, and `GET apps/<vm_id>/` returns them under `evidence`. Because you choose which manifest anchor to trust, append your manifest flags (`--manifest-file ... --ovmf-file ...` or `--trust-index ... --release-key ...`; see [Choose the manifests you trust](#choose-the-manifests-you-trust)) when running `verify_command` or `tls_verify_command` directly — or run `hippius compute app-engine apps verify <vm_id> --compose-file docker-compose.yaml` on your own account. Always inspect commands from API responses before running them, and never pipe them to a shell.

The verifier prints a human-readable summary in text mode, or the `hippius.app-verdict.v1` JSON document on standard output when you pass the global `--json` flag (`hippius --json compute app-engine verify ...`).

### Choose the manifests you trust

A verdict uses only the app image manifests you trust. With `hippius compute app-engine verify` (and `verify-quote`), there are two ways:

| Flag | Trust | Notes |
|---|---|---|
| `--manifest-file <path>` | Exactly the manifests you pin | Repeatable. Pinned by the SHA-256 of the file's bytes. The stronger choice. |
| `--pin-file <path>` | The SHA-256 hashes in a file, one per line | `#` starts a comment; pair with `--manifests <dir or url>` or `--manifest-file`. |
| `--manifests <dir or url>` | Nothing on its own | Where pinned or indexed manifests are read: a folder of `<sha256>.json` files, or a base URL. |
| `--trust-index <url or path>` with `--release-key <hex or path>` | Every non-revoked manifest in the signed index whose entry is signed by a pinned release key | Verifies the signed index head (`--index-head`, default `index-head.json` next to the index; 7-day `--index-max-age` enforced by default unless `--no-index-max-age` is paired with a populated rollback cache, `--index-min-seq`, or `--index-tofu`; monotonic `(seq, head_version)` floor persisted per release key in `--cache-dir`, defaulting to `~/.hippius/app-engine`) and refuses withdrawn manifests. Weaker than pinning: the summary prints the matched manifest first so you can pin `--manifest-file`. With a local index file, pass `--manifests <dir>` too. |

While the manifest bucket is private, fetch the manifest (`GET .../manifests/<sha256>.json`) and firmware (`GET .../manifests/artefacts/<ovmf.sha256>`) through the [authenticated relays](#4-get-the-image-index-and-signed-head) and pass `--manifest-file <path> --ovmf-file <path>` (or run `hippius compute app-engine apps verify <vm_id> --compose-file docker-compose.yaml`, which fetches and SHA-256-verifies them for you).

### Other flags

| Flag | What it does |
|---|---|
| `--url <tls://host:port \| http://host:9080>` | Live VM evidence endpoint (`tls://` binds your TLS 1.3 connection; `http://` checks plain HTTP `:9080`). |
| `--compose-file <path>` | The compose you expect, exact UTF-8 bytes (`-` reads standard input; symlinks are refused). `verify` requires one of `--compose-file`, `--compose-sha256 <64 hex>`, or `--compose-from-evidence` (and `apps verify` requires one of `--compose-file`, `--compose-sha256`, or `--trust-api-compose`). |
| `--evidence-port <port>` | RA-TLS evidence port on the VM when `--url` targets a separate `x-hippius.tls.port` (`9443` by default). |
| `--evidence-file <path> --nonce <64 hex>` | Verifies a recorded `hippius.app-evidence.v1` JSON document offline instead of challenging a live VM (`nonce_source: "caller"`). |
| `--index-head <url or path>` | With `--trust-index`: path or URL to `index-head.json` (defaults to sibling `index-head.json` beside `--trust-index`). |
| `--index-max-age <seconds>` | Maximum age of `index-head.json` in seconds when verifying `--trust-index`. |
| `--ovmf-file <path>` | Local OVMF firmware image matched by SHA-256, instead of fetching `ovmf.url` from the manifest. Repeatable. |
| `--cache-dir <path>` | Directory to cache downloaded manifests, OVMF images, AMD VCEK certificates, and index head sequence numbers (re-verified on read). |
| `--allow-unknown-kernel` | Downgrades a measured kernel absent from the built-in kernel table to a `kernel-unverified` residual warning (a kernel below the security floor is still refused). |
| `--json` | Global `hippius` flag (`hippius --json ...`): emits the `hippius.app-verdict.v1` JSON document on standard output (and structured JSON errors on standard error). |

### Verifying a workload quote

When a compose opts one or more services into [`x-hippius.guest_socket`](/use/compute/app-engine/deploy#workload-guest-socket) (`<service>: { quote: <bool>, derive_key: <bool> }`), the runner mounts a dedicated per-service Unix domain socket at `/run/hippius/guest.sock` inside each opted-in container (and grammar v1 forbids mounting a volume or `tmpfs` at `/run`, `/run/hippius` or `/run/hippius/...` on that service):

<Unordered>
  <li><code>GET /v1/info</code> returns <code>hippius.app-guest-info.v1</code> with <code>vm_id</code>, <code>compose_sha256</code>, the listener-bound <code>service</code> name, and <code>capabilities</code> (<code>quote</code>, <code>derive_key</code>).</li>
  <li><code>POST /v1/quote</code> (when <code>quote: true</code>) takes up to 64 bytes of application <code>user_data</code> (<code>user_data_hex</code> or <code>user_data_b64</code>, 2 quotes/s, burst 8) and returns a hardware-signed <code>hippius.app-workload-quote.v1</code> JSON document whose AMD SEV-SNP <code>REPORT_DATA</code> commits to <code>HIPPIUS_APP_WORKLOAD_QUOTE_V1</code> over <code>vm_id</code>, <code>compose_sha256</code>, the calling <code>service</code>, <code>user_data</code> and the runner's container observation.</li>
  <li><code>POST /v1/derive-key</code> (when <code>derive_key: true</code>) takes <code>path</code> and optional <code>purpose</code> and derives a deterministic 32-byte key in zeroizing guest RAM via <code>HKDF-SHA256</code> over <code>APP_MASTER_SEED</code> under canonical CBOR <code>["HIPPIUS_APP_DERIVE_KEY_V1", service, path, purpose]</code>. Grammar v1 enforces the symmetric <code>guest-socket-master-seed</code> rule: <code>derive_key: true</code> requires <code>x-hippius.secrets_source: "owner"</code> and <code>APP_MASTER_SEED</code> in <code>x-hippius.secrets</code>, <code>APP_MASTER_SEED</code> is refused without <code>derive_key: true</code>, and no service may mount <code>APP_MASTER_SEED</code> under <code>services.&lt;name&gt;.secrets</code>.</li>
</Unordered>

Anyone — a client, peer or auditor, with no Hippius account — can verify a `quote.json` returned by an app with `hippius compute app-engine verify-quote`:

```bash
hippius compute app-engine verify-quote \
  --quote-file quote.json \
  --compose-file docker-compose.yaml \
  --service gateway \
  --user-data 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd
```

`verify-quote` runs the full AMD SEV-SNP certificate chain, TCB, launch measurement, compose hash, grammar v1 (confirming the service enabled `quote: true` in `x-hippius.guest_socket`) and container observation checks against `HIPPIUS_APP_WORKLOAD_QUOTE_V1`. Workload quotes have no interactive challenge nonce, so `verify-quote` requires both a service expectation (`--service <NAME>` or `--any-service`) and a `user_data` expectation (`--user-data <HEX>` or `--any-user-data`).

### Owner logs over RA-TLS

When a compose sets `x-hippius.logs: "owner"`, `x-hippius.owner_keys` (`1` to `16` distinct `ed25519:<64 lowercase hex>` keys), and either `x-hippius.tls` or `x-hippius.secrets_source: "owner"`, holders of the matching Ed25519 private keys can fetch container logs directly from the VM's port `9443` over RA-TLS. **Hippius's backend has no logs endpoint and never proxies, sees or stores owner logs.**

Generate an Ed25519 owner keypair with `openssl`, lock down the private key's permissions, and print the `ed25519:<64 hex>` public key for `x-hippius.owner_keys`:

```bash
openssl genpkey -algorithm ed25519 -out owner.pem
chmod 600 owner.pem
openssl pkey -in owner.pem -pubout -outform DER | tail -c 32 | xxd -p -c 32 | sed 's/^/ed25519:/'
```

`hippius` refuses the key file in a directory that others can write, which includes a new directory on distributions whose directories are group-writable: run `chmod 700 .` there.

Fetch a service's logs directly over RA-TLS (`:9443`):

```bash
hippius compute app-engine apps logs <vm_id> \
  --compose-file docker-compose.yaml \
  --owner-key-file owner.pem \
  --service web \
  --since 1762000000 \
  --tail 200
```

`--since <UNIX_S>` (Unix timestamp in seconds) and `--tail <1..10000>` (line count) are optional.

How `hippius compute app-engine apps logs` protects your key and authenticates the stream:

<Ordered>
  <li><strong>Key file hygiene checked up front:</strong> <code>--owner-key-file &lt;path&gt;</code> accepts an unencrypted Ed25519 PKCS#8 PEM file (as <code>openssl genpkey -algorithm ed25519</code> writes) or a 64-character hex seed, up to 4 KiB, opened without following symlinks on a regular file owned by your effective user with mode <code>0600</code> (not readable or writable by group or others). Pasting raw key material on the command line is refused.</li>
  <li><strong>Pre-signing RA-TLS verification gate:</strong> <code>hippius</code> connects to <code>tls://&lt;public_ip&gt;:9443</code> requiring ALPN <code>hippius-evidence/1</code> (which the app's TLS port refuses) and runs the full RA-TLS attestation check against AMD's root keys, release key <code>v1</code>, <code>&lt;vm_id&gt;</code> and your local <code>--compose-file</code> first. If the verdict does not establish <code>channel_bound: true</code> for your expected compose, <strong>the private key is never used to sign anything</strong>, and <code>hippius</code> exits without sending a logs request.</li>
  <li><strong>Single-use session nonce and bound signature:</strong> on that <strong>same</strong> kept-alive TLS 1.3 connection, <code>hippius</code> calls <code>GET /logs/nonce</code> to obtain a single-use 32-byte server nonce bound to that TLS session (consumed by the next <code>/logs</code> request regardless of outcome). It signs the canonical CBOR tuple <code>["HIPPIUS_APP_OWNER_REQ_V1", "hippius-evidence/1", vm_id, spki_sha256, "GET", target, server_nonce]</code> and sends <code>GET /logs?service=&lt;name&gt;[&amp;since=&lt;unix_s&gt;][&amp;tail=&lt;1..10000&gt;]</code> with <code>x-hippius-owner-key</code> and <code>x-hippius-owner-signature</code>. Never retried on a new connection.</li>
  <li><strong>Terminal-safe output:</strong> container logs are untrusted, so terminal escape sequences, control characters (other than <code>\n</code> and <code>\t</code>) and invisible/bidirectional Unicode characters are escaped before writing to standard output.</li>
</Ordered>

### Zero-knowledge owner secrets over RA-TLS

When a compose sets [`x-hippius.secrets_source: "owner"`](/use/compute/app-engine/deploy#zero-knowledge-owner-secrets) (with `x-hippius.secrets` and `x-hippius.owner_keys`), **Hippius never receives, sees or stores secret values**: sending `secrets` to `POST /api/compute/app-engine/apps/` or `PUT /api/compute/app-engine/apps/<vm_id>/compose/` is refused (`400 app-secrets-owner-managed`), and the launch bundle omits `secrets` entirely (`secret-forbidden-in-bundle` if any entry is present).

On boot (when no matching sealed envelope exists on disk, or when `x-hippius.secrets_persistence` is `"memory"`), the runner verifies the compose, pulls the images, starts its RA-TLS listener on TCP port `9443`, keeps published container ports closed, and pauses in `awaiting-secrets`. Prepare a mode-`0600` `secrets.json` file (`{"NAME": "<utf-8>"}` or `{"secrets": {"NAME": "<base64>"}}`; when `derive_key: true` is used, `APP_MASTER_SEED` is 64 lowercase hex characters decoding to 32 non-zero bytes) and push it directly to the attested VM:

```bash
chmod 600 owner.pem secrets.json
hippius compute app-engine apps push-secrets <vm_id> \
  --compose-file docker-compose.yaml \
  --owner-key-file owner.pem \
  --secrets-file secrets.json \
  --yes
```

Pass `--no-wait` to return as soon as the VM accepts the secrets instead of polling until the containers reach `running`.

How `push-secrets` guarantees confidentiality and integrity:

<Ordered>
  <li><strong>Private file checks up front:</strong> both <code>--owner-key-file</code> and <code>--secrets-file</code> must be regular files (never symlinks, stdin or argv) owned by your effective user with mode <code>0600</code> in a directory only you can write, and the secret names must match <code>x-hippius.secrets</code> in your local <code>--compose-file</code>.</li>
  <li><strong>Pre-push RA-TLS attestation gate:</strong> <code>hippius</code> verifies and advances the persisted per-release-key <code>(seq, head_version)</code> floor on <code>index-head.json</code>, requires the VM's attested <code>guest_release</code> to be at least the newest indexed release by default (<code>--min-guest-release &lt;N&gt;</code> to override), connects directly to <code>tls://&lt;public_ip&gt;:9443</code> (ALPN <code>hippius-evidence/1</code>), and verifies the AMD SEV-SNP report, launch measurement, <code>&lt;vm_id&gt;</code>, your local compose SHA-256, <code>channel_bound: true</code>, zero foreign containers (<code>observation.foreign == 0</code>), and exact manifest runner/transform version match. If any check fails, <strong>zero secret bytes and zero signatures leave your machine</strong>.</li>
  <li><strong>Session-bound authenticated delivery:</strong> on that <strong>same</strong> TLS 1.3 connection, <code>hippius</code> fetches a single-use 32-byte nonce from <code>GET /secrets/nonce</code>, signs the canonical CBOR tuple <code>["HIPPIUS_APP_OWNER_BODY_REQ_V1", "hippius-evidence/1", vm_id, spki_sha256, "POST", "/secrets", server_nonce, sha256(body)]</code>, and posts the secret map to <code>POST /secrets</code> (up to 384 KiB; individual values strictly capped at 64 KiB in both CLI and guest).</li>
  <li><strong>Hardware sealing or RAM-only storage:</strong> with <code>secrets_persistence: "memory"</code> (<strong>recommended</strong> while measured-ACPI firmware is not yet the fleet default), secrets live strictly in zeroizing guest RAM and <code>/run/secrets</code> tmpfs (leaving any prior <code>.hippius-app-sealed-secrets</code> envelope untouched on disk for rollback) and every reboot requires a fresh attested <code>push-secrets</code>. With <code>secrets_persistence: "sealed"</code> (the default), <code>POST /secrets</code> answers <code>200 OK</code> <strong>only after</strong> the runner has encrypted and synced the secret map to <code>/var/lib/hippius-data/.hippius-app-sealed-secrets</code> (<code>0600</code>) using <code>ChaCha20-Poly1305</code> under an <code>HKDF-SHA256</code> key derived from the AMD PSP's VCEK-bound hardware key (<code>GUEST_POLICY | MEASUREMENT</code>, VMPL 0) and AEAD AAD binding <code>vm_id</code>, <code>compose_sha256</code> and <code>owner_keys</code>, so normal reboots of the same VM and compose unseal unattended.</li>
</Ordered>

### Exit codes

`hippius` uses its standard three exit codes across all App Engine verification and owner commands:

| Code | Meaning |
|---|---|
| `0` | `level: "running"` (or verified with `channel_bound: true` and `logs` written or `push-secrets` accepted) |
| `1` | Validation, attestation or transport error: `level: "none"` (failed attestation — don't trust the app; no `logs` or `push-secrets` request was signed or sent), `level: "launched"` without `running` (such as `awaiting-secrets` or `starting`), or a VM/network refusal |
| `2` | Usage error before contacting the VM: bad or missing flag, missing trust source, compose failing grammar v1 locally, or unsafe `0600` permissions on `--owner-key-file` / `--secrets-file` |

### Read the output

Over RA-TLS (`tls://<ip>:<port>`), the summary on standard error reads:

```text
verdict: RUNNING — bound to this TLS connection (RA-TLS)
  TLS key spki_sha256 <64 hex> (bound by the report)
  AMD Genoa chip <chip id>
  manifest <manifest sha256> (guest release <n>, runner <version>)
  kernel <kernel release> (verifier-table)
  compose sha256 <compose sha256>
  2 measured launch VMSAs (vCPUs at launch; the host can add or drop CPUs later)
  service web ghcr.io/acme/web@sha256:<digest>
  residuals: host-acpi, interrupt-injection, network-operator-controlled
  nonce: fresh (drawn for this request)
  caveat: tcb-floor-provisional: ...
  caveat: kernel-floor-provisional: ...
```

The verdict JSON on standard output (shortened):

```json
{
  "format": "hippius.app-verdict.v1",
  "level": "running",
  "residuals": ["host-acpi", "interrupt-injection", "network-operator-controlled"],
  "notes": ["tcb-floor-provisional: ...", "kernel-floor-provisional: ..."],
  "facts": {
    "nonce_hex": "<the nonce>",
    "nonce_source": "fresh",
    "spki_sha256": "<64 hex>",
    "spki_source": "handshake",
    "product": "Genoa",
    "signer": "vcek",
    "chip_id": "<hex>",
    "manifest_trust": "pinned",
    "manifest_sha256": "<64 hex>",
    "vm_id": "hipc-12-1a2b3c4d",
    "compose_sha256": "<64 hex>",
    "measurement": "<hex>",
    "observation": {"state": "running", "services": [...], "foreign": 0},
    "spki_bound": true,
    "channel_bound": true
  }
}
```

When a check fails, `level` is `none`, and `failed_step` and `reason` say where and why. `failed_step` is one of `evidence`, `report`, `chain`, `manifest`, `cmdline`, `digest`, `kernel`, `policy`, `tcb`, `compose`, `binding`, `running`. A fact appears only once the steps that prove it passed.

When the verifier shows the compose's values, `$$` stands for one literal `$`: `PRICE: "$$5"` reaches the container as `$5`.

## Verdicts

The CLI prints one of three exact `RUNNING` summary headers depending on how the evidence channel was verified:

| `level` | `channel_bound` / `spki_bound` | Exact CLI summary | Meaning |
|---|---|---|---|
| `running` | `true` / `true` | `RUNNING — bound to this TLS connection (RA-TLS)` | Live `tls://<ip>:<port>` check: everything in `launched` and `running` passed, the verifier read `spki_sha256` from its own TLS 1.3 handshake (`spki_source: "handshake"`), and the AMD report binds that key and fresh nonce. |
| `running` | `false` / `true` | `RUNNING — the VM holds the TLS key you supplied (no connection of this verifier's is bound)` | Recorded RA-TLS evidence verified in the Rust library against a caller-supplied TLS key SPKI (`spki_source: "caller"`): the attested VM holds that TLS key, though this verifier run did not perform the TLS handshake itself. |
| `running` | `false` / absent | `RUNNING — not bound to this connection (phase 1)` | Plain HTTP (`http://<ip>:9080`, recorded HTTP evidence, or browser verification): a genuine VM runs your compose and answered your nonce, without binding your network connection. |
| `launched` | any | `LAUNCHED (not running)` | A report signed by the AMD chip proves this VM booted the published app image with your exact compose and answered your nonce, while `failed_step` is `running` (`reason` and `observation.state` explain why). |
| `none` | — | `FAILED` | A check failed before `launched`. The verifier names `failed_step` and `reason`. Don't trust the app. |

**When is a verdict bound to your connection?** Plain HTTP (`:9080`) and browser checks prove that *some* genuine VM runs your compose and answered your fresh nonce, while a network relay could forward your HTTP request to a genuine VM and serve different traffic elsewhere (`facts.channel_bound: false`). Configuring `x-hippius.tls` and verifying with `hippius compute app-engine verify --url tls://<ip>:<port>` (or `hippius compute app-engine apps verify <vm_id>`) closes that gap: the runner's TLS key lives in non-dumpable guest memory, its SPKI is bound in the AMD SEV-SNP `REPORT_DATA`, and the CLI verifies the TLS 1.3 handshake signature directly (`facts.channel_bound: true`, `facts.spki_bound: true`).

`launched` without `running` usually means the runner is waiting for owner secrets (`awaiting-secrets`), hasn't finished pulling images (`starting`), or refused to start the compose. `observation.state` gives the exact code (`starting`, `awaiting-secrets`, `pull-failed:<image>`, `tls-failed`, `engine-failed`, `firewall-failed`, `lineage-refused`, `secret-missing:<NAME>`, ...); see [Deployment status and runtime status](/use/compute/app-engine/deploy#deployment-status-and-runtime-status).

## Residuals

Every verdict lists its residuals: what it still leaves open. There is no public "verifiable" claim until the first two are closed.

| Residual | Meaning |
|---|---|
| `host-acpi` | The host supplies the VM's ACPI tables (hardware description the kernel reads at boot), and measured-ACPI firmware is not yet the fleet default, so every verdict carries this. |
| `interrupt-injection` | A malicious host can inject interrupts into the VM. Kernel fixes reduce this, but no kernel version is shown to cover every known vector, so every verdict carries it. |
| `network-operator-controlled` | The network path is Hippius's. The app's public inbound traffic and its outbound traffic go through Hippius's network and edge, which see whatever the app doesn't encrypt itself. The image limits what the network can reach inside the VM, not who carries the packets. Every verdict carries this: use `x-hippius.tls` or encrypt in the app. |
| `kernel-unverified` | Appears only if you passed `--allow-unknown-kernel`. The VM's kernel then wasn't matched against the verifier's table of known distribution kernels. Without that flag, an unknown kernel is refused. |

Every verdict also carries two `notes` while they apply: `tcb-floor-provisional` (the minimum AMD firmware level is the fleet's recorded level, not yet reconciled with AMD's security bulletins) and `kernel-floor-provisional` (the minimum kernel isn't yet reconciled with every Ubuntu security notice).

## Not covered in this phase

<Unordered>
  <li><strong>Confidentiality of bundle secrets and unencrypted volumes from Hippius.</strong> With the default <code>secrets_source: "bundle"</code>, Hippius can read bundle secrets, and Hippius can read unencrypted volume blocks. Use <code>x-hippius.secrets_source: "owner"</code> so Hippius never receives secret values, and encrypt sensitive volume data in your app (for example with keys derived from <code>/run/hippius/guest.sock</code> <code>POST /v1/derive-key</code>).</li>
  <li><strong>The history of the volume data.</strong> A verdict covers what runs, not what the volumes hold or who wrote it.</li>
  <li><strong>What the containers do at runtime.</strong> Code an image downloads, or loads from its volumes, is the app's own behaviour. Read the compose and its images to judge that.</li>
  <li><strong>Plain-HTTP and browser connection binding.</strong> Verifying <code>:9080</code> or verifying in the browser leaves <code>channel_bound: false</code>; use <code>x-hippius.tls</code> with <code>hippius compute app-engine verify --url tls://&lt;ip&gt;:&lt;port&gt;</code> for <code>channel_bound: true</code>.</li>
  <li><strong>Public manifest bucket and on-chain anchor.</strong> While the public manifest bucket hold is active, manifests, <code>index-head.json</code> and boot artefacts are served through the authenticated backend relay rather than an anonymous bucket, and the on-chain index anchor isn't live yet.</li>
</Unordered>

## With the raw API

The API lets a script or an agent fetch every input a verifier needs. It doesn't verify anything: Hippius relays the VM's and AMD's documents and labels them **not verified by Hippius**. Comparing fields by hand, as in [What to compare](#what-to-compare), catches mistakes, not attacks. Trust comes from running a verifier on what you fetched.

Base URL `https://api.hippius.com`. Every API call below needs a user API token of the app's account, from console **Settings** (direct calls to the VM's `:9080` and `:9443` ports need no Hippius token):

```bash
export HIPPIUS_TOKEN=...            # never commit it, never paste it in chat
API=https://api.hippius.com/api/compute/app-engine
AUTH="Authorization: Token $HIPPIUS_TOKEN"
UA="User-Agent: my-verify-script/1.0"
```

Add `X-Hippius-Account: acct_...` or `X-Hippius-Project: proj_...` to act in a shared account or a project. Reads need the `vms` viewer role (`vms:admin` for `validate/`, `fix/`, `POST apps/`, `PUT .../compose/`, `POST .../guest-upgrade/`). Send your own `User-Agent`: some default ones are blocked (`403`, `error code: 1010`). See [Management API](/use/api).

### 1. List the apps

```bash
curl -s -H "$AUTH" -H "$UA" "$API/apps/"
```

A JSON array of apps. Each has `vm_id`, `name`, `status`, `public_ip`, `compose_sha256`, `tls`, `owner_keys`, `verifiable_publicly`, `evidence` and `evidence_proxy`.

### 2. Get the app

```bash
VM=hipc-12-1a2b3c4d
curl -s -H "$AUTH" -H "$UA" "$API/apps/$VM/"
```

The fields a verification uses:

```json
{
  "vm_id": "hipc-12-1a2b3c4d",
  "public_ip": "203.0.113.7",
  "compose_sha256": "<64 hex>",
  "secrets_source": "owner",
  "secrets_persistence": "sealed",
  "logs": "owner",
  "publish_compose": true,
  "tls": {
    "port": 443,
    "upstream": "web:80"
  },
  "owner_keys": [
    "ed25519:<64 lowercase hex>"
  ],
  "guest_socket": {
    "web": {
      "quote": true,
      "derive_key": false
    }
  },
  "compose": "<the exact file Hippius stored>",
  "verifiable_publicly": true,
  "evidence": {
    "url": "http://203.0.113.7:9080/.well-known/hippius/app-evidence",
    "nonce_param": "nonce",
    "status_url": "http://203.0.113.7:9080/status",
    "bound_to_connection": false,
    "verify_command": "hippius compute app-engine verify --url http://203.0.113.7:9080 --compose-file docker-compose.yaml",
    "tls_url": "tls://203.0.113.7:9443",
    "app_tls_url": "tls://203.0.113.7:443",
    "tls_verify_command": "hippius compute app-engine verify --url tls://203.0.113.7:443 --compose-file docker-compose.yaml",
    "push_secrets_command": "hippius compute app-engine apps push-secrets hipc-12-1a2b3c4d --compose-file docker-compose.yaml --owner-key-file owner.pem --secrets-file secrets.json --yes"
  },
  "evidence_proxy": {
    "url": "/api/compute/app-engine/apps/hipc-12-1a2b3c4d/evidence/",
    "nonce_param": "nonce",
    "via": "public-ip",
    "verified": false
  }
}
```

The three `_command` values are ready-made CLI commands. If one starts with `hipc`, the command line's earlier name, run it with `hippius` instead.

`compose_sha256` and `compose` are Hippius's record. Check your own file against the evidence, not against these.

`tls` is `null` and `evidence.{app_tls_url, tls_verify_command}` are `null` when the compose sets no `x-hippius.tls` (when `x-hippius.tls.alpn` is configured, `tls` also includes `"alpn": [...]`); `evidence.tls_url` is set whenever `x-hippius.tls` or `x-hippius.secrets_source: "owner"` is active, and `evidence.push_secrets_command` is set only when `secrets_source` is `"owner"`. `evidence` is `null` and `verifiable_publicly` is `false` whenever the VM currently has no public IPv4 (while attachment is in progress, if automatic attachment retries were exhausted, or if unpaid arrears detached the address).

### Runtime: what Hippius sees

```bash
curl -s -H "$AUTH" -H "$UA" "$API/apps/$VM/runtime/"
```

Hippius fetches the VM's `/status` and its `:9080` evidence for a nonce Hippius drew. The answer is labelled `"verified": false`, with `evidence_state` (the observation's `state`), `compose_sha256_reported`, `raw_evidence`, the `nonce` it was asked with, and `error` (`null`, or one comma-separated string such as `"status:timeout,evidence:timeout"`). Cached 15 seconds, 30 requests a minute.

Good for monitoring, not for trust: you didn't choose the nonce. Use the CLI (`tls://` or `http://`) or the next step to verify.

### 3. Get the evidence for your nonce

Draw a fresh nonce for every request: 32 random bytes, as 64 lowercase hex. Not all zeros.

```bash
NONCE=$(openssl rand -hex 32)
```

**Directly from the VM**, no account needed, plain HTTP on port `9080` (for RA-TLS, run `hippius compute app-engine verify --url tls://...` directly so the verifier performs the TLS 1.3 handshake itself):

```bash
curl -s "http://203.0.113.7:9080/.well-known/hippius/app-evidence?nonce=$NONCE" > evidence.json
curl -s http://203.0.113.7:9080/status
```

The VM limits the evidence endpoint (5 reports a second, bursts of 20).

**Through the backend**, for the app's account, when a browser or restricted environment can't reach port `9080` directly:

```bash
curl -s -H "$AUTH" -H "$UA" "$API/apps/$VM/evidence/?nonce=$NONCE" > proxied.json
jq '.evidence' proxied.json > evidence.json
```

```json
{
  "label": "Unverified relay: the VM's evidence document as it answered, not verified by Hippius. Verify it yourself against this nonce.",
  "verified": false,
  "via": "public-ip",
  "nonce": "<your nonce>",
  "fetched_at": "2026-10-30T10:00:00+00:00",
  "evidence": { "format": "hippius.app-evidence.v1", "...": "as the VM answered" }
}
```

Never cached: each call is one fetch, 30 a minute.

The evidence document, `hippius.app-evidence.v1`:

| Field | What it is |
|---|---|
| `format` | `hippius.app-evidence.v1` |
| `nonce_hex` | The nonce the VM answered. Must be yours. |
| `vm_id` | The VM, from its measured boot parameters. |
| `compose_sha256` | The SHA-256 of the compose in the measurement. |
| `measured_cmdline` | The VM's measured kernel command line. |
| `vcpus` | The vCPUs at launch. |
| `manifest_sha256` | The app image manifest the VM says it booted. An unmeasured hint: the verifier uses the trusted manifest that reproduces the measurement, whatever the hint says. |
| `report_b64` | The AMD SEV-SNP attestation report, base64. |
| `certs` | Optional: `vcek_der_b64`, `ask_der_b64`, `ark_der_b64`. |
| `compose_b64` | The compose itself, only with `x-hippius.publish_compose: true`. |
| `observation_cbor_b64` | The runner's signed observation, CBOR: `state`, `runner`, `transform_v`, `services` (name, image digest, status), `foreign`. |

### 4. Get the image index and signed head

```bash
curl -s -H "$AUTH" -H "$UA" "$API/manifests/index-head.json" -o index-head.json
INDEX_SHA=$(jq -r '.entries_sha256' index-head.json)
curl -s -H "$AUTH" -H "$UA" "$API/manifests/index-$INDEX_SHA.json" -o "index-$INDEX_SHA.json"
# Or the current mutable index:
curl -s -H "$AUTH" -H "$UA" "$API/manifests/index.json" -o index.json
```

`index-head.json` (`hippius.app-image-index-head.v1`, re-signed daily) carries `seq`, `issued_at`, `entries_sha256`, `revoked` (withdrawn manifests) and signatures by the [release key](#the-release-key) (`key_id` `59c8cc9dc60ab55578a7f03b4373f167b8cc42aecd02eb874abe7d691115eafe`). `index-<entries_sha256>.json` and `index.json` (`hippius.app-image-index.v1`) list `entries`, each with `manifest_sha256`, `key_id` and `signature_b64`. A verifier takes release keys from its own pins, never from the index.

### 5. Get the app image manifest

```bash
MANIFEST=$(jq -r '.manifest_sha256' evidence.json)
curl -s -D - -H "$AUTH" -H "$UA" "$API/manifests/$MANIFEST.json" -o "$MANIFEST.json"
echo "$MANIFEST  $MANIFEST.json" | sha256sum -c
```

`hippius.app-image-manifest.v1`: the firmware (`ovmf.sha256`), kernel, initrd and root file system the image is built from, the guest release, the runner version and its source commit, and the minimum AMD firmware levels. The response headers `X-Hippius-Manifest-Key-Id` and `X-Hippius-Manifest-Release-Key` name the key the index lists for it (for display only: the backend doesn't check signatures).

### 6. Get the firmware image

```bash
OVMF=$(jq -r '.ovmf.sha256' "$MANIFEST.json")
curl -s -H "$AUTH" -H "$UA" "$API/manifests/artefacts/$OVMF" -o ovmf.fd
echo "$OVMF  ovmf.fd" | sha256sum -c
```

Only an artefact listed by a published manifest in the newest 256 index entries is served, up to 16 MiB, and only once its bytes hash to the requested SHA-256 (`X-Hippius-Artefact-Sha256`). 20 requests a minute.

### 7. Get the AMD certificates

The VCEK is the chip's signing certificate, for one chip and one firmware level. AMD serves it at `kdsintf.amd.com`. The relay passes the same paths through, for a browser that can't reach AMD due to CORS:

```bash
# The certificate chain (ASK and ARK) of a processor family: Milan, Genoa or Turin
curl -s -H "$AUTH" -H "$UA" "$API/kds/vcek/v1/Genoa/cert_chain" -o genoa-chain.pem

# A VCEK: the chip id (uppercase hex, 128 characters on Milan and Genoa, 16 on Turin)
# and the report's firmware levels, two digits each (Turin also takes fmcSPL)
curl -s -H "$AUTH" -H "$UA" \
  "$API/kds/vcek/v1/Genoa/<CHIP_ID>?blSPL=NN&teeSPL=NN&snpSPL=NN&ucodeSPL=NN" -o vcek.der
```

`NN` is a firmware level in decimal, zero-padded to at least two digits (`00` to `255`). The chip id and levels come from the report; the verifier computes these URLs itself. The same paths work against `https://kdsintf.amd.com/` directly without a token. 120 relay requests a minute.

All `/manifests/` and `/kds/` relay responses carry `X-Hippius-Relay: unverified`.

### 8. Verify

Against a live VM, prefer letting `hippius` connect directly so it draws its own fresh nonce (and, with `tls://`, binds your TLS 1.3 connection):

```bash
# RA-TLS (when x-hippius.tls is configured — channel_bound: true)
hippius compute app-engine verify \
  --url tls://203.0.113.7:443 \
  --compose-file docker-compose.yaml \
  --manifest-file "$MANIFEST.json" \
  --ovmf-file ovmf.fd

# Or plain HTTP (:9080 — channel_bound: false)
hippius compute app-engine verify \
  --url http://203.0.113.7:9080 \
  --compose-file docker-compose.yaml \
  --manifest-file "$MANIFEST.json" \
  --ovmf-file ovmf.fd
```

To verify recorded evidence fetched in step 3 (`"nonce_source": "caller"`):

```bash
hippius compute app-engine verify \
  --evidence-file evidence.json \
  --nonce "$NONCE" \
  --compose-file docker-compose.yaml \
  --manifest-file "$MANIFEST.json" \
  --ovmf-file ovmf.fd
```

### What to compare

Before or after the verifier, these comparisons catch common mistakes. Each is necessary, none is sufficient:

| Compare | With | A mismatch means |
|---|---|---|
| `nonce_hex` in the evidence | the nonce you sent | A stale or replayed document. Stop. |
| `vm_id` in the evidence | the app's `vm_id` | Another VM answered. Stop. |
| `compose_sha256` in the evidence | `sha256sum docker-compose.yaml` of your copy | The VM runs another compose, or your copy differs (line endings, encoding). |
| `manifest_sha256` in the evidence | an entry of `index-<sha256>.json` (not in `index-head.json`'s `revoked`), and the SHA-256 of the manifest file | The VM names an image Hippius didn't publish or has withdrawn, or the file changed. |
| `ovmf.sha256` in the manifest | the SHA-256 of the firmware file | The wrong firmware. |
| The report's measurement | the launch digest recomputed from the manifest's firmware, kernel, initrd and the measured command line | Only the verifier computes this. |
| The report's signature and `REPORT_DATA` | the VCEK chained to AMD's ASK and ARK, plus the handshake's `spki_sha256` on RA-TLS | Only the verifier checks this, against AMD's built-in root keys. |

The last two rows are the proof. Reading fields by hand checks nothing an attacker couldn't fake.

### Errors

Every refusal is `{"error": "<code>", "detail": "<sentence>"}`. Branch on `error`, show `detail`.

| HTTP | `error` | Meaning | What to do |
|---|---|---|---|
| 400 | `app-nonce-invalid` | The nonce isn't 64 lowercase hex, is all zeros, or is sent twice | Draw a new one with `openssl rand -hex 32`. |
| 400 | `manifest-name-refused`, `artefact-name-refused`, `kds-path-refused` | Path or query outside the allowed relay shapes | Check the SHA-256 (64 lowercase hex) or KDS parameters. |
| 403 | `app-engine-unavailable` | The app engine isn't open to this account, or a service token was used | Use a user API token of an account with access. |
| 404 | `not-found` | No such app on this account, or no such document | Check `vm_id`, the account header, the SHA-256. |
| 404 | `artefact-not-listed` | No published manifest in the index window lists that artefact | Take `ovmf.sha256` from the manifest. |
| 409 | `app-evidence-unreachable` | The app has no public IP attached yet and the backend can't reach it privately (`why: "no-public-ip"`) | Wait for public IP attachment (or call `POST /api/compute/vms/<vm_id>/public-ip/`). |
| 429 | | Rate limit | Wait for `Retry-After`. |
| 502 | `app-evidence-failed` | The VM didn't give valid evidence (`why`: `unreachable`, `http-<code>`, `too-large`, `not-http`, `not-json`, `nonce-mismatch`, `vm-mismatch`) | Retry. If it persists, read the app's runtime status. |
| 502 | `relay-upstream-error`, `relay-unreachable`, `relay-too-large`, `artefact-digest-mismatch` | The upstream failed, or sent the wrong bytes | Retry later. |
| 503 | `relay-busy`, `relay-rate-limited`, `manifest-relay-unavailable` | Another request is fetching the same document; AMD KDS is rate-limiting; the manifest store isn't configured | Retry in a second; retry later; use pinned local files. |
| 504 | `app-evidence-timeout`, `relay-timeout` | The VM or upstream was too slow (3 s for the VM) | Retry. |

## For AI agents

A procedure to collect an app VM's inputs and run `hippius compute app-engine verify` (or `hippius compute app-engine apps verify`) without a browser. It uses a user API token of the app's account (never passwords or recovery seeds).

<Ordered>
  <li>Set <code>API=https://api.hippius.com/api/compute/app-engine</code>, <code>Authorization: Token &lt;token&gt;</code> and a custom <code>User-Agent</code>. Add <code>X-Hippius-Account: acct_...</code> or <code>X-Hippius-Project: proj_...</code> when acting in a shared account or project.</li>
  <li><code>GET $API/apps/</code> (or <code>hippius compute app-engine apps list</code>). Pick the app by <code>name</code>; keep its <code>vm_id</code>.</li>
  <li><code>GET $API/apps/&lt;vm_id&gt;/</code>. Keep <code>public_ip</code>, <code>tls</code>, <code>secrets_source</code>, <code>evidence</code>, <code>evidence_proxy</code> and <code>compose</code>. Prefer the user's own local compose file if they gave one; otherwise use <code>compose</code> from this response and say so in your report (or run <code>hippius compute app-engine apps verify &lt;vm_id&gt; [--compose-file &lt;file&gt;]</code> directly if <code>hippius</code> is authenticated).</li>
  <li>Draw <code>NONCE=$(openssl rand -hex 32)</code> and fetch one plain-HTTP evidence sample (<code>&lt;evidence.url&gt;?nonce=$NONCE</code> if <code>evidence</code> is set, else <code>&lt;evidence_proxy.url&gt;?nonce=$NONCE</code> with the token and extract <code>.evidence</code>) to read <code>manifest_sha256</code>. Confirm <code>nonce_hex == $NONCE</code> and <code>vm_id</code> equals the app's.</li>
  <li><code>GET $API/manifests/&lt;manifest_sha256&gt;.json</code> and verify its SHA-256. Read <code>.ovmf.sha256</code>, fetch <code>GET $API/manifests/artefacts/&lt;ovmf.sha256&gt;</code> to <code>ovmf.fd</code>, and verify its SHA-256.</li>
  <li>Run <code>hippius --json compute app-engine verify</code>: if <code>public_ip</code> and <code>tls</code> are set, run <code>hippius --json compute app-engine verify --url tls://&lt;public_ip&gt;:&lt;tls.port&gt; --compose-file &lt;file&gt; --manifest-file &lt;manifest.json&gt; --ovmf-file ovmf.fd</code> (<code>channel_bound: true</code>); else if <code>public_ip</code> is set and <code>secrets_source</code> is <code>"owner"</code>, run <code>hippius --json compute app-engine verify --url tls://&lt;public_ip&gt;:9443 --compose-file &lt;file&gt; --manifest-file &lt;manifest.json&gt; --ovmf-file ovmf.fd</code> (<code>channel_bound: true</code>); else if <code>public_ip</code> is set, run <code>hippius --json compute app-engine verify --url http://&lt;public_ip&gt;:9080 --compose-file &lt;file&gt; --manifest-file &lt;manifest.json&gt; --ovmf-file ovmf.fd</code>; else (relayed evidence), run <code>hippius --json compute app-engine verify --evidence-file evidence.json --nonce $NONCE --compose-file &lt;file&gt; --manifest-file &lt;manifest.json&gt; --ovmf-file ovmf.fd</code>. If <code>hippius</code> isn't installed, stop and report the fetched data as <strong>not verified</strong>.</li>
  <li>Report <code>level</code>, <code>failed_step</code> and <code>reason</code> if present, <code>facts.compose_sha256</code>, <code>facts.manifest_sha256</code>, <code>facts.channel_bound</code>, <code>facts.spki_bound</code> (when present), and every entry of <code>residuals</code> and <code>notes</code>.</li>
</Ordered>

Rules for the answer:

<Unordered>
  <li>Exit code <code>0</code> and <code>level: "running"</code>: state whether the connection is bound — <code>"running — bound to this TLS connection (RA-TLS)"</code> when <code>facts.channel_bound</code> is <code>true</code>, or <code>"running — not bound to this connection"</code> when <code>facts.channel_bound</code> is <code>false</code> — never just <code>"verified"</code>.</li>
  <li>Exit code <code>1</code> with <code>level: "launched"</code> in the JSON verdict: the expected compose booted, while the running check failed (for example <code>awaiting-secrets</code> or <code>starting</code>); report <code>reason</code> and <code>facts.observation.state</code>.</li>
  <li>Exit code <code>1</code> with <code>level: "none"</code> in the JSON verdict: tell the user not to trust the app, with <code>failed_step</code> and <code>reason</code> (if standard output is empty and standard error holds an error object, report that transport or owner-request error clearly).</li>
  <li>Exit code <code>2</code>: bad flag, missing trust source, or unsafe private-file permissions prevented the command from running; report the error clearly.</li>
  <li>Without the verifier, never turn <code>runtime/</code>, <code>evidence_state</code> or matching hashes into a verdict.</li>
  <li>Never claim confidentiality of bundle secrets or unencrypted volumes from Hippius, never claim an on-chain anchor record, and never claim connection binding unless <code>facts.channel_bound</code> is <code>true</code>.</li>
</Unordered>

### Endpoints reference

All API routes sit under `https://api.hippius.com/api/compute/app-engine/` and require a user token (`vms:viewer` for `GET`, `vms:admin` for `POST` / `PUT`):

| Method and path | Returns | Rate |
|---|---|---|
| `GET info/` | Account availability, limits, `min_flavor`, `tls`, `tls_alpn`, `guest_socket`, `owner_secrets`, `ra_tls_port`, `max_owner_keys`, `kds_base`, `manifest_base`, `evidence_port`, `image_available`, `image_name` | |
| `POST validate/` | Grammar v1 check on `{"compose"}`: parsed summary + `"issues": []`, or `400` with `issues[]` | 30/min (write pool) |
| `POST fix/` | Deterministic grammar v1 rewrite (`fixed_compose`, `valid`, `changes`, `unresolved`, `images`, `issues`) | 20/min |
| `GET apps/` | Array of apps on the account | |
| `POST apps/` | Launch a new app (`flavor`, `compose`, optional `secrets` when `secrets_source: "bundle"`, ...) | 30/min (write pool) |
| `GET apps/<vm_id>/` | One app, with `secrets_source`, `secrets_persistence`, `tls`, `owner_keys`, `guest_socket`, `evidence`, `evidence_proxy`, `compose`, `revisions` | |
| `PUT apps/<vm_id>/compose/` | Update `compose` and/or bundle `secrets` (relaunch) | 30/min (write pool) |
| `GET apps/<vm_id>/runtime/` | Unverified relay of `:9080/status` and evidence (`verified: false`) | 30/min, cached 15 s |
| `GET apps/<vm_id>/evidence/?nonce=<64 hex>` | Unverified `:9080` evidence relay for your nonce (`verified: false`) | 30/min, uncached |
| `GET apps/<vm_id>/guest-components/` | Current `release`, `newest_release`, `update_available`, security epochs, `upgrade` | 60/min |
| `GET apps/<vm_id>/guest-upgrade/` | Latest guest components upgrade `{"job"}` | 60/min |
| `POST apps/<vm_id>/guest-upgrade/` | Schedule an owner-confirmed guest components upgrade (`confirm: true`, `release`) | 10/hour |
| `GET manifests/index-head.json` | Signed image index head (`hippius.app-image-index-head.v1`) | 120/min |
| `GET manifests/index-<sha256>.json` | Content-addressed signed image index named by `index-head.json` | 120/min |
| `GET manifests/index.json` | Current signed image index (`hippius.app-image-index.v1`) | 120/min |
| `GET manifests/<sha256>.json` | Published app image manifest (`hippius.app-image-manifest.v1`) | 120/min |
| `GET manifests/artefacts/<sha256>` | Manifest-listed boot artefact (OVMF, kernel, initrd), SHA-256 checked | 20/min |
| `GET kds/vcek/v1/<product>/<chip id>?blSPL=..&teeSPL=..&snpSPL=..&ucodeSPL=..` | AMD VCEK certificate (DER; Turin adds `fmcSPL=..`) | 120/min |
| `GET kds/vcek/v1/<product>/cert_chain` | AMD ASK and ARK chain (PEM) | 120/min |
| `GET http://<public_ip>:9080/.well-known/hippius/app-evidence?nonce=<64 hex>` | Direct plain-HTTP evidence on the VM, no token | VM: 5/s |
| `GET http://<public_ip>:9080/status` | Direct runner state on the VM, no secrets, no token | |
| `tls://<public_ip>:9443` | Direct RA-TLS evidence (ALPN `hippius-evidence/1`), owner `/logs/nonce` + `/logs`, and owner `/secrets/nonce` + `/secrets`, no Hippius token | VM: 5/s |
| `tls://<public_ip>:<tls.port>` | Direct app TLS 1.3 port terminated inside the VM with the attested RA-TLS key (no ALPN by default, or HTTP/2 and gRPC via `x-hippius.tls.alpn`, forwarding decrypted TCP directly to `x-hippius.tls.upstream`) | |
| `/run/hippius/guest.sock` | Per-service workload Unix socket inside opted-in containers (`GET /v1/info`, `POST /v1/quote`, `POST /v1/derive-key`) | `quote`: 2/s (burst 8) |
