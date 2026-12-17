---
id: security
title: Sandbox Security, SEV-SNP Trust Model, Receipts, and Networking
sidebar_label: Security and networking
slug: /use/compute/sandboxes/security
displayed_sidebar: docsSidebar
description: Honest security guarantees and trust boundaries of Hippius Confidential Sandboxes — AMD SEV-SNP hardware attestation, offline-verifiable execution receipts, end-to-end TLS 1.3 mTLS over the zero-install encrypted L4 byte tunnel or optional --direct isolated private network, two-layer one-way firewalling, and what Hippius can and cannot see.
---

import Unordered from '@site/src/components/Unordered';

Confidential Sandboxes run on untrusted physical servers operated across the Hippius network and are designed so neither the physical host, nor the Hippius control plane, nor the zero-install L4 tunnel relay can read your workload memory, ephemeral disk, commands, environment variables, secrets, or files.

Hardware isolation is enforced by **AMD EPYC SEV-SNP** and verified by attestation before `ready` (the public read-only base template `rootfs.img` is integrity-protected by `dm-verity`, not secret). All workload data — foreground `exec`, detached background `jobs`, `512 MiB` chunked `cp`, `ls`, `rm`, local port `forward`, and `--env` (`POST /v1/secrets`) — is encrypted end-to-end between your client (CLI `0.29+` or the official Python / TypeScript SDKs) and the attested VM (`:8443`) using **TLS 1.3 mTLS (Ed25519)** pinned to the SEV-SNP report, whether carried over the default **zero-install encrypted L4 byte tunnel** (`wss://api.hippius.com/ws/compute/sandboxes/<id>/tunnel/?ticket=<ticket>`) or the optional **`--direct` isolated private network** (WireGuard overlay, `https://<wt0_ip>:8443`).

## SEV-SNP & End-to-End Trust Model

