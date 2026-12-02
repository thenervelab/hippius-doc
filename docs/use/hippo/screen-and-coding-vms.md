---
id: screen-and-coding-vms
title: Confidential Screen (/screen) & Dedicated Coding VMs
sidebar_label: Screen & Coding VMs
description: Stream the CVM's isolated browser over live VNC, sign into GitHub, Gmail, and Google Calendar without configuring an external OAuth app, authorize gh CLI, and launch dedicated Coding VMs.
keywords: [hippo screen, vnc browser, github cli device auth, coding vms, ed25519 ssh vault, hipc]
---

import Unordered from '@site/src/components/Unordered';

Hippo gives your bots both an **isolated graphical browser inside your Confidential VM (`/screen`)** and **dedicated Hippius Coding VMs** for heavy compilation, container builds, and end-to-end test suites.

## Confidential Screen (`/screen`) & 1-click web sessions

Open **Screen** (`/screen`) in Hippo Web or Desktop to view and control the Wayland desktop running inside your workspace CVM over an authenticated WebSocket stream (`/v1/screen`, `/v1/screen/ticket`, `/v1/screen/relay`):

:::warning What the relay can see in `/screen`
On the ordinary profile (used by every current Hippo app), the `/screen` stream goes through the Hippius backend relay (`/v1/screen/relay`), which forwards the binary RFB (VNC) frames in **both directions**. The stream is **not** end-to-end encrypted between your app and the CVM: the relay can read the screen images **and your keyboard and mouse input**, including anything you type while signing in to GitHub, Gmail, or Google Calendar (passwords, one-time codes). Only the cookies that result from the sign-in stay in the CVM's browser profile. "No external OAuth secret" means you do not configure an OAuth app or hand over a token; it does not make the stream confidential from the relay. See [What leaves the CVM](/use/hippo/overview#what-leaves-the-cvm).
:::

<Unordered>
  <li><strong>Human ↔ bot handoff (<code>POST /v1/screen/control</code>):</strong> A member (role Member or above) can request mouse and keyboard control. If the bot is idle, control is granted right away. If a bot action already holds the screen, the request waits (<code>ClientRequested</code>): new bot <code>{"browser_*"}</code> and <code>{"screen_*"}</code> calls are refused (<code>client has control</code>), but the action already in progress can finish; control passes to you when that action releases the screen or when the request timeout expires, whichever comes first. A <strong>Viewer</strong> can watch the screen but cannot take control.</li>
  <li><strong>1-click GitHub, Gmail & Google Calendar sign-in:</strong> Launch <code>https://github.com/login</code>, <code>https://mail.google.com/</code>, or <code>https://calendar.google.com/</code> via the quick-connect bar (<code>POST /v1/screen/open-url</code>) and sign in once. The resulting session cookies are stored inside the CVM's LUKS-encrypted browser profile, and you do not configure any external OAuth app or hand over a token. What you type during the sign-in still crosses the relay (see the warning above). Signing into Google once authenticates both Gmail and Google Calendar.</li>
  <li><strong>Batch form & multi-box entry:</strong> Bots fill multi-input forms in a single action using <code>browser_type</code> batch <code>fields</code> (up to 32 CSS selectors per call) or inject CVM Vault logins and RFC 6238 6-digit TOTP codes on exact-match <code>https://</code> origins via <code>browser_fill_credential</code> without ever exposing secret values to the LLM. Password fields and payment/checkout buttons remain blocked to raw model text entry.</li>
</Unordered>

## GitHub CLI (`gh`) access on a Coding VM

When a bot needs `gh` or `git push` on a Coding VM, there are two distinct paths. They do not offer the same guarantees.

### Device-code flow (no PAT to provide)

1. On the Coding VM, the bot runs `gh auth login -h github.com -p https -w` non-interactively and captures the 8-character device code.
2. In `/screen`, the already signed-in GitHub session opens `https://github.com/login/device` and the code is entered there.

Nobody types or pastes a Personal Access Token: the GitHub token is issued by GitHub directly to `gh` on the Coding VM. "Zero secret" here means only that you do not provide a PAT; it is not a claim about the relay.

### CVM Vault credential prompt (you enter a new secret)

If the device-code flow is not possible, the bot can open an inline **CVM Vault** credential prompt (for example a GitHub PAT with `auto_provision: "coding_vms_gh"`). The values you type are sent to `agentd` in the JSON body of the request. On the ordinary profile this request goes through the Hippius backend relay, which terminates TLS and can read that body before forwarding it (see [Overview](/use/hippo/overview)). Once received, the secret is sealed in the CVM vault and is not returned in `GET` responses nor placed in prompts; that encryption at rest does not make the relay blind while you enter it.

