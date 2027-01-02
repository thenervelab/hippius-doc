---
id: migrate-from-phala
title: Migrating from Phala Cloud (dstack)
sidebar_label: Migrate from Phala
slug: /use/compute/app-engine/migrate-from-phala
displayed_sidebar: docsSidebar
description: Move confidential Docker Compose and custom TEE / UKI workloads from Phala Cloud (dstack / tappd) to Hippius App Engine on AMD SEV-SNP. Side-by-side mapping of guest sockets, attestation quotes, deterministic key derivation, zero-knowledge owner secrets, HTTP/2 and gRPC RA-TLS, and volume lineage.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This guide walks through moving a confidential Docker Compose application — or a custom Unified Kernel Image (UKI) / raw-disk TEE appliance — from **Phala Cloud (`dstack` / `tappd`)** onto **[Hippius App Engine](/use/compute/app-engine)** running on **AMD EPYC SEV-SNP**.

Every `dstack` primitive (`dstack.sock` / `tappd.sock` quotes and deterministic key derivation, encrypted secrets, attested TLS ingress, and stateful volume upgrades) maps directly to an App Engine grammar v1 setting and a standard HTTP/1.1 Unix socket API — with no proprietary guest SDK required.

## Concept-by-concept mapping

| Capability | Phala Cloud (`dstack` / `tappd`) | Hippius App Engine |
|---|---|---|
| **TEE hardware & root of trust** | Intel TDX (`TDX quote` + Intel PCS / DCAP collateral) | **AMD SEV-SNP** (`LAUNCH_DIGEST` + VCEK certificate chain up to AMD's built-in root keys, verified offline by [`hippius compute app-engine verify`](/use/compute/app-engine/verify#with-the-cli) / `verify-quote` or in-browser WebAssembly) |
| **Compose format** | Standard `docker-compose.yaml` (mutable image tags, `${VAR}` interpolation, `/var/run/dstack.sock` bind mount) | **[Grammar v1 `docker-compose.yaml`](/use/compute/app-engine/compose-rules)** (`image@sha256:<64 hex>`, deterministic block YAML with no `${VAR}` drift; convert automatically with `hippius compute app-engine fix`) |
| **In-container TEE socket** | `/var/run/dstack.sock` (or legacy `/var/run/tappd.sock`: `Info`, `GetQuote`, `GetKey` via `@phala/dstack-sdk` / `dstack-sdk`) | **`/run/hippius/guest.sock`** enabled per service via `x-hippius.guest_socket.<service>: { quote: true, derive_key: true }` — isolated host Unix listener per service (one container cannot spoof another service's identity), plain HTTP/1.1 JSON, zero SDK required |
| **Attestation quotes** | `DstackClient.getQuote(raw64Bytes)` | `POST http://localhost/v1/quote` on `/run/hippius/guest.sock` with `{"user_data_hex": "<up to 128 lowercase hex>"}` or `{"user_data_b64": "<base64 up to 64 bytes>"}` → returns `hippius.app-workload-quote.v1` (`HIPPIUS_APP_WORKLOAD_QUOTE_V1`, binding `vm_id`, `compose_sha256`, `service`, container image digests, and `user_data`), verified offline without a Hippius account via `hippius compute app-engine verify-quote` |
| **Deterministic key derivation** | `DstackClient.getKey(path, purpose)` | `POST http://localhost/v1/derive-key` on `/run/hippius/guest.sock` with `{"path": "<1..256 printable ASCII>", "purpose": "raw" \| "ed25519-seed"}` → `HKDF-SHA256` from `APP_MASTER_SEED` in zeroizing guest RAM under canonical CBOR `["HIPPIUS_APP_DERIVE_KEY_V1", service, path, purpose]`, returning `key_b64` (plus `ed25519_public_key_hex` for `"ed25519-seed"`) |
| **Zero-knowledge secrets** | Encrypted environment variables via `dstack-kms` | **[`x-hippius.secrets_source: "owner"`](/use/compute/app-engine/deploy#zero-knowledge-owner-secrets)** (`x-hippius.secrets` + `x-hippius.owner_keys`), pushed directly from your machine to `:9443` over channel-bound RA-TLS via `hippius compute app-engine apps push-secrets` and mounted at `/run/secrets/<NAME>` (`secrets_persistence: "memory"` or VCEK-bound `"sealed"`) |
| **Attested TLS, HTTP/2 & gRPC** | `dstack-ingress` | **[`x-hippius.tls`](/use/compute/app-engine/compose-rules#attested-ra-tls-and-alpn)** (`port`, `upstream`, optional `alpn` with `"h2"` and/or `"http/1.1"`), terminating TLS 1.3 in non-dumpable `app-runner` memory (`PR_SET_DUMPABLE=0`, `LimitCORE=0`, no session tickets or 0-RTT) with the certificate's SPKI bound into the AMD SEV-SNP report |
| **Stateful volume upgrades** | KMS compose hash allowlist | **[`x-hippius.upgrade_from`](/use/compute/app-engine/deploy#lineage-keeping-your-volumes)** listing each authorized predecessor `compose_sha256` in the measured compose itself so existing volumes refuse to open under an unrelated compose |

## Step 1 — Convert your `docker-compose.yaml`

On Phala Cloud (`dstack`), a typical compose file uses mutable image tags, `${VAR}` environment interpolation for encrypted secrets, and a host bind mount for `/var/run/dstack.sock`:

```yaml title="docker-compose.yaml (before: Phala / dstack)"
services:
  worker:
    image: ghcr.io/acme/worker:v1.2.0
    ports:
      - "8080:8080"
    environment:
      UPSTREAM_API_KEY: ${UPSTREAM_API_KEY}
      STATE_DIR: /data
    volumes:
      - /var/run/dstack.sock:/var/run/dstack.sock
      - worker_state:/data
    restart: unless-stopped
volumes:
  worker_state:
```

On Hippius App Engine, run `hippius compute app-engine fix` (or click **Fix it** in the console) to automatically pin public image tags to `linux/amd64` SHA-256 digests, double-quote values, and rewrite volumes into grammar v1's long form, then replace the `dstack.sock` bind mount and `${UPSTREAM_API_KEY}` variable with `x-hippius.guest_socket`, `x-hippius.secrets_source: "owner"`, and `x-hippius.tls`:

```yaml title="hippius-compose.yaml (after: Hippius App Engine grammar v1)"
services:
  worker:
    image: "ghcr.io/acme/worker@sha256:4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c"
    expose:
      - "8080"
    environment:
      UPSTREAM_API_KEY_FILE: "/run/secrets/UPSTREAM_API_KEY"
      STATE_DIR: "/data"
    volumes:
      - type: "volume"
        source: "worker_state"
        target: "/data"
    secrets:
      - "UPSTREAM_API_KEY"
    restart: "unless-stopped"
volumes:
  worker_state:
x-hippius:
  version: 1
  secrets:
    - "APP_MASTER_SEED"
    - "UPSTREAM_API_KEY"
  secrets_source: "owner"
  secrets_persistence: "memory"
  owner_keys:
    - "ed25519:eff071b19d1647db12b68c4e6f9ce86d8d9b68b268a21050bab3501d8aa5279b"
  tls:
    port: 443
    upstream: "worker:8080"
    alpn:
      - "h2"
      - "http/1.1"
  guest_socket:
    worker:
      quote: true
      derive_key: true
  publish_compose: true
```

Key differences to watch when converting:

<Unordered>
  <li><strong>Secrets come from <code>/run/secrets/&lt;NAME&gt;</code>, never <code>environment</code>.</strong> Environment variables in the compose file are part of the measured hash (and visible to verifiers when <code>publish_compose: true</code>). Read secrets from <code>/run/secrets/UPSTREAM_API_KEY</code> (<code>0444</code>). <code>APP_MASTER_SEED</code> is declared in <code>x-hippius.secrets</code> for <code>derive_key: true</code> and stays strictly inside <code>app-runner</code> memory — never list <code>APP_MASTER_SEED</code> under <code>services.&lt;name&gt;.secrets</code> (<code>guest-socket-master-seed</code>).</li>
  <li><strong>No host bind mounts needed for the TEE socket.</strong> Listing <code>worker</code> under <code>x-hippius.guest_socket</code> automatically mounts a dedicated per-service listener at <code>/run/hippius/guest.sock</code>.</li>
  <li><strong>Match <code>x-hippius.tls.alpn</code> to your upstream server.</strong> Because <code>app-runner</code> is an L4 TLS-to-TCP terminator that forwards decrypted TCP bytes (including RFC 9113 <code>h2c</code> prior-knowledge frames) directly to <code>tls.upstream</code>, include <code>"h2"</code> alongside <code>"http/1.1"</code> only when your container listener accepts both <code>h2c</code> and HTTP/1.1 (or set <code>alpn</code> to <code>- "h2"</code> alone for gRPC / <code>tonic</code> / <code>grpc-go</code>; omit <code>alpn</code> for HTTP/1.1-only servers like plain Uvicorn or Express).</li>
</Unordered>

Automate the boilerplate rewrite and verify grammar v1 locally before launching:

```bash
# Deterministic rewrite of a standard compose file (pins public tags to linux/amd64 digests)
# (--output-file must not exist yet)
hippius compute app-engine fix \
  --compose-file docker-compose.yaml \
  --output-file hippius-compose.yaml

# fix lists what it can't rewrite under "unresolved": here the ${UPSTREAM_API_KEY} variable and
# the dstack.sock bind mount. Edit hippius-compose.yaml as in the "after" file above, then:

# Validate every YAML and grammar v1 rule without launching anything
hippius compute app-engine validate --compose-file hippius-compose.yaml
```

## Step 2 — Replace `dstack.sock` calls with `/run/hippius/guest.sock`

`/run/hippius/guest.sock` speaks plain **HTTP/1.1 JSON** (`Connection: close`, 2-second request deadline, max 4 KiB request body). You can remove `@phala/dstack-sdk` or `dstack-sdk` from your container dependencies and call the socket directly with your language's standard library:

- `GET /v1/info` → returns `hippius.app-guest-info.v1` (`vm_id`, `compose_sha256`, listener-bound `service`, `capabilities`).
- `POST /v1/quote` → binds up to 64 bytes of `user_data` (`user_data_hex` or `user_data_b64`; 2 quotes/s, burst 8) into a hardware-signed `hippius.app-workload-quote.v1` report (`HIPPIUS_APP_WORKLOAD_QUOTE_V1`).
- `POST /v1/derive-key` → derives a deterministic 32-byte key from `APP_MASTER_SEED` for `(service, path, purpose)` (`purpose` defaults to `"raw"`; `"ed25519-seed"` also returns `ed25519_public_key_hex`).

<Tabs groupId="guest-socket-lang">
<TabItem value="curl" label="Shell (curl)" default>

```bash
# 1. Inspect attested VM identity and service capabilities
curl -sS --unix-socket /run/hippius/guest.sock http://localhost/v1/info

# 2. Hardware-signed SEV-SNP workload quote binding up to 64 bytes of user_data
curl -sS --unix-socket /run/hippius/guest.sock \
  -H 'Content-Type: application/json' \
  -d '{"user_data_hex":"0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"}' \
  http://localhost/v1/quote > quote.json

# 3. Deterministic 32-byte Ed25519 seed (replaces DstackClient.getKey)
curl -sS --unix-socket /run/hippius/guest.sock \
  -H 'Content-Type: application/json' \
  -d '{"path":"wallet/signing/v1","purpose":"ed25519-seed"}' \
  http://localhost/v1/derive-key
```

</TabItem>
<TabItem value="python" label="Python (stdlib)">

```python
import base64
import http.client
import json
import socket
from typing import Any

GUEST_SOCK = "/run/hippius/guest.sock"


class _UnixHTTPConnection(http.client.HTTPConnection):
    def __init__(self, sock_path: str = GUEST_SOCK, timeout: float = 2.0) -> None:
        super().__init__("localhost", timeout=timeout)
        self._sock_path = sock_path

    def connect(self) -> None:
        sock = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        sock.settimeout(self.timeout)
        sock.connect(self._sock_path)
        self.sock = sock


def _guest_post(path: str, payload: dict[str, Any]) -> dict[str, Any]:
    conn = _UnixHTTPConnection()
    try:
        conn.request(
            "POST",
            path,
            body=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json", "Connection": "close"},
        )
        resp = conn.getresponse()
        raw = resp.read()
        if resp.status != 200:
            raise RuntimeError(f"guest.sock {path} HTTP {resp.status}: {raw.decode('utf-8', 'replace')}")
        return json.loads(raw)
    finally:
        conn.close()


def get_quote(user_data: bytes) -> dict[str, Any]:
    if len(user_data) > 64:
        raise ValueError("user_data must be at most 64 bytes")
    return _guest_post("/v1/quote", {"user_data_hex": user_data.hex()})


def derive_key(path: str, purpose: str = "raw") -> tuple[bytes, dict[str, Any]]:
    doc = _guest_post("/v1/derive-key", {"path": path, "purpose": purpose})
    return base64.b64decode(doc["key_b64"]), doc
```

</TabItem>
<TabItem value="typescript" label="TypeScript / Node.js (stdlib)">

```typescript
import http from "node:http";

const GUEST_SOCK = "/run/hippius/guest.sock";

export interface DerivedKeyResponse {
  format: "hippius.app-derived-key.v1";
  service: string;
  path: string;
  purpose: string;
  key_b64: string;
  ed25519_public_key_hex?: string;
}

function guestPost<T>(path: string, payload: Record<string, string>): Promise<T> {
  const body = Buffer.from(JSON.stringify(payload), "utf8");
  return new Promise<T>((resolve, reject) => {
    const req = http.request(
      {
        socketPath: GUEST_SOCK,
        path,
        method: "POST",
        timeout: 2000,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": body.byteLength,
          Connection: "close",
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          if (res.statusCode !== 200) {
            reject(new Error(`guest.sock ${path} HTTP ${res.statusCode}: ${text}`));
            return;
          }
          resolve(JSON.parse(text) as T);
        });
      },
    );
    req.on("timeout", () => req.destroy(new Error(`guest.sock ${path} timed out`)));
    req.on("error", reject);
    req.end(body);
  });
}

export async function getQuote(userData: Uint8Array): Promise<Record<string, unknown>> {
  if (userData.byteLength > 64) {
    throw new RangeError("userData must be at most 64 bytes");
  }
  return guestPost("/v1/quote", {
    user_data_hex: Buffer.from(userData).toString("hex"),
  });
}

export async function deriveKey(
  path: string,
  purpose: "raw" | "ed25519-seed" = "raw",
): Promise<DerivedKeyResponse> {
  return guestPost<DerivedKeyResponse>("/v1/derive-key", { path, purpose });
}
```

</TabItem>
<TabItem value="go" label="Go (stdlib)">

```go
package hippiusguest

import (
	"bytes"
	"context"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"time"
)

const GuestSocketPath = "/run/hippius/guest.sock"

func newUnixClient() *http.Client {
	return &http.Client{
		Timeout: 2 * time.Second,
		Transport: &http.Transport{
			DisableKeepAlives: true,
			DialContext: func(ctx context.Context, _, _ string) (net.Conn, error) {
				var d net.Dialer
				return d.DialContext(ctx, "unix", GuestSocketPath)
			},
		},
	}
}

func GetQuote(ctx context.Context, userData []byte) ([]byte, error) {
	if len(userData) > 64 {
		return nil, fmt.Errorf("userData exceeds 64 bytes (%d)", len(userData))
	}
	body, err := json.Marshal(map[string]string{
		"user_data_hex": hex.EncodeToString(userData),
	})
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "http://localhost/v1/quote", bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Close = true

	resp, err := newUnixClient().Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	raw, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("guest.sock /v1/quote HTTP %d: %s", resp.StatusCode, string(raw))
	}
	return raw, nil
}
```

</TabItem>
</Tabs>

## Step 3 — Migrating custom UKI / raw disk (`.raw` / `BOOTX64.EFI`) TEE appliances

If you previously built a custom Unified Kernel Image (`EFI/BOOT/BOOTX64.EFI`) or raw disk (`.raw`) TEE appliance that talked directly to `/dev/sev-guest` or Linux `configfs-tsm` (`tsm/report`), note how Hippius's boot trust chain works:

- **Why arbitrary raw disk / `BOOTX64.EFI` images are refused:** every Hippius confidential VM boots via **direct measured kernel + initrd + kernel command line** (`SevHashes` table inside OVMF + `dm-verity` immutable root filesystem + platform liveness attestation). Booting an unmeasured `EFI/BOOT/BOOTX64.EFI` payload from a virtual disk is disabled by design so that the AMD SEV-SNP `LAUNCH_DIGEST` deterministically commits to the exact published guest image, `app-runner`, and your `compose_sha256`.
- **How to migrate a Go or Rust UKI appliance in three steps:**

<Ordered>
  <li><strong>Package your worker binary into a minimal <code>linux/amd64</code> container image</strong> (for example <code>gcr.io/distroless/cc-debian12</code> or <code>debian:bookworm-slim</code>), push it to a public registry (<a href="/registry">Hippius Hub</a> <code>registry.hippius.com</code>, <code>ghcr.io</code>, <code>docker.io</code>, or <code>quay.io</code>), and pin it by <code>@sha256:&lt;64 lowercase hex&gt;</code> in <code>hippius-compose.yaml</code>.</li>
  <li><strong>Replace direct <code>/dev/sev-guest</code> or <code>configfs-tsm</code> ioctls with <code>POST http://localhost/v1/quote</code></strong> on <code>/run/hippius/guest.sock</code> (enabled via <code>x-hippius.guest_socket.&lt;service&gt;.quote: true</code>). Pass your ephemeral signing or encryption public key hash — or a coordinator challenge nonce — in <code>user_data_hex</code> (up to 64 bytes). Container services run unprivileged without direct device access to <code>/dev/sev-guest</code>; <code>app-runner</code> mediates hardware report generation at VMPL 0 and binds both your <code>user_data</code> and the live container observation into <code>REPORT_DATA</code>.</li>
  <li><strong>Verify quotes offline on your coordinator or client with <code>hippius compute app-engine verify-quote</code>.</strong> Instead of maintaining custom TDX DCAP or SEV-SNP certificate chain parsers, your coordinator validates the returned <code>hippius.app-workload-quote.v1</code> JSON offline in one command — checking AMD's <code>ARK → ASK → VCEK</code> signature chain, minimum TCB floor, <code>DEBUG == 0</code>, recomputed <code>LAUNCH_DIGEST</code>, <code>compose_sha256</code>, calling <code>service</code>, zero foreign containers, and your exact <code>user_data</code>.</li>
</Ordered>

## Step 4 — Deploy, push zero-knowledge secrets, and verify

### 1. Prepare your Ed25519 owner key and `secrets.json`

Run these in a directory only you can write (`chmod 700 .`), or `hippius` refuses the files. Generate an Ed25519 owner keypair (paste the printed `ed25519:<64 hex>` public key into `x-hippius.owner_keys` in `hippius-compose.yaml`) and create a mode-`0600` `secrets.json` file (`APP_MASTER_SEED` is 64 lowercase hex characters decoding to 32 non-zero bytes):

Run this once. It refuses to run again, because new keys would replace the ones your app's data depends on.

```bash
if [ -e owner.pem ] || [ -e secrets.json ]; then
  echo 'owner.pem or secrets.json already exists; keeping them'
else
(
umask 077
openssl genpkey -algorithm ed25519 -out owner.pem
chmod 600 owner.pem
openssl pkey -in owner.pem -pubout -outform DER | tail -c 32 | xxd -p -c 32 | sed 's/^/ed25519:/'

# Then set UPSTREAM_API_KEY in an editor: typed inside this heredoc, a `$`, backtick or `\` would change it.
cat <<EOF > secrets.json
{
  "APP_MASTER_SEED": "$(openssl rand -hex 32)",
  "UPSTREAM_API_KEY": "replace-with-your-secret"
}
EOF
)
fi
```

### 2. Launch the app and push secrets over attested RA-TLS

With `x-hippius.secrets_source: "owner"`, no secret values are passed at creation time — the VM boots, pulls your digest-pinned images, and pauses in `awaiting-secrets` with port `:9443` listening over RA-TLS:

```bash
# Launch the sealed AMD SEV-SNP app VM
hippius compute app-engine apps create \
  --flavor small \
  --compose-file hippius-compose.yaml \
  --region FR \
  --yes

# Verify the VM over RA-TLS (:9443) and push secrets directly into guest memory
hippius compute app-engine apps push-secrets <vm_id> \
  --compose-file hippius-compose.yaml \
  --owner-key-file owner.pem \
  --secrets-file secrets.json \
  --yes
```

`push-secrets` verifies the AMD SEV-SNP report, launch measurement, `<vm_id>`, your local `hippius-compose.yaml` SHA-256, and `channel_bound: true` **before** a single secret byte or signature leaves your machine.

### 3. Verify the live RA-TLS endpoint and workload quotes

Anyone — you, your users, a coordinator, or CI — can verify the live RA-TLS endpoint (`tls://<public_ip>:443`, binding the TLS 1.3 SPKI to the attested VM) and any `quote.json` emitted by `/run/hippius/guest.sock`:

```bash
# Owner one-command RA-TLS verification (resolves manifest and firmware automatically)
hippius compute app-engine apps verify <vm_id> --compose-file hippius-compose.yaml

# Zero-account third-party RA-TLS verification against <tls.port>
hippius compute app-engine verify \
  --url tls://203.0.113.7:443 \
  --compose-file hippius-compose.yaml \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd

# Zero-account offline verification of a workload quote from /run/hippius/guest.sock
hippius compute app-engine verify-quote \
  --quote-file quote.json \
  --compose-file hippius-compose.yaml \
  --service worker \
  --user-data 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef \
  --manifest-file app-manifest.json \
  --ovmf-file ovmf.fd
```

### 4. Stateful upgrades with `x-hippius.upgrade_from`

When releasing a new image digest while keeping `worker_state`, list the running compose's SHA-256 under `x-hippius.upgrade_from` so `app-runner` allows the new revision to open the existing volume:

```bash
sha256sum hippius-compose.yaml
```

Add `upgrade_from` to the next compose revision and relaunch:

```yaml
  upgrade_from:
    - "<running_compose_sha256>"
```

```bash
hippius compute app-engine apps update <vm_id> \
  --compose-file hippius-compose-v2.yaml \
  --yes
```

`hippius` 0.33.0 can report `the API hashed other bytes than <file>` for an update that was accepted: check `apps get` before retrying. Keep `APP_MASTER_SEED` safe and send the same value again, or the derived keys change.

If `secrets_persistence` is `"memory"` (or whenever the compose hash changes under `"sealed"`), run `hippius compute app-engine apps push-secrets <vm_id> ...` once the relaunched VM reaches `awaiting-secrets`.

## Next steps

<Unordered>
  <li><a href="/use/compute/app-engine/deploy">Deploying an app</a>: full walkthrough of <code>x-hippius</code>, zero-knowledge owner secrets, HTTP/2 and gRPC over RA-TLS, sealed firewall rules, and guest component updates.</li>
  <li><a href="/use/compute/app-engine/verify">Verifying an app</a>: browser WebAssembly verifier, CLI RA-TLS and workload quote verification, owner logs over RA-TLS, verdicts, and residuals.</li>
  <li><a href="/use/compute/app-engine/compose-rules">Compose rules reference</a>: every grammar v1 rule and API / runner refusal code.</li>
</Unordered>
