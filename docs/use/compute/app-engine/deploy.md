---
id: deploy
title: Deploying an app
sidebar_label: Deploying an app
slug: /use/compute/app-engine/deploy
unlisted: true
displayed_sidebar: docsSidebar
description: Deploy a docker compose file with the Hippius app engine (beta). Compose requirements, RA-TLS and owner logs, validation and Fix it, secrets, sealed firewall, runtime states, updates, guest component upgrades and backups.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

This page covers deploying and updating an app in the console and over the API. Read the [App engine overview](/use/compute/app-engine) first for what the app engine proves, and what it doesn't.

:::warning Beta: Hippius can read your secrets and volumes
Secret values and volume contents are not confidential from Hippius in this phase. The app engine proves what runs, not who can read it.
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

### The `x-hippius` block

`x-hippius` is part of the file, so it is measured with the rest: a verifier sees it too.

| Key | Required | What it does |
|---|---|---|
| `version` | yes | The grammar version. Always `1`. |
| `secrets` | no | The names of the [secrets](#secrets) the app receives. Each is `[A-Z][A-Z0-9_]{0,63}`, for example `"DB_PASSWORD"`. |
| `tls` | no | `{ port: <1..65535>, upstream: "<service>:<port>" }`. Turns on RA-TLS: the runner generates a TLS key inside the VM, terminates TLS 1.3 on `tls.port` and forwards decrypted HTTP/TCP to `upstream` (a declared service and container port), and serves RA-TLS evidence on port `9443` with the same key. `tls.port` cannot be reserved (`9080`, `9443`, `51820`) or also listed in `ports`. |
| `logs` | no | `"none"` (the default), `"public"`, or `"owner"`. `"public"` serves the recent logs of each service to anyone on port `9080`. `"owner"` serves container logs only over RA-TLS on port `9443` to holders of `owner_keys`; it requires both `tls` and `owner_keys`. |
| `owner_keys` | when `logs: "owner"` | `1` to `16` distinct `"ed25519:<64 lowercase hex>"` strings, each a valid Ed25519 public key of large order. Required when `logs` is `"owner"`, and refused otherwise. See [Owner logs over RA-TLS](/use/compute/app-engine/verify#owner-logs-over-ra-tls). |
| `publish_compose` | no | `true` makes the evidence carry the compose file (`compose_b64`), so a verifier can inspect it without getting it from you. |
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

### Validating and fixing a compose

Both the console editor and the API provide multi-issue validation and deterministic rewriting before you launch anything:

<Unordered>
  <li><strong>Validate (<code>POST /api/compute/app-engine/validate/</code>):</strong> send <code>{"{"}"compose": "&lt;exact UTF-8 text&gt;"{"}"}</code> (<code>vms:admin</code>, 30 requests/min). A valid file returns <code>200</code> with <code>compose_sha256</code>, <code>services</code>, <code>published_ports</code>, <code>secret_names</code>, <code>logs</code>, <code>publish_compose</code>, <code>upgrade_from</code>, <code>tls</code>, <code>owner_keys</code> and <code>"issues": []</code>. A refused file returns <code>400</code> with the first refusal (<code>error</code>, <code>detail</code>, <code>line</code>) plus <code>issues</code>: every detected YAML or grammar issue, each with <code>rule</code>, 1-based <code>line</code> and <code>column</code> (when known), a plain-English <code>message</code>, and a corrected <code>hint</code> line where one exists.</li>
  <li><strong>Fix it (<code>POST /api/compute/app-engine/fix/</code>):</strong> when a compose is refused in the console, click <BgStyledText>Fix it</BgStyledText> (or call <code>POST /api/compute/app-engine/fix/</code> with <code>{"{"}"compose": "&lt;file content&gt;"{"}"}</code>, 20 requests/min). It writes nothing and applies deterministic transforms only: quotes plain values the way Docker Compose (YAML 1.2) reads them, converts short ports, volumes, commands, healthchecks and list-form <code>environment</code> / <code>labels</code> into the strict forms, turns clear folder bind mounts into named volumes, removes unsupported metadata (<code>version</code>, <code>name</code>, <code>logging</code>, <code>pull_policy</code>, <code>platform: linux/amd64</code>, <code>container_name</code> when equal to the service name), adds <code>x-hippius: {"{"} version: 1 {"}"}</code> if missing, and pins image tags to <code>linux/amd64</code> SHA-256 digests on <code>docker.io</code>, <code>ghcr.io</code>, <code>lscr.io</code> and <code>quay.io</code>.</li>
  <li><strong>Review before applying:</strong> <code>fix/</code> returns <code>fixed_compose</code>, <code>compose_sha256</code>, <code>valid</code>, <code>changes</code> (marking <code>semantic: true</code> when runtime behaviour changes, such as pinning an image tag or turning a host folder into an empty named volume), <code>unresolved</code> (constructs that must still be edited by hand, such as UDP ports, <code>privileged</code>, <code>build</code> or private images), <code>images</code> and <code>issues</code>. If the input cannot be parsed at all or exceeds 64 KiB, it returns <code>400</code> (<code>app-compose-required</code>, <code>app-fix-too-large</code> or <code>app-fix-unparseable</code>). Once you accept <code>fixed_compose</code>, use those exact bytes as your compose file.</li>
</Unordered>

## Deploy an app in the console

<Ordered>
  <li>In the console, open <strong>Confidential Computing</strong> → <strong>Apps</strong> and click <BgStyledText>Deploy an app</BgStyledText>.</li>
  <li><strong>Your compose.</strong> Paste the file or click <BgStyledText>Upload a file</BgStyledText> (and use <BgStyledText>Fix it</BgStyledText> if you are adapting an existing compose). Once it passes grammar v1, the console shows its SHA-256, services, published ports, RA-TLS configuration, secrets, logs mode, owner keys, accepted <code>upgrade_from</code> hashes, and whether the compose is published. Compare the SHA-256 with <code>sha256sum docker-compose.yaml</code> on your machine: they must match, or the file changed on the way (line endings, encoding).</li>
  <li><strong>Secrets.</strong> Enter a value for each name in <code>x-hippius.secrets</code>.</li>
  <li><strong>Region</strong> and <strong>size</strong>, as for a <a href="/use/virtual-machines">virtual machine</a>. The minimum size is <code>small</code> (<code>1 vCPU / 4 GB RAM / 40 GB NVMe</code>; smaller sizes are refused with <code>409 app-flavor-too-small</code>), and the size you pick must leave room to pull your images at every boot.</li>
  <li><strong>Public access.</strong> Every app requires a <strong>Public IPv4</strong> so anyone can reach and verify it (<code>public_ip: false</code> is refused with <code>400 app-public-ip-required</code>). See <a href="#public-ip-and-firewall">Public IP and firewall</a>.</li>
  <li>Optionally name the app, then click <BgStyledText>Deploy app</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/console/app-engine/deploy.png" alt="The Deploy an app form: the compose passes grammar v1 and shows its SHA-256, services, published port and secret, with a summary of size, public IPv4 and price" dark raw />

The app then appears in the list as **Launching** while the VM boots. The containers start once the runner has pulled the images: watch the [app runtime](#deployment-status-and-runtime-status) for that.

## Secrets

Never put a secret in `environment`: environment values are part of the measured file, and anyone who verifies the app can read them.

A secret is a name in `x-hippius.secrets` with a value you supply separately at deploy or update time. The value is not part of the file, so it doesn't change the hash, and a verifier learns the name only, never the value.

<Unordered>
  <li>A service receives a secret by listing its name under its own <code>secrets</code>. It reads it from the file <code>/run/secrets/&lt;NAME&gt;</code>. Most images take a <code>*_FILE</code> variable for this, such as <code>POSTGRES_PASSWORD_FILE</code>.</li>
  <li>Every declared name needs a value. A value is at most 64 KiB, and the compose plus all secrets at most 256 KiB.</li>
  <li>Values are write-only: no page or API shows them again. Hippius stores them encrypted, bound to their revision, and sends them only to the control plane inside your VM's launch bundle.</li>
  <li><strong>Secret lifetime and erasure.</strong> Encrypted secret values are kept only while a launch or update can need them: on the applied revision and any revision in flight (plus failed updates whose rollback outcome is unresolved). Secrets on <code>superseded</code>, <code>refused</code>, and settled <code>failed</code> update revisions — and on every revision once the VM is deleted — are erased automatically.</li>
  <li><strong>Hippius operators can still read them.</strong> This beta doesn't keep secrets confidential from Hippius.</li>
</Unordered>

## Public IP and firewall

Every app requires a dedicated **Public IPv4**, billed at the same rate as a [public IPv4 on any VM](/use/compute/networking#what-a-public-ipv4-costs):

<Unordered>
  <li>Passing <code>public_ip: false</code> to <code>POST /api/compute/app-engine/apps/</code> is refused with <code>400 app-public-ip-required</code>. If public IPv4 addresses are disabled on the platform, creation is refused with <code>409 app-public-ip-unavailable</code> (or <code>409 no-free-public-ip</code> when none is currently free).</li>
  <li>Detaching an app's address via <code>DELETE /api/compute/vms/&lt;vm_id&gt;/public-ip/</code> is refused with <code>409 app-public-ip-required</code>; deleting the app releases the address. If attaching the address fails right after launch, Hippius retries automatically in the background and you can also retry via <code>POST /api/compute/vms/&lt;vm_id&gt;/public-ip/</code>.</li>
</Unordered>

The VM's public-IP firewall is **platform-managed and sealed**. It holds only the TCP rules derived from your active compose, open to any source:

<Unordered>
  <li><code>App engine: evidence (9080)</code> — TCP port <code>9080</code> for plain HTTP evidence and status.</li>
  <li><code>App engine: RA-TLS (9443 and x-hippius.tls.port)</code> — TCP ports <code>9443</code> and <code>x-hippius.tls.port</code>, added whenever <code>x-hippius.tls</code> is configured.</li>
  <li><code>App engine: published ports</code> — TCP ports from <code>services.*.ports</code>, chunked up to <code>20</code> ports per rule.</li>
</Unordered>

Every compose update rewrites the entire firewall to match the active compose (and restores the previous compose's rules if an update fails without switching composes). You can inspect the rules at `GET /api/compute/vms/<vm_id>/firewall/`, whereas manual changes (`PUT /api/compute/vms/<vm_id>/firewall/`) and edge exposures (`POST /api/compute/vms/<vm_id>/expose/`) are refused with `409 app-vm-sealed`. No SSH rule is ever opened.

## Deployment status and runtime status

The app's **Overview** shows two separate statuses. They come from different places, and an app needs both to be healthy.

<Screenshot src="/img/console/app-engine/overview.png" alt="The app Overview: Deployment shows Running and Revision #1 applied, App runtime shows the runner reports running, followed by the compose SHA-256, services, ports and public evidence URLs" dark raw />

| | Deployment | App runtime |
|---|---|---|
| **Source** | The control plane, which launches the VM. | The runner inside the VM, read from its evidence endpoint. |
| **Says** | The VM's state (**Launching**, **Running**, **Stopped**, ...) and the revision: **applied** means the VM was launched with that compose's hash in its measurement. | What the runner did with the compose: `running`, `starting`, or a failure code. |
| **Doesn't say** | Whether your containers are up. | Nothing is verified by Hippius: it is the VM's own report, relayed. |

So **applied is not running**. A revision can be applied while the runner reports, for example:

| Runner reports | Meaning |
|---|---|
| `running` | The containers are up. |
| `starting` | The runner is pulling images or starting services. |
| `pull-failed:<image>` | An image couldn't be pulled: wrong digest, registry down, or not enough disk on this size. The runner retries with exponential backoff. |
| `tls-failed` | The compose sets `x-hippius.tls` and the runner couldn't set up RA-TLS (key/attestation setup or port binding). Fatal: nothing started, so the app never runs without the TLS channel its compose promises. |
| `engine-failed` | `dockerd` failed to start in its required configuration (after 3 retries), or `docker compose up` failed. Nothing is left running. |
| `firewall-failed` | The guest's inbound firewall ruleset couldn't be applied, so no container was started. |
| `firewall-failed+engine-failed` | After a failed startup, neither the guest firewall could be closed nor the Docker project confirmed empty. |
| `secret-missing:<NAME>` | A declared secret had no value in the bundle (`secret-undeclared:<NAME>` if an undeclared secret was present). Nothing started. |
| `lineage-refused` | The volumes were written by a compose that this one doesn't list in `upgrade_from`. Nothing started. See [Updates and lineage](#updates-and-lineage). |
| `volume-unsafe:<name>` | A volume's directory on disk isn't a plain directory. Nothing started. |
| `disk-full` | The VM's data disk or runner tmpfs is full (`runner-io` for another local I/O error). |
| `compose-invalid:<rule>` | The runner refused the file. See the [rules reference](/use/compute/app-engine/compose-rules). |

The runtime panel is labelled *As reported by the VM, not verified by Hippius*, and is cached for 15 seconds. For a verified answer, [verify the app](/use/compute/app-engine/verify).

## Updates and lineage

### Update an app

Open the app's **Compose** tab, paste or upload the new file, change secrets if needed, and click <BgStyledText>Update and relaunch</BgStyledText> (`PUT /api/compute/app-engine/apps/<vm_id>/compose/`).

The compose update is the only way to change what a running app runs. App VMs are sealed: there is no SSH, terminal or other route into the VM to edit the compose or the containers.

An update is a **relaunch**: the VM stops, then starts with the new compose. Volumes are kept, and the measurement changes. Expect downtime of about a reboot plus the image pulls. The app must be running and powered on to be updated, and only one update or upgrade runs at a time.

How secret values are updated differs slightly between the API and the console form:

<Unordered>
  <li><strong>On the API (<code>PUT .../compose/</code>):</strong> <code>secrets</code> is merged by key. <strong>Omitting</strong> a key from <code>secrets</code> keeps its stored value; sending <code>"NAME": ""</code> sets an empty string as that secret's value; and any secret name the new compose no longer declares in <code>x-hippius.secrets</code> is dropped. Omit <code>compose</code> (sending only <code>secrets</code>) to rotate secrets without changing the compose or its SHA-256.</li>
  <li><strong>In the console:</strong> each stored secret field shows <em>Stored. Leave empty to keep it</em>. Leaving a stored secret's input blank omits it from the request so the stored value is kept; typing a new value replaces it.</li>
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

`upgrade_from` is measured, so a verifier also sees which earlier composes' data the app accepts. It protects against an accident on your side, such as opening a database volume with an unrelated app. It doesn't protect volumes against Hippius, which can read and change them in this phase.

### Starting fresh

There is no volume reset. To run a compose that doesn't list the current one, **delete the app and create a new one**. Deleting an app destroys its VM and its volumes for good.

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

In the console, open the app's **Overview** and check the **Guest components** panel: when a newer blessed release is offered, click <BgStyledText>Update guest components</BgStyledText> and confirm. Over the API:

<Unordered>
  <li><code>GET /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-components/</code> (<code>vms:viewer</code>, 60/min): returns <code>release</code> (<code>null</code> on a bare base), <code>newest_release</code>, <code>update_available</code>, <code>security_epoch</code>, <code>required_epoch</code>, <code>attested_epoch</code>, <code>newest_security_epoch</code>, <code>upgrade</code> (in-flight job or <code>null</code>) and <code>needs_operator</code>.</li>
  <li><code>POST /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-upgrade/</code> (<code>vms:admin</code>, 10/hour): schedules the relaunch onto the newest blessed release. Send <code>{"{"}"confirm": true, "release": &lt;newest_release&gt;{"}"}</code>, plus optional <code>"expected_current_release"</code> (the <code>release</code> you read, or <code>null</code>; returns <code>409 guest-release-changed</code> if it changed) and optional <code>"not_before"</code> (an ISO 8601 timestamp with timezone, at most 30 days ahead). Without <code>confirm: true</code>, it returns <code>400 guest-upgrade-unconfirmed</code>.</li>
  <li><code>GET /api/compute/app-engine/apps/&lt;vm_id&gt;/guest-upgrade/</code> (<code>vms:viewer</code>, 60/min): returns <code>{"{"}"job": ...{"}"}</code> (<code>null</code> if never upgraded). Poll while <code>job.in_flight</code> is <code>true</code>; <code>state</code> progresses through <code>pending</code>, <code>stopping</code>, <code>launching</code>, <code>verifying</code>, <code>soaking</code>, <code>rolling_back</code> or <code>parking</code> to <code>done</code>, <code>rolled_back</code>, <code>failed</code>, <code>upgrade_blocked</code> or <code>cancelled</code>.</li>
</Unordered>

Volumes and the VM's private-network identity are preserved across a guest component upgrade.

## Backups and automatic failover

Scheduled [VM backups](/use/compute/vm-backups) can be turned on for an app (`PUT` / `DELETE /api/compute/vms/<vm_id>/backup/`, `GET .../backups/`, `GET .../failovers/`). A backup stores an encrypted snapshot of the app's **volumes disk only** — container images are pulled again at boot.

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
| Owner keys (`x-hippius.owner_keys`) | `1` to `16` distinct `ed25519:<64 lowercase hex>` keys (requires `logs: "owner"` and `tls`) |
| Secret names | `[A-Z][A-Z0-9_]{0,63}` |
| One secret value | 64 KiB |
| Compose and secrets together | 256 KiB (and at most `4096` JSON values in the launch bundle) |
| Images | Public registries, pinned by digest, pulled for `linux/amd64` at every boot |
| Not supported in this phase | UDP, private registries, `build`, GPUs, dedicated disks, SSH/terminal/manual firewall/edge routes/manual backup restore (`409 app-vm-sealed`), customer-held keys (`400 app-key-mode-unsupported`) |
