---
id: getting-started
title: Getting Started with Hippo
sidebar_label: Getting Started
description: Provision your Hippo Confidential VM, sign in with Hippius SSO, organize bots with collapsible drag-and-drop categories, and configure primary, fallback, and BYOK models.
keywords: [hippo getting started, hippius sso, model_override, fallback_models, byok, bot categories]
---

import Unordered from '@site/src/components/Unordered';

This guide walks through launching your Hippo instance, signing in with Hippius SSO, organizing your workspace interface, and configuring per-bot model routing.

## 1. Provision your Hippo instance & sign in

1. **Ensure sufficient workspace balance.** Hippo runs on a dedicated Hippius Confidential VM billed from your Hippius account balance, plus metered router inference usage (configurable in **Billing & VM**).
2. **Open Hippo Web (`https://agent.hippicode.com`)** or launch the **Hippo Desktop** app (`/download`).
3. **Authenticate via Hippius SSO.** Sign in through the OAuth 2.0 Authorization Code + PKCE (`S256`) flow. Once your workspace instance (`GET /api/agentcore/instances/`) reaches `running` and passes AMD SEV-SNP attestation, Hippo opens a direct authenticated session to `agentd` (`/v1/whoami`).
4. **Link Hippius Cloud & Drive (optional, 1 click).** From **Connections** (`/connectors`) or **Billing & VM**, connect your Hippius Cloud compute grant (`POST /api/agentcore/instances/{vm_id}/connect-hippius/`) and mount encrypted Hippius Drive folders (`/v1/drive/mounts`).

## 2. Navigate the Hippo workspace

The Hippo studio is organized around three responsive zones:

<Unordered>
  <li><strong>Left navigation sidebar:</strong> Lists <strong>Projects</strong> (with milestone progress rings), <strong>Team Chat</strong> (encrypted Matrix rooms when enabled), <strong>Bots</strong> grouped into <strong>collapsible categories</strong> that you can <strong>reorder via drag-and-drop</strong> (<code>category</code> and <code>sort_order</code>), plus workspace views: <strong>Board</strong> (<code>/board</code>), <strong>Screen</strong> (<code>/screen</code>), <strong>Skills</strong> (<code>/skills</code>), <strong>Routines</strong> (<code>/routines</code>), <strong>Memory</strong> (<code>/memory</code>), <strong>Growth</strong> (<code>/growth</code>), <strong>Approvals</strong> (<code>/approvals</code>), and <strong>Connections</strong> (<code>/connectors</code>).</li>
  <li><strong>Bot visibility (<code>Team</code> vs <code>Private</code>):</strong> Each bot declares <code>visibility: "team"</code> (shared with workspace members) or <code>visibility: "private"</code> (visible only to its creator).</li>
  <li><strong>Collapsible right inspector panel:</strong> Displays live task steps (<code>GET /v1/tasks/&#123;task&#125;/steps</code>), tool inputs/outputs, verification proofs, and bot settings—and collapses in one click when you want a full-width conversation or Kanban view.</li>
  <li><strong>Header controls:</strong> Switch between <strong>Light</strong> and <strong>Dark</strong> themes, toggle <strong>English / Français</strong> localization, open <strong>Billing & VM</strong>, or trigger the emergency <strong>Stop all bots</strong> switch.</li>
</Unordered>

## 3. Configure models, multi-family fallbacks & BYOK

Each bot routes LLM calls through the attested Hippo router or your own provider keys stored in the CVM vault (`PUT /v1/llm-settings`, `PATCH /v1/bots/{bot}`):

| Setting | API Field | Behavior |
|---|---|---|
| **Tier default** | `tier` (`strong` \| `cheap`) | Uses the workspace default model for reasoning-heavy (`strong`) or lightweight (`cheap`) tasks when no override is set. |
| **Primary model** | `model_override` | Pins a specific primary model for the bot (Anthropic, OpenAI, or Google model families). |
| **Ordered fallback chain** | `fallback_models` | Ordered list of backup models across distinct model families (Anthropic, OpenAI, Google). If the primary provider times out or rate-limits, `agentd` fails over in exact list order. |
| **Output ceiling** | `max_output_tokens` | Caps completion length per turn (defaults to `16,384` for general bots and `32,768` for specialist engineering/review bots). |
| **Bring Your Own Key (BYOK)** | `/v1/llm-settings` & `/v1/vault/credentials` | Seal your own Anthropic, OpenAI, or Google API keys directly inside the CVM's LUKS-encrypted vault. Keys are write-only and never appear in chat logs or `GET` responses. |

:::warning Never paste API keys into chat
Always save provider keys, GitHub tokens, or service logins through **Connections**, the inline **CVM Vault** credential card, or **Settings**—never inside a conversation message where prompt history is stored.
:::

Next, configure specialist agents and reusable playbooks in [Bots, Skills & Memory](/use/hippo/bots-and-squads).
