---
id: getting-started
title: Getting Started with Hippo
sidebar_label: Getting Started
description: Provision your Hippo Confidential VM, sign in with Hippius SSO, organize bots with collapsible drag-and-drop categories, and configure primary, fallback, and BYOK models.
keywords: [hippo getting started, hippius sso, model_override, fallback_models, byok, bot categories]
---

import Unordered from '@site/src/components/Unordered';

This guide walks through launching your Hippo instance, signing in with Hippius SSO, organizing your workspace interface, and configuring per-bot model routing.

## 1. Launch your Hippo instance & sign in

Hippo is in controlled rollout. Several checks apply to every launch:

- **Service switch.** `AGENTCORE_ENABLED` is a setting of the Hippius service, not a per-account activation. When it is off, Hippo is unavailable to everyone.
- **Who is calling.** Eligibility is judged on the person making the request (currently Hippius staff and members of the Hippo beta group), not on the account acted in.
- **Target account.** The account in which the instance is launched must have Compute access.
- **Token rights.** The console API token must carry VM rights on that account (`admin` to launch, `viewer` to list).

1. **Ensure sufficient balance.** The instance is a Hippius Confidential VM billed from your Hippius account balance, plus metered router inference (spend limits in **Billing & VM**).
2. **Launch the instance from your Hippius account.** The launch is `POST /api/agentcore/instances/`, authorized by a console API token with VM admin rights. With the `hipc` CLI (signed in with a console API token):

   ```bash
   echo '{}' | hipc api POST /agentcore/instances/ --body-file - --yes
   ```

   An empty body uses the default flavor and enables VM backups. The Hippo image and its configuration are set by Hippius and refused in the body. The instance is launched **without an SSH key and without a public IP** (`public_ip` other than `false` is refused); it is reached only through the Hippius relay. The OAuth sessions of the Hippo apps are read-only here: they cannot launch an instance.
3. **Wait for `running`.** `hipc api GET /agentcore/instances/ --reveal` (or the Hippo app) lists the instance and its state.
4. **Open Hippo Web (`https://agent.hippicode.com`)** or the **Hippo Desktop** app and sign in with Hippius SSO (OAuth 2.0 Authorization Code + PKCE `S256`). The app finds your instances (`GET /api/agentcore/instances/?accounts=all`), opens the running one (or lets you pick when you have several), and connects to `agentd` through the relay.
5. **Link Hippius Cloud & Drive (optional).** From **Connections** (`/connectors`) or **Billing & VM**, connect your Hippius Cloud compute grant (`POST /api/agentcore/instances/{vm_id}/connect-hippius/`) and mount encrypted Hippius Drive folders (`/v1/drive/mounts`).

## 2. Navigate the Hippo workspace

The Hippo studio is organized around three responsive zones:

