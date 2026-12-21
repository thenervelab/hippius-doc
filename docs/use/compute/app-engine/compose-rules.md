---
id: compose-rules
title: Compose rules reference
sidebar_label: Compose rules
slug: /use/compute/app-engine/compose-rules
unlisted: true
displayed_sidebar: docsSidebar
description: Every rule of the Hippius app engine compose grammar v1, with what it means. The restricted YAML gate, the compose grammar, attested RA-TLS HTTP/2 and gRPC ALPN, workload guest socket and zero-knowledge owner secrets rules, accepted values, and bundle, launch, update and runner codes. Beta.
---

The [app engine](/use/compute/app-engine) checks every compose file against grammar v1. The console, the control plane, the runner inside the VM and the verifier all apply the same rules, and refuse the same file with the same rule id.

A refusal looks like this:

<ul>
  <li>In the console and the API: <code>app-compose-invalid:&lt;rule&gt;</code>, with a sentence and, for the YAML rules, the line number.</li>
  <li>On <code>POST /api/compute/app-engine/validate/</code>: the top-level <code>error</code> is the first failure in rule order, and <code>issues</code> lists all detected syntax or grammar issues at once (<code>rule</code>, <code>line</code>, <code>column</code>, <code>message</code>, <code>hint</code>).</li>
  <li>From the runner, as the app's runtime state: <code>compose-invalid:&lt;rule&gt;</code>.</li>
</ul>