| Threat / Question | Protected Against Physical Host / Hypervisor? | Protected Against Hippius Control Plane & L4 Tunnel Relay? |
|---|---|---|
| **Guest RAM &amp; active runtime state** | **Yes (by design).** Designed so the physical host and hypervisor cannot read guest RAM, enforced by AMD EPYC SEV-SNP hardware memory encryption (`VMPL 0`, `policy.debug = 0`, `policy.migrate_ma = 0`) and verified by attestation before `ready`. | **Yes (by design).** Hippius does not hold the CPU's memory encryption key and does not hold your Ed25519 owner private key (`~/.config/hippius/sandbox_owner.key`), so neither `api.hippius.com` nor the L4 relay pods (`sandbox-tunnel`, `sandbox-bridge`) can authenticate to `:8443` or dispatch commands into the guest. |
| **Writable ephemeral disk (`/workspace`, `/home/sandbox`, `/tmp`)** | **Yes (by design).** Designed so the host cannot read the writable ephemeral volume, formatted with a LUKS2 key generated inside SEV-SNP encrypted guest RAM and destroyed on teardown, enforced by AMD SEV-SNP and verified by attestation before `ready`. | **Yes (by design).** All file transfers (up to `512 MiB` in `12 MiB` streaming chunks) travel inside end-to-end TLS 1.3 mTLS (`:8443`) between your client and the attested guest; `api.hippius.com` has no file endpoints, and the L4 byte tunnel relays opaque TLS ciphertext without terminating TLS. |
| **Base root filesystem (`rootfs.img`) integrity** | **Yes** *(integrity; public base image is not secret)*. Public read-only squashfs `rootfs.img` verified block-by-block via `dm-verity` (root digest bound into the signed SEV-SNP launch measurement). | **Public image, hardware-measured** *(integrity, not secrecy)*. Hippius builds the base `dm-verity` images; any modification changes the `dm-verity` root hash and the 48-byte AMD-signed `MEASUREMENT` digest returned in `snp_report_b64`, which you verify locally against AMD's root keys. |
| **`exec` commands, background `jobs`, `forward` streams, `env`, secrets, and files** | **Yes (by design).** Customer commands, `env`, secrets, port-forwarded HTTP streams, and files are never placed in host-visible launch data and travel end-to-end encrypted inside TLS 1.3 mTLS (`:8443`) into the encrypted CVM. Launch metadata visible to the host (control-plane URL, a per-sandbox bootstrap token valid until teardown, an attestation nonce, and `owner_ed25519_pk`) does not by itself grant access: the control plane accepts the agent only after its SEV-SNP report verifies against that nonce and the expected measurement, and the guest agent accepts data-plane connections only from `owner_ed25519_pk`. | **Yes (by design).** There are no `exec`, `files`, `forward`, or `env` endpoints on `api.hippius.com`. In default zero-install mode, Cloudflare, `sandbox-tunnel`, and `sandbox-bridge` forward raw L4 TCP ciphertext bytes to guest `:8443` without terminating the inner TLS 1.3 mTLS session or holding any keys; in `--direct` mode, TLS 1.3 mTLS runs directly over WireGuard (`https://<wt0_ip>:8443`). In both modes, `hippius` verifies the AMD SEV-SNP report and `ratls_spki_sha256` locally before sending any command, secret, or file. |
| **Third-party execution provenance (`verify-receipt`)** | **Yes (hardware + Ed25519 signed).** `hippius sandbox exec --receipt-out` bundles the raw VCEK-signed 1184-byte SEV-SNP report, RA-TLS binding, `measured_cmdline`, and command/I/O SHA-256 digests signed under `HIPPIUS_SANDBOX_EXEC_RECEIPT_V1` by `owner_ed25519_pk`. | **Verifiable offline (`auth: none`).** Any auditor can run `hippius sandbox verify-receipt --receipt-file <PATH> --expected-owner-pk <HEX>` completely offline without trusting `api.hippius.com`. |
| **Shared-kernel tenant isolation** | **Yes.** One dedicated confidential VM per sandbox, with no shared guest kernel. | **Dedicated VM per sandbox**, with per-sandbox Ed25519 owner key pinning in the measured launch parameters. |

## What Hardware and Cryptography Enforce

Before a sandbox transitions to `ready` — and before `hippius` sends any command, secret, port-forward request, or file chunk — both the control plane (for lifecycle readiness) and your local `hippius` client (before completing the inner TLS 1.3 mTLS handshake over the L4 byte tunnel or `--direct` WireGuard) verify the guest's 1184-byte (`0x4A0`) hardware `SNP_GET_REPORT`:

<Unordered>
  <li><strong>AMD root-of-trust chain (<code>ARK -&gt; ASK -&gt; VCEK</code>):</strong> verifies the ECDSA P-384 / SHA-384 report signature against the processor's per-chip Versioned Chip Endorsement Key (VCEK, enforcing <code>signing_key == 0</code> and <code>mask_chip_key == 0</code>, never VLEK) chained via RSA-PSS SHA-384 up to AMD's pinned Milan, Genoa, or Turin root certificates.</li>
  <li><strong>Strict guest policy &amp; TCB floors:</strong> enforces <code>VMPL == 0</code>, <code>policy.debug == 0</code> (hypervisor memory decryption disabled), <code>policy.migrate_ma == 0</code> (no migration agent), minimum guest policy ABI, TCB rollback monotonicity (<code>reported_tcb &lt;= current_tcb</code>, <code>launch_tcb &lt;= current_tcb</code>, <code>committed_tcb &lt;= vcek_tcb</code>), and fail-closed Security Patch Level (SPL) floors on bootloader, TEE, SNP firmware, microcode, and Turin FMC.</li>
  <li><strong>Physical host &amp; per-launch measurement binding:</strong> verifies that the report's non-zero <code>CHIP_ID</code> matches the placed physical host and requires the 48-byte launch digest (<code>snp_measurement</code>) to match the allowlisted template measurement covering OVMF firmware, kernel, initrd, and the measured kernel command-line bindings (<code>measured_cmdline</code>, including the <code>dm-verity</code> root digest, VM identifier, and your <code>hippius.sandbox_owner_pk</code>).</li>
  <li><strong>End-to-end mutual TLS key pinning (<code>:8443</code>):</strong> the guest generates an ephemeral in-RAM RA-TLS certificate whose <code>ratls_spki_sha256</code> is bound (together with <code>vm_id</code>, <code>agent_ed25519_pk</code>, <code>secrets_kem_pk_b64</code>, and the 64-hex challenge <code>attest_nonce</code>) into the 64-byte SEV-SNP <code>REPORT_DATA</code> digest. Multi-chunk <code>512 MiB</code> uploads and downloads verify this hardware chain once at the start of <code>cp</code> and pin the exact verified <code>ratls_spki_sha256</code> across every <code>12 MiB</code> chunk.</li>
  <li><strong>Crypto-erasure on teardown:</strong> the writable LUKS2 volume key resides exclusively in SEV-SNP encrypted RAM. When <code>DELETE</code> / <code>hippius sandbox delete</code> runs or <code>expires_at</code> passes, the VM powers off and the RAM key vanishes irrecoverably.</li>
