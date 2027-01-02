---
id: deploy
title: Deploying an app
sidebar_label: Deploying an app
slug: /use/compute/app-engine/deploy
displayed_sidebar: docsSidebar
description: Deploy a docker compose file with Hippius App Engine. Compose requirements, RA-TLS with HTTP/2 and gRPC ALPN, owner logs, zero-knowledge owner secrets, workload guest socket, validation and Fix it, sealed firewall, runtime states, updates, guest component upgrades and backups.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

This page covers deploying and updating an app in the console, with `hippius` and over the API. Read the [App engine overview](/use/compute/app-engine) first for what the app engine proves, and what it doesn't — or jump to [Migrating from Phala Cloud (dstack)](/use/compute/app-engine/migrate-from-phala) if you are moving an existing `dstack` / `tappd` compose or custom UKI appliance.

:::warning Bundle secrets and unencrypted volumes are readable by Hippius
With the default `secrets_source: "bundle"`, Hippius stores and delivers secret values in the launch bundle, and Hippius can read unencrypted volume contents. To keep secret values out of Hippius's reach, use [zero-knowledge owner secrets](#zero-knowledge-owner-secrets) (`x-hippius.secrets_source: "owner"`, where `owner_secrets` is enabled in `hippius compute app-engine get`), and encrypt sensitive volume data in your app (for example with keys derived via the [workload guest socket](#workload-guest-socket)).
:::

## Compose requirements

The app engine accepts a strict subset of the compose format, called grammar v1. It is strict so that a person reviewing the file, Hippius's checks and `docker compose` all read the same thing. The console checks the file as you type, highlights every offending line, and offers **Fix it** to rewrite a standard compose file into grammar v1. Every refusal names a [rule](/use/compute/app-engine/compose-rules).

<Unordered>
  <li><strong>Images pinned by digest.</strong> Every <code>image</code> is <code>[&lt;registry&gt;/]&lt;path&gt;@sha256:&lt;64 hex&gt;</code>, with no tag, such as <code>ghcr.io/acme/web@sha256:...</code> or <code>redis@sha256:...</code> for Docker Hub. Get the digest with <code>docker buildx imagetools inspect &lt;image&gt;</code>, from your registry, or with <a href="#validating-and-fixing-a-compose"><strong>Fix it</strong></a>. The VM pulls the <code>linux/amd64</code> image, and every layer is checked against the digest.</li>
  <li><strong>Public registries only.</strong> Images are pulled without credentials, from a registry with a public DNS name (<code>docker.io</code>, <code>ghcr.io</code>, <code>quay.io</code>, ...). An IP address, <code>localhost</code>, a single-label name or a private suffix such as <code>.local</code> or <code>.internal</code> is refused. Private registries aren't supported in this phase.</li>
  <li><strong>TCP only.</strong> Ports are <code>"&lt;host&gt;:&lt;container&gt;"</code> or <code>"&lt;host&gt;:&lt;container&gt;/tcp"</code>, without a host IP or range. UDP is not supported in this phase. Host ports <code>9080</code>, <code>9443</code> and <code>51820</code> are reserved. At most 64 published ports.</li>
  <li><strong>At most 64 services and 64 KiB.</strong> Each YAML map may hold at most <code>1024</code> entries and each YAML list at most <code>1024</code> items (<code>yaml-size</code>).</li>
  <li><strong>Every string value is double-quoted</strong>, in <code>environment</code> and <code>labels</code> too: <code>NODE_ENV: "production"</code>, not <code>NODE_ENV: production</code>. Only integers (<code>1</code>, <code>8080</code>) and <code>true</code> / <code>false</code> may stay unquoted. Single quotes are refused.</li>
  <li><strong>Block style only.</strong> No <code>[a, b]</code> or <code>{"{"}a: b{"}"}</code>, no <code>|</code> or <code>&gt;</code> multi-line strings, no anchors, aliases or merge keys, no tabs. UTF-8 with LF line endings, no byte-order mark.</li>
  <li><strong>No variables.</strong> <code>${"{"}VAR{"}"}</code> and <code>$VAR</code> are refused anywhere in the file, comments included, because an environment or <code>.env</code> file would change the app without changing its hash. <strong><code>$$</code> stands for one literal <code>$</code></strong>: <code>PRICE: "$$5"</code> reaches the container as <code>$5</code>. The file, and its hash, keep <code>$$</code>.</li>
  <li><strong>Long-form volumes.</strong> A mount is <code>type: "volume"</code> with a <code>source</code> declared under the top-level <code>volumes</code>, or <code>type: "tmpfs"</code>. Bind mounts, the short <code>src:dst</code> form and volume options are refused.</li>
  <li><strong>List-form commands.</strong> <code>command</code>, <code>entrypoint</code> and <code>healthcheck.test</code> are lists of strings, not shell strings.</li>
  <li><strong>No privileges.</strong> <code>build</code>, <code>privileged</code>, <code>devices</code>, <code>cap_add</code>, <code>network_mode</code>, <code>pid</code>, <code>security_opt</code>, <code>env_file</code>, <code>extends</code>, <code>sysctls</code>, <code>logging</code> and every other key outside the allowed list are refused. Labels under <code>com.docker.</code> or <code>io.hippius.</code> are reserved.</li>
  <li><strong>An <code>x-hippius</code> block</strong> at the top level, described below.</li>
</Unordered>

The [compose rules reference](/use/compute/app-engine/compose-rules) lists every rule.

If `validate` answers `403` with no error code, the request was refused before the compose was checked. Simplify the shell lines in `command` and try again, or contact support.

### The `x-hippius` block

`x-hippius` is part of the file, so it is measured with the rest: a verifier sees it too. Check which optional capabilities (`tls`, `tls_alpn`, `guest_socket`, `owner_secrets`) are active on your account and guest release with `hippius compute app-engine get` (`GET /api/compute/app-engine/info/`).

