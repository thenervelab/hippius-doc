---
id: screen-and-coding-vms
title: Confidential Screen (/screen) & Dedicated Coding VMs
sidebar_label: Screen & Coding VMs
description: Stream the CVM's isolated browser over live VNC, sign into GitHub, Gmail, and Google Calendar with zero external OAuth secrets, authorize gh CLI, and launch dedicated Coding VMs.
keywords: [hippo screen, vnc browser, github cli device auth, coding vms, ed25519 ssh vault, hipc]
---

import Unordered from '@site/src/components/Unordered';

Hippo gives your bots both an **isolated graphical browser inside your Confidential VM (`/screen`)** and **dedicated Hippius Coding VMs** for heavy compilation, container builds, and end-to-end test suites.

## Confidential Screen (`/screen`) & 1-click web sessions

Open **Screen** (`/screen`) in Hippo Web or Desktop to view and control the Wayland desktop running inside your workspace CVM over an authenticated WebSocket stream (`/v1/screen`, `/v1/screen/ticket`, `/v1/screen/relay`):

<Unordered>
  <li><strong>Instant human ↔ bot handoff (<code>POST /v1/screen/control</code>):</strong> Take mouse and keyboard control at any moment. While a human member holds control, bot <code>{"browser_*"}</code> and <code>{"screen_*"}</code> tools pause immediately (<code>client has control</code>) so actions never collide.</li>
  <li><strong>1-click GitHub, Gmail & Google Calendar sign-in:</strong> Launch <code>https://github.com/login</code>, <code>https://mail.google.com/</code>, or <code>https://calendar.google.com/</code> via the quick-connect bar (<code>POST /v1/screen/open-url</code>) and sign in once. Session cookies live strictly inside the CVM's LUKS-encrypted browser profile—requiring <strong>zero external OAuth app secrets or third-party token relays</strong>. Signing into Google once authenticates both Gmail and Google Calendar.</li>
  <li><strong>Batch form & multi-box entry:</strong> Bots fill multi-input forms in a single action using <code>browser_type</code> batch <code>fields</code> (up to 32 CSS selectors per call) or inject CVM Vault logins and RFC 6238 6-digit TOTP codes on exact-match <code>https://</code> origins via <code>browser_fill_credential</code> without ever exposing secret values to the LLM. Password fields and payment/checkout buttons remain blocked to raw model text entry.</li>
</Unordered>

## Zero-secret GitHub CLI (`gh`) bridge

When a bot needs `gh` or `git push` access on a Coding VM, Hippo avoids plaintext Personal Access Tokens in chat:

1. On the Coding VM, the bot runs `gh auth login -h github.com -p https -w` non-interactively and captures the 8-character device code, **or** opens an inline encrypted **CVM Vault** credential prompt (`auto_provision: "coding_vms_gh"`).
2. In `/screen`, the already signed-in GitHub session opens `https://github.com/login/device` to complete authorization—keeping credentials confined to the encrypted VMs.

## Dedicated Coding VMs

Coding VMs are confidential compute VMs tracked per workspace instance (`GET /api/agentcore/instances/{vm_id}/coding-vms/`). The VM is always created by a bot, in the same sequence from every surface:

1. **Request.** A member clicks **`+ New Coding VM`** in Hippo Web or uses the **VMs** tab of the Mobile Companion. Neither creates the VM directly: they send a task to a bot asking it to call `hippius_vm_create` with the chosen preset, name, and region, and return the task. A bot can also decide to request a VM during a Kanban mission.
2. **Approval.** Creating a VM is a billing action: `hippius_vm_create` waits in **Approvals** for a human decision and cannot be covered by an **Always allow** rule (see [Approvals & Autonomy](/use/hippo/approvals-and-autonomy)).
3. **Creation and setup.** Once approved, the bot creates the VM, waits for it to run, and applies the preset bootstrap. The VM exists only if the task succeeds; follow the task to see the result.

Each VM starts from the latest Ubuntu LTS base image offered by Hippius Cloud (picked with `hippius_vm_images`). Hippius Cloud ignores `cloud_init` at launch, so after boot the bot runs the preset's bootstrap script over `hippius_vm_exec`. The tools below are what each bootstrap script installs on top of the base image:

| Preset | Installed by the bootstrap script |
|---|---|
| **Full-Stack Dev Box** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, Python 3 with `venv` and `pip`, Node.js 22 (NodeSource), and the `hipc` CLI. |
| **Rust** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, `pkg-config`, `libssl-dev`, the `rustup` stable toolchain (`cargo`, `clippy`, `rustfmt`), and the `hipc` CLI. |
| **Python/ML** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, Python 3 with `venv` and `pip`, `uv`, and the `hipc` CLI. No ML framework (such as PyTorch) is preinstalled. |
| **Clean Ubuntu Sandbox** | `git`, `gh`, `curl`, `jq`, `tmux`, and the `hipc` CLI. |
| **GPU Training Node** | Shown as coming soon; it cannot be launched yet. |

### Vault-managed Ed25519 SSH & `hipc` CLI

- **Vault SSH keys:** `agentd` generates and seals an **Ed25519 SSH keypair** inside its vault (`hippius_ssh_key_ensure`), attaches only the public key at VM creation, and runs non-interactive commands via `hippius_vm_exec` over single-use `:443` WebSocket terminal tickets.
- **Preinstalled `hipc` CLI:** Every preset installs the current `hipc` CLI (`0.17+`, [see CLI guide](/cli/usage)) so agents can inspect infrastructure safely with `--dry-run` before requesting `--yes` approval:

```bash
hipc auth status
hipc billing balance
hipc compute vms list
hipc --dry-run compute vms create --flavor small --ssh-key-id 1 --open-ssh
```

Learn how Hippo gates high-impact commands and learns trusted patterns in [Approvals, Guardrails & Learned Autonomy](/use/hippo/approvals-and-autonomy).
