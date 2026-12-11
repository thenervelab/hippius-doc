---
id: security
title: Sandbox Security, SEV-SNP Trust Model, and Networking
sidebar_label: Security and networking
slug: /use/compute/sandboxes/security
unlisted: true
displayed_sidebar: docsSidebar
description: Honest security guarantees and trust boundaries of Hippius Confidential Sandboxes v1 — AMD SEV-SNP hardware attestation, host isolation design, what traverses the Hippius control plane in v1, guest privilege isolation, zero inbound surface, and egress-only outbound networking.
---

import Unordered from '@site/src/components/Unordered';

Confidential Sandboxes run on untrusted physical servers operated across the Hippius network and are designed so the physical host cannot read guest memory or the writable ephemeral LUKS2 disk, enforced by AMD EPYC SEV-SNP hardware isolation and verified by attestation before `ready` (the public read-only base template `rootfs.img` is integrity-protected by `dm-verity`, not secret). At the same time, **v1 routes `exec` and `files` traffic through the Hippius control plane over an authenticated WebSocket to the in-guest daemon**. This page states plainly what is enforced against the physical host by hardware cryptography, and why the Hippius control plane remains in your trust boundary in v1.

## SEV-SNP Trust Model: Guarantees and Boundaries

| Threat / Question | Protected Against Physical Host / Hypervisor? | Protected Against Hippius Control Plane in v1? |
|---|---|---|
| **Guest RAM &amp; active runtime state** | **Yes (by design).** Designed so the physical host and hypervisor cannot read guest RAM, enforced by AMD EPYC SEV-SNP hardware memory encryption (`VMPL 0`, `policy.debug = 0`, `policy.migrate_ma = 0`) and verified by attestation before `ready`. | **No (v1 boundary).** Hippius does not hold the CPU's memory encryption key, but the Hippius control plane holds the live authenticated RPC channel to the in-guest daemon and can dispatch `exec` commands (`uid=1000`) while the sandbox is `ready`. |
| **Writable ephemeral disk (`/workspace`, `/home/sandbox`, `/tmp`)** | **Yes (by design).** Designed so the host cannot read the writable ephemeral volume, formatted with a LUKS2 key generated inside SEV-SNP encrypted guest RAM and destroyed on teardown, enforced by AMD SEV-SNP and verified by attestation before `ready`. | **No (v1 boundary).** All `/files/` transfers transit the Hippius control plane in plaintext over TLS, and the control plane can read or write `/workspace`, `/home/sandbox`, and `/tmp` over the active guest RPC channel. |
| **Base root filesystem (`rootfs.img`) integrity** | **Yes** *(integrity; public base image is not secret)*. Public read-only squashfs `rootfs.img` verified block-by-block via `dm-verity` (root digest bound into the signed SEV-SNP launch measurement). | **Public image, hardware-measured** *(integrity, not secrecy)*. `rootfs.img` is not secret; any tampering alters the 48-byte AMD-signed `MEASUREMENT` digest returned in `snp_report_b64`, which you can verify offline against AMD's root keys. |
| **`exec` commands, `stdin`, `stdout`, `stderr`, creation `env`** | **Yes (by design).** Customer commands, `env`, and files are never placed in host-visible launch data and travel over an outbound TLS 1.3 WebSocket from inside the encrypted CVM. Launch metadata (control-plane URL, one-time bootstrap token, attestation nonce) is not secret on its own and is cryptographically bound by attestation. | **No (v1 boundary).** `exec` commands, `stdin`, `stdout`, `stderr`, creation-time `env`, and `/files/` payloads traverse the Hippius control plane in transit. |
| **Shared-kernel tenant isolation** | **Yes.** One dedicated confidential VM per sandbox, with no shared guest kernel. | **Dedicated VM per sandbox**, subject to trusting the Hippius control plane for account authentication and RPC session routing in v1. |

### What Hardware and Cryptography Guarantee

