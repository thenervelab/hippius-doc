---
id: bots-and-squads
title: Bots, Skills, Squads & Verified Memory
sidebar_label: Bots, Skills & Memory
description: Create specialized bots, install SKILL.md playbooks, schedule cron and HMAC webhook routines, bootstrap multi-model Dev (4 bots) and Marketing (2 bots) Squads, and validate durable team memory.
keywords: [hippo bots, dev squad, marketing squad, skills, routines, durable memory, cross-review]
---

import Unordered from '@site/src/components/Unordered';

Hippo separates general coordination from specialized execution so every agent operates with minimal tool surface area, scoped peer delegation, and independent review.

## Customizing specialist bots

Owners and members with write access can create and tune bots (`POST /v1/bots`, `PATCH /v1/bots/{bot}`):

<Unordered>
  <li><strong>Identity & persona:</strong> Custom name, deterministic vector avatar (<code>bot-face</code>), role, tone, preferred language, and permanent system instructions.</li>
  <li><strong>Least-privilege toolset (<code>tools</code>) & delegation (<code>peers</code>):</strong> A bot can only invoke tools explicitly listed in its <code>BotRights</code> entry and can only delegate or hand off tasks to bots listed in its <code>peers</code> set.</li>
  <li><strong>Organization:</strong> Assign a custom sidebar <code>category</code>, drag-and-drop <code>sort_order</code>, and <code>Team</code> or <code>Private</code> visibility.</li>
</Unordered>

## Skills catalog & scheduled Routines

- **Skills (`/skills`, `/v1/skills`):** Reusable `SKILL.md` playbooks defining step-by-step domain procedures and scoped `allowed_tools`. Install curated templates from the built-in catalog (`POST /v1/skills/marketplace/{template}/install`—such as `hipc-cloud-cli`, `hippius-pr-workflow`, or `security-cve-auditor`) or author custom workspace skills invocable via `/<slug>`.
- **Routines (`/routines`, `/v1/routines`):** Automate recurring tasks on a cron/interval schedule or via authenticated webhooks (`POST /v1/hooks/{id}`). Webhook deliveries verify HMAC signatures (`x-hippius-signature` with replay-window protection or GitHub `x-hub-signature-256`) before admitting a run, and respect the daily routine spend cap.

## Preconfigured Dev & Marketing Squads

From the **Board** (`/board`), `POST /v1/board/bootstrap-team` provisions idempotent multi-agent squads whose **default** main models come from different model families:

### Dev Squad (distinct default model families)

| Bot | Role | Responsibility |
|---|---|---|
| **Hippo** | Workspace Coordinator | Scopes goals, drafts milestone plans, routes tasks, and summarizes outcomes. |
| **Dev Coder** | Autonomous Engineer | Implements scoped code changes, runs unit/integration suites on Sandbox Worktrees or Coding VMs, and opens clean commits/PRs. |
| **Cross-Reviewer** | Second-Family Reviewer | Reviews diffs, edge cases, and test proof with a default main model from a **different family** than the `Dev Coder` default, to reduce shared blind spots. |
| **Security Auditor** | Third-Family Gatekeeper | When dispatched by the coordinator, runs the 5-pillar read-only security & CVE audit at the Merge Gate with a default main model from a **third family** (Anthropic / OpenAI / Google defaults). |

:::caution Model separation is a default, not a guarantee

Family separation applies to the **default main models** set when the squad is created. The default fallback chains overlap (for example, a coder fallback can be the reviewer's main model), and when the bots already exist the bootstrap keeps their configured `model_override` unless the bootstrap request explicitly names a model (which replaces it). A specialist with no `model_override` (tier only) receives the squad's default model for its role, even when the request names no model. The bootstrap repopulates an empty fallback chain with the default one, and a model promoted to primary is removed from `fallback_models`. Under BYOK, all attempts stay on the configured provider, so cross-family fallbacks do not switch providers (see [Getting Started](/use/hippo/getting-started#bring-your-own-key-byok)). Check each bot's settings after a bootstrap.

:::

### Marketing Squad (two bots)

The Marketing bootstrap creates or reuses **two** bots. Its QA slot (`qa_bot`) points to the same reviewer bot; no third bot is provisioned.

| Bot | Role | Responsibility |
|---|---|---|
| **Content Strategist** | Drafting Specialist | Turns campaign briefs and attached Hippius Drive media into channel-tailored copy (X, LinkedIn, Blog, Newsletter, Launch). |
| **Brand & Fact Reviewer** (`Brand Reviewer`) | Editorial, Fact & QA Gate | Verifies every technical claim, link, and tone guideline with a default main model from a different family than `Content Strategist`, before human approval. Also fills the squad's QA slot. |

### Growth workspace (`/growth`), separate from the squad

**Growth & Compliance** (`/growth`) is a work surface, not a bot of the Marketing Squad: it tracks campaign sources (`/v1/growth/sources`) and syncs qualified leads (`/v1/growth/leads`), with outbound publishing kept behind human approval.

## Durable Memory & validated learning loop

Hippo maintains a local encrypted memory store (`/memory`, `/v1/memory`) inside your CVM—never synced to `hippius-backend` or leaked into shared chat rooms:

<Unordered>
  <li><strong>Post-task learning proposals (off by default):</strong> This mechanism is separate from team memory and only runs when the workspace enables the learning loop (<code>AGENTCORE_LEARNING_LOOP_ENABLED</code>, disabled by default). When it is enabled, after non-trivial tasks, Hippo extracts concrete fact and procedure candidates (<code>GET /v1/tasks/&#123;task&#125;/learning-proposals</code>). Nothing becomes an active procedure until a member explicitly validates it (<code>POST /v1/memory/&#123;id&#125;/validate</code>) or rejects it (<code>/reject</code>).</li>
  <li><strong>Bounded recall & 24-hour consolidation:</strong> Task prompts recall at most <code>2,000</code> tokens of relevant validated memory. Every 24 hours, the background consolidator deduplicates entries, decays unused unverified items (<code>0.97^days</code>), and raises contradiction flags (<code>GET /v1/memory/flags</code>) for human resolution.</li>
  <li><strong>Full lifecycle control:</strong> Search (<code>/v1/memory/search</code>), inspect revision history (<code>/v1/memory/&#123;id&#125;/revisions</code>), forget individual memories or entire untrusted sources (<code>POST /v1/memory/forget</code>), and export/import workspace memory snapshots.</li>
</Unordered>

See how squads execute structured missions in [Kanban Studio & Projects](/use/hippo/kanban-workflows).