</Unordered>

## Hardware-Attested Execution Receipts (`hippius.sandbox-exec-receipt.v1`) {#hardware-attested-execution-receipts}

When you run `hippius sandbox exec <sandbox_id> --receipt-out <PATH> -- <CMD>...`, `hippius` writes a mode-`0600` (exclusive `create_new`, never following symlinks or overwriting existing files) JSON receipt bundling:

1. **Raw AMD SEV-SNP hardware evidence:** `product` (`Milan`, `Genoa`, `Turin`), 96-hex launch `measurement`, `snp_report_b64` (1184-byte `AttestationReport`), `vcek_cert_b64`, `ratls_spki_sha256`, `ratls_cert_b64`, `agent_ed25519_pk`, `secrets_kem_pk_b64`, `attest_nonce`, `vm_id`, and `measured_cmdline` (containing `hippius.sandbox_owner_pk=<owner_public_key_hex>`).
2. **Execution I/O digests:** `argv`, optional `cwd`, `stdin_sha256`, `stdout_sha256`, `stderr_sha256`, `exit_code`, `timed_out`, `duration_ms`, and `executed_at` (UTC RFC 3339).
3. **Ed25519 owner signature (`HIPPIUS_SANDBOX_EXEC_RECEIPT_V1`):** `signature_hex` signed by the exact `owner_public_key_hex` bound into the VM's hardware-measured kernel command line at launch.

