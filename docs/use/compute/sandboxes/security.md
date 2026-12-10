---
id: security
title: Sandbox Security, SEV-SNP Trust Model, and Networking
sidebar_label: Security and networking
slug: /use/compute/sandboxes/security
unlisted: true
displayed_sidebar: docsSidebar
description: Honest security guarantees and trust boundaries of Hippius Confidential Sandboxes v1 — AMD SEV-SNP hardware attestation, what the physical host cannot see, what traverses the Hippius control plane in v1, guest privilege hardening, zero inbound surface, and filtered outbound egress.
---

import Unordered from '@site/src/components/Unordered';

Confidential Sandboxes run on untrusted physical servers operated across the Hippius network while protecting guest memory and writable ephemeral LUKS2 disk confidentiality from the physical host through AMD EPYC SEV-SNP hardware isolation (the public read-only base template `rootfs.img` is integrity-protected by `dm-verity`, not secret). At the same time, **v1 routes `exec` and `files` traffic through the Hippius API control plane over an authenticated WebSocket to the in-guest daemon**. This page states plainly what is guaranteed against the physical host by hardware cryptography, and why the Hippius control plane remains in your trust boundary in v1.

## SEV-SNP Trust Model: Guarantees and Boundaries

| Threat / Question | Protected Against Physical Host / Hypervisor? | Protected Against Hippius Control Plane in v1? |
|---|---|---|
| **Guest RAM &amp; active runtime state** | **Yes.** Encrypted in hardware by the AMD EPYC memory controller (`VMPL 0`, `policy.debug = 0`, `policy.migrate_ma = 0`). | **No (v1 boundary).** Hippius does not hold the CPU's memory encryption key, but `hippius-backend` and Redis hold the live authenticated RPC channel to the in-guest daemon and can dispatch `exec` commands (`uid 1000`) while the sandbox is `ready`. |
| **Writable ephemeral disk (`/workspace`, `/home/sandbox`, `/tmp`)** | **Yes.** Writable ephemeral volume formatted with a LUKS2 key generated inside SEV-SNP encrypted guest RAM and destroyed on teardown; never written to host storage or escrow. | **No (v1 boundary).** All `/files/` transfers transit the Hippius API and Redis in plaintext over TLS, and the control plane can read or write `/workspace`, `/home/sandbox`, and `/tmp` over the active guest RPC channel. |
| **Base root filesystem (`rootfs.img`) integrity** | **Yes** *(integrity; public base image is not secret)*. Public read-only squashfs `rootfs.img` verified block-by-block via `dm-verity` (`dm-verity.root` bound into the signed SEV-SNP launch measurement). | **Public image, hardware-measured** *(integrity, not secrecy)*. `rootfs.img` is not secret; any tampering alters the 48-byte AMD-signed `MEASUREMENT` digest returned in `snp_report_b64`, which you can verify offline against AMD's root keys. |
| **`exec` commands, `stdin`, `stdout`, `stderr`, creation `env`** | **Yes.** Multiplexed over an outbound TLS 1.3 WebSocket from inside the encrypted CVM; the host sees only encrypted TLS packets and never receives cleartext `userdata`. | **No (v1 boundary).** `exec` commands, `stdin`, `stdout`, `stderr`, creation-time `env`, and `/files/` payloads traverse the Hippius API backend and Redis RPC relay in transit. |
| **Cross-tenant host colocation / shared-kernel escape** | **Yes.** `1` dedicated CVM per sandbox; zero shared guest kernels or multi-tenant container colocation on the physical host. | **Dedicated VM per sandbox**, subject to trusting the Hippius control plane for account authentication and RPC session routing in v1. |

### What Hardware and Cryptography Guarantee

Before a sandbox can transition to `ready` — and before a single second of billing can start — the control plane performs full cryptographic verification of the guest's 1184-byte (`0x4A0`) hardware `SNP_GET_REPORT`:

<Unordered>
  <li><strong>AMD root-of-trust chain (<code>ARK -&gt; ASK -&gt; VCEK</code>):</strong> verifies the ECDSA P-384 / SHA-384 report signature against the processor's per-chip Versioned Chip Endorsement Key (VCEK, enforcing <code>signing_key == 0</code> and <code>mask_chip_key == 0</code>, never VLEK) chained via RSA-PSS SHA-384 up to AMD's pinned Milan, Genoa, or Turin root certificates.</li>
  <li><strong>Strict guest policy &amp; TCB floors:</strong> enforces <code>VMPL == 0</code>, <code>policy.debug == 0</code> (hypervisor memory decryption disabled), <code>policy.migrate_ma == 0</code> (no migration agent), minimum guest policy ABI, TCB rollback monotonicity (<code>reported_tcb &lt;= current_tcb</code>, <code>launch_tcb &lt;= current_tcb</code>, <code>committed_tcb &lt;= vcek_tcb</code>), and fail-closed Security Patch Level (SPL) floors on bootloader, TEE, SNP firmware, microcode, and Turin FMC.</li>
  <li><strong>Physical host &amp; per-launch measurement binding:</strong> verifies that the report's non-zero <code>CHIP_ID</code> matches the exact physical host placed by the validator, checks <code>HOST_DATA</code>, and requires the 48-byte launch digest (<code>snp_measurement</code>) to match both the allowlisted template measurement and the validator's recorded per-VM launch digest covering OVMF firmware, kernel, initrd, and the measured kernel command-line bindings (<code>dm-verity.root</code>, <code>hippius.vm_id</code>, and a per-launch 256-bit <code>hippius.sandbox_nonce</code>).</li>
  <li><strong>Cryptographic channel &amp; key pinning:</strong> recomputes the 64-byte <code>REPORT_DATA</code> digest (<code>SHA-512("HIPPIUS_SANDBOX_AGENT_V1" || len(vm_id) || vm_id || agent_ed25519_pk || ratls_spki_sha256 || secrets_kem_pk || server_nonce)</code>), verifies the in-RAM Ed25519 signature over <code>REPORT_DATA</code>, and pins <code>agent_ed25519_pk</code> for the lifetime of the sandbox. Reconnects must prove possession of that exact in-RAM Ed25519 private key; a rebooted or substituted guest cannot resume the session.</li>
  <li><strong>Independent offline auditability:</strong> <code>GET /api/compute/sandboxes/&lt;id&gt;/</code> (<code>hipc sandbox get &lt;id&gt;</code>) returns the raw base64 1184-byte <code>snp_report_b64</code>, <code>vcek_cert_b64</code>, <code>measurement</code>, <code>ratls_cert_b64</code>, <code>ratls_spki_sha256</code>, <code>secrets_kem_pk_b64</code>, and <code>agent_ed25519_pk</code> so your own tooling can audit the hardware proof independently.</li>
</Unordered>

### Guest Privilege Isolation

Inside the CVM, user workloads run in a locked-down unprivileged execution context rather than as `root`:

<Unordered>
  <li><strong>Unprivileged user (<code>uid 1000</code>):</strong> every <code>exec</code> command and <code>files</code> operation runs as unprivileged <code>uid 1000</code> with <code>NoNewPrivileges</code> set, rejecting non-regular files and character or block devices on file reads and writes.</li>
  <li><strong>Strict guest path confinement (<code>/workspace</code>, <code>/home/sandbox</code>, <code>/tmp</code>):</strong> all guest filesystem and working-directory paths (<code>GET/PUT .../files/</code>, <code>GET .../files/list/</code>, <code>exec</code> <code>cwd</code>, and <code>hipc sandbox cp</code> / <code>ls</code> / <code>exec --cwd</code>) are strictly confined to <code>/workspace</code>, <code>/home/sandbox</code>, and <code>/tmp</code>.</li>
  <li><strong>No privilege escalation paths:</strong> there is no <code>sudo</code>, no passwordless root escalation, and no SUID/SGID binaries in the measured squashfs root filesystem.</li>
  <li><strong>No workload access to <code>/dev/sev-guest</code>:</strong> the SEV-SNP guest device is restricted so untrusted code running under <code>uid 1000</code> cannot forge attestation reports carrying the sandbox daemon's domain separator or derive hardware keys belonging to the system daemon.</li>
  <li><strong>Crypto-erasure on teardown:</strong> the writable LUKS2 volume key resides exclusively in SEV-SNP encrypted RAM. When <code>DELETE</code> / <code>hipc sandbox kill</code> runs or <code>expires_at</code> passes, the VM powers off and the RAM key vanishes irrecoverably.</li>
</Unordered>

### What Is NOT Zero-Knowledge Against Hippius Backend in v1

Be clear-eyed about the v1 data path when deciding what to run inside a sandbox:

1. **Control-plane RPC transit:** the guest has no public IP address and accepts zero inbound connections. Instead, the in-guest daemon opens an outbound TLS 1.3 WebSocket to `wss://api.hippius.com/ws/sandbox/agent/`. When you call `POST .../exec/` or `GET/PUT .../files/`, your payload travels over HTTPS to the Hippius API backend, passes through the Redis RPC relay, and flows down the outbound WebSocket into the CVM.
2. **What Hippius Backend can observe or reach in v1:** because the Hippius API terminates your HTTPS request and holds the authenticated RPC channel to the guest daemon, **the Hippius API control plane and Redis see `exec` command arguments, `stdin`, `stdout`, `stderr`, initial creation `env` variables, and `/files/` uploads/downloads in transit**, and the control plane is trusted not to issue unauthorized RPC commands to active sandboxes. Audit logs record metadata only (`user_id`, `sandbox_id`, `argc`, `exit_code`, byte counts, durations — never command contents or environment values), and initial `env` variables passed at creation are **wiped from PostgreSQL immediately upon first `ready`** and never resent on reconnect.

#### Secrets and Phase 2 RA-TLS Delivery {#secrets-and-phase-2-ra-tls-delivery}

Never pass long-lived production credentials in `--env` or via `POST /api/compute/sandboxes/<id>/secrets/` (which rejects non-empty bodies with `400 plaintext_secrets_refused`). Every attested sandbox already generates an in-RAM RA-TLS certificate (`ratls_spki_sha256`) and X25519 HPKE key (`secrets_kem_pk_b64`) bound inside its hardware `SNP_GET_REPORT`, returned by [`POST /api/compute/sandboxes/<id>/secrets/`](/use/compute/sandboxes/cli-and-api#secrets-handshake-metadata-post-secrets). Direct end-to-end client-to-CVM RA-TLS secret and command tunneling — where Hippius Backend never sees plaintext — is scheduled for Phase 2. If your workload requires end-to-end zero-knowledge secret provisioning over RA-TLS today, deploy it on [Confidential App Engine with `secrets_source: "owner"`](/use/compute/app-engine/deploy#zero-knowledge-owner-secrets).

---

## Network Topology and Filtered Outbound Egress

Sandboxes are network-isolated by default so untrusted code cannot expose network services, pivot into your private infrastructure, or abuse external networks.

### Zero Inbound Surface

<Unordered>
  <li><strong>No public IPv4 or IPv6 address:</strong> sandboxes cannot be assigned a public IP and cannot publish ports or edge routes.</li>
  <li><strong>No SSH or console login:</strong> no SSH daemon runs inside the guest, SSH keys are not accepted, and VM terminal tickets are unavailable.</li>
  <li><strong>No NetBird mesh membership:</strong> a sandbox is never joined to your account's <a href="/use/compute/networking">private NetBird network</a>, so code inside a sandbox cannot reach your production Virtual Machines, Managed Databases, or Kubernetes clusters over private IPs.</li>
  <li><strong>Strict L2/L3 host isolation:</strong> each sandbox tap interface runs in isolated bridge port mode with L3 hairpin drops enforced on the host, preventing any east-west packet exchange between sandboxes or other VMs on the same physical server.</li>
</Unordered>

### Filtered Outbound Internet Egress

Outbound Internet access (DNS and HTTPS/TCP) is enabled so sandboxes can install packages (`uv`, `pip`, `npm`, `apt`) and call external HTTPS APIs, subject to strict host-enforced `nftables` filtering and traffic shaping:

| Control | Host Enforcement |
|---|---|
| **Bandwidth shaping** | Outbound egress is capped per sandbox size: **`50 Mbit/s`** (`small`), **`100 Mbit/s`** (`medium`), and **`250 Mbit/s`** (`large`). |
| **SMTP blocked** | Outbound TCP ports **`25`**, **`465`**, **`587`**, and **`2525`** are dropped at the host firewall. |
| **Private, link-local, metadata &amp; multicast ranges dropped** | All outbound packets to RFC 1918, CGNAT, loopback, link-local, cloud metadata, and multicast spaces — including **`10.0.0.0/8`**, **`100.64.0.0/10`**, **`169.254.0.0/16`**, **`172.16.0.0/12`**, **`192.168.0.0/16`**, and **IPv6** — are dropped on the host. |
| **Hippius internal infrastructure blocked** | Outbound traffic toward Hippius internal infrastructure public IP addresses is dropped at the host firewall (except the dedicated sandbox WebSocket endpoint). |
| **Outbound SYN rate limiting** | Host-enforced `nftables` rate limits cap outbound TCP SYN connection bursts from each sandbox interface to throttle port scanning. |