| Key | Required | What it does |
|---|---|---|
| `version` | yes | The grammar version. Always `1`. |
| `secrets` | when `secrets_source: "owner"` | The names of the [secrets](#secrets) the app receives. Each is `[A-Z][A-Z0-9_]{0,63}`, for example `"DB_PASSWORD"`. `APP_MASTER_SEED` is reserved for `guest_socket.<service>.derive_key: true` and cannot be mounted in `services.<name>.secrets`. |
| `secrets_source` | no | `"bundle"` (the default: values sent to Hippius at launch/update) or `"owner"` ([zero-knowledge owner secrets](#zero-knowledge-owner-secrets): Hippius never receives or stores values; pushed directly to `:9443` over RA-TLS with `hippius compute app-engine apps push-secrets`, requires `secrets` and `owner_keys`). `"owner"` requires `owner_secrets: true` in `hippius compute app-engine get` (`400 app-owner-secrets-unavailable` otherwise). |
| `secrets_persistence` | no | Allowed only with `secrets_source: "owner"`: `"memory"` (**recommended** while measured-ACPI firmware is not yet the fleet default: held in zeroizing guest RAM and `/run/secrets` tmpfs only, requiring an attested `push-secrets` after every reboot) or `"sealed"` (the default: hardware-sealed to the VM's data disk under the AMD PSP's VCEK-derived key, surviving normal reboots of the same compose and `owner_keys` without a verifier in the loop). |
| `tls` | no | `{ port: <1..65535>, upstream: "<service>:<port>", alpn?: ["h2" \| "http/1.1", ...] }`. Turns on RA-TLS: the runner generates a non-dumpable ECDSA P-256 TLS key inside the VM, terminates TLS 1.3 on `tls.port` (no ALPN by default for HTTP/1.1 and WebSockets, or negotiating HTTP/2 and gRPC via optional `alpn` in server preference order), forwards the decrypted plaintext TCP stream to `upstream` (a declared service and container port on the internal project network), and serves RA-TLS evidence on port `9443` (`ALPN = hippius-evidence/1`) with the same key. `tls.port` cannot be reserved (`9080`, `9443`, `51820`) or equal to any published host port in `services.*.ports`. Port `9443` RA-TLS also runs automatically when `secrets_source: "owner"` is set without `tls`. See [HTTP/2 and gRPC over attested RA-TLS](#http2-and-grpc-over-attested-ra-tls). |
| `logs` | no | `"none"` (the default), `"public"`, or `"owner"`. `"public"` serves the recent logs of each service to anyone on port `9080`. `"owner"` serves container logs only over RA-TLS on port `9443` to holders of `owner_keys`; it requires `owner_keys` and either `tls` or `secrets_source: "owner"`. |
| `owner_keys` | when `logs: "owner"` or `secrets_source: "owner"` | `1` to `16` distinct `"ed25519:<64 lowercase hex>"` strings, each a valid Ed25519 public key of large order. Required when `logs` is `"owner"` or `secrets_source` is `"owner"`, and refused otherwise. See [Owner logs over RA-TLS](/use/compute/app-engine/verify#owner-logs-over-ra-tls) and [Zero-knowledge owner secrets](#zero-knowledge-owner-secrets). |
| `guest_socket` | no | Map of `<declared service>: { quote: <bool>, derive_key: <bool> }`, mounting a dedicated Unix socket at `/run/hippius/guest.sock` inside each opted-in service (`quote` or `derive_key` must be `true`). Requires `guest_socket: true` in `hippius compute app-engine get` (`400 app-guest-socket-unavailable` otherwise). See [Workload guest socket](#workload-guest-socket). |
| `publish_compose` | no | `true` makes the evidence and workload quotes carry the full compose file (`compose_b64`, including any plaintext `environment` entries — keep secrets in `x-hippius.secrets`, never in `environment`) so a verifier can inspect it without getting it from you. |
| `upgrade_from` | no | Distinct 64-character lowercase hex SHA-256 hashes of earlier composes whose volumes this compose may open. See [Updates and lineage](#updates-and-lineage). Leave the key out when there are none: an empty list is refused. |

### Example

A web service with RA-TLS on port `443`, owner-authenticated logs, a PostgreSQL database with a persistent volume, and one secret:

```yaml title="docker-compose.yaml"
services:
  web:
    image: "ghcr.io/acme/web@sha256:4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c"
    expose:
      - "80"
    environment:
      DATABASE_HOST: "db"
      PLAN_PRICE: "$$5 a month"
    depends_on:
      - "db"
    restart: "unless-stopped"
  db:
    image: "docker.io/library/postgres@sha256:7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e7e"
    environment:
      POSTGRES_PASSWORD_FILE: "/run/secrets/DB_PASSWORD"
    volumes:
      - type: "volume"
        source: "pgdata"
        target: "/var/lib/postgresql/data"
    secrets:
      - "DB_PASSWORD"
    restart: "unless-stopped"
volumes:
  pgdata:
x-hippius:
  version: 1
  secrets:
    - "DB_PASSWORD"
  tls:
    port: 443
    upstream: "web:80"
  logs: "owner"
  owner_keys:
    - "ed25519:eff071b19d1647db12b68c4e6f9ce86d8d9b68b268a21050bab3501d8aa5279b"
  publish_compose: true
```

The container sees `PLAN_PRICE` as `$5 a month`. Replace the example digests and owner key with your own. If you don't use RA-TLS, expose your service directly under `ports` (for example `- "8080:80"`) and omit `tls` and `owner_keys`.

### HTTP/2 and gRPC over attested RA-TLS (`x-hippius.tls.alpn`) {#http2-and-grpc-over-attested-ra-tls}

By default (when `x-hippius.tls.alpn` is omitted), `app-runner` negotiates TLS 1.3 on `tls.port` with no ALPN extension, so browsers and standard HTTPS clients default to HTTP/1.1 (including WebSockets). Set `x-hippius.tls.alpn` to a non-empty block list of distinct protocol identifiers from `"h2"` and `"http/1.1"` (in server preference order) to negotiate HTTP/2 or gRPC while keeping the non-dumpable ECDSA P-256 RA-TLS key inside `app-runner` memory (`PR_SET_DUMPABLE=0`, `LimitCORE=0`, TLS 1.3 only, no session tickets or 0-RTT):

<Unordered>
  <li><strong>HTTP/2 with HTTP/1.1 fallback (<code>alpn</code> listing <code>"h2"</code> then <code>"http/1.1"</code>):</strong> negotiates <code>h2</code> with capable clients and falls back to <code>http/1.1</code> otherwise.</li>
  <li><strong>gRPC or HTTP/2 ALPN (<code>alpn</code> listing <code>"h2"</code> alone):</strong> advertises only <code>h2</code> in ALPN — negotiating HTTP/2 with <code>h2</code>-capable clients and rejecting clients that advertise ALPN without <code>"h2"</code> (such as HTTP/1.1-only ALPN clients) with <code>no_application_protocol</code>, while clients that omit ALPN altogether (such as the <code>hippius</code> verifier's SPKI check) complete the TLS 1.3 handshake with no negotiated ALPN. Ideal for <strong>gRPC-over-RA-TLS</strong> (<code>tonic</code>, <code>grpc-go</code>) or pure <code>h2c</code> upstreams.</li>
  <li><strong>Upstream container requirement (L4 TLS-to-TCP forwarding):</strong> <code>app-runner</code> is a protocol-agnostic L4 TLS-to-TCP terminator — it never parses HTTP/2 frames itself and forwards the decrypted plaintext TCP stream directly to <code>tls.upstream</code>. When <code>h2</code> is negotiated, the client sends the HTTP/2 connection preface (<code>PRI * HTTP/2.0\r\n\r\nSM\r\n\r\n</code>, RFC 9113 section 3.4 <code>h2c</code> prior-knowledge) directly to your container. With <code>["h2", "http/1.1"]</code>, your upstream port must accept <strong>both</strong> plaintext <code>h2c</code> (prior-knowledge) and HTTP/1.1 (for example Rust <code>hyper-util</code> <code>auto::Builder</code>, Go <code>golang.org/x/net/http2/h2c</code>, Caddy <code>protocols h1 h2c</code>, or Envoy <code>http_inspector</code>) — do <strong>not</strong> include <code>"h2"</code> in <code>alpn</code> if your container only speaks HTTP/1.1 (such as plain Uvicorn, Gunicorn, or Express without an <code>h2c</code>-capable listener). With <code>["h2"]</code> alone, your container only needs a plaintext <code>h2c</code> or gRPC listener (<code>tonic</code>, <code>grpc-go</code>, NGINX <code>listen 8080; http2 on;</code>).</li>
  <li><strong>Attestation and verification unchanged:</strong> port <code>:9443</code> continues to require <code>ALPN = hippius-evidence/1</code> and <code>tls.port</code> unconditionally rejects <code>hippius-evidence/1</code>, while <code>hippius compute app-engine verify --url tls://&lt;public_ip&gt;:&lt;tls.port&gt; --compose-file docker-compose.yaml</code> (and <code>hipc</code>) and the console browser verifier work unchanged across all <code>alpn</code> settings. See <a href="/use/compute/app-engine/compose-rules#attested-ra-tls-and-alpn">Attested RA-TLS, HTTP/2 and gRPC</a> for full examples.</li>
</Unordered>

```yaml title="docker-compose.yaml (gRPC over attested RA-TLS)"
services:
  grpc:
    image: "ghcr.io/acme/tonic-api@sha256:9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a9a"
    expose:
      - "50051"
    restart: "unless-stopped"
x-hippius:
  version: 1
  tls:
    port: 443
    upstream: "grpc:50051"
    alpn:
      - "h2"
  publish_compose: true
```

### Validating and fixing a compose

The console editor, `hippius`, and the API all provide multi-issue validation and deterministic rewriting before you launch anything:

<Unordered>
  <li><strong>Validate (<code>hippius compute app-engine validate --compose-file docker-compose.yaml</code> or <code>POST /api/compute/app-engine/validate/</code>):</strong> sends <code>{"{"}"compose": "&lt;exact UTF-8 text&gt;"{"}"}</code> (<code>vms:admin</code>, 30 requests/min). A valid file returns <code>200</code> with <code>compose_sha256</code>, <code>services</code>, <code>published_ports</code>, <code>secret_names</code>, <code>secrets_source</code>, <code>secrets_persistence</code>, <code>logs</code>, <code>publish_compose</code>, <code>upgrade_from</code>, <code>tls</code>, <code>owner_keys</code>, <code>guest_socket</code> and <code>"issues": []</code> (and <code>hippius</code> verifies that <code>compose_sha256</code> matches the local file). A refused file returns <code>400</code> with the first refusal (<code>error</code>, <code>detail</code>, <code>line</code>) plus <code>issues</code>: every detected YAML or grammar issue, each with <code>rule</code>, 1-based <code>line</code> and <code>column</code> (when known), a plain-English <code>message</code>, and a corrected <code>hint</code> line where one exists.</li>
  <li><strong>Fix it (<code>hippius compute app-engine fix --compose-file docker-compose.yaml --output-file fixed.yaml</code> or <code>POST /api/compute/app-engine/fix/</code>):</strong> when a compose is refused in the console, click <BgStyledText>Fix it</BgStyledText> (or run <code>hippius compute app-engine fix</code>, 20 requests/min). It writes nothing on the server and applies deterministic transforms only: quotes plain values the way Docker Compose (YAML 1.2) reads them, converts short ports, volumes, commands, healthchecks and list-form <code>environment</code> / <code>labels</code> into the strict forms, turns clear folder bind mounts into named volumes, removes unsupported metadata (<code>version</code>, <code>name</code>, <code>logging</code>, <code>pull_policy</code>, <code>platform: linux/amd64</code>, <code>container_name</code> when equal to the service name), adds <code>x-hippius: {"{"} version: 1 {"}"}</code> if missing, and pins image tags to <code>linux/amd64</code> SHA-256 digests on <code>docker.io</code>, <code>ghcr.io</code>, <code>lscr.io</code> and <code>quay.io</code>.</li>
  <li><strong>Review before applying:</strong> <code>fix/</code> returns <code>fixed_compose</code>, <code>compose_sha256</code>, <code>valid</code>, <code>changes</code> (marking <code>semantic: true</code> when runtime behaviour changes, such as pinning an image tag or turning a host folder into an empty named volume), <code>unresolved</code> (constructs that must still be edited by hand, such as UDP ports, <code>privileged</code>, <code>build</code> or private images), <code>images</code> and <code>issues</code>. If the input cannot be parsed at all or exceeds 64 KiB, it returns <code>400</code> (<code>app-compose-required</code>, <code>app-fix-too-large</code> or <code>app-fix-unparseable</code>). Once you accept <code>fixed_compose</code>, use those exact bytes as your compose file.</li>
</Unordered>

## Deploy an app in the console or CLI

<Ordered>
  <li>In the console, open <strong>Confidential Computing</strong> → <strong>Apps</strong> and click <BgStyledText>Deploy an app</BgStyledText>.</li>
  <li><strong>Your compose.</strong> Paste the file or click <BgStyledText>Upload a file</BgStyledText> (and use <BgStyledText>Fix it</BgStyledText> if you are adapting an existing compose). Once it passes grammar v1, the console shows its SHA-256, services, published ports, RA-TLS configuration, secrets and <code>secrets_source</code>, logs mode, owner keys, guest socket capabilities, accepted <code>upgrade_from</code> hashes, and whether the compose is published. Compare the SHA-256 with <code>sha256sum docker-compose.yaml</code> on your machine: they must match, or the file changed on the way (line endings, encoding).</li>
  <li><strong>Secrets.</strong> For the default <code>secrets_source: "bundle"</code>, enter a value for each name in <code>x-hippius.secrets</code>. For <code>secrets_source: "owner"</code>, no secrets are entered at launch: you push them over RA-TLS once the VM reaches <code>awaiting-secrets</code>.</li>
  <li><strong>Region</strong> and <strong>size</strong>, as for a <a href="/use/virtual-machines">virtual machine</a>. The minimum size is <code>small</code> (<code>1 vCPU / 4 GB RAM / 40 GB NVMe</code>; smaller sizes are refused with <code>409 app-flavor-too-small</code>), and the size you pick must leave room to pull your images at every boot.</li>
  <li><strong>Public access.</strong> Every app requires a <strong>Public IPv4</strong> so anyone can reach and verify it (<code>public_ip: false</code> is refused with <code>400 app-public-ip-required</code>). See <a href="#public-ip-and-firewall">Public IP and firewall</a>.</li>
  <li>Optionally name the app, then click <BgStyledText>Deploy app</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/console/app-engine/deploy.png" alt="The Deploy an app form: the compose passes grammar v1 and shows its SHA-256, services, published port and secret, with a summary of size, public IPv4 and price" dark raw />

From the command line with `hippius`:

```bash
# Bundle secrets (default secrets_source: "bundle"; secrets.json has mode 0600)
hippius compute app-engine apps create \
  --flavor small \
  --compose-file docker-compose.yaml \
  --secrets-file secrets.json \
  --region FR \
  --yes

# Zero-knowledge owner secrets (x-hippius.secrets_source: "owner"): omit --secrets-file at create,
# then push directly to the attested VM over RA-TLS once it reaches awaiting-secrets
hippius compute app-engine apps create \
  --flavor small \
  --compose-file docker-compose.yaml \
  --region FR \
  --yes
```

`secrets.json` for bundle secrets is a JSON object of name to value, such as `{"DB_PASSWORD": "..."}`. It must be mode `0600` in a directory only you can write (`chmod 700 .`).

The command's answer holds the app's `vm_id` (`hippius compute app-engine apps list` shows it too). The app appears as **Launching** while the VM boots; in a December 2026 test it was `running` after about 3 minutes. For `secrets_source: "bundle"`, the containers start once the runner has pulled the images; for `secrets_source: "owner"`, the runner pauses at `awaiting-secrets` until you run `hippius compute app-engine apps push-secrets`. Watch the [app runtime](#deployment-status-and-runtime-status) for that.

## Secrets

Never put a secret in `environment`: environment values are part of the measured file, and anyone who verifies the app can read them.

A secret is a name in `x-hippius.secrets` (`[A-Z][A-Z0-9_]{0,63}`) whose value stays outside the compose file, so it doesn't change the compose hash and a verifier learns the name only, never the value. A service receives a secret by listing its name under its own `secrets` and reads it from `/run/secrets/<NAME>` (`0444`; most images accept a `*_FILE` variable such as `POSTGRES_PASSWORD_FILE`). The one exception is `APP_MASTER_SEED`, which is held only in runner memory for `/run/hippius/guest.sock` `POST /v1/derive-key` and can never be mounted in `services.<name>.secrets`.

How secrets reach the VM depends on `x-hippius.secrets_source`:

### Bundle secrets (`secrets_source: "bundle"`, default)

<Unordered>
  <li>Every declared name needs a value at deploy or update time. A value is at most 64 KiB, and the compose plus all secrets at most 256 KiB.</li>
  <li>Values are write-only: no page or API shows them again. Hippius stores them encrypted, bound to their revision, and sends them only to the control plane inside your VM's launch bundle.</li>
  <li><strong>Secret lifetime and erasure.</strong> Encrypted secret values are kept only while a launch or update can need them: on the applied revision and any revision in flight (plus failed updates whose rollback outcome is unresolved). Secrets on <code>superseded</code>, <code>refused</code>, and settled <code>failed</code> update revisions — and on every revision once the VM is deleted — are erased automatically.</li>
  <li><strong>Hippius operators can read bundle secrets.</strong> Because Hippius constructs the launch bundle, bundle-delivered secrets are not confidential from Hippius.</li>
</Unordered>

### Zero-knowledge owner secrets (`secrets_source: "owner"`) {#zero-knowledge-owner-secrets}

`x-hippius.secrets_source: "owner"` keeps secret values completely out of Hippius's API, database and launch bundle. It requires an account and guest release where `owner_secrets` is `true` in `hippius compute app-engine get` (`GET /api/compute/app-engine/info/`; refused otherwise with `400 app-owner-secrets-unavailable`).

```yaml title="docker-compose.yaml (owner-managed secrets)"
services:
  web:
    image: "ghcr.io/acme/web@sha256:4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c"
    ports:
      - "8080:8080"
    secrets:
      - "UPSTREAM_API_KEY"
    restart: "unless-stopped"
x-hippius:
  version: 1
  secrets:
    - "UPSTREAM_API_KEY"
  secrets_source: "owner"
  secrets_persistence: "memory"
  owner_keys:
    - "ed25519:eff071b19d1647db12b68c4e6f9ce86d8d9b68b268a21050bab3501d8aa5279b"
```

<Unordered>
  <li><strong>Compose rules:</strong> requires at least one secret in <code>x-hippius.secrets</code> and <code>1</code> to <code>16</code> Ed25519 public keys in <code>x-hippius.owner_keys</code>. <code>x-hippius.tls</code> is optional: the runner starts its RA-TLS listener on TCP port <code>9443</code> automatically whenever <code>secrets_source</code> is <code>"owner"</code>.</li>
  <li><strong>Refused on Hippius APIs:</strong> sending <code>secrets</code> on <code>POST /api/compute/app-engine/apps/</code> or <code>PUT /api/compute/app-engine/apps/&lt;vm_id&gt;/compose/</code> returns <code>400 app-secrets-owner-managed</code>, Hippius stores an empty ciphertext, and the launch bundle refuses any secret entry (<code>secret-forbidden-in-bundle</code>).</li>
  <li><strong>Attested push over RA-TLS:</strong> on boot (when no matching sealed envelope exists on disk, or when <code>secrets_persistence</code> is <code>"memory"</code>), the runner verifies the compose, pulls the images, keeps published ports closed and waits in <code>awaiting-secrets</code>. Push your secrets directly from your machine with <code>hippius</code>:</li>
</Unordered>

```bash
chmod 700 .                        # hippius refuses these files in a directory others can write
chmod 600 owner.pem secrets.json
hippius compute app-engine apps push-secrets <vm_id> \
  --compose-file docker-compose.yaml \
  --owner-key-file owner.pem \
  --secrets-file secrets.json \
  --yes
```

`hippius` verifies the VM over RA-TLS (`:9443`, `channel_bound: true`) against AMD's root keys, release key `v1`, `<vm_id>`, and your local `docker-compose.yaml` **before** sending any secret bytes, then signs and posts the secret map on that same TLS 1.3 connection (`GET /secrets/nonce` + `POST /secrets`). See [Zero-knowledge owner secrets over RA-TLS](/use/compute/app-engine/verify#zero-knowledge-owner-secrets-over-ra-tls) for the wire protocol and `secrets.json` format (`{"NAME": "<utf-8>"}` or `{"secrets": {"NAME": "<base64>"}}`, with `APP_MASTER_SEED` as 64 lowercase hex characters for 32 non-zero bytes).

How `x-hippius.secrets_persistence` controls reboot behaviour:

| `secrets_persistence` | Behaviour |
|---|---|
| `"memory"` (**recommended** until measured-ACPI firmware is the fleet default) | Secrets live strictly in zeroizing guest RAM (`APP_MASTER_SEED`) and `/run/secrets` tmpfs (`0444` inside a `0711` `root:root` directory). Every reboot, stop/start or failover returns the VM to `awaiting-secrets` until you run `push-secrets` again, so a fresh verifier check (including `index-head.json` `seq` floor, newest `guest_release`, and TCB checks) runs before any secret enters the VM. Any prior `.hippius-app-sealed-secrets` file from an earlier `"sealed"` compose revision is left untouched on disk (never unsealed or deleted) so rolling back to that `"sealed"` revision does not lose its envelope. |
| `"sealed"` (default) | `POST /secrets` returns `200 OK` only after the runner has durably encrypted and synced the secret map to `/var/lib/hippius-data/.hippius-app-sealed-secrets` (`0600`) with `ChaCha20-Poly1305` under an `HKDF-SHA256` key derived from the AMD PSP's VCEK-bound hardware key (`GUEST_POLICY \| MEASUREMENT`, VMPL 0) and a fresh 32-byte random salt, with AEAD AAD binding `vm_id`, `compose_sha256` and `owner_keys` (including `APP_MASTER_SEED` when `derive_key: true` is used). Normal reboots of the same VM, compose and `owner_keys` unseal unattended with no remote verifier in the boot loop — convenient for unattended availability, with the residual that host-controlled inputs outside `MEASUREMENT` (such as `host-acpi` until static-ACPI firmware is the default, or whole-disk state replay on the same host) are not re-verified by `hippius` at boot. Changing the compose, `owner_keys` or guest launch measurement changes the hardware key or AAD, so the new revision waits in `awaiting-secrets` until you push again. |

## Workload guest socket

`x-hippius.guest_socket` mounts a dedicated per-service Unix domain socket at `/run/hippius/guest.sock` inside opted-in containers so a workload can request AMD SEV-SNP quotes binding its own runtime data or derive deterministic keys in guest memory. It requires an account and guest release where `guest_socket` is `true` in `hippius compute app-engine get` (`GET /api/compute/app-engine/info/`; refused otherwise with `400 app-guest-socket-unavailable`).

```yaml title="docker-compose.yaml (workload quote and key derivation)"
services:
  gateway:
    image: "ghcr.io/acme/gateway@sha256:4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c"
    ports:
      - "8080:8080"
    volumes:
      - type: "volume"
        source: "state"
        target: "/data"
    secrets:
      - "UPSTREAM_API_KEY"
    restart: "unless-stopped"
volumes:
  state:
x-hippius:
  version: 1
  secrets:
    - "APP_MASTER_SEED"
    - "UPSTREAM_API_KEY"
  secrets_source: "owner"
  secrets_persistence: "memory"
  owner_keys:
    - "ed25519:eff071b19d1647db12b68c4e6f9ce86d8d9b68b268a21050bab3501d8aa5279b"
  guest_socket:
    gateway:
      quote: true
      derive_key: true
```

<Unordered>
  <li><strong>Per-service listener isolation:</strong> the runner binds a separate host Unix listener per service listed in <code>x-hippius.guest_socket</code> and bind-mounts only that service's socket at <code>/run/hippius/guest.sock</code>. The calling <code>service</code> name comes from which listener accepted the connection, never from the HTTP request, so one container cannot request quotes or derive keys under another service's identity.</li>
  <li><strong>Mount and seed rules:</strong> each entry in <code>x-hippius.guest_socket</code> must name a declared service (<code>guest-socket-service</code>) and set at least one of <code>quote: true</code> or <code>derive_key: true</code> (<code>x-hippius-value</code>). An opted-in service cannot mount a volume or <code>tmpfs</code> at <code>/run</code>, <code>/run/hippius</code> or <code>/run/hippius/...</code> (<code>mount-target</code>). Setting <code>derive_key: true</code> requires <code>x-hippius.secrets_source: "owner"</code> and <code>APP_MASTER_SEED</code> in <code>x-hippius.secrets</code>, and <code>APP_MASTER_SEED</code> is refused without <code>derive_key: true</code> or inside <code>services.&lt;name&gt;.secrets</code> (<code>guest-socket-master-seed</code>).</li>
</Unordered>

The socket speaks HTTP/1.1 (`Connection: close`, 2-second request deadline, max 4 KiB request body, JSON responses):

| Endpoint | Capability | Request & response |
|---|---|---|
| `GET /v1/info` | any | No body. Returns `hippius.app-guest-info.v1` with `vm_id`, `compose_sha256`, `service` and `capabilities: { quote, derive_key }`. |
| `POST /v1/quote` | `quote: true` | Optional JSON body `{"user_data_hex": "<lowercase hex>"}` or `{"user_data_b64": "<base64>"}` decoding to at most 64 bytes (for example an ephemeral public key hash or response digest; empty body binds `0` bytes). Isolated rate limit of 2 quotes/s (burst 8) so a container cannot starve `:9080` or `:9443`. Returns `hippius.app-workload-quote.v1` signed by the AMD processor (`HIPPIUS_APP_WORKLOAD_QUOTE_V1`), verifiable by anyone with [`hippius compute app-engine verify-quote`](/use/compute/app-engine/verify#verifying-a-workload-quote). |
| `POST /v1/derive-key` | `derive_key: true` | JSON body `{"path": "<1..256 printable ASCII>", "purpose": "<optional>"}` (`purpose` defaults to `"raw"`, matching `[a-z0-9][a-z0-9_-]{0,63}`). Derives a deterministic 32-byte key in zeroizing guest memory via `HKDF-SHA256` from `APP_MASTER_SEED` under canonical CBOR `["HIPPIUS_APP_DERIVE_KEY_V1", service, path, purpose]`. Returns `hippius.app-derived-key.v1` (`service`, `path`, `purpose`, `key_b64`, plus `ed25519_public_key_hex` when `purpose` is `"ed25519-seed"` or `"ed25519"`). |

Example inside an opted-in container (for example with `curl --unix-socket`):

```bash
# Bind 32 bytes of application user_data into a hardware-signed workload quote
curl -s --unix-socket /run/hippius/guest.sock \
  -H 'Content-Type: application/json' \
  -d '{"user_data_hex":"0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"}' \
  http://localhost/v1/quote > quote.json

# Derive a deterministic Ed25519 signing seed for this service
curl -s --unix-socket /run/hippius/guest.sock \
  -H 'Content-Type: application/json' \
  -d '{"path":"signing/v1","purpose":"ed25519-seed"}' \
  http://localhost/v1/derive-key
```

## Public IP and firewall

Every app requires a dedicated **Public IPv4**, billed at the same rate as a [public IPv4 on any VM](/use/compute/networking#what-a-public-ipv4-costs):

<Unordered>
  <li>Passing <code>public_ip: false</code> to <code>POST /api/compute/app-engine/apps/</code> is refused with <code>400 app-public-ip-required</code>. If public IPv4 addresses are disabled on the platform, creation is refused with <code>409 app-public-ip-unavailable</code> (or <code>409 no-free-public-ip</code> when none is currently free).</li>
  <li>Detaching an app's address via <code>DELETE /api/compute/vms/&lt;vm_id&gt;/public-ip/</code> is refused with <code>409 app-public-ip-required</code>; deleting the app releases the address. If attaching the address fails right after launch, Hippius retries automatically in the background and you can also retry via <code>POST /api/compute/vms/&lt;vm_id&gt;/public-ip/</code>.</li>
</Unordered>

The VM's public-IP firewall is **platform-managed and sealed**. It holds only the TCP rules derived from your active compose, open to any source:

<Unordered>
  <li><code>App engine: evidence (9080)</code> — TCP port <code>9080</code> for plain HTTP evidence and status.</li>
  <li><code>App engine: RA-TLS (9443 and x-hippius.tls.port)</code> — TCP ports <code>9443</code> and <code>x-hippius.tls.port</code> when <code>x-hippius.tls</code> is configured (or <code>App engine: RA-TLS (9443)</code> on port <code>9443</code> alone when <code>x-hippius.secrets_source: "owner"</code> is set without <code>x-hippius.tls</code>).</li>
  <li><code>App engine: published ports</code> — TCP ports from <code>services.*.ports</code>, chunked up to <code>20</code> ports per rule.</li>
</Unordered>

Every compose update rewrites the entire firewall to match the active compose (and restores the previous compose's rules if an update fails without switching composes). You can inspect the rules at `GET /api/compute/vms/<vm_id>/firewall/`, whereas manual changes (`PUT /api/compute/vms/<vm_id>/firewall/`) and edge exposures (`POST /api/compute/vms/<vm_id>/expose/`) are refused with `409 app-vm-sealed`. No SSH rule is ever opened.

## Deployment status and runtime status

The app's **Overview** shows two separate statuses. They come from different places, and an app needs both to be healthy.

<Screenshot src="/img/console/app-engine/overview.png" alt="The app Overview: Deployment shows Running and Revision #1 applied, App runtime shows the runner reports running, followed by the compose SHA-256, services, ports and public evidence URLs" dark raw />

| | Deployment | App runtime |
|---|---|---|
| **Source** | The control plane, which launches the VM. | The runner inside the VM, read from its evidence endpoint (`hippius compute app-engine apps runtime <vm_id>`). |
| **Says** | The VM's state (**Launching**, **Running**, **Stopped**, ...) and the revision: **applied** means the VM was launched with that compose's hash in its measurement. | What the runner did with the compose: `running`, `starting`, `awaiting-secrets`, or a failure code. |
| **Doesn't say** | Whether your containers are up. | Nothing is verified by Hippius: it is the VM's own report, relayed. |

So **applied is not running**. A revision can be applied while the runner reports, for example:

| Runner reports | Meaning |
|---|---|
| `running` | The containers are up. |
| `starting` | The runner is pulling images or starting services. |
| `awaiting-secrets` | The compose sets `x-hippius.secrets_source: "owner"` and no matching sealed secrets are present yet (or `secrets_persistence` is `"memory"`). Port `9443` RA-TLS is up and waiting for `hippius compute app-engine apps push-secrets`; no container is started yet. |
| `pull-failed:<image>` | An image couldn't be pulled: wrong digest, registry down, or not enough disk on this size. The runner retries with exponential backoff. |
| `tls-failed` | The compose requires RA-TLS (`x-hippius.tls` or `x-hippius.secrets_source: "owner"`) and the runner couldn't set it up (key/attestation setup or port binding). Fatal: nothing started, so the app never runs without the TLS channel its compose promises. |
| `engine-failed` | `dockerd` failed to start in its required configuration (after 3 retries), or `docker compose up` failed. Nothing is left running. |
| `firewall-failed` | The guest's inbound firewall ruleset couldn't be applied, so no container was started. |
| `firewall-failed+engine-failed` | After a failed startup, neither the guest firewall could be closed nor the Docker project confirmed empty. |
| `secret-missing:<NAME>` | A declared bundle secret had no value in the bundle (`secret-undeclared:<NAME>` if an undeclared secret was present). Nothing started. |
| `lineage-refused` | The volumes were written by a compose that this one doesn't list in `upgrade_from`. Nothing started. See [Updates and lineage](#updates-and-lineage). |
| `volume-unsafe:<name>` | A volume's directory on disk isn't a plain directory. Nothing started. |
| `disk-full` | The VM's data disk or runner tmpfs is full (`runner-io` for another local I/O error). |
| `compose-invalid:<rule>` | The runner refused the file. See the [rules reference](/use/compute/app-engine/compose-rules). |

While the runner is in `awaiting-secrets`, the app's own ports are closed, so `apps verify` on an app with `x-hippius.tls` fails to connect. Push the secrets first; `hippius compute app-engine verify --url tls://<public_ip>:9443 ...` reports `launched` in the meantime.

The runtime panel is labelled *As reported by the VM, not verified by Hippius*, and is cached for 15 seconds. For a verified answer, [verify the app](/use/compute/app-engine/verify).

## Updates and lineage

### Update an app

Open the app's **Compose** tab, paste or upload the new file, change secrets if needed, and click <BgStyledText>Update and relaunch</BgStyledText> (`hippius compute app-engine apps update <vm_id> --compose-file docker-compose.yaml --yes` or `PUT /api/compute/app-engine/apps/<vm_id>/compose/`).

The compose update is the only way to change what a running app runs. App VMs are sealed: there is no SSH, terminal or other route into the VM to edit the compose or the containers.

`hippius` 0.33.0 can exit `1` with `the API hashed other bytes than <file>` although the update was accepted. Check `hippius compute app-engine apps get <vm_id>`: the new revision shows in `pending_revision`, then in `revision` once applied.

An update is a **relaunch**: the VM stops, then starts with the new compose. Volumes are kept, and the measurement changes. Expect downtime of about a reboot plus the image pulls. The app must be running and powered on to be updated, and only one update or upgrade runs at a time.

How secret values are updated depends on `secrets_source`:

<Unordered>
  <li><strong>Bundle secrets on the API / CLI (<code>PUT .../compose/</code> or <code>hippius compute app-engine apps update</code>):</strong> <code>secrets</code> is merged by key. <strong>Omitting</strong> a key from <code>secrets</code> keeps its stored value; sending <code>"NAME": ""</code> sets an empty string as that secret's value; and any secret name the new compose no longer declares in <code>x-hippius.secrets</code> is dropped. Omit <code>--compose-file</code> (sending only <code>--secrets-file</code>) to rotate bundle secrets without changing the compose or its SHA-256.</li>
  <li><strong>Bundle secrets in the console:</strong> each stored secret field shows <em>Stored. Leave empty to keep it</em>. Leaving a stored secret's input blank omits it from the request so the stored value is kept; typing a new value replaces it.</li>
  <li><strong>Owner secrets (<code>x-hippius.secrets_source: "owner"</code>):</strong> never pass <code>--secrets-file</code> or <code>secrets</code> to <code>apps update</code> / <code>PUT .../compose/</code> (<code>400 app-secrets-owner-managed</code>). Once the relaunched VM reaches <code>awaiting-secrets</code> under the new compose's measurement, push secrets directly over RA-TLS with <code>hippius compute app-engine apps push-secrets</code>.</li>
</Unordered>

### Lineage: keeping your volumes

The VM records which compose last opened its volumes. A new compose may open them only if it lists that compose's SHA-256 under `x-hippius.upgrade_from`:

```yaml
x-hippius:
  version: 1
  upgrade_from:
    - "e8efa8618f72c4464a652454568c34cb18bf22f1d1e3597018b824f17cc7197d"
```

The **Compose** tab shows the hash running now. If the new file doesn't list it, the console and API refuse the update (`409 app-lineage-missing`) and show the lines to add.

<Screenshot src="/img/console/app-engine/update-lineage-missing.png" alt="The Compose tab refusing an update: the new compose doesn't list the running compose in x-hippius.upgrade_from, with the block to add" dark raw />

`upgrade_from` is measured, so a verifier also sees which earlier composes' data the app accepts. It protects against an accident on your side, such as opening a database volume with an unrelated app. It doesn't protect unencrypted volumes against Hippius, which can read and change raw volume blocks in this phase.

### Starting fresh

There is no volume reset. To run a compose that doesn't list the current one, **delete the app and create a new one** (`hippius compute vms delete <vm_id> --yes`). Deleting an app destroys its VM and its volumes for good.

### When an update fails

The **Revisions** tab lists every launch (`kind: "launch"`) and update (`kind: "update"`) with its status:

| Status | Meaning |
|---|---|
| **pending** | Recorded, and being sent to the control plane. |
| **applying** | Accepted. The VM is relaunching. |
| **applied** | The VM was launched with this compose. It is the app's current compose. |
| **refused** | The control plane refused it, with the reason in `error` and `detail`. Nothing changed, and the revision's secrets are erased. |
| **failed** | The launch or relaunch failed. See `error` codes below. |
| **superseded** | An earlier applied compose, replaced by a newer one (its stored secrets are erased). |

Revision `error` codes when `status` is **failed**:

| `error` | Meaning |
|---|---|
| `app-launch-failed` | Revision #1 (the initial VM launch) failed. Check the VM's `error` or delete and recreate the app. |
| `app-update-rolled-back` | The update failed and the control plane rolled it back: the app still runs the previous compose. |
| `app-update-failed` | The relaunch failed without a rollback, and the VM still runs the previous compose. |
| `app-update-rollback-unknown` | The relaunch failed and the control plane couldn't confirm which compose the VM now runs. Hippius is alerted; [verify the app's evidence](/use/compute/app-engine/verify) to see which compose is live. |
| `app-update-unconfirmed` | The control plane lost track of the update job and couldn't confirm the running compose within 6 hours. Hippius is alerted; check the app's evidence and resend the update if needed. |

<Screenshot src="/img/console/app-engine/update-rolled-back.png" alt="An app whose update #2 failed and was rolled back: the app still runs its previous compose" dark raw />

## Guest component updates

Besides the base OS image, an app VM boots measured **guest components** (the initrd holding `app-runner` and the guest agents), published as numbered releases. A normal reboot replays the VM's measured launch and never changes the guest release. Moving to a newer guest release changes the VM's launch measurement, so it only happens when you approve it (unless a host security floor requires it at a future relaunch).

In the console, open the app's **Overview** and check the **Guest components** panel: when a newer blessed release is offered, click <BgStyledText>Update guest components</BgStyledText> and confirm. With `hippius` or over the API:

<Unordered>
  <li><code>hippius compute app-engine guest-components get &lt;vm_id&gt;</code> (<code>GET /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-components/</code>, <code>vms:viewer</code>, 60/min): returns <code>release</code> (<code>null</code> on a bare base), <code>newest_release</code>, <code>update_available</code>, <code>security_epoch</code>, <code>required_epoch</code>, <code>attested_epoch</code>, <code>newest_security_epoch</code>, <code>upgrade</code> (in-flight job or <code>null</code>) and <code>needs_operator</code>.</li>
  <li><code>hippius compute app-engine guest-components update &lt;vm_id&gt; --yes</code> (<code>POST /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-upgrade/</code>, <code>vms:admin</code>, 10/hour): schedules the relaunch onto the newest blessed release (pass <code>--not-before YYYY-MM-DDTHH:MM:SSZ</code> to defer up to 30 days). On the raw API, send <code>{"{"}"confirm": true, "release": &lt;newest_release&gt;{"}"}</code> plus optional <code>"expected_current_release"</code> and <code>"not_before"</code> (without <code>confirm: true</code>, returns <code>400 guest-upgrade-unconfirmed</code>).</li>
  <li><code>hippius compute app-engine guest-components update-status &lt;vm_id&gt;</code> (<code>GET /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-upgrade/</code>, <code>vms:viewer</code>, 60/min): returns <code>{"{"}"job": ...{"}"}</code> (<code>null</code> if never upgraded). Poll while <code>job.in_flight</code> is <code>true</code>; <code>state</code> progresses through <code>pending</code>, <code>stopping</code>, <code>launching</code>, <code>verifying</code>, <code>soaking</code>, <code>rolling_back</code> or <code>parking</code> to <code>done</code>, <code>rolled_back</code>, <code>failed</code>, <code>upgrade_blocked</code> or <code>cancelled</code>.</li>
</Unordered>

Volumes and the VM's private-network identity are preserved across a guest component upgrade. If the app uses `x-hippius.secrets_source: "owner"`, push secrets again with `hippius compute app-engine apps push-secrets` after the upgrade changes the launch measurement.

## Delete an app

An app is billed like a VM plus its public IPv4 until you delete it. Deleting destroys the VM and its volumes, and releases the address:

```

This can't be undone.bash
hippius compute vms delete <vm_id> --yes
```

## Backups and automatic failover

Scheduled [VM backups](/use/compute/vm-backups) can be turned on for an app (`hippius compute backups` or `PUT` / `DELETE /api/compute/vms/<vm_id>/backup/`, `GET .../backups/`, `GET .../failovers/`). A backup stores an encrypted snapshot of the app's **volumes disk only** — container images are pulled again at boot.

On an attested app, backups exist for **[automatic failover](/use/compute/vm-failover)** (`failover_mode: "auto"`): if the physical host dies, Hippius restarts the same VM on another host from its latest backup, keeping its volumes and private-network identity. **Manual restore (`POST /api/compute/vms/<vm_id>/backups/restore/`) is refused with `409 app-vm-sealed`**, because picking an earlier backup by hand would roll the app's volume data back invisibly to anyone verifying it.

## Limits

| Limit | Value |
|---|---|
| Minimum VM size | `small` (`1 vCPU / 4 GB RAM / 40 GB NVMe`; smaller sizes refused with `409 app-flavor-too-small`) |
| Public IPv4 | Required on every app (`400` / `409 app-public-ip-required`) |
| Compose file | 64 KiB, and at most `1024` entries per YAML map or items per YAML list (`yaml-size`) |
| Services | 64 |
| Published ports | 64, TCP only (chunked `20` per firewall rule) |
| Reserved host ports | `9080`, `9443` (TCP), `51820` (UDP) |
| Owner keys (`x-hippius.owner_keys`) | `1` to `16` distinct `ed25519:<64 lowercase hex>` keys (required with `logs: "owner"` or `secrets_source: "owner"`; `logs: "owner"` also requires `tls` or `secrets_source: "owner"`) |
| Guest socket (`x-hippius.guest_socket`) | Per-service `/run/hippius/guest.sock`, 2 s deadline, 4 KiB max request body, `POST /v1/quote` `user_data` up to 64 bytes (2 req/s, burst 8) |
| Secret names | `[A-Z][A-Z0-9_]{0,63}` (`APP_MASTER_SEED` reserved for `derive_key: true`) |
| One secret value | 64 KiB (`POST /secrets` body up to 384 KiB for `secrets_source: "owner"`) |
| Compose and bundle secrets together | 256 KiB (and at most `4096` JSON values in the launch bundle) |
| Images | Public registries, pinned by digest, pulled for `linux/amd64` at every boot |
| Not supported in this phase | UDP, private registries, `build`, GPUs, dedicated disks, SSH/terminal/manual firewall/edge routes/manual backup restore (`409 app-vm-sealed`), customer-held keys (`400 app-key-mode-unsupported`) |
