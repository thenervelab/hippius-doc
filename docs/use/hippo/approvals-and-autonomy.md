---
id: approvals-and-autonomy
title: Approvals, Guardrails & Learned Autonomy
sidebar_label: Approvals & Autonomy
description: How Hippo gates irreversible actions behind human approval, protects against prompt injection from untrusted content, learns trusted patterns, and stops bots with a kill switch.
keywords: [hippo, approvals, autonomy rules, kill switch, prompt injection, touched_untrusted]
---

Hippo bots act on your behalf, so every action that cannot be undone goes through a **human approval** step first. An Owner can then teach Hippo which recurring actions are safe to run without asking again.

## Irreversible actions need approval

Each tool call is classified by the policy engine of `agentd` in your CVM. Actions in these classes stop and wait in **Approvals** until a human decides:

| Class | Examples |
|---|---|
| `send` | Sending an email or posting a message outside the workspace |
| `publish` | Publishing content to a public channel |
| `delete` | Deleting files, cards, or remote resources |
| `external_share` | Creating an external share link to a file |
| Infrastructure | Creating or changing Hippius Cloud VMs and other billable resources |

### Three outcomes

| Outcome | Applies to |
|---|---|
| **Refused** | Purchases and payments in the browser (`browser_*` tools refuse them), and any tool matched by an **Always block** rule or a kill switch. |
| **Approval required** | The classes above, and any sensitive action in a task marked `touched_untrusted`. |
| **Never auto-approved by a learned rule** | See [What Always allow cannot cover](#what-always-allow-cannot-cover). These actions keep asking a human even after many approvals. |

### Prompt-injection protection

Emails, web pages, files, and messages from other bots are **untrusted content**. When a task reads such content, it is marked `touched_untrusted`. From then on, a sensitive action requested in that task always asks a human for approval, even if a learned rule would normally allow it, and the approval card shows that the task read untrusted content.

## Learned autonomy

When an approval card says **Approved N times before — make autonomous?** (`prior_approvals_count`), the Owner can pick:

- **Always allow** — the same tool on the same target runs without asking again.
- **Always block** — the same tool on the same target is refused automatically.

Rules are listed under **Learned autonomy** with their tool, target, bot, and number of matches. Each rule can be revoked in one click. Learned rules are managed through `GET /v1/autonomy-rules`, `POST /v1/autonomy-rules`, and `DELETE /v1/autonomy-rules/{id}`, and are restricted to the Owner, in person, on their own device.

### What Always allow cannot cover

An **Always allow** rule is only accepted for tools eligible for auto-approval. These are excluded, so they always ask a human:

- **Mandatory approval classes:** `delete` and `external_share`.
- **Billing and payment actions** (class `Payment`), such as creating a Hippius Cloud VM (`hippius_vm_create`).
- **Remote MCP tools**, whose behavior Hippo cannot verify.
- **Bot and team expansion:** `bot_create`, `team_create`, and `team_member_add`.

**Always block** rules can be set on every tool, including these.

## Kill switch

Any member can stop one bot or **all bots** at once, giving a reason (`POST /v1/kill-switch`). Only the Owner can release a kill switch. Releasing it does not restart tasks that already failed; you start them again yourself.

Next, see how teams work together in [Team Chat & Multiplayer Projects](/use/hippo/team-chat-and-multiplayer).