<Unordered>
  <li><strong>Left navigation sidebar:</strong> Lists <strong>Projects</strong> (with milestone progress rings), <strong>Team Chat</strong> (encrypted Matrix rooms when enabled), <strong>Bots</strong> grouped into <strong>collapsible categories</strong> that you can <strong>reorder via drag-and-drop</strong> (<code>category</code> and <code>sort_order</code>), plus workspace views: <strong>Board</strong> (<code>/board</code>), <strong>Screen</strong> (<code>/screen</code>), <strong>Skills</strong> (<code>/skills</code>), <strong>Routines</strong> (<code>/routines</code>), <strong>Memory</strong> (<code>/memory</code>), <strong>Growth</strong> (<code>/growth</code>), <strong>Approvals</strong> (<code>/approvals</code>), and <strong>Connections</strong> (<code>/connectors</code>).</li>
  <li><strong>Bot visibility (<code>Team</code> vs <code>Private</code>):</strong> Each bot declares <code>visibility: "team"</code> (shared with workspace members) or <code>visibility: "private"</code> (only its creator sees it in the bot list and can open, chat with, or configure it). Exception: the workspace kill-switch state is not filtered by visibility, so other members can see a private bot's identifier and switch history (see <a href="/use/hippo/approvals-and-autonomy#kill-switch">Kill switch</a>).</li>
  <li><strong>Collapsible right inspector panel:</strong> Displays live task steps (<code>GET /v1/tasks/&#123;task&#125;/steps</code>), tool inputs/outputs, verification proofs, and bot settings—and collapses in one click when you want a full-width conversation or Kanban view.</li>
  <li><strong>Header controls:</strong> Switch between <strong>Light</strong> and <strong>Dark</strong> themes, toggle <strong>English / Français</strong> localization, open <strong>Billing & VM</strong>, or trigger the emergency <strong>Stop all bots</strong> switch.</li>
</Unordered>

## 3. Configure models, fallbacks & BYOK

Each bot calls models through the Hippo inference router by default (`PATCH /v1/bots/{bot}`):

| Setting | API Field | Behavior |
|---|---|---|
| **Tier default** | `tier` (`strong` \| `cheap`) | Uses the workspace default model for reasoning-heavy (`strong`) or lightweight (`cheap`) tasks when no override is set. |
| **Primary model** | `model_override` | Pins a primary model from the router catalog. The router serves several model families, including Claude (Anthropic), GPT (OpenAI), and Gemini (Google) models. |
| **Ordered fallback chain** | `fallback_models` | Ordered list of backup models, ideally from distinct families. On the first attempt of a turn, if the primary model fails with an eligible error (timeout, rate limit, provider error), `agentd` moves to the next model in list order. This order describes the initial attempt only: when a turn is retried (for example after the response stream is cut mid-way), the chain is rotated and the retry can start directly on a fallback model instead of retrying the primary. |
| **Output ceiling** | `max_output_tokens` | Caps completion length per turn (defaults to `16,384` for general bots and `32,768` for specialist engineering/review bots). |

:::note Squad bootstrap and model changes can rewrite your settings
- **Explicit model in the bootstrap request:** that model replaces the existing bot's `model_override`.
- **No `model_override` on an existing specialist:** if the bot relies only on its `tier`, re-running the bootstrap sets `model_override` to the squad's default model for that role, even when the request names no model. Set an explicit `model_override` if you want to keep a tier-only bot unchanged, or check the bot settings after each bootstrap.
- **Fallbacks:** if a bot's `fallback_models` list is empty, the bootstrap repopulates it with the default chain. A model promoted to primary (by the bootstrap or by editing `model_override`) is removed from `fallback_models`, so the chain can get shorter: review it after changing the primary model.
:::

### Bring Your Own Key (BYOK)

BYOK bills model calls to your own provider account instead of the Hippo account (`GET`/`PUT /v1/llm-settings`). It does **not** bypass the Hippo router: for each model call, `agentd` sends the turn context **and your provider credential** (in the `x-agent-byok-credential` header) over HTTPS to the router, which can read both and calls the provider with your credential. Supported providers:

| Provider | Connector |
|---|---|
| SayGM | API key |
| Anthropic | API key or Anthropic OAuth |
| OpenAI | API key |

There is **no direct Google BYOK connector**: you cannot save a Google API key. Gemini models remain reachable with Hippo-managed routing, or under BYOK through a provider that serves them (SayGM can serve Gemini models with your SayGM key).

**Fallbacks under BYOK stay on your provider, not necessarily on one model family.** With BYOK, every attempt, including fallbacks, is sent to the provider of your configured connector with your key: only the model name changes. The chain can still move between model families when that provider serves them: with a SayGM key, a fallback from a Claude or GPT model to a Gemini model is sent to SayGM and is billed to your SayGM account. With an Anthropic key, a GPT fallback is sent to Anthropic, not to OpenAI, and fails. Put in `model_override` and `fallback_models` only models that your BYOK provider serves. With Hippo-managed routing, the router picks the provider of each model, so a chain can freely move from one family to another (for example Claude to GPT to Gemini).

**Spending limits do not apply to BYOK model calls.** The Hippo [spending limits](/use/hippo/usage-and-companion-apps#spending-limits) cover calls billed by Hippius. BYOK model calls are recorded at a Hippius cost of zero and keep running when a limit is reached; control them in your provider account (usage limits, budgets, or alerts where the provider offers them). Other Hippius-billed calls of the same task, such as web searches and page fetches, still count and are still stopped at the limit.

The provider key is stored at rest as a connector in the CVM vault. It is write-only and never appears in chat or in `GET` responses, but it is transmitted to the Hippo router with every model call, as described above. If the connector is revoked, calls fail closed until you update **LLM settings** or reconnect.

:::note Profile
BYOK is available on the **ordinary** instance profile only. The closed customer-held profile (ADR 0011) does not expose `/v1/llm-settings` and always uses the Hippo router.
:::

:::warning Never paste API keys into chat
Always save provider keys, GitHub tokens, or service logins through **Connections**, the inline **CVM Vault** credential card, or **Settings**—never inside a conversation message where prompt history is stored.
:::

Next, configure specialist agents and reusable playbooks in [Bots, Skills & Memory](/use/hippo/bots-and-squads).
