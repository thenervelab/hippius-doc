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

Open **Screen** (`/screen`) in Hippo Web to view and control the Wayland desktop running inside your workspace CVM over an authenticated WebSocket (VNC) stream. The Desktop app has a native **Screen** page for status and handoff, but it does not embed the VNC stream: it opens the Web session in your browser (see [Desktop: open the interactive screen first](#desktop-open-the-interactive-screen-first)). Two different routes and two different tickets are involved:

- **Public ticket and WebSocket route (Hippius backend):** your app calls `POST /api/agentcore/instances/{vm_id}/agent-sockets/` with the body `{"kind": "screen", "mode": "view"}` (watch only) or `{"kind": "screen", "mode": "control"}` (keyboard and mouse; role **Member** or above). The backend answers `201 Created` with three fields: `ticket` (single-use), `expires_in` (the ticket lifetime in seconds; rely on this value rather than assuming a fixed duration), and `url`, a **relative path** of the form `/ws/agentcore/instances/{vm_id}/agent/screen/relay/?ticket=…`. The app resolves that path against the backend origin (switching `https` to `wss`) and, before connecting, checks that the resolved URL has the expected backend origin and the screen relay path of **this** instance, no credentials or fragment, and a single `ticket` query parameter equal to the returned `ticket`. If any check fails, the app refuses to connect.
- **Internal `agentd` ticket:** to issue that socket URL, the backend itself calls `agentd`'s `POST /v1/screen/ticket` and keeps the internal ticket; it never gives it to your app. The public proxy refuses any direct app call to `/v1/screen/ticket`. If `agentd` refuses (for example no display available), the backend relays that refusal.
- **Internal `agentd` route:** the backend relay forwards the WebSocket connection to `agentd`'s own `/v1/screen/relay` endpoint inside the CVM. Apps never call this internal route directly. Status and actions use `GET /v1/screen`, `POST /v1/screen/control`, and `POST /v1/screen/open-url`.

:::warning What the relay can see in `/screen`
On the ordinary profile (used by every current Hippo app), the `/screen` stream goes through the Hippius backend relay (public route `/ws/agentcore/instances/{vm_id}/agent/screen/relay/`, forwarded to `agentd`'s internal `/v1/screen/relay`), which forwards the binary RFB (VNC) frames in **both directions**. The stream is **not** end-to-end encrypted between your app and the CVM: the relay can read the screen images **and your keyboard and mouse input**, including anything you type while signing in to GitHub, Gmail, or Google Calendar (passwords, one-time codes). Only the cookies that result from the sign-in stay in the CVM's browser profile. "No external OAuth secret" means you do not configure an OAuth app or hand over a token; it does not make the stream confidential from the relay. See [What leaves the CVM](/use/hippo/overview#what-leaves-the-cvm).
:::

<Unordered>
  <li><strong>Human ↔ bot handoff (<code>POST /v1/screen/control</code>):</strong> Two conditions apply. (1) Your role must be <strong>Member</strong> or above; a <strong>Viewer</strong> can watch the screen but cannot take control. (2) You must have a <strong>control session</strong> open: the <code>/screen</code> stream connected in control mode by that same member. The role alone is not enough: calling the API without an open control session returns a conflict (<code>no open control session of this member</code>), even when the bot is idle. This guarantees that control returns to the bot when your last control session closes. In Hippo Web, the <strong>Take control</strong> button in <code>/screen</code> works because that page has already opened the stream in control mode. In Desktop, the native <strong>Take Control</strong> button only sends the request: open the interactive screen in your browser first (see below).<br/>If the bot is idle, control is granted right away. If a bot action holds the screen, the request is pending (<code>ClientRequested</code>) and <strong>immediately revokes the bot's current screen lease</strong>: new bot <code>{"browser_*"}</code> and <code>{"screen_*"}</code> calls are refused (<code>client has control</code>). Keep two things apart: an operation <strong>already sent</strong> to the browser or desktop (a click, a keystroke batch) may still complete, but the <strong>rest of the action</strong> is not guaranteed: any later step that re-checks its lease fails and the action stops partway. Control passes to you when the action releases the screen or when the request timeout expires, whichever comes first. After taking over, check the page state before continuing.</li>
  <li><strong>1-click GitHub, Gmail & Google Calendar sign-in:</strong> Launch <code>https://github.com/login</code>, <code>https://mail.google.com/</code>, or <code>https://calendar.google.com/</code> via the quick-connect bar (<code>POST /v1/screen/open-url</code>) and sign in once. The resulting session cookies are stored inside the CVM's LUKS-encrypted browser profile, and you do not configure any external OAuth app or hand over a token. What you type during the sign-in still crosses the relay (see the warning above). Signing into Google once authenticates both Gmail and Google Calendar.</li>
  <li><strong>Batch form & multi-box entry:</strong> Bots fill multi-input forms in a single action using <code>browser_type</code> batch <code>fields</code> (up to 32 CSS selectors per call) or inject CVM Vault logins and RFC 6238 6-digit TOTP codes on exact-match <code>https://</code> origins via <code>browser_fill_credential</code> without ever exposing secret values to the LLM. Password fields and payment/checkout buttons remain blocked to raw model text entry.</li>
</Unordered>

### Desktop: open the interactive screen first

The native **Screen** page of the Desktop app shows the screen status and the handoff buttons (**Take Control**, **Cancel Request**, release, resume). It is not a VNC viewer and does not open a control session by itself. To take control from Desktop, follow this order:

1. Click **Open Interactive Screen in Browser**. Desktop opens Hippo Web in your default browser at `/bots/{bot}/screen` if a bot is selected in Desktop, or at the site root otherwise. The link does **not** carry the instance ID: the browser opens whichever instance is currently selected in Hippo Web.
2. In the browser, check that you are on **the same instance** and signed in as **the same member** as in Desktop (role Member or above); switch instance or open the bot's screen if needed. Then wait until that browser session is connected in **control** mode.
3. Then click **Take Control** (in the browser page or on the Desktop page).

Being signed in as the same member is not enough: a control session open on another instance does not count. If you click **Take Control** on the Desktop page without an open browser control session on the targeted instance, the request fails with a conflict (`no open control session of this member`), even when the bot is idle.

## GitHub CLI (`gh`) access on a Coding VM

When a bot needs `gh` or `git push` on a Coding VM, there are two distinct paths. They do not offer the same guarantees.

### Device-code flow (no PAT to provide)

1. On the Coding VM, the bot runs `gh auth login -h github.com -p https -w` non-interactively and captures the 8-character device code.
2. In `/screen`, the already signed-in GitHub session opens `https://github.com/login/device` and the code is entered there.

Nobody types or pastes a Personal Access Token: the GitHub token is issued by GitHub directly to `gh` on the Coding VM. "Zero secret" here means only that you do not provide a PAT; it is not a claim about the relay.

### CVM Vault credential prompt (you enter a new secret)

If the device-code flow is not possible, the bot can open an inline **CVM Vault** credential prompt (for example a GitHub PAT with `auto_provision: "coding_vms_gh"`). The values you type are sent to `agentd` in the JSON body of the request. On the ordinary profile this request goes through the Hippius backend relay, which terminates TLS and can read that body before forwarding it (see [Overview](/use/hippo/overview)).

:::caution Scope of `coding_vms_gh`: the PAT does not stay in the CVM
Read this before you save a PAT with `auto_provision: "coding_vms_gh"`. Two different things happen:

1. **Storage in the vault.** The PAT is sealed in the CVM vault. It is not returned in `GET` responses and is not placed in prompts.
2. **Transmission to `gh`.** `agentd` then sends the PAT in clear text over SSH stdin to `gh auth login --with-token` on **every eligible Coding VM that is already running**, not only on the VM the bot asked about. Later, when a bot runs `hippius_vm_exec` from an untainted task on **another verified Coding VM** of the workspace that does not have it yet, `agentd` provisions it there too. Each of those VMs then holds its own copy of the token in its `gh` configuration.

Give the PAT the narrowest scope and the shortest expiry that the work needs.
:::

**Revoking access.** Deleting the credential from the CVM Vault removes the vault entry and its local references, so no new VM gets the token. It does **not** revoke the PAT at GitHub, and it does **not** sign `gh` out on Coding VMs that already received it. To cut access, **revoke the PAT in GitHub** (*Settings → Developer settings → Personal access tokens*). You can also run `gh auth logout` on each VM or delete those VMs.

## Dedicated Coding VMs

Coding VMs are confidential compute VMs tracked per workspace instance (`GET /api/agentcore/instances/{vm_id}/coding-vms/`). The VM is always created by a bot, in the same sequence from every surface:

1. **Request.** In Hippo Web, an **Owner** clicks **`+ VM`** (the button is shown to Owners only). In the Mobile Companion, the **VMs** tab offers **`+ New Coding VM`**; the button is not filtered by role, but it only submits an ordinary task to a bot. Neither creates the VM directly: they send a task to a bot asking it to call `hippius_vm_create` with the chosen preset, name, and region, and return the task. A bot can also decide to request a VM during a Kanban mission.
   - **Prerequisite — Owner role.** `hippius_vm_create`, `hippius_vm_action`, and `hippius_vm_exec` require the task to run under the **Owner** role. A task started by a Member (for example from the mobile button) is refused by the policy engine **before** any approval is created; this is a role check, not an approval decision. Read-only tools (`hippius_vm_list`, `hippius_vm_get`, flavors, images) need Member or above.
2. **Approval.** For a task under the Owner role, creating a VM is a billing action: `hippius_vm_create` waits in **Approvals** for a human decision and cannot be covered by an **Always allow** rule (see [Approvals & Autonomy](/use/hippo/approvals-and-autonomy)).
3. **Creation.** Once approved, the bot calls `hippius_vm_create`. The VM is created and recorded in the workspace inventory immediately, and billing starts from that point.
4. **Setup.** The bot then waits for the VM to run and applies the preset bootstrap over `hippius_vm_exec`. By default `hippius_vm_exec` needs its own Owner approval, separate from the creation approval, so the task can pause again in **Approvals**.

A **created** VM is not necessarily a **ready** VM. If boot or setup fails (or the setup approval is rejected), the task fails but the VM is not removed: it still exists and is still billed. Before retrying a failed task, check the Coding VM list (or `hipc` / Hippius Cloud) and reuse, stop, or delete the existing VM instead of creating a duplicate.

Hippius Cloud ignores `cloud_init` at launch, so software is always installed after boot over `hippius_vm_exec`. The Web and mobile requests do **not** follow the same procedure.

### Preset from Hippo Web (`+ VM`)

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
