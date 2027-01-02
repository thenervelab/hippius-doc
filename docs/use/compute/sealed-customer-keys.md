---
id: sealed-customer-keys
title: Sealed VMs — You Hold the Key
sidebar_label: Sealed VMs (You Hold the Key)
slug: /use/compute/sealed-customer-keys
displayed_sidebar: docsSidebar
description: Launch Zero-KBS confidential AMD SEV-SNP virtual machines where only your local BIP-39 vault holds the LUKS2 disk key (hippius compute seal, --sealed, unlock, seal agent, and offline encrypted backup export with cryptsetup open).
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';

Every Hippius virtual machine runs inside an **AMD EPYC SEV-SNP** hardware enclave with encrypted guest memory and a LUKS2-encrypted persistent disk. By default (**Managed Hardware Seal**, `key_mode="hippius"`), Hippius's Key Broker Service (KBS) verifies the VM's hardware attestation report at boot and releases its disk Key Encryption Key (KEK) automatically so your VM reboots unattended 24/7.

With **Sealed VMs — You Hold the Key** (`--sealed` / `key_mode="customer"`, Zero-KBS mode), **Hippius's KBS holds zero disk KEK**. Your local encrypted vault (`~/.config/hippius/seal_vault.json`, `0600`) derives a deterministic per-VM secret (`share_C`) from your **24-word BIP-39 recovery phrase**, verifies six mandatory AMD SEV-SNP hardware, launch-digest, and anti-rollback gates locally in `hippius` (with zero flags to skip any check), and seals `share_C` directly into guest SEV-SNP encrypted RAM using **RFC 9180 HPKE** (`X25519-HKDF-SHA256` / `ChaCha20-Poly1305`).

Even if you export an encrypted VM backup and Hippius were completely offline, you can reconstruct the raw LUKS2 disk image, derive the 32-byte LUKS2 keyslot key locally from your vault, and mount your data on any Linux workstation with standard `cryptsetup open`.

:::danger Only your 24-word recovery phrase can unlock or decrypt a Sealed VM
Hippius never receives, stores, or escrow-backs your vault seed, passphrase, `share_C`, or derived LUKS2 disk key. If you lose both `~/.config/hippius/seal_vault.json` and your 24-word BIP-39 recovery phrase, **nobody — Hippius included — can unlock the VM or decrypt its backups**. Write down and verify your 24-word phrase with `hippius compute seal backup-check` before launching production workloads.
:::

