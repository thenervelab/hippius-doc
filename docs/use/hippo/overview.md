---
id: overview
title: Hippo — Confidential AI Agents
sidebar_label: Overview & Architecture
description: Dedicated AMD SEV-SNP Confidential VM per Hippo instance, LUKS disk encryption, customer-held keys (ADR 0011), signed and chained audit journal exported to an S3 Object Lock (WORM) bucket, required by release builds, and Web, macOS Desktop, and Mobile Companion access.
keywords: [hippo, confidential ai agents, amd sev-snp, luks, vcek, customer-held keys, worm audit]
---

import Unordered from '@site/src/components/Unordered';

**Hippo** runs autonomous AI agents for personal and team workspaces inside a dedicated **AMD SEV-SNP Confidential Virtual Machine (CVM)**. The workspace state (conversations, vault credentials, browser profile, memory, and Kanban) is stored inside that CVM, in hardware-encrypted memory and on a LUKS-encrypted disk. Model inference is the exception: the context a bot needs for a turn is sent to the model provider (see [What leaves the CVM](#what-leaves-the-cvm)).

:::info Controlled rollout
Hippo instances are provisioned behind a service-wide switch (`AGENTCORE_ENABLED`) plus per-caller eligibility. Project multiplayer invites require project activation (`AGENTCORE_PROJECTS_ENABLED`), and integrated Matrix Team Chat (`AGENTCORE_TEAM_CHAT_ENABLED`) is currently scoped to the internal Hippius team in v1.
:::

## One Confidential VM per instance

Unlike multi-tenant agent platforms that pool prompts, browser cookies, and API tokens in shared application servers, Hippo provisions **one dedicated Confidential VM (`agentd`) per Hippo instance**. The isolation boundary is the instance, not the account: one Hippius account can host several Hippo instances, and each one has its own CVM, its own vault, and its own backup root and WORM audit prefix (two instances of the same account never share them). In this documentation, **workspace** means the space of one instance: its bots, members, Kanban, memory, and Coding VMs.

```mermaid
flowchart LR
  Client["Web · macOS Desktop · Mobile Companion<br/>(OAuth 2.0 + PKCE S256)"]
  Relay["Hippius backend relay<br/>(/api/agentcore/)"]
  Router["Hippo inference router"]
  Providers["Model providers"]
  subgraph CVM["Dedicated Workspace CVM (AMD SEV-SNP)"]
    Agentd["agentd Runtime & Policy Engine"]
    Vault["Encrypted Vault (LUKS)<br/>root-key custody depends on profile"]
    Screen["Isolated Browser & Wayland Desktop (/screen)"]
    Store["SQLite Store · Memory · Kanban"]
  end
  Buckets["Scoped S3 Buckets<br/>(Encrypted Backup + Object Lock WORM audit export)"]

  Client <-->|"Ordinary profile: HTTPS / WSS, TLS terminated by the relay"| Relay
  Relay <-->|"Ordinary profile: mTLS via ssh-bridge, relay reads plaintext JSON"| Agentd
  Client -.->|"Closed profile (ADR 0011): attested tunnel only, relay sees ciphertext; not used by current apps"| Agentd
  Agentd --- Vault
  Agentd --- Screen
  Agentd --- Store
  Agentd -->|"Scoped hip_* sub-tokens"| Buckets
  Agentd -->|"Per-turn model context"| Router
  Router --> Providers
```

### Security guarantees

<Unordered>
  <li><strong>Hardware memory encryption (AMD SEV-SNP + VCEK attestation).</strong> The hypervisor and host OS cannot read guest memory. At boot, the processor signs an attestation report that is verified against the AMD Versioned Chip Endorsement Key (<code>VCEK</code>) chain before disk keys or credentials are released.</li>
  <li><strong>LUKS-encrypted persistent storage.</strong> SQLite tasks, bot instructions, browser profile, learned memory, and the encrypted vault live on a LUKS volume inside the CVM.</li>
  <li><strong>Secrets are sealed in the CVM vault (with stated exceptions).</strong> Connector secrets, SSH Ed25519 keys, and BYOK model keys are sealed at rest in the vault of the CVM (a BYOK key is still sent to the Hippo router with each model call, see <em>Inference</em> below). They are not stored on <code>hippius-backend</code>, never returned in plaintext by <code>GET</code> responses, and never placed in prompts or chat history. Encryption at rest does not make the relay blind when you <em>enter</em> a new secret: on the ordinary profile, the values typed in a CVM Vault prompt travel in a request body that the relay can read before it reaches <code>agentd</code>. A GitHub PAT saved with <code>auto_provision: "coding_vms_gh"</code> also leaves the CVM: <code>agentd</code> sends it over SSH to <code>gh</code> on the workspace's eligible Coding VMs (see <a href="/use/hippo/screen-and-coding-vms#cvm-vault-credential-prompt-you-enter-a-new-secret">Screen &amp; Coding VMs</a>). Customer custody of the vault root key applies only to the closed profile (see the table below).</li>
  <li><strong>Signed audit journal and WORM export.</strong> Tool actions, approvals, kill switches, spend-cap refusals, and other events are appended to a local journal in which every entry is signed by the CVM audit key and chained to the previous one (<code>GET /v1/audit/trust-root</code>). <strong>Separately</strong>, the journal is exported in batches to a WORM audit bucket, where <strong>S3 Object Lock</strong> (COMPLIANCE) keeps the exported objects immutable for the retention period, 365 days by default (configurable). The local journal and the export are two different things, and the export is not optional in a release build: <code>agentd</code> checks the bucket at startup, once the vault is open and before any action runs. Three outcomes are distinct: (1) <strong>configuration error</strong> — a release build <strong>refuses to start</strong> when no audit bucket is configured or when the bucket credentials cannot be read from the vault; (2) <strong>WORM bucket unavailable</strong> with a valid configuration (bucket unreachable, write refused, or objects not kept under a compliance lock) — <code>agentd</code> retries within a <strong>150-second retry budget</strong> (the budget is checked between attempts and does not interrupt a check in progress, so the last attempt can finish after 150 s), and only if every attempt fails does it enter <strong>locked mode</strong> with the reason <code>audit_unavailable</code>, doing no work until it restarts; (3) <strong>broken journal continuity</strong> (the chain or its root does not verify) — <code>agentd</code> enters locked mode immediately with the distinct reason <code>audit_continuity</code>, without any retry. Running on the local journal alone is a development-build behaviour only (it logs a warning).</li>
</Unordered>

### Key custody by profile

Hippo instances run in one of two profiles:

| | Ordinary profile | Closed customer-held profile (ADR 0011) |
|---|---|---|
| Availability | Default instance | Restricted launch (`closed`), not generally available |
| Disk and vault keys | Released to the attested CVM by the key broker | Derived from a **root key that exists only on the owner's devices**. The CVM receives only a derived state key for the current generation, from which it derives its disk, vault, and manifest keys. |
| Backups | VM backups on | No VM-level backups; encrypted backups use a backup key pair whose **private key never reaches the CVM** |
| Recovery | Restore from VM backups | 24-word recovery phrase of the root key, held by the owner |
| What the backend relay can read | Request and response bodies in plaintext: it terminates TLS, reads the JSON body, and issues a fresh `agentd` token per request | Ciphertext only (plus sizes and timing): the client verifies the CVM attestation and opens an end-to-end encrypted channel |
| BYOK model keys | Available | Not available (see [Getting Started](/use/hippo/getting-started#3-configure-models-fallbacks--byok)) |

### What leaves the CVM

<Unordered>
  <li><strong>Client ↔ CVM, ordinary profile.</strong> Hippo Web, Desktop, and Mobile reach <code>agentd</code> through the Hippius backend relay (<code>/api/agentcore/instances/&#123;vm_id&#125;/agent/…</code>) after Hippius SSO, over authenticated HTTPS and WebSocket connections. The relay terminates TLS, reads the JSON request body, and forwards it to <code>agentd</code> over mTLS through the ssh-bridge with a fresh <code>agentd</code> token per request (your client credentials are never forwarded). mTLS protects the hop between the backend and the CVM; it does <strong>not</strong> make the relay blind, so Hippius can read what transits the relay. This includes the <code>/screen</code> stream: the relay forwards the RFB (VNC) frames in both directions, so it can see the screen <strong>and the keyboard and mouse input</strong> you send, such as what you type while signing in to a website in <code>/screen</code>.</li>
  <li><strong>Client ↔ CVM, closed profile (ADR 0011).</strong> A closed-profile instance is reachable <strong>only</strong> through the attested byte tunnel (<code>ws/agentcore/instances/&#123;vm_id&#125;/tunnel/</code>): the client verifies the CVM attestation and code version, then opens an end-to-end encrypted channel to <code>agentd</code>, and the relay only sees ciphertext, sizes, and timing. The backend refuses every ordinary relay path for these instances (HTTP <code>409</code> <code>agentcore-customer-held</code>, WebSocket close <code>4009</code>).</li>
</Unordered>

:::caution Closed profile: client support
The current Hippo Web, Desktop, and Mobile Companion apps use the ordinary SSO relay path only. Web and Mobile hide closed-profile instances from their instance list, and the relay refuses them. The attested tunnel exists as a client library, but no official Hippo app uses it yet. Until one does, the features described in these guides (bots, Kanban, `/screen`, Team Chat, multiplayer projects, mobile approvals) are **not available** on a closed-profile instance through the official apps.
:::

<Unordered>
  <li><strong>Inference.</strong> For each model turn, <code>agentd</code> sends the context needed for that turn (instructions, conversation, tool results) to the Hippo inference router, which forwards it to the model provider serving the selected model. BYOK does <strong>not</strong> bypass the router: with BYOK set, <code>agentd</code> still sends the turn context to the router and also sends your provider credential to it over HTTPS (in the <code>x-agent-byok-credential</code> header), and the router calls the provider on your account. Apart from this BYOK credential, vault secrets are not part of the request. The router is not attested, so in both profiles whoever operates the router can read the model context and influence tool calls through model responses; the closed profile does not change this.</li>
  <li><strong>GitHub PAT on Coding VMs.</strong> A GitHub PAT saved in the CVM Vault with <code>auto_provision: "coding_vms_gh"</code> is sent over SSH stdin to <code>gh</code> on every eligible running Coding VM of the workspace, and later to other verified Coding VMs when an untainted <code>hippius_vm_exec</code> runs there. Each VM keeps its own copy. Deleting the vault entry does not revoke the PAT at GitHub; revoke it there to cut access (see <a href="/use/hippo/screen-and-coding-vms#cvm-vault-credential-prompt-you-enter-a-new-secret">Screen &amp; Coding VMs</a>).</li>
  <li><strong>Backups and audit.</strong> Encrypted backups go to the instance's own buckets with scoped tokens; the signed audit journal is exported to a WORM (Object Lock COMPLIANCE) audit bucket, which a release build requires to start.</li>
</Unordered>

## Multi-platform access (zero client secrets)

All three official Hippo clients use the ordinary profile path described above and authenticate through the Hippius OpenID Connect provider using **OAuth 2.0 Authorization Code + mandatory PKCE (`S256`)** (RFC 8252 / RFC 9700) with scope `agentcore`—never embedding a client secret:

| Client | OAuth `client_id` | Redirect URI & Transport | Primary Use |
|---|---|---|---|
| **Hippo Web** | `agent-web` | `https://agent.hippicode.com/auth/callback` | Full workspace studio: Bots, Projects, Dev/Marketing Kanban, `/screen` live VNC, Skills, Routines, Memory, Team Chat, and Billing & VM. |
| **Hippo Desktop (macOS)** | `agent-desktop` | Loopback `http://127.0.0.1/callback` or `http://[::1]/callback` (ephemeral port) | Universal macOS `.dmg` native GPUI client (`/download`) that keeps the Hippius SSO refresh token in the OS keychain to restore your sign-in. This restores the SSO session only: it does not recover Team Chat (Matrix) E2EE keys, which the Owner restores with the Matrix recovery key (see [Team Chat](/use/hippo/team-chat-and-multiplayer)). |
| **Hippo Companion (iOS & Android)** | `hippo-companion` | Custom URI scheme `hippo-companion://auth/callback` | Mobile supervision: bots, Kanban boards, approvals, Coding VMs, and the Team Chat room list (see [Mobile Companion](/use/hippo/usage-and-companion-apps#mobile-companion-ios--android)). |

## Explore the Hippo guides

<Unordered>
  <li><a href="/use/hippo/getting-started">Getting Started</a> — Deploy your Hippo CVM, sign in with Hippius SSO, organize bots in the sidebar, and configure primary/fallback models or BYOK keys.</li>
  <li><a href="/use/hippo/bots-and-squads">Bots, Skills & Memory</a> — Customize specialist bots, install Skills, schedule Routines, bootstrap Dev and Marketing Squads, and validate learned memories.</li>
  <li><a href="/use/hippo/kanban-workflows">Kanban Studio & Projects</a> — Run milestone-based Projects and autonomous Dev and Marketing pipelines with multi-model cross-review.</li>
  <li><a href="/use/hippo/screen-and-coding-vms">Confidential Screen & Coding VMs</a> — Sign in to GitHub, Gmail, and Google Calendar inside <code>/screen</code> and launch dedicated Coding VMs.</li>
  <li><a href="/use/hippo/approvals-and-autonomy">Approvals, Guardrails & Learned Autonomy</a> — Control irreversible effects, untrusted-content tainting, learned autonomy rules, and kill switches.</li>
  <li><a href="/use/hippo/team-chat-and-multiplayer">E2EE Team Chat & Multiplayer Invites</a> — Collaborate in Megolm-encrypted Matrix channels and invite teammates or external guest bots via Email or Substrate SS58 address.</li>
  <li><a href="/use/hippo/usage-and-companion-apps">Spend Caps, Desktop & Mobile Companion</a> — Set monthly, routine-daily, and per-task router spend caps and pair the macOS and mobile apps.</li>
</Unordered>
