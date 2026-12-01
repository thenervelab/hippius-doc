---
id: overview
title: Hippo — Confidential AI Agents
sidebar_label: Overview & Architecture
description: Dedicated AMD SEV-SNP Confidential VM per workspace, LUKS disk encryption, customer-held keys (ADR 0011), WORM audit journal, and Web, macOS Desktop, and Mobile Companion access.
keywords: [hippo, confidential ai agents, amd sev-snp, luks, vcek, customer-held keys, worm audit]
---

import Unordered from '@site/src/components/Unordered';

**Hippo** runs autonomous AI agents for personal and team workspaces inside a dedicated **AMD SEV-SNP Confidential Virtual Machine (CVM)**. Every bot conversation, vault credential, browser session, memory store, and Kanban workflow stays encrypted in hardware-isolated memory and on a LUKS-encrypted disk whose keys belong to your instance.

:::info Controlled rollout
Hippo instances are provisioned per workspace behind workspace activation (`AGENTCORE_ENABLED`). Project multiplayer invites require project activation (`AGENTCORE_PROJECTS_ENABLED`), and integrated Matrix Team Chat (`AGENTCORE_TEAM_CHAT_ENABLED`) is currently scoped to the internal Hippius team in v1.
:::

## One Confidential VM per workspace

Unlike multi-tenant agent platforms that pool prompts, browser cookies, and API tokens in shared application servers, Hippo provisions **one dedicated Confidential VM (`agentd`) per workspace**:

```mermaid
flowchart LR
  Client["Web · macOS Desktop · Mobile Companion<br/>(OAuth 2.0 + PKCE S256)"]
  Relay["Hippius Relay & Router<br/>(/api/agentcore/)"]
  subgraph CVM["Dedicated Workspace CVM (AMD SEV-SNP)"]
    Agentd["agentd Runtime & Policy Engine"]
    Vault["Customer-Held Encrypted Vault (LUKS)"]
    Screen["Isolated Browser & Wayland Desktop (/screen)"]
    Store["SQLite Store · Memory · Kanban"]
  end
  Buckets["Scoped S3 Buckets<br/>(Encrypted Backup + 365-day WORM Audit)"]

  Client <-->|"Authenticated HTTPS / WSS"| Relay
  Relay <-->|"mTLS / Attested Tunnel"| Agentd
  Agentd --- Vault
  Agentd --- Screen
  Agentd --- Store
  Agentd -->|"Scoped hip_* sub-tokens"| Buckets
```

### Security guarantees

<Unordered>
  <li><strong>Hardware memory encryption (AMD SEV-SNP + VCEK attestation).</strong> The hypervisor and host OS never read guest memory. At boot, the processor signs an attestation report verified against the AMD Versioned Chip Endorsement Key (<code>VCEK</code>) chain before disk keys or network credentials are released.</li>
  <li><strong>LUKS-encrypted persistent storage & crypto-erasure.</strong> All state inside the CVM (SQLite tasks, bot instructions, browser profile, learned memory, and the encrypted vault) lives on a LUKS volume. Deleting an instance destroys its keys so disk blocks cannot be recovered.</li>
  <li><strong>Customer-held keys (ADR 0011).</strong> In the closed customer-held profile (<code>agentcore-closed</code>), launch parameters measure only the deterministic workspace <code>account_id</code> (UUIDv5 derived from the owner's <code>acct_...</code> handle) and two instance-specific buckets (<code>hippius-agentcore-&lt;stem&gt;-backup</code> and <code>hippius-agentcore-&lt;stem&gt;-audit</code>). All connector secrets, SSH Ed25519 keys, and BYOK model keys remain sealed inside the guest CVM vault—never stored on <code>hippius-backend</code>, never returned in plaintext in <code>GET</code> responses, and never injected into LLM prompts.</li>
  <li><strong>Immutable WORM audit journal.</strong> Every tool invocation, approval decision, autonomy rule match, and policy refusal is signed by the CVM's audit key (<code>GET /v1/audit/trust-root</code>) and shipped to the instance's dedicated audit bucket under a <strong>365-day S3 Object Lock COMPLIANCE</strong> retention policy.</li>
</Unordered>

## Multi-platform access (zero client secrets)

All three official Hippo clients authenticate through the Hippius OpenID Connect provider using **OAuth 2.0 Authorization Code + mandatory PKCE (`S256`)** (RFC 8252 / RFC 9700) with scope `agentcore`—never embedding a client secret:

| Client | OAuth `client_id` | Redirect URI & Transport | Primary Use |
|---|---|---|---|
| **Hippo Web** | `agent-web` | `https://agent.hippicode.com/auth/callback` | Full workspace studio: Bots, Projects, Dev/Marketing Kanban, `/screen` live VNC, Skills, Routines, Memory, Team Chat, and Billing & VM. |
| **Hippo Desktop (macOS)** | `agent-desktop` | Loopback `http://127.0.0.1/callback` or `http://[::1]/callback` (ephemeral port) | Universal macOS `.dmg` native GPUI client (`/download`) with OS-keychain-backed session and silent Matrix E2EE recovery. |
| **Hippo Companion (iOS & Android)** | `hippo-companion` | Custom URI scheme `hippo-companion://auth/callback` | Mobile supervision: Bots chat, Coding VM launches, Kanban review, E2EE Team Chat, and 1-tap human approvals on the go. |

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