Anyone can verify a receipt **completely offline (`auth: none`, zero network calls)** with `hippius sandbox verify-receipt --receipt-file <PATH> --expected-owner-pk <HEX>` (the owner's key, from that owner):
- Verifies the AMD `ARK -> ASK -> VCEK` certificate chain against `hippius`'s compiled-in AMD silicon root certificates,
- Verifies the ECDSA P-384 signature on `snp_report_b64`, `VMPL == 0`, `policy.debug == 0`, `policy.migrate_ma == 0`, and strict TCB SPL floors,
- Recomputes the 64-byte `REPORT_DATA` binding to `vm_id`, `agent_ed25519_pk`, `ratls_spki_sha256`, `secrets_kem_pk_b64`, and `attest_nonce`, and confirms `hippius.sandbox_owner_pk` in `measured_cmdline`,
- Verifies the Ed25519 `HIPPIUS_SANDBOX_EXEC_RECEIPT_V1` signature over the canonical receipt fields.

:::note Honest scope of an execution receipt
The AMD SEV-SNP hardware report cryptographically proves the **guest hardware environment, template `dm-verity` measurement, RA-TLS session key, and owner Ed25519 public key binding**. The `argv` and `stdin`/`stdout`/`stderr` SHA-256 digests are attested by the **sandbox owner's Ed25519 key** (`owner_public_key_hex`) that executed the command over that pinned RA-TLS mTLS channel — meaning a third party verifying the receipt trusts the AMD hardware root of trust for enclave isolation plus `owner_public_key_hex` for the transcript recorded over the owner-pinned mTLS session.
:::

## CLI Installer Supply-Chain Verification (`install.sh` & Homebrew)

- **Default Sigstore verification + container-friendly `SHA256SUMS` fallback:** when `cosign` (`3+`) is present on `PATH`, `scripts/install.sh` verifies both the Sigstore keyless bundle on `SHA256SUMS` and the binary SHA-256 digest. In minimal agent or CI containers where `cosign` is not installed, `install.sh` prints an explicit warning to `stderr` and verifies the binary against `SHA256SUMS` fetched over TLS 1.2+ HTTPS. Set `HIPPIUS_INSTALL_REQUIRE_COSIGN=1` to fail closed whenever `cosign` is missing.
- **Package sources:** the Hippius CLI is distributed on PyPI as **`hippius`** (`pip install --upgrade hippius`, `uv tool install hippius`, `pipx install hippius`), via the official GitHub Releases installer (`install.sh`), and via Homebrew (`brew trust thenervelab/tap` then `brew install thenervelab/tap/hippius`), while the official Sandbox SDKs are installed directly from `thenervelab/hippius-cli` on GitHub (`pip install "git+https://github.com/thenervelab/hippius-cli.git#subdirectory=sdk/python"` and `git clone --depth 1 https://github.com/thenervelab/hippius-cli.git && npm install ./hippius-cli/sdk/typescript`).

## What Remains in Your Trust Boundary (Honest Disclosure)

Even with end-to-end TLS 1.3 mTLS and SEV-SNP hardware attestation, be clear about what Hippius still operates or observes in each data-plane mode:

<Unordered>
  <li><strong>Lifecycle &amp; billing metadata:</strong> the Hippius control plane sees <em>who</em> launched a sandbox, <em>when</em> it ran, its template/size/region, <code>is_promo_trial</code> status, lifecycle timestamps, tunnel-ticket issuance events, and billing duration — never your commands, outputs, environment variables, secrets, port-forwarded HTTP payloads, or files.</li>
  <li><strong>Zero-install L4 byte tunnel relay (default mode — <code>sandbox-tunnel</code> + <code>sandbox-bridge</code>):</strong> when connecting via <code>wss://api.hippius.com/ws/compute/sandboxes/&lt;id&gt;/tunnel/?ticket=&lt;ticket&gt;</code>, Cloudflare terminates only the outer WebSocket TLS wrapper, and isolated <code>sandbox-tunnel</code> and <code>sandbox-bridge</code> pods (deployed with zero application/database secrets, zero service-account tokens, and zero inner TLS keys) forward raw L4 TCP byte frames to the target guest's <code>:8443</code> port. Because <code>hippius</code> runs an <strong>end-to-end TLS 1.3 mTLS (Ed25519)</strong> handshake directly with the guest <code>sandbox-agent</code> inside that byte stream — pinned to the hardware-attested <code>ratls_spki_sha256</code> and your measured <code>owner_ed25519_pk</code> — neither Cloudflare, <code>sandbox-tunnel</code>, nor <code>sandbox-bridge</code> can decrypt, read, or tamper with plaintext payloads. The relay observes <strong>connection metadata, timing, and encrypted ciphertext byte volume</strong> (and could drop connections, affecting availability only). Users who want zero relay hop can opt into <code>--direct</code> isolated private-network mode.</li>
  <li><strong>Base <code>dm-verity</code> image builds:</strong> Hippius builds the read-only base template images (<code>ubuntu-24.04</code>, <code>python-3.12</code>, <code>node-22</code>). Because the <code>dm-verity</code> root hash is bound into the signed SEV-SNP <code>MEASUREMENT</code>, the exact image running in your VM is cryptographically verifiable by root hash rather than taken on faith.</li>
  <li><strong>Overlay coordination server (<code>vpn.hippius.network</code>):</strong> Hippius operates the WireGuard overlay coordination server used by <code>sandbox-bridge</code> and by workstations enrolled in optional <code>--direct</code> isolated private-network mode. A compromise of the coordination plane could affect availability or network surface, <strong>not</strong> the confidentiality or integrity of your workload traffic — because every data-plane connection is end-to-end encrypted with TLS 1.3 mTLS pinned to both the hardware-attested <code>ratls_spki_sha256</code> and your measured <code>owner_ed25519_pk</code>.</li>
</Unordered>

## Network Topology, Port Forwarding, and Two-Layer One-Way Firewall

Sandboxes have no public IPv4 or IPv6 address, no SSH daemon, and no VM terminal ticket access.

- **Authenticated local port forwarding (`hippius sandbox forward`):** binds strictly to `127.0.0.1:<local_port>` by default on your local machine and relays one HTTP/1.x request per connection over your verified end-to-end `:8443` RA-TLS mTLS channel to `127.0.0.1:<guest_port>` inside the CVM (no keep-alive or WebSockets; see [Reach a port inside a sandbox](/use/compute/sandboxes#ports)). No public IP or inbound listener is ever opened on the sandbox or host.
- **Default zero-install L4 byte tunnel (CLI `0.29+`):** your client opens an outbound WebSocket stream (`wss://api.hippius.com/...`) without installing any VPN daemon or attaching any virtual network interface (`wt0`) to your workstation, container, or CI runner. The sandbox has zero network path back to your client machine, and `sandbox-tunnel` / `sandbox-bridge` forward only ticket-authorized outbound client streams to the target sandbox's `tcp/8443`.
- **Overlay plane & optional `--direct` isolated private-network mode:** on the WireGuard overlay (`wt0`) connecting `sandbox-bridge` (or your `--direct` workstation) to the sandbox on `tcp/8443`, **two independent barriers** prevent a compromised workload inside a sandbox from initiating connections back to your devices, relay pods, or other sandboxes:

<Unordered>
  <li><strong>Layer 1 — Unidirectional overlay access policy:</strong> the private-network access policy allows inbound <code>tcp/8443</code> to sandbox peers with <code>bidirectional=false</code>, and pushes zero routes and zero DNS servers to sandbox peers.</li>
  <li><strong>Layer 2 — Fail-closed dual-stack <code>nftables</code> inside the read-only <code>dm-verity</code> rootfs:</strong> on <code>wt0</code>, allows inbound <code>tcp/8443</code> only and drops all outbound <code>new</code> connections to <code>100.64.0.0/10</code> (the overlay CGNAT range); on <code>eth0</code>, drops outbound traffic to RFC 1918 private ranges, CGNAT, link-local addresses, IPv6 ULA, and SMTP ports while allowing standard outbound Internet access.</li>
</Unordered>

### Recommended Client-Side Firewall Hygiene (Optional `--direct` Mode Only)

The default zero-install encrypted L4 byte tunnel creates no local `wt0` interface on your machine, so no local overlay firewall rule is needed. If you explicitly enroll a workstation in **optional `--direct` isolated private-network mode**, we recommend defense-in-depth local firewall hygiene dropping unsolicited inbound connections from the overlay CGNAT range (`100.64.0.0/10`) on `wt0` (keeping established/related return traffic for your outbound `tcp/8443` connections):

```bash
# Example nftables rule on Linux clients using optional --direct mode (after allowing ct state established,related):
# drop in on wt0 from 100.64.0.0/10
nft add rule inet filter input iifname "wt0" ip saddr 100.64.0.0/10 ct state new drop
```