Before a sandbox can transition to `ready` — and before a single second of billing can start — the control plane performs full cryptographic verification of the guest's 1184-byte (`0x4A0`) hardware `SNP_GET_REPORT`:

<Unordered>
  <li><strong>AMD root-of-trust chain (<code>ARK -&gt; ASK -&gt; VCEK</code>):</strong> verifies the ECDSA P-384 / SHA-384 report signature against the processor's per-chip Versioned Chip Endorsement Key (VCEK, enforcing <code>signing_key == 0</code> and <code>mask_chip_key == 0</code>, never VLEK) chained via RSA-PSS SHA-384 up to AMD's pinned Milan, Genoa, or Turin root certificates.</li>
  <li><strong>Strict guest policy &amp; TCB floors:</strong> enforces <code>VMPL == 0</code>, <code>policy.debug == 0</code> (hypervisor memory decryption disabled), <code>policy.migrate_ma == 0</code> (no migration agent), minimum guest policy ABI, TCB rollback monotonicity (<code>reported_tcb &lt;= current_tcb</code>, <code>launch_tcb &lt;= current_tcb</code>, <code>committed_tcb &lt;= vcek_tcb</code>), and fail-closed Security Patch Level (SPL) floors on bootloader, TEE, SNP firmware, microcode, and Turin FMC.</li>
  <li><strong>Physical host &amp; per-launch measurement binding:</strong> verifies that the report's non-zero <code>CHIP_ID</code> matches the exact physical host placed by the validator, checks <code>HOST_DATA</code>, and requires the 48-byte launch digest (<code>snp_measurement</code>) to match both the allowlisted template measurement and the validator's recorded per-VM launch digest covering OVMF firmware, kernel, initrd, and the measured kernel command-line bindings (root filesystem digest, VM identifier, and a per-launch 256-bit attestation nonce).</li>
  <li><strong>Cryptographic channel &amp; key pinning:</strong> recomputes the 64-byte <code>REPORT_DATA</code> digest (<code>SHA-512("HIPPIUS_SANDBOX_AGENT_V1" || len(vm_id) || vm_id || agent_ed25519_pk || ratls_spki_sha256 || secrets_kem_pk || server_nonce)</code>), verifies the in-RAM Ed25519 signature over <code>REPORT_DATA</code>, and pins <code>agent_ed25519_pk</code> for the lifetime of the sandbox. Reconnects must prove possession of that exact in-RAM Ed25519 private key; a rebooted or substituted guest cannot resume the session.</li>
  <li><strong>Independent offline auditability:</strong> <code>GET /api/compute/sandboxes/&lt;id&gt;/</code> (<code>hipc sandbox get &lt;id&gt;</code>) returns the raw base64 1184-byte <code>snp_report_b64</code>, <code>vcek_cert_b64</code>, <code>measurement</code>, <code>ratls_cert_b64</code>, <code>ratls_spki_sha256</code>, <code>secrets_kem_pk_b64</code>, and <code>agent_ed25519_pk</code> so your own tooling can audit the hardware proof independently.</li>
</Unordered>

### Guest Privilege Isolation

Inside the CVM, user workloads run in a locked-down unprivileged execution context rather than as `root`:

<Unordered>
  <li><strong>Unprivileged user (<code>uid=1000</code>) with cgroup v2 isolation:</strong> every <code>exec</code> command and <code>files</code> operation runs as unprivileged <code>uid=1000</code> with <code>NoNewPrivileges</code> and cgroup v2 isolation enabled, rejecting non-regular files and character or block devices on file reads and writes.</li>
  <li><strong>Strict guest path confinement (<code>/workspace</code>, <code>/home/sandbox</code>, <code>/tmp</code>):</strong> all guest filesystem and working-directory paths (<code>GET/PUT .../files/</code>, <code>GET .../files/list/</code>, <code>exec</code> <code>cwd</code>, and <code>hipc sandbox cp</code> / <code>ls</code> / <code>exec --cwd</code>) are strictly confined to <code>/workspace</code>, <code>/home/sandbox</code>, and <code>/tmp</code>.</li>
  <li><strong>Crypto-erasure on teardown:</strong> the writable LUKS2 volume key resides exclusively in SEV-SNP encrypted RAM. When <code>DELETE</code> / <code>hipc sandbox kill</code> runs or <code>expires_at</code> passes, the VM powers off and the RAM key vanishes irrecoverably.</li>