See [Deploying an app](/use/compute/app-engine/deploy#compose-requirements) for an overview, an example and **Fix it** (`POST /api/compute/app-engine/fix/`).

## Restricted YAML

These rules run first, on the raw file. They keep the file to a small subset of YAML, so that every reader parses it the same way.

| Rule | Meaning |
|---|---|
| `yaml-size` | The file is larger than 64 KiB, a map has more than `1024` entries, or a list has more than `1024` items. |
| `yaml-bom` | The file starts with a byte-order mark. |
| `yaml-utf8` | The file is not valid UTF-8. |
| `yaml-crlf` | The file has a carriage return. Use LF line endings. |
| `yaml-control-char` | The file has a tab or another control character. Indent with spaces. |
| `yaml-unicode-control` | The file has a Unicode line separator, NEL, zero-width or other invisible character, noncharacter or bidirectional control. These make a file look different from its bytes. |
| `yaml-interpolation` | `$` outside `$$`: variable interpolation is not allowed, comments included. Write `$$` for a literal `$`. |
| `yaml-empty` | The file has no content. |
| `yaml-multi-document` | More than one YAML document (`---` / `...`). |
| `yaml-directive` | A `%` directive. |
| `yaml-flow-collection` | `[...]` or `{...}`. Use block style. |
| `yaml-block-scalar` | A `\|` or `>` block scalar. |
| `yaml-multiline-scalar` | A value continues on another line, or sits on its own line. |
| `yaml-anchor` | A YAML anchor (`&name`). |
| `yaml-alias` | A YAML alias (`*name`). |
| `yaml-tag` | A YAML tag (`!reset`, `!override`, `!!str`, ...). |
| `yaml-merge-key` | A merge key (`<<`). |
| `yaml-complex-key` | A `?` complex key. |
| `yaml-duplicate-key` | A key appears twice in one map. |
| `yaml-implicit-typing` | An unquoted value other than an integer, `true` or `false`. Quote strings. |
| `yaml-single-quoted` | A single-quoted string. Use double quotes. |
| `yaml-escape` | An escape other than `\\` and `\"` in a string. |
| `yaml-key-form` | A key that must be double-quoted, or a space before a colon. |
| `yaml-indent` | Inconsistent indentation, or a sequence not indented under its key. |
| `yaml-int-range` | An integer above `2^53 - 1`. |
| `yaml-root-not-map` | The document is not a map. |
| `yaml-syntax` | Any other construct outside the subset. |

What the subset accepts:

- A value is a double-quoted string (escapes `\\` and `\"` only), an integer without sign or leading zero, `true` or `false`. A key with nothing after the colon and no nested block is empty, as in `volumes:` → `pgdata:`. Each map holds at most `1024` entries and each list at most `1024` items.
- A plain key matches `[A-Za-z_][A-Za-z0-9_./-]*` and is not `y`, `n`, `yes`, `no`, `on`, `off`, `true`, `false`, `null` or `~` (in any case). Other keys are double-quoted, such as `"org.example/team": "web"`.
- Nested blocks are indented deeper than their parent, and siblings share a column. A list item is `- <value>` or `- <key>: ...` with one space after the dash, indented under its key.
- Comments are whole lines, or ` # ...` after a complete value.

## Compose grammar v1

These rules check what the file says.

| Rule | Meaning |
|---|---|
| `top-level-key` | A top-level key other than `services`, `volumes`, `networks`, `x-hippius` (`include`, `configs`, `secrets`, `name`, `version`, ...). |
| `extension-key` | An `x-*` key anywhere other than the top-level `x-hippius`. |
| `services-missing` | No services. |
| `service-count` | More than 64 services. |
| `x-hippius-missing` | No `x-hippius` block. |
| `x-hippius-version` | `x-hippius.version` is missing or not `1`. |
| `x-hippius-key` | An unknown key in `x-hippius` (allowed: `version`, `secrets`, `secrets_source`, `secrets_persistence`, `logs`, `owner_keys`, `publish_compose`, `upgrade_from`, `tls`, `guest_socket`), in `x-hippius.tls` (allowed: `port`, `upstream`, `alpn`), or in `x-hippius.guest_socket.<service>` (allowed: `quote`, `derive_key`). |
| `x-hippius-value` | An `x-hippius` value out of form: `secrets_source` outside `"bundle"` \| `"owner"`, or `"owner"` without at least one secret in `x-hippius.secrets`; `secrets_persistence` outside `"sealed"` \| `"memory"`, or set without `secrets_source: "owner"`; `logs` outside `"none"` \| `"public"` \| `"owner"`; `publish_compose` not `true` or `false`; `upgrade_from` empty or not distinct 64-character lowercase hex hashes; `tls` not a map, or `tls.alpn` empty or not a list of distinct strings from `"h2"` and `"http/1.1"`; `owner_keys` not `1` to `16` distinct `"ed25519:<64 lowercase hex>"` strings where each decodes to a large-order Ed25519 public key; `owner_keys` present without `logs: "owner"` or `secrets_source: "owner"`, or missing with either; `logs: "owner"` without `x-hippius.tls` or `secrets_source: "owner"`; or `guest_socket` empty, not a map of service capability maps, or a service entry without `quote: true` or `derive_key: true`. |
| `secret-name` | A secret name outside `[A-Z][A-Z0-9_]{0,63}`. |
| `secret-duplicate` | A secret declared twice. |
| `service-name` | A service name outside `[a-z0-9][a-z0-9_-]{0,62}`. |
| `service-key` | A service key that is not allowed (`privileged`, `devices`, `cap_add`, `network_mode`, `build`, `pid`, `security_opt`, `env_file`, `volumes_from`, `extends`, `sysctls`, `logging`, `platform`, ...). |
| `image-digest` | `image` missing, or not `<ref>@sha256:<64 hex>` without a tag. |
| `image-registry` | The image's registry is not a public DNS name (an IP address, `localhost`, a single label, `.local`, `.internal`, `.svc`, `.test`, `.onion`, `.corp`, ...). |
| `command-form` | `command` or `entrypoint` is not a non-empty list of strings. Shell strings are refused. |
| `environment-form` | `environment` is not a map of names to quoted strings. |
| `port-form` | A port is not `"<host>:<container>[/tcp]"` (no host IP, no range). |
| `port-udp` | A UDP port. TCP only in this phase. |
| `port-reserved` | Host port `9080`, `9443` or `51820`. |
| `port-duplicate` | A host port published twice. |
| `expose-form` | An `expose` entry is not a quoted port number, or is repeated. |
| `mount-form` | A volume in the short `src:dst` form. Use the long form. |
| `mount-key` | A mount key outside the exact set (`volume.subpath`, `volume.nocopy`, `bind`, `consistency`, ...). |
| `mount-type` | A mount type other than `volume` or `tmpfs` (`bind`, `image`, `npipe`, `cluster`). |
| `mount-source` | A volume mount whose source is not a declared top-level volume. |
| `mount-target` | A mount target that is not an absolute normalised path, two mounts on one path, or (on a service opted in via `x-hippius.guest_socket`) a volume or `tmpfs` mount at `/run`, `/run/hippius` or `/run/hippius/...` overlapping `/run/hippius/guest.sock`. |
| `tmpfs-form` | A `tmpfs` entry with options, or an empty `tmpfs` block. |
| `volume-name` | A volume name outside `[a-z0-9][a-z0-9_-]{0,62}`. |
| `volume-config` | A top-level volume with options (`driver`, `driver_opts`, `external`, `name`). |
| `network-name` | A network name out of form, or a declared `default`. |
| `network-config` | A top-level network with options (`external`, `driver_opts`, `ipam`, ...). |
| `service-network-unknown` | A service network that is not declared. |
| `depends-on-form` | `depends_on` out of form (only `condition` and `required`). |
| `depends-on-unknown` | `depends_on` names an unknown service. |
| `depends-on-cycle` | `depends_on` has a cycle. |
| `depends-on-complexity` | `depends_on` has more than `10,000` paths: too many dependencies between services. |
| `restart-value` | `restart` is not `"no"`, `"always"`, `"on-failure"` or `"unless-stopped"`. |
| `healthcheck-form` | `healthcheck` out of form (`test` is a list starting `CMD`, `CMD-SHELL` or `NONE`). |
| `label-form` | `labels` is not a map of keys to quoted strings. |
| `label-reserved` | A label under `com.docker.` or `io.hippius.`. |
| `service-secret-undeclared` | A service lists a secret that is not in `x-hippius.secrets`. |
| `duration-form` | A duration is not `"<n>ms"`, `"<n>s"`, `"<n>m"` or `"<n>h"`. |
| `size-form` | A size is not a positive byte count or `"<n>b"`, `"<n>k"`, `"<n>m"`, `"<n>g"`. |
| `value-form` | Another value out of form (`read_only`, `cpus`, `user`, `working_dir`, `hostname`, ...). |
| `ulimits-form` | `ulimits` out of form (a number, or `soft` ≤ `hard`). |
| `extra-hosts-form` | An `extra_hosts` entry is not `"host=ip"` with a canonical IP. |
| `cap-drop-form` | A `cap_drop` entry is not an upper-case capability, or is repeated. |
| `tls-port` | `x-hippius.tls.port` is missing, not a port integer `1..65535`, a reserved port (`9080`, `9443`, `51820`), or also listed in a service's published `ports`. |
| `tls-upstream` | `x-hippius.tls.upstream` is missing or not `"<declared service>:<port>"` (`1..65535`). |
| `guest-socket-service` | `x-hippius.guest_socket` names a service that is not declared under `services`. |
| `guest-socket-master-seed` | Symmetric `APP_MASTER_SEED` rule: `APP_MASTER_SEED` is listed in `services.<name>.secrets` (it stays in runner memory for `/run/hippius/guest.sock` `POST /v1/derive-key` and cannot be mounted as a file), `derive_key: true` is set without `x-hippius.secrets_source: "owner"` or without `"APP_MASTER_SEED"` in `x-hippius.secrets`, or `"APP_MASTER_SEED"` is declared in `x-hippius.secrets` without any service setting `derive_key: true`. |

### Runner only

| Rule | Meaning |
|---|---|
| `differential` | Docker Compose read the file differently from grammar v1, so the runner refuses to start it. It never comes from the console: it shows as the app's runtime state, `compose-invalid:differential`. |

### Allowed keys and values

Top level: `services` (required, 1 to 64), `volumes`, `networks`, `x-hippius` (required).

A service may use: `image`, `command`, `entrypoint`, `environment`, `ports`, `expose`, `volumes`, `tmpfs`, `depends_on`, `restart`, `healthcheck`, `working_dir`, `user`, `read_only`, `init`, `cap_drop`, `ulimits`, `mem_limit`, `cpus`, `pids_limit`, `shm_size`, `stop_signal`, `stop_grace_period`, `labels`, `hostname`, `networks`, `extra_hosts`, `secrets`. Anything else is `service-key`.

"String" means double-quoted.

| Key | Accepted |
|---|---|
| Service, volume, network names | `[a-z0-9][a-z0-9_-]{0,62}`. `default` can't be declared. |
| Top-level `volumes.<name>`, `networks.<name>` | Empty: nothing after the colon. |
| `image` | `[<registry>/]<path>@sha256:<64 lowercase hex>`, at most 512 bytes. A registry is a public DNS name with at least two labels and an optional `:<port>`. |
| `command`, `entrypoint` | A non-empty list of strings. |
| `environment` | A map of `[A-Za-z_][A-Za-z0-9_]*` to strings. |
| `ports` | A list of strings `"<host>:<container>"` or `"<host>:<container>/tcp"`, ports 1 to 65535. Each host port once across all services. |
| `expose` | A list of distinct strings, ports 1 to 65535. |
| `volumes` (service) | A list of maps: `type: "volume"` with `source` (a declared volume), `target`, optional `read_only`; or `type: "tmpfs"` with `target`, optional `read_only`, optional `tmpfs:` → `size`. |
| `tmpfs` | A list of absolute paths. |
| Absolute paths (`target`, `tmpfs`, `working_dir`) | `/` then segments of `[A-Za-z0-9._@+-]`, none empty, `.` or `..`, no trailing `/`, not `/` alone, at most 4096 bytes. Mount targets distinct within a service, and never `/run`, `/run/hippius` or `/run/hippius/...` on a service listed in `x-hippius.guest_socket`. |
| `depends_on` | A list of service names, or a map of names to `condition` (`"service_started"`, `"service_healthy"`, `"service_completed_successfully"`) and optional `required`. No cycles. |
| `restart` | `"no"`, `"always"`, `"on-failure"`, `"unless-stopped"`. |
| `healthcheck` | `test` (a list starting `"CMD"`, `"CMD-SHELL"` or `"NONE"`), durations `interval`, `timeout`, `start_period`, `start_interval`, `retries` (an integer ≥ 1), `disable` (bool). |
| Durations (`stop_grace_period`, healthcheck) | A string `"<n>ms"`, `"<n>s"`, `"<n>m"`, `"<n>h"`, with `n` ≥ 1, at most `2^53 - 1` nanoseconds in total. |
| Sizes (`mem_limit`, `shm_size`, `tmpfs.size`) | An integer ≥ 1 (bytes), or a string `"<n>"`, `"<n>b"`, `"<n>k"`, `"<n>m"`, `"<n>g"` (1024-based), at most `2^53 - 1` bytes. |
| `cpus` | An integer 1 to 999, or a string such as `"0.5"` or `"1.25"` (at most two decimals, no trailing zero). |
| `user` | `"<user>"` or `"<user>:<group>"`, each `[A-Za-z0-9_.-]{1,64}`. |
| `read_only`, `init` | `true` or `false`. |
| `cap_drop` | A list of distinct capabilities, such as `"NET_RAW"`. Note: the runner's fixed override drops `NET_RAW` by default on every service and blocks `AF_PACKET` in the default seccomp profile so a container cannot spoof L2/ARP traffic on the Docker bridge. |
| `ulimits` | A map of `[a-z]+` to an integer, or to `soft` and `hard` integers with `soft` ≤ `hard`. |
| `pids_limit` | An integer ≥ 1. |
| `stop_signal` | `"SIG..."`, such as `"SIGTERM"`, at most 16 bytes. |
| `labels` | A map of `[A-Za-z0-9][A-Za-z0-9._/-]*`, at most 255 bytes, to strings. A key that starts with a digit is double-quoted. Not under `com.docker.` or `io.hippius.`. |
| `hostname` | One lowercase DNS label. |
| `networks` (service) | A list of distinct declared networks, or `"default"`. |
| `extra_hosts` | A list of `"<host>=<ip>"`, with the IP in its canonical form. |
| `secrets` (service) | A list of distinct names from `x-hippius.secrets`, except `APP_MASTER_SEED` (reserved in runner memory for `x-hippius.guest_socket.<service>.derive_key: true`). |
| `x-hippius` | `version: 1` (required); `secrets` (distinct `[A-Z][A-Z0-9_]{0,63}`, required when `secrets_source` is `"owner"`; `APP_MASTER_SEED` allowed if and only if a service sets `guest_socket.<service>.derive_key: true`); `secrets_source` (`"bundle"` default, or `"owner"` for zero-knowledge owner secrets pushed to `:9443` over RA-TLS with `hippius compute app-engine apps push-secrets`); `secrets_persistence` (`"sealed"` default under AMD PSP VCEK `GUEST_POLICY \| MEASUREMENT`, or `"memory"`; allowed only with `secrets_source: "owner"`); `logs` (`"none"`, `"public"` or `"owner"`); `owner_keys` (`1` to `16` distinct `"ed25519:<64 lowercase hex>"` large-order Ed25519 public keys; required with `logs: "owner"` or `secrets_source: "owner"` and refused otherwise); `tls` (`port`: integer `1` to `65535`, not reserved `9080`/`9443`/`51820` and not equal to any published host port in `services.*.ports`; `upstream`: `"<declared service>:<port>"` on the internal project network; optional `alpn`: non-empty list of distinct protocol identifiers from `"h2"` and `"http/1.1"` in server preference order; `logs: "owner"` requires `tls` or `secrets_source: "owner"`); `guest_socket` (non-empty map of `<declared service>: { quote: <bool>, derive_key: <bool> }` with at least one `true`, mounting `/run/hippius/guest.sock` for `GET /v1/info`, `POST /v1/quote` over `HIPPIUS_APP_WORKLOAD_QUOTE_V1` verified by `hippius compute app-engine verify-quote`, and `POST /v1/derive-key` `HKDF-SHA256` over `APP_MASTER_SEED`); `publish_compose` (bool); `upgrade_from` (non-empty list of distinct SHA-256 hashes, 64 lowercase hex). |

### Attested RA-TLS, HTTP/2 and gRPC (`x-hippius.tls`) {#attested-ra-tls-and-alpn}

`x-hippius.tls` configures the in-CVM `app-runner` RA-TLS terminator on a public TCP port while keeping the generated ECDSA P-256 private key inside non-dumpable `app-runner` memory (`PR_SET_DUMPABLE=0`, `LimitCORE=0`, TLS 1.3 only, no session tickets and no 0-RTT).

| Key | Required | Accepted |
|---|---|---|
| `port` | yes | Integer `1` to `65535`, not reserved (`9080`, `9443`, `51820`) and not equal to any published host port under `services.*.ports` (`tls-port`). |
| `upstream` | yes | `"<declared service>:<port>"` (`1..65535`) on the internal Compose project network (`tls-upstream`). |
| `alpn` | no | Non-empty block list of distinct double-quoted protocol identifiers from `"h2"` and `"http/1.1"`, in server preference order (`x-hippius-value`). Write block-style list items (`- "h2"`), never inline `[...]` (`yaml-flow-collection`). |

How `x-hippius.tls.alpn` controls TLS 1.3 ALPN negotiation on `tls.port`:

- **Omitted (default):** `app-runner` negotiates TLS 1.3 with no ALPN extension, so browsers and standard HTTPS clients default to HTTP/1.1 (including WebSocket upgrades).
- **`["h2", "http/1.1"]` (HTTP/2 with HTTP/1.1 fallback):** `app-runner` advertises HTTP/2 (`h2`) first and falls back to `http/1.1` for HTTP/1.1-only clients, using the same attested ECDSA P-256 RA-TLS key in `app-runner` memory.
- **`["h2"]` (HTTP/2 / gRPC ALPN):** `app-runner` advertises only `h2` in ALPN — negotiating HTTP/2 with `h2`-capable clients and rejecting clients that advertise ALPN without `"h2"` (such as HTTP/1.1-only ALPN clients) with `no_application_protocol`, while clients that omit the ALPN extension altogether (such as the `hippius` verifier's SPKI check) still complete the TLS 1.3 handshake with no negotiated ALPN. Ideal for **gRPC-over-RA-TLS** (`tonic`, `grpc-go`) or pure `h2c` upstreams.

:::warning Upstream container requirement: `app-runner` is an L4 TLS-to-TCP terminator
`app-runner` never parses HTTP/2 frames itself — after completing the TLS 1.3 handshake, it forwards the decrypted plaintext TCP stream directly to `tls.upstream`:

- When `h2` is negotiated, the client sends an HTTP/2 connection preface (`PRI * HTTP/2.0\r\n\r\nSM\r\n\r\n`, RFC 9113 section 3.4 `h2c` prior-knowledge) directly to `tls.upstream`.
- With `alpn` set to `"h2"` and `"http/1.1"`, your upstream container **must accept both plaintext `h2c` (prior-knowledge) and HTTP/1.1** on that port (for example Rust `hyper-util` `auto::Builder`, Go `golang.org/x/net/http2/h2c`, Caddy `protocols h1 h2c`, or Envoy `http_inspector`). Do **not** include `"h2"` in `alpn` if your upstream container only speaks HTTP/1.1 (such as plain Uvicorn, Gunicorn, or Express without an `h2c`-capable listener).
- With `alpn` set to `"h2"` alone, your upstream container only needs a plaintext HTTP/2 (`h2c`) or gRPC server (for example `tonic`, `grpc-go`, or NGINX `listen 8080; http2 on;`).
:::

Attestation and verification isolation:

- Port `:9443` continues to require `ALPN = hippius-evidence/1`, and `tls.port` unconditionally rejects any handshake offering `hippius-evidence/1` (preserving redirect-relay isolation between the application port and the evidence/owner channel).
- `hippius compute app-engine verify --url tls://<public_ip>:<tls.port> --compose-file docker-compose.yaml` (and `hipc`) as well as the console browser verifier work unchanged whether `alpn` is omitted, `["h2", "http/1.1"]`, or `["h2"]`.

Example — HTTP/2 with HTTP/1.1 fallback (`h2` + `http/1.1` on a dual-protocol upstream) and gRPC-only (`h2`):

```yaml title="docker-compose.yaml (HTTP/2 + HTTP/1.1 over attested RA-TLS)"
services:
  web:
    image: "ghcr.io/acme/h2c-web@sha256:4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c"
    expose:
      - "8080"
    restart: "unless-stopped"
x-hippius:
  version: 1
  tls:
    port: 443
    upstream: "web:8080"
    alpn:
      - "h2"
      - "http/1.1"
  publish_compose: true
```

```yaml title="docker-compose.yaml (gRPC / h2-only over attested RA-TLS)"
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

## API, bundle and runner refusal codes

Beyond grammar v1, the API and the runner inside the VM return stable refusal codes for secrets, launch bundles, VM requirements and sealed actions.

### Secrets and bundle (`400`, unless noted)

| Code | Meaning |
|---|---|
| `app-compose-required` | No `compose` string was sent. An empty file is `yaml-empty`. |
| `app-too-many-ports` | More than 64 published ports. |
| `app-secrets-invalid` | `secrets` is not a JSON object of string values. |
| `app-secrets-owner-managed` | `secrets` was submitted on `POST apps/` or `PUT apps/<vm_id>/compose/` while `x-hippius.secrets_source` is `"owner"`. Hippius stores no secret ciphertext and builds the launch bundle without `secrets` (any secret in the bundle is refused as `secret-forbidden-in-bundle`); push secrets directly to `:9443` over RA-TLS with `hippius compute app-engine apps push-secrets`. |
| `app-secret-name-invalid` | A secret name outside `[A-Z][A-Z0-9_]{0,63}` (or over 256 UTF-8 bytes). |
| `app-secret-undeclared` | A value was sent for a secret name not declared in `x-hippius.secrets`. |
| `app-secret-missing` | A secret declared in `x-hippius.secrets` (with `secrets_source: "bundle"`) has no value (neither submitted nor stored). |
| `app-secret-too-large` | One secret value exceeds 64 KiB. |
| `app-bundle-too-large` | The compose and secrets bundle exceeds 256 KiB. |
| `app-bundle-too-many-values` | The launch bundle exceeds `4096` JSON values. |
| `app-bundle-invalid` | The control plane refused the bundle as malformed. Contact support if you see it. |
| `app-compose-hash-mismatch` | The compose received doesn't match the hash it was launched with. Contact support if you see it. |

### Launch, update and sealed VM codes

| HTTP | Code | Meaning |
|---|---|---|
| 400 | `app-public-ip-required` | `public_ip: false` was sent on `POST apps/`. Every app requires a public IPv4 (also `409` on `DELETE /api/compute/vms/<vm_id>/public-ip/`). |
| 400 | `app-field-not-allowed` | A generic VM create field not accepted on an app (`image`, `app`, `app_config`, `ssh_key_ids`, `ssh_key_id`, `ssh_public_key`, `open_ssh`, `dedicated_disks`, `pinned_ack`, `pinned_ack_version`). |
| 400 | `app-key-mode-unsupported` | Customer-held key fields (`key_mode`, `guardian_pk`, `guardian_ep`, `customer_keys`) are not available for apps in this phase. |
| 400 | `app-tls-unavailable` | `x-hippius.tls` is not enabled on this account or guest release (`tls` in `hippius compute app-engine get`). |
| 400 | `app-tls-alpn-unavailable` | `x-hippius.tls.alpn` is not enabled on this account or guest release yet (`tls_alpn` in `hippius compute app-engine get`). |
| 400 | `app-guest-socket-unavailable` | `x-hippius.guest_socket` is not enabled on this account or guest release yet (`guest_socket` in `hippius compute app-engine get`). |
| 400 | `app-owner-secrets-unavailable` | `x-hippius.secrets_source: "owner"` is not enabled on this account or guest release yet (`owner_secrets` in `hippius compute app-engine get`). |
| 400 | `app-fix-too-large`, `app-fix-unparseable` | `POST fix/` input exceeds 64 KiB (or expands past 256 KiB), or cannot be parsed as single-document YAML without tags or duplicate keys. |
| 400 | `app-update-empty` | `PUT apps/<vm_id>/compose/` sent neither `compose` nor `secrets`. |
| 409 | `app-public-ip-unavailable` | Public IPv4 addresses are not currently offered (`no-free-public-ip` when none is free). |
| 409 | `app-flavor-too-small` | Chosen size is smaller than `small` (`1 vCPU / 4 GB RAM / 40 GB NVMe`) in vCPUs, memory or disk. |
| 409 | `app-lineage-missing` | Updated compose does not list the running `compose_sha256` in `x-hippius.upgrade_from`. |
| 409 | `app-unchanged` | Same compose as the running revision and no secrets submitted. |
| 409 | `app-not-running` | The app is not running and powered on. |
| 409 | `app-update-in-flight` | Another compose update is already in progress on this app. |
| 409 | `app-firewall-full` | The compose's rules exceed the public-IP firewall rule cap (`50` rules). |
| 409 | `app-vm-sealed` | Action refused because the VM runs a sealed app (`action`: `terminal`, `firewall`, `expose`, `network`, or `restore`). |
| 503 | `app-image-unavailable` | No published `app` image is currently available for this account. |

### Runner runtime states

On the VM, the runner applies the same checks before it starts anything. If one fails, nothing runs, and `observation.state` names it:

| Runner state | Meaning |
|---|---|
| `compose-mismatch` | The compose doesn't hash to the value in the VM's measurement. |
| `bundle-missing`, `bundle-invalid` | The VM didn't receive a valid launch bundle. |
| `compose-invalid:<rule>` | Grammar v1 or the Docker Compose differential check refused the compose. |
| `awaiting-secrets` | `x-hippius.secrets_source` is `"owner"` and no matching sealed secrets are on disk yet (or `secrets_persistence` is `"memory"`). Port `9443` RA-TLS is listening for `hippius compute app-engine apps push-secrets`, and no container has started yet. |
| `secret-missing:<NAME>` | A declared bundle secret is not in the bundle. |
| `secret-undeclared:<NAME>` | The bundle carries a secret the compose doesn't declare. |
| `secret-forbidden-in-bundle` | The bundle carries `secrets` despite `x-hippius.secrets_source: "owner"`. |
| `lineage-refused` | Existing volumes were written by a compose not listed in `x-hippius.upgrade_from`. |
| `volume-unsafe:<name>` | A volume path on disk is a symlink, mount point or non-directory. |
| `pull-failed:<image>` | Pulling `<image>` failed (retried with exponential backoff). |
| `tls-failed` | `x-hippius.tls` or `x-hippius.secrets_source: "owner"` is configured and RA-TLS setup or port binding failed (fatal: nothing started). |
| `engine-failed` | `dockerd` failed to start in its required configuration, or `docker compose up` failed. |
| `firewall-failed` | The guest input firewall couldn't be applied, so no container was started. |
| `firewall-failed+engine-failed` | Neither the guest firewall could be closed nor the Docker project confirmed empty after a failed startup. |
| `disk-full`, `runner-io` | The VM's data disk or runner tmpfs is full, or another local I/O error occurred. |