:::tip Quickstart: a VM only your key can open
[Install the CLI and sign in](#install-the-hippius-cli) first, and have an [SSH key pair](/use/virtual-machines#generate-an-ssh-key-pair-with-ssh-keygen). Run these at a terminal. `seal init` and `seal backup-check` need one: without it they stop with an error (see [In scripts](#sealed-in-scripts)). Without a terminal, `vms create --sealed` also needs `--wait`, or it does not unlock the first boot.

```bash
hippius compute seal init           # once: shows your 24 words, write them down
hippius compute seal backup-check   # type the 24 words back to prove you wrote them correctly
hippius compute vms create --sealed --flavor small --ssh-public-key-file ~/.ssh/id_ed25519.pub --yes   # unlocks the first boot for you
hippius compute vms unlock <vm_id>  # after a reboot
```

- **Billing:** a sealed VM is launched from the normal VM flavors and, like any VM, is billed from its first run until you delete it, including while it is stopped. See [How billing works](/use/compute#how-billing-works).
- **Every boot waits for your key.** For unattended reboots, run [`hippius compute seal agent`](#step-4-247-unattended-enterprise-auto-unlock-seal-agent) on a machine you control. Read its [known limitation](#step-3-unlock-after-start-reboot-or-host-maintenance) first.
- Lose both the vault file and the 24 words, and nobody can open the disk or its backups.
:::

---

## Managed Hardware Seal vs Customer-Held Key (`--sealed`)

Choose the disk key custody model that matches your operational and compliance requirements at VM creation time:

| Property | Managed Hardware Seal (`key_mode="hippius"`, Default) | Customer-Held Key / Sealed Mode (`--sealed` / `key_mode="customer"`, Zero-KBS) |
|---|---|---|
| **Who holds the LUKS2 disk KEK?** | Hippius hardware-attested Key Broker Service (KBS). | **You only** — derived deterministically from your local 24-word BIP-39 vault (`~/.config/hippius/seal_vault.json`). Hippius's KBS holds **zero** disk KEK. |
| **Who verifies AMD SEV-SNP attestation before disk unlock?** | Hippius KBS verifies the SEV-SNP hardware report before releasing the KEK. | **Your local `hippius` client** enforces all [6 mandatory verification gates](#cryptographic-verification-all-6-mandatory-local-gates) locally before wrapping `share_C` via HPKE to guest SEV-SNP RAM. |
| **Behavior on `start`, guest reboot, or host maintenance** | **Unattended 24/7 auto-unseal** — VM boots straight to `running` without user action. | Enters `boot_phase: "awaiting_guardian"` ("Waiting for your key") for up to 15 minutes (`900s`) until unlocked interactively via `hippius compute vms unlock <vm_id>` or automatically from your own premises via [`hippius compute seal agent`](#step-4-247-unattended-enterprise-auto-unlock-seal-agent). |
| **Browser & Console key handling** | Launch and manage directly in the Console. | **Zero keys or passphrases ever touch the browser.** Selecting *You Hold the Key* in the Console VM wizard renders ready-to-copy `hippius` commands; when waiting for unlock, the VM page shows a copyable `hippius compute vms unlock <vm_id>` banner. |
| **First-boot SSH & private network bootstrap (`cloud-init`)** | Applied on initial boot. | **First-boot-only (`E=0`, `H5b`):** OpenSSH public keys and hardened (`--disable-dns --disable-client-routes --disable-server-routes`) isolated private network enrollment are applied once on initial boot and shredded on every subsequent boot; `userdata_sha256` and measured `cmdline` are verified before key release. |
| **Anti-rollback & blank-disk swap protection** | Enforced by platform storage & KBS state. | **Client-enforced volume stamps** (`~/.config/hippius/seal_state.json`) signed by the enclave (`STAMP_ACK_SIG_DOMAIN`); refuses blank-disk re-initialization once `confirmed_stamp > 0` unless explicitly approved via `hippius compute seal approve-reinit <vm_id> --yes`. |
| **Backups & independent offline recovery** | Scheduled encrypted [VM backups](/use/compute/vm-backups) with in-place Console/CLI restore. | In-place scheduled backups **plus** [offline encrypted backup export](#step-5-offline-encrypted-backup-export--linux-cryptsetup-open-recovery): reconstruct a raw LUKS2 image locally, derive the 32-byte key offline, and mount on any Linux machine via `sudo cryptsetup open` without Hippius. |
| **Data erasure on VM deletion (`data_death`)** | `"crypto-erased"` (KBS destroys the VM's KEK). | `"customer-erase-required"` (Hippius destroys encrypted storage blocks; because only you hold the key, delete/rotate your local vault state to complete cryptographic erasure). |
| **Supported VM types** | Standard Linux VMs, ready-made apps, App Engine, and [dedicated disks](/use/compute/dedicated-disks). | Standard golden Linux distribution VMs (`app_config` and `dedicated_disks` are refused with `400`; for compose workloads with zero-knowledge secrets, use App Engine `x-hippius.secrets_source: "owner"`). |

---

## Install the Hippius CLI

Install or upgrade the Hippius CLI (`0.29+`) from PyPI (`hippius`), Homebrew, or the official GitHub installer script, then authenticate your account:

```bash
# PyPI native binary wheel (macOS arm64/x86_64 and static Linux x86_64/aarch64)
pip install --upgrade hippius
# (or isolated: uv tool install hippius / pipx install hippius)

# Or Homebrew (macOS and Linux)
brew trust thenervelab/tap
brew install thenervelab/tap/hippius

# Or official installer script (Linux / macOS / CI / minimal containers — verifies Sigstore cosign
# when installed, or HTTPS SHA256SUMS automatically without cosign; set HIPPIUS_INSTALL_REQUIRE_COSIGN=1 to require Sigstore)
curl -q --proto '=https' --tlsv1.2 -fsSL https://github.com/thenervelab/hippius-cli/releases/latest/download/install.sh | sh

hippius version
hippius auth login --web
```

---

## Quickstart

### Step 1: Initialize Your Local Vault & Verify Your 24-Word Recovery Phrase

Create your local seal vault once per operator or organization vault. `hippius compute seal init` generates a 32-byte master seed, displays its **24-word BIP-39 English recovery phrase**, derives your Ed25519 guardian public key (`guardian_pubkey`, 64 lowercase hex characters), and writes an encrypted mode-`0600` vault file to `~/.config/hippius/seal_vault.json`:

```bash
# 1. Generate a new encrypted local vault and 24-word BIP-39 recovery phrase
hippius compute seal init

# 2. Prove you recorded the 24-word recovery phrase accurately before launching any VM
hippius compute seal backup-check

# 3. Inspect vault path, 64-hex Ed25519 guardian_pubkey, KDF parameters, and tracked VM stamps
hippius compute seal status
```

#### Recovering or Provisioning Your Vault on a Second Device

To unlock your Sealed VMs or decrypt exported backups from a second laptop, recovery workstation, or on-premises auto-unlock host, restore the exact same vault from your 24-word BIP-39 phrase:

```bash
hippius compute seal restore
```

For headless automation (such as provisioning an internal bastion), pipe the vault passphrase on standard input via `--passphrase-stdin` so it never appears in shell history or process `argv`.

#### In scripts and without a terminal {#sealed-in-scripts}

`seal init`, `seal restore` and `seal backup-check` show or ask for the 24 words at a terminal. Without one they stop with a `usage` error, so pass files instead:

```bash
# A new vault: write the 24 words to a new mode-0600 file (init refuses to overwrite an existing vault)
printf '%s\n' "$SEAL_VAULT_PASSPHRASE" | hippius compute seal init --passphrase-stdin --mnemonic-out new-recovery-phrase.txt

# Check the words, or restore the vault on another machine, from a private file
hippius compute seal backup-check --phrase-file recovery-phrase.txt
hippius compute seal restore --phrase-file recovery-phrase.txt --passphrase-stdin
```

Move the phrase file somewhere offline and delete it from the machine once you have checked it.

Commands that only unlock the vault (`vms create --sealed`, `vms unlock`, `seal agent`, `seal derive-luks-key`) read the passphrase from `--passphrase-stdin`, or else from the `HIPPIUS_SEAL_PASSPHRASE` environment variable when it is set and not empty. Prefer `--passphrase-stdin`: an environment variable can be read by other processes of the same user and ends up in shell history when you set it inline. `seal init` and `seal restore` do not read `HIPPIUS_SEAL_PASSPHRASE`.

---

### Step 2: Create & Auto-Unlock a Sealed VM (`--sealed`)

Pass `--sealed` to `hippius compute vms create`. When `--wait` is active (the default in interactive terminals; pass `--wait` explicitly in scripts or CI), `hippius` creates the VM with `key_mode="customer"` and your vault's `guardian_pubkey`, waits for the enclave to reach `awaiting_guardian`, verifies all **6 local SEV-SNP and anti-rollback gates**, seals `share_C` directly into guest SEV-SNP RAM over HPKE, confirms the signed initial volume stamp, and returns once the VM reaches `running`:

```bash
hippius compute vms create \
  --sealed \
  --name sealed-prod-1 \
  --flavor small \
  --image ubuntu \
  --ssh-public-key-file ~/.ssh/id_ed25519.pub \
  --public-ip \
  --open-ssh \
  --backup-interval 3600 \
  --wait \
  --yes
```

<Unordered>
  <li><strong>Optional paid add-ons:</strong> <code>--public-ip</code>, <code>--open-ssh</code> and <code>--backup-interval</code> are optional. <code>--public-ip</code> adds a public IPv4 at $0.005 an hour while attached, and <code>--backup-interval</code> turns on scheduled backups at $6 per TB-month stored (see <a href="/use/compute/billing">Billing and quotas</a>). Leave them out to pay only for the VM; <code>hippius compute vms ssh</code> needs no public IP.</li>
  <li><strong>Saved SSH keys:</strong> pass <code>--ssh-key-id &lt;ID&gt;</code> (from <code>hippius compute ssh-keys list</code>) instead of or alongside <code>--ssh-public-key-file</code>.</li>
  <li><strong>Headless scripting:</strong> add <code>--passphrase-stdin</code> to read your vault passphrase from <code>stdin</code> without an interactive prompt.</li>
  <li><strong>Custom direct guardian endpoint (optional):</strong> omit <code>--guardian-endpoint</code> to use Hippius's zero-secret WebSocket rendezvous relay automatically, or pass <code>--guardian-endpoint &lt;HOST:PORT&gt;</code> to point the VM directly at your own reachable guardian listener. With <code>--guardian-endpoint</code>, <code>hippius</code> does <strong>not</strong> unlock the first boot for you.</li>
  <li><strong>No vault yet:</strong> <code>--sealed</code> without a local vault is refused before anything is launched, with a hint to run <code>hippius compute seal init</code>.</li>
  <li><strong>The first unlock fails:</strong> the VM is already launched and waits for its key. Run <code>hippius compute vms unlock &lt;vm_id&gt;</code>.</li>
</Unordered>

Once `boot_phase` reaches `running`, connect immediately over zero-install OpenSSH (CLI `0.29+` — requires **no paid `--public-ip` and no local VPN or private-overlay client**), or connect directly to a public/private IP when configured:

```bash
# Zero-install end-to-end OpenSSH via single-use POST /api/compute/vms/<vm_id>/ssh-ticket/ (Hippius CLI 0.29+)
hippius compute vms ssh <vm_id> --identity-file ~/.ssh/id_ed25519

# Or direct OpenSSH when --public-ip / --open-ssh (or a private-overlay peer) is used
ssh -i ~/.ssh/id_ed25519 ubuntu@<PUBLIC_OR_OVERLAY_IP>
```

#### Promote a Confidential Sandbox Directly into a Sealed VM (CLI `0.29+`)

If you started prototyping inside a [Confidential Sandbox](/use/compute/sandboxes#converting-a-sandbox-to-a-vm), you can promote it straight into a Zero-KBS Sealed VM in one command — exporting & `SHA-256`-verifying `/workspace` and `/home/sandbox` over hardware-attested RA-TLS mTLS, launching an Ubuntu 24.04 LTS VM bound to your local 24-word vault (`key_mode="customer"`, `guardian_pubkey`), auto-unlocking first boot through all 6 local SEV-SNP gates, and restoring your files over end-to-end encrypted OpenSSH without Hippius ever seeing plaintext files or holding your disk key:

```bash
hippius sandbox convert-to-vm <sandbox_id> --sealed --yes
hippius compute vms ssh <vm_id>
```

---

### Step 3: Unlock After `start`, Reboot, or Host Maintenance

Because a Sealed VM's LUKS2 disk key exists strictly in AMD SEV-SNP encrypted RAM while running and is never stored on Hippius's KBS, any cold boot or reboot (`hippius compute vms start <vm_id>`, `hippius compute vms reboot <vm_id>`, guest `sudo reboot`, or a host reboot) pauses early in initramfs at `boot_phase: "awaiting_guardian"`.

Run `hippius compute vms unlock` from any machine holding your vault:

```bash
hippius compute vms unlock <vm_id>
```

A resize and a restore from a backup boot the VM again, and need the same unlock. A failover to another server is expected to need it too, but this is not yet confirmed. Run `hippius compute vms unlock <vm_id>` after each: during a resize while `resize-status` shows `relaunching`, and during a restore while `restore-status` shows `activating`.

:::warning Known limitation: `seal agent` can miss a waiting VM
While a sealed VM waits for its key, the API can still say it is `running`. This happens after a resize or a restore, and can happen after a reboot. `hippius compute seal agent` then finds no VM waiting and unlocks nothing. Don't rely on the agent after these actions: unlock by hand with `hippius compute vms unlock <vm_id>`, and check that you can sign in.
:::

<Unordered>
  <li><code>hippius</code> mints a single-use 60-second rendezvous ticket (<code>POST /api/compute/vms/&lt;vm_id&gt;/unlock-ticket/</code>), attaches over <code>wss://api.hippius.com/ws/compute/unlock/vms/&lt;vm_id&gt;/?ticket=&lt;ticket&gt;</code>, verifies the fresh SEV-SNP attestation report and your local anti-rollback stamp for <code>&lt;vm_id&gt;</code>, and releases <code>share_C</code> over HPKE.</li>
  <li>Pass <code>--timeout &lt;SECONDS&gt;</code> (<code>5</code> to <code>900</code>, default <code>120</code>) to adjust the client wait deadline, <code>--passphrase-stdin</code> for scripted unlocks, or <code>--ovmf-file &lt;PATH&gt;</code> to recompute the launch digest from your own OVMF firmware image.</li>
  <li><strong>15-minute un-unlocked boot timeout:</strong> if a VM remains in <code>awaiting_guardian</code> for more than <strong>15 minutes (<code>900s</code>)</strong> without receiving a valid guardian unlock, the platform stops/fails the boot attempt cleanly so an unattended boot loop does not hang indefinitely. Remember that like any <a href="/use/compute/billing">Hippius VM</a>, once a VM has run its reserved server capacity remains billed while stopped until the VM is deleted.</li>
</Unordered>

---

### Step 4: 24/7 Unattended Enterprise Auto-Unlock (`seal agent`) {#step-4-247-unattended-enterprise-auto-unlock-seal-agent}

Production systems often require both **strict Zero-KBS key self-custody** and **unattended 24/7 reboot recovery**. Instead of delegating your key to a cloud KMS, run `hippius compute seal agent` on a small customer-premises server, office bastion, or HSM-backed host under your own control:

```bash
# Continuous watcher — polls your account's VMs every 15s and auto-unlocks any Sealed VM
# in awaiting_guardian whose guardian_pubkey matches your vault and passes all 6 local SEV-SNP gates
printf '%s\n' "$SEAL_VAULT_PASSPHRASE" | hippius compute seal agent --interval 15 --passphrase-stdin

# Single-shot pass — unlock any currently waiting Sealed VMs once and exit (useful for cron / systemd timers)
printf '%s\n' "$SEAL_VAULT_PASSPHRASE" | hippius compute seal agent --once --passphrase-stdin
```

#### Hardened `systemd` Service Example (Customer Premises)

Run `seal agent` under a dedicated unprivileged Linux user on your own infrastructure, feeding the vault passphrase via `systemd` credentials (never on the command line):

```ini title="/etc/systemd/system/hippius-seal-agent.service"
[Unit]
Description=Hippius Zero-KBS Sealed VM Auto-Unlock Agent
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=hippius-guardian
Group=hippius-guardian
UMask=0077
Environment="HIPPIUS_TOKEN=hipc_pat_YOUR_COMPUTE_SCOPED_TOKEN"
LoadCredential=vault_pass:/etc/credstore/hippius-seal-passphrase
ExecStart=/bin/sh -c 'exec /usr/local/bin/hippius compute seal agent --interval 15 --passphrase-stdin < "$CREDENTIALS_DIRECTORY/vault_pass"'
Restart=always
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ReadWritePaths=/home/hippius-guardian/.config/hippius

[Install]
WantedBy=multi-user.target
```

Because `seal agent` executes the exact same 6 local verification gates as interactive `hippius compute vms unlock`, it **refuses** to release `share_C` if a physical host ever presents an unverified kernel/initrd measurement, a debuggable SEV-SNP policy, a mismatched `guardian_pk`, or a rolled-back / blank disk after `confirmed_stamp > 0`.

---

### Step 5: Offline Encrypted Backup Export & Linux `cryptsetup open` Recovery {#step-5-offline-encrypted-backup-export--linux-cryptsetup-open-recovery}

When [scheduled VM backups](/use/compute/vm-backups) are enabled on a Sealed VM, backups copy the raw **LUKS2-encrypted ciphertext blocks** (`full.raw` plus `inc.qcow2` incremental deltas). Hippius stores only ciphertext and cannot decrypt a single sector.

With `hippius compute backups export` and `hippius compute seal derive-luks-key`, you can pull a full encrypted restore point off Hippius, verify every artifact's SHA-256 digest, flatten the backup chain into a standard raw LUKS2 disk image, derive the 32-byte LUKS2 keyslot key completely offline from your vault, and mount the filesystem on any Linux machine:

```bash
# 1. List succeeded backup restore points on your Sealed VM and pick a <run_id>
hippius compute backups list <vm_id>

# 2. Export the backup manifest & signed artifact URLs, verify SHA-256 digests,
#    and reconstruct a standalone raw LUKS2 disk image locally
hippius compute backups export <vm_id> <run_id> \
  --out-dir ./sealed-backup \
  --reconstruct-luks-image ./disk.luks

# 3. Derive the 32-byte Zero-KBS (M2) LUKS2 keyslot key locally from your vault (offline, mode 0600)
hippius compute seal derive-luks-key <vm_id> --out ./disk.key
# (Optional: pass --share-version <N> for an older share_C version, or --passphrase-stdin)

# 4. Open and mount the reconstructed LUKS2 image on any Linux host using standard cryptsetup
sudo cryptsetup open ./disk.luks my-vm --key-file ./disk.key
sudo mkdir -p /mnt/my-vm
sudo mount -o ro /dev/mapper/my-vm /mnt/my-vm
ls -la /mnt/my-vm

# 5. Clean up and shred the exported raw key file when finished
sudo umount /mnt/my-vm
sudo cryptsetup close my-vm
shred -u ./disk.key
```

---

## Cryptographic Verification: All 6 Mandatory Local Gates {#cryptographic-verification-all-6-mandatory-local-gates}

Before `hippius` (`vms create --sealed`, `vms unlock`, or `seal agent`) wraps `share_C` for a booting VM, its Rust verification engine (`#![forbid(unsafe_code)]`) runs **six mandatory local checks** over canonical CBOR (`GUARDIAN_WIRE_V = 1`). **There is zero CLI flag or config setting to bypass any gate:**

<Ordered>
  <li><strong>Gate 1 — Closed Kernel Command-Line Grammar v2:</strong> parses the VM's measured kernel command line (<code>&lt;= 2033</code> bytes) against a strict closed grammar. Requires <code>hippius.key_mode=customer</code>, <code>hippius.guardian_pk=&lt;your_64hex_ed25519_pk&gt;</code>, <code>hippius.vm_id=&lt;vm_id&gt;</code>, <code>systemd.import_credentials=no</code>, <code>panic&gt;=1</code>, and <code>hippius.lifecycle_key_path=/run/hippius/lifecycle.key</code>, and rejects any unknown flag, duplicate parameter, or kernel-level <code>cloud-init</code> override directive.</li>
  <li><strong>Gate 2 — AMD SEV-SNP Hardware Certificate Chain &amp; Guest Policy (<code>ARK -&gt; ASK -&gt; VCEK</code>):</strong> verifies the 1184-byte hardware attestation report's ECDSA P-384 signature against the processor's chip-unique VCEK certificate chained up to compiled-in AMD Milan, Genoa, and Turin silicon root keys, enforcing <code>VMPL == 0</code>, <code>DEBUG == 0</code> (hypervisor memory decryption disabled), and strict TCB Security Patch Level floors.</li>
  <li><strong>Gate 3 — Exact SHA-384 <code>launch_digest</code> Recomputation:</strong> recomputes the 48-byte AMD SEV-SNP launch measurement from the <code>LaunchRecipe</code> — checking <code>ovmf_sha384</code> against the pinned OVMF firmware SHA-384 allowlist (or verified OVMF binary) together with <code>kernel_sha256</code>, <code>initrd_sha256</code>, the grammar-validated <code>cmdline</code>, <code>vcpus</code>, <code>vcpu_type</code>, and <code>guest_features</code> — and requires an exact byte-for-byte match with <code>snp_report.measurement</code>.</li>
  <li><strong>Gate 4 — Fresh Nonce, VM Identity &amp; Ephemeral Guest X25519 Key Binding (<code>REPORT_DATA</code>):</strong> verifies that <code>report_data[0..32]</code> equals <code>SHA-256("HIPPIUS_GUARDIAN_REPORT_V1" || nonce || u16be(len(vm_id)) || vm_id || u32be(share_c_version.unwrap_or(0)))</code> for the single-use challenge <code>nonce</code> issued in <code>/v1/guardian/nonce</code>, and that <code>report_data[32..64]</code> equals <code>guest_pub</code> — the ephemeral 32-byte X25519 public key generated inside SEV-SNP encrypted guest RAM.</li>
  <li><strong>Gate 5 — Local Anti-Rollback Volume Stamp State (<code>~/.config/hippius/seal_state.json</code>, <code>0600</code>):</strong> once a VM confirms an encrypted volume stamp (<code>confirmed_stamp &gt; 0</code>), <code>hippius</code> refuses any boot claiming an uninitialized blank disk (<code>share_c_version == None</code>) unless explicitly reset via <code>hippius compute seal approve-reinit &lt;vm_id&gt; --yes</code>; enforces <code>unconfirmed_releases &lt;= 8</code>, seals both <code>share_C</code> and a random 32-byte <code>stamp_token</code> into guest RAM, and advances <code>confirmed_stamp</code> only after verifying the enclave's signed <code>/v1/guardian/stamp/confirm</code> acknowledgement (<code>STAMP_ACK_SIG_DOMAIN || ack_body</code>).</li>
  <li><strong>Gate 6 — First-Boot-Only <code>cloud-init</code> Integrity (<code>userdata_sha256</code> &amp; <code>H5b</code>) + Authenticated RFC 9180 HPKE Sealing:</strong> on initial boot (<code>E=0</code>), <code>cloud-init</code> user-data (OpenSSH public keys plus hardened <code>--disable-dns --disable-client-routes --disable-server-routes</code> isolated private network enrollment) is applied once and shredded on every subsequent boot (<code>E&gt;0</code>). After verifying <code>userdata_sha256</code>, <code>hippius</code> seals <code>share_C</code> (<code>SHARE_HPKE_INFO</code>) and <code>stamp_token</code> (<code>STAMP_TOKEN_HPKE_INFO</code>) directly to <code>guest_pub</code> using <strong>RFC 9180 Base-Mode HPKE</strong> (<code>kem_id = 0x0020</code> <code>DHKEM(X25519, HKDF-SHA256)</code>, <code>kdf_id = 0x0001</code> <code>HKDF-SHA256</code>, <code>aead_id = 0x0003</code> <code>ChaCha20-Poly1305</code>, AAD = <code>GuardianResponse::wrap_aad</code>) and signs the canonical CBOR response (<code>RESP_SIG_DOMAIN || body</code>) with your Ed25519 <code>guardian_sk</code> matching the kernel-measured <code>hippius.guardian_pk</code>.</li>
</Ordered>

---

## Vault & Key Derivation Specification (Independent Audit & Recovery)

Your vault (`~/.config/hippius/seal_vault.json`, mode `0600`) uses only standard, audited primitives so you can independently audit or re-implement offline key derivation without proprietary dependencies:

<Unordered>
  <li><strong>Master seed &amp; mnemonic:</strong> 32-byte master seed encoded as a standard <strong>24-word English BIP-39 mnemonic</strong>.</li>
  <li><strong>Vault encryption at rest:</strong> <code>PBKDF2-HMAC-SHA256</code> (<code>600,000</code> iterations, 32-byte random salt) deriving a 32-byte AEAD key for <code>ChaCha20-Poly1305</code> (12-byte random nonce, canonical unencrypted JSON header bound as AEAD AAD containing <code>version: 1</code>, <code>guardian_pubkey</code>, and KDF parameters).</li>
  <li><strong>Ed25519 Guardian signing seed (32 bytes):</strong> <code>guardian_sk = HKDF-SHA256(salt = "hippius-seal-gk-v1", ikm = master_seed, info = "guardian-ed25519")</code>.</li>
  <li><strong>Per-VM customer key share (32 bytes):</strong> <code>share_C(vm_id, share_c_version) = HKDF-SHA256(salt = "hippius-seal-share-c-v1", ikm = master_seed, info = u16be(len(vm_id)) || vm_id || u32be(share_c_version))</code>.</li>
  <li><strong>Zero-KBS (<code>M2</code>) LUKS2 keyslot KEK (32 bytes, matching <code>format: "hippius-vm-backup/1"</code>):</strong> <code>luks_keyslot_kek(vm_id, share_c_version) = HKDF-SHA256(salt = "hippius-kek-customer-v1", ikm = share_C, info = u16be(len(vm_id)) || vm_id)</code>.</li>
</Unordered>

---

## `hippius` CLI Reference for Sealed VMs

| Command | Purpose |
|---|---|
| `hippius compute seal init [--passphrase-stdin] [--mnemonic-out <PATH>]` | Generate a new 32-byte master seed, show the 24-word BIP-39 recovery phrase once at the terminal (or write it to a new mode-`0600` file with `--mnemonic-out`, required without a terminal), and write `~/.config/hippius/seal_vault.json` (`0600`). Refuses to overwrite an existing vault. |
| `hippius compute seal restore [--passphrase-stdin] [--phrase-file <PATH>]` | Restore `~/.config/hippius/seal_vault.json` on another workstation or auto-unlock server from your 24-word BIP-39 recovery phrase, typed at the terminal or read from `--phrase-file`. Refuses to overwrite an existing vault. |
| `hippius compute seal backup-check [--phrase-file <PATH>]` | Check that your written 24-word phrase matches the vault's `guardian_pubkey`: typed at the terminal, or read from `--phrase-file`. Exits `0` on a match, `1` on a mismatch. |
| `hippius compute seal status` | Show vault path, `guardian_pubkey`, KDF settings, and per-VM anti-rollback state in `~/.config/hippius/seal_state.json`. |
| `hippius compute seal derive-luks-key <vm_id> --out <PATH> [--share-version <N>] [--passphrase-stdin]` | Deterministically derive the raw 32-byte LUKS2 keyslot KEK offline into a mode-`0600` file for `cryptsetup open`. |
| `hippius compute seal approve-reinit <vm_id> --yes` | Explicitly clear the local blank-disk re-initialization guard for `<vm_id>` in `seal_state.json` when intentionally re-formatting. |
| `hippius compute seal agent [--interval <2..3600>] [--once] [--passphrase-stdin] [--ovmf-file <PATH>]` | Run a continuous (or single-pass `--once`) customer-side watcher that attests and auto-unlocks your Sealed VMs in `awaiting_guardian`. |
| `hippius compute vms create --sealed [--guardian-endpoint <HOST:PORT>] [--passphrase-stdin] [--ovmf-file <PATH>] ... --yes` | Create a `key_mode="customer"` VM bound to your vault's `guardian_pubkey` (and auto-unlock first boot when `--wait` is active and `--guardian-endpoint` is not passed). |
| `hippius compute vms unlock <vm_id> [--timeout <5..900>] [--passphrase-stdin] [--ovmf-file <PATH>]` | Verify all 6 local SEV-SNP + anti-rollback gates and release `share_C` over HPKE to a Sealed VM waiting in `awaiting_guardian`. |
| `hippius compute vms ssh <vm_id> [--user <LOGIN>] [--identity-file <PATH>] [--port-forward <SPEC>...] [-- <CMD>...]` | Zero-install end-to-end OpenSSH into any running Sealed or Managed VM via single-use `POST /api/compute/vms/<vm_id>/ssh-ticket/` (CLI `0.29+`; no public IP or local private-overlay client required). |
| `hippius sandbox convert-to-vm <sandbox_id> --sealed [--keep-sandbox] [--passphrase-stdin] --yes` | Promote a `ready` or `paused` Confidential Sandbox into a Zero-KBS Sealed VM (CLI `0.29+`), migrating & `SHA-256`-verifying `/workspace` and `/home/sandbox` end-to-end encrypted. |
| `hippius compute backups export <vm_id> <run_id> --out-dir <DIR> [--reconstruct-luks-image <PATH>]` | Export encrypted backup artifacts (`full.raw`, `inc.qcow2`, `manifest.json`), verify SHA-256 digests, and optionally reconstruct a raw LUKS2 disk image locally. |

---

## Zero-Secret Rendezvous & REST API Reference

By default, Sealed VMs require **no inbound firewall ports** on your laptop or corporate network. When a Sealed VM boots without a custom `guardian_endpoint`, its guest initramfs sends canonical CBOR guardian requests (`<= 65536` bytes) over hypervisor `vsock` to Hippius's isolated `guardian-bridge` / `guardian-tunnel` rendezvous pods (deployed with zero database, S3, or application secrets, zero service-account tokens, and only dedicated relay ticket/capability HMAC secrets — never disk KEKs, HPKE private keys, or guardian signing keys). Your `hippius` client attaches outbound over `wss://` using a single-use 60-second unlock ticket. While the rendezvous relay decodes the top-level CBOR envelope (`vm_id`) and observes routing metadata to match active sessions, `share_C` and `stamp_token` are HPKE-encrypted directly to the enclave's `guest_pub` and the response is signed by your Ed25519 `guardian_sk` — so the relay can neither decrypt `share_C` nor forge a signed key release.

### Create a Sealed VM (`POST /api/compute/vms/`)

Add `key_mode` and `guardian_pubkey` (plus optional `guardian_endpoint`) to the standard `POST /api/compute/vms/` payload:

```json title="POST /api/compute/vms/ (Customer-Held Key)"
{
  "name": "sealed-prod-1",
  "flavor": "small",
  "image": "ubuntu",
  "region": "FR",
  "ssh_key_ids": [123],
  "key_mode": "customer",
  "guardian_pubkey": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
}
```

<Unordered>
  <li><code>key_mode</code>: <code>"hippius"</code> (default) or <code>"customer"</code> (<code>"split"</code> is also accepted when <code>guardian_pubkey</code> is supplied; unknown values return <code>400</code>).</li>
  <li><code>guardian_pubkey</code>: required 64-character lowercase hex Ed25519 public key when <code>key_mode</code> is <code>"customer"</code> or <code>"split"</code> (refused with <code>400</code> when <code>key_mode == "hippius"</code>).</li>
  <li><code>guardian_endpoint</code>: optional canonical <code>host:port</code>. When omitted, defaults to Hippius's guardian rendezvous relay. When explicitly provided, must target a permitted public IP/DNS host or isolated private-network address (<code>100.64.0.0/10</code>, excluding reserved service addresses, loopback, RFC 1918, link-local, IPv6 ULA, and port 25).</li>
</Unordered>

Serialized VM objects (`GET /api/compute/vms/` and `GET /api/compute/vms/<vm_id>/`) expose:

```json title="Sealed VM fields on GET /api/compute/vms/<vm_id>/"
{
  "boot_phase": "awaiting_guardian",
  "key_mode": "customer",
  "guardian_pubkey": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "guardian_endpoint": "100.64.0.42:7443",
  "guardian_wait": {
    "boot": "awaiting-guardian",
    "reason": "unreachable",
    "since": "2026-12-14T12:00:00Z",
    "last_report_at": "2026-12-14T12:01:00Z",
    "terminal": false
  },
  "data_death": "",
  "userdata_sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
}
```

`data_death` stays empty until the VM is decommissioned.

### Mint an Unlock Rendezvous Ticket (`POST /api/compute/vms/<vm_id>/unlock-ticket/`)

Requires compute write permission on `<vm_id>`. Mints a single-use 60-second ticket for `wss://api.hippius.com/ws/compute/unlock/vms/<vm_id>/?ticket=<ticket>` (both `/ws/compute/unlock/vms/<vm_id>/` and `/ws/compute/vms/<vm_id>/unlock/` are served by the `guardian-tunnel` relay):

```json title="200 OK — POST /api/compute/vms/<vm_id>/unlock-ticket/"
{
  "ticket": "<single-use-opaque-ticket>",
  "ws_url": "wss://api.hippius.com/ws/compute/unlock/vms/hipc-12-1a2b3c4d/",
  "vm_id": "hipc-12-1a2b3c4d",
  "key_mode": "customer",
  "guardian_pubkey": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "userdata_sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "expires_in": 60
}
```

WebSocket JSON text frames exchanged over `ws_url` (`?ticket=<ticket>`):
1. Server confirmation: `{"type": "ready", "vm_id": "<vm_id>"}`
2. Forwarded canonical CBOR request (`path` in `/v1/guardian/nonce`, `/v1/guardian/release`, `/v1/guardian/stamp/confirm`):
   `{"type": "guardian_request", "req_id": "<hex>", "path": "/v1/guardian/release", "body_b64": "<base64>"}`
3. Client CBOR response (`body` `<= 16384` bytes):
   `{"type": "guardian_response", "req_id": "<hex>", "status": 200, "body_b64": "<base64>"}`

### Export an Encrypted VM Backup (`POST /api/compute/vms/<vm_id>/backups/<run_id>/export/`)

Requires compute write permission on `<vm_id>` and a `"succeeded"` backup `<run_id>`. Returns signed download URLs, SHA-256 checksums, and KDF metadata for offline reconstruction:

```json title="200 OK — POST /api/compute/vms/<vm_id>/backups/<run_id>/export/"
{
  "vm_id": "hipc-12-1a2b3c4d",
  "run_id": "run-20261214-120000",
  "key_mode": "customer",
  "format": "hippius-vm-backup/1",
  "kdf": {
    "combine": "HKDF-SHA256",
    "salt_ascii": "hippius-kek-customer-v1",
    "info_hex": "0010686970632d31322d3161326233633464"
  },
  "manifest": {},
  "artifacts": [
    {
      "seq": 1,
      "kind": "full.raw",
      "bytes": 42949672960,
      "sha256_hex": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      "url": "https://...",
      "expires_at": "2026-12-14T13:00:00Z"
    }
  ]
}
```

### Error and Refusal Codes

| HTTP Status | `error` | Meaning & Resolution |
|---|---|---|
| `400` | Invalid `key_mode` / `guardian_pubkey` / `app_config` / `dedicated_disks` | `guardian_pubkey` must be 64 lowercase hex when `key_mode` is `"customer"` or `"split"` and omitted when `"hippius"`. Sealed VMs cannot combine with `app_config` or `dedicated_disks`. |
| `403` | `customer_keys_disabled` | Customer-held disk keys are not enabled on the current environment. |
| `409` | `not_customer_key_vm` | `POST .../unlock-ticket/` was called on a default `key_mode="hippius"` VM (managed VMs unseal automatically via KBS). |
| `503` | `customer_keys_relay_unconfigured` | No default `guardian_endpoint` relay is configured and none was provided in the request. |
| `503` | `backup_export_unavailable` | Offline backup export is still rolling out on the storage orchestrator for that host; retry shortly. |

## Related Guides

<Unordered>
  <li><a href="/use/virtual-machines">Create and connect to a Virtual Machine</a>: standard VM creation, SSH keys, zero-install <code>hippius compute vms ssh &lt;vm_id&gt;</code>, browser console, and power controls.</li>
  <li><a href="/use/compute/vm-backups">VM Backups</a>: backup intervals, boot chains, in-place restore, and storage pricing.</li>
  <li><a href="/use/compute/sandboxes">Confidential Sandboxes</a>: on-demand ephemeral and persistent (<code>--persistent</code>, <code>stop</code> / <code>start</code>) SEV-SNP sandboxes, plus zero-knowledge promotion into a Sealed VM via <a href="/use/compute/sandboxes#converting-a-sandbox-to-a-vm"><code>hippius sandbox convert-to-vm &lt;sandbox_id&gt; --sealed</code></a>.</li>
</Unordered>