</Unordered>

### What Is NOT Zero-Knowledge Against the Hippius Control Plane in v1

Be clear-eyed about the v1 data path when deciding what to run inside a sandbox:

1. **Control-plane RPC transit:** the guest has no public IP address and accepts zero inbound connections. Instead, the in-guest daemon opens an outbound TLS 1.3 WebSocket to the Hippius control plane. When you call `POST .../exec/` or `GET/PUT .../files/`, your payload travels over HTTPS to the Hippius control plane and flows down the outbound WebSocket into the CVM.
2. **What the Hippius control plane can observe or reach in v1:** because the Hippius control plane terminates your HTTPS request and holds the authenticated RPC channel to the guest daemon, **the Hippius control plane sees `exec` command arguments, `stdin`, `stdout`, `stderr`, initial creation `env` variables, and `/files/` uploads/downloads in transit**, and the control plane is trusted not to issue unauthorized RPC commands to active sandboxes. Audit logs record metadata only (`user_id`, `sandbox_id`, `argc`, `exit_code`, byte counts, durations — never command contents or environment values), and initial `env` variables passed at creation are **wiped from control-plane storage immediately upon first `ready`** and never resent on reconnect.

#### Secrets and Phase 2 RA-TLS Delivery {#secrets-and-phase-2-ra-tls-delivery}

Never pass long-lived production credentials in `--env` or via `POST /api/compute/sandboxes/<id>/secrets/` (which rejects non-empty bodies with `400 plaintext_secrets_refused`). Every attested sandbox already generates an in-RAM RA-TLS certificate (`ratls_spki_sha256`) and X25519 HPKE key (`secrets_kem_pk_b64`) bound inside its hardware `SNP_GET_REPORT`, returned by [`POST /api/compute/sandboxes/<id>/secrets/`](/use/compute/sandboxes/cli-and-api#secrets-handshake-metadata-post-secrets). Direct end-to-end client-to-CVM RA-TLS secret and command tunneling — where the Hippius control plane never sees plaintext — is scheduled for Phase 2. If your workload requires end-to-end zero-knowledge secret provisioning over RA-TLS today, deploy it on [Confidential App Engine with `secrets_source: "owner"`](/use/compute/app-engine/deploy#zero-knowledge-owner-secrets).

---

## Network Topology and Egress-Only Policy

Sandboxes are network-isolated by default so untrusted code cannot expose inbound network services or join your private compute mesh.

### Zero Inbound Surface

<Unordered>
  <li><strong>No public IPv4 or IPv6 address:</strong> sandboxes cannot be assigned a public IP and cannot publish ports or edge routes.</li>
  <li><strong>No SSH or console login:</strong> SSH keys are not accepted and VM terminal tickets are unavailable.</li>
  <li><strong>No NetBird mesh membership:</strong> a sandbox is never joined to your account's <a href="/use/compute/networking">private NetBird network</a>, so code inside a sandbox has no private-mesh route to your Virtual Machines, Managed Databases, or Kubernetes clusters.</li>
  <li><strong>Dedicated isolated sandbox bridge:</strong> sandbox interfaces attach to a dedicated isolated sandbox bridge with an egress-only network policy.</li>
</Unordered>

### Outbound Internet Egress

Sandboxes operate under an egress-only outbound policy so workloads can fetch packages and call external HTTPS APIs, while host-side outbound firewalling and traffic shaping on the dedicated sandbox bridge restrict access to private/internal networks and mitigate outbound abuse.