## Dedicated Coding VMs

Coding VMs are confidential compute VMs tracked per workspace instance (`GET /api/agentcore/instances/{vm_id}/coding-vms/`). The VM is always created by a bot, in the same sequence from every surface:

1. **Request.** A member clicks **`+ New Coding VM`** in Hippo Web or uses the **VMs** tab of the Mobile Companion. Neither creates the VM directly: they send a task to a bot asking it to call `hippius_vm_create` with the chosen preset, name, and region, and return the task. A bot can also decide to request a VM during a Kanban mission.
2. **Approval.** Creating a VM is a billing action: `hippius_vm_create` waits in **Approvals** for a human decision and cannot be covered by an **Always allow** rule (see [Approvals & Autonomy](/use/hippo/approvals-and-autonomy)).
3. **Creation.** Once approved, the bot calls `hippius_vm_create`. The VM is created and recorded in the workspace inventory immediately, and billing starts from that point.
4. **Setup.** The bot then waits for the VM to run and applies the preset bootstrap over `hippius_vm_exec`. By default `hippius_vm_exec` needs its own Owner approval, separate from the creation approval, so the task can pause again in **Approvals**.

A **created** VM is not necessarily a **ready** VM. If boot or setup fails (or the setup approval is rejected), the task fails but the VM is not removed: it still exists and is still billed. Before retrying a failed task, check the Coding VM list (or `hipc` / Hippius Cloud) and reuse, stop, or delete the existing VM instead of creating a duplicate.

Hippius Cloud ignores `cloud_init` at launch, so software is always installed after boot over `hippius_vm_exec`. The Web and mobile requests do **not** follow the same procedure.

### Preset from Hippo Web (`+ New Coding VM`)

The Web dialog asks the bot for the latest Ubuntu LTS base image offered by Hippius Cloud (picked with `hippius_vm_images`) and passes it an explicit bootstrap script to run over `hippius_vm_exec`. The table below is what each Web script installs on top of the base image:

| Preset | Installed by the Web bootstrap script |
|---|---|
| **Full-Stack Dev Box** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, Python 3 with `venv` and `pip`, Node.js 22 (NodeSource), and the `hipc` CLI. |
| **Rust** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, `pkg-config`, `libssl-dev`, the `rustup` stable toolchain (`cargo`, `clippy`, `rustfmt`), and the `hipc` CLI. |
| **Python/ML** | `git`, `gh`, `curl`, `jq`, `tmux`, `build-essential`, Python 3 with `venv` and `pip`, `uv`, and the `hipc` CLI. The Web script installs no ML framework (such as PyTorch). |
| **Clean Ubuntu Sandbox** | `git`, `gh`, `curl`, `jq`, `tmux`, and the `hipc` CLI. |
| **GPU Training Node** | Shown as coming soon; it cannot be launched yet. |

### Preset from the Mobile Companion (**VMs** tab)

The mobile app asks the bot for **Ubuntu 24.04 LTS** and sends a *description* of the stack to configure, not a script: the bot decides which commands to run, so check the result on the VM. The requested stacks are:

| Preset | Software requested from the bot |
|---|---|
| `fullstack` | Node.js 22, TypeScript, Python 3.12, Docker, and PostgreSQL client tools. |
| `rust` | `rustup` stable toolchain, Cargo, `clippy`, `rustfmt`, `pkg-config`, and `build-essential`. |
| `python_ml` | Python 3.12, `uv`, `venv`, **PyTorch CPU**, and scientific computing packages. |
| `sandbox` | Clean isolated environment with Git, OpenSSH, `curl`, and `jq`. |

### Vault-managed Ed25519 SSH & `hipc` CLI

- **Vault SSH keys:** `agentd` generates and seals an **Ed25519 SSH keypair** inside its vault (`hippius_ssh_key_ensure`), attaches only the public key at VM creation, and runs non-interactive commands via `hippius_vm_exec` over single-use `:443` WebSocket terminal tickets.
- **`hipc` CLI:** When the Web bootstrap script succeeds, every Web preset has the current `hipc` CLI (`0.17+`, [see CLI guide](/cli/usage)). The mobile stack requests do not ask for `hipc`: on a VM requested from the Mobile Companion, ask the bot to install it, or check `hipc --version`, before relying on it. With `hipc` available, agents can inspect infrastructure safely with `--dry-run` before requesting `--yes` approval:

```bash
hipc auth status
hipc billing balance
hipc compute vms list
hipc --dry-run compute vms create --flavor small --ssh-key-id 1 --open-ssh
```

Learn how Hippo gates high-impact commands and learns trusted patterns in [Approvals, Guardrails & Learned Autonomy](/use/hippo/approvals-and-autonomy).
