---
id: approvals-and-autonomy
title: Approvals, Guardrails & Learned Autonomy
sidebar_label: Approvals & Autonomy
description: How Hippo gates irreversible actions behind human approval, protects against prompt injection from untrusted content, learns trusted patterns, and stops bots with a kill switch.
keywords: [hippo, approvals, autonomy rules, kill switch, prompt injection, touched_untrusted]
---

Hippo bots act on your behalf, so under the default policy every action that cannot be undone goes through a **human approval** step first. An Owner can then teach Hippo which recurring actions are safe to run without asking again.

## Irreversible actions need approval

Each tool call is classified by the policy engine of `agentd` in your CVM. By default, read-only and reversible actions run, and irreversible actions stop and wait in **Approvals** until a human decides. The default policy treats these classes as irreversible:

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
| **Refused** | Purchases and payments in the browser (`browser_*` tools refuse them), and any tool matched by an **Always block** rule, a deny rule of the base policy, or a kill switch. |
| **Approval required** | What the base policy asks for: irreversible actions by default (including the classes above), and remote MCP tools. `delete` and `external_share` are **mandatory approval classes**: even a policy rule set to allow them is turned back into an approval request. |
| **Allowed** | Read-only and reversible actions under the default policy, and actions covered by an eligible **Always allow** rule (see below). |

### Prompt-injection protection

Emails, web pages, files, and messages from other bots are **untrusted content**. When a task reads such content, Hippo records it in two ways:

- **`touched_untrusted` (task flag).** A summary flag saying that the task has read untrusted content at some point. It does **not** turn every allowed action into an approval request, and it is **not** passed as-is to the approval decision: the base policy above still decides.
- **Sources (per action).** Hippo also keeps where each piece of untrusted content came from (tool, origin). Before **each** action, it checks these sources against **that specific action** and decides whether the action is "untrusted" for approval purposes.

:::warning Reading a page does not guarantee a human approval
An **Always allow** rule is ignored only when the per-action check flags the action. In the cases listed under [Exceptions](#exceptions-where-a-learned-rule-still-applies), a task marked `touched_untrusted` can still run an action covered by an existing **Always allow** rule without asking again. Keep rules narrow (one tool, one target, one bot) and revoke the ones you no longer need.
:::

#### When learned rules stop applying

If an action would normally need approval and an **Always allow** rule would have lifted it, the rule is ignored and the action asks a human (the approval card shows that the task read untrusted content) when the check finds, for example:

- content from an **email**, a **Drive file**, a **remote MCP tool**, or a **message from another bot**;
- **web content from another origin** than the action's target;
- the **output of a different tool** used to drive this action (cross-tool pivot), outside the exceptions below;
- a task **not started directly by a member** (relay or shared context), a task with attached inputs, or source tracking that was truncated;
- an earlier failed step, outside the exceptions below.

#### Exceptions where a learned rule still applies

- **Same-origin browsing in `/screen`.** For a browser action whose target is an HTTP(S) origin, pages the bot read with the `/screen` browser tools on **that same origin** do not block a rule for that exact tool and target. Example: after `browser_read` on `github.com`, existing **Always allow** rules for `browser_type` and `browser_submit` on `web:github.com` apply without a new approval. Web content from any other origin, or read by a non-browser tool, still blocks the rule.
- **Repeating the same irreversible tool.** The output of an earlier call of the same irreversible tool does not block a rule for that tool.
- **`hippius_vm_exec` in an Owner task.** Outputs of Hippius Cloud controls (`hippius_vm_list`, `hippius_vm_get`, `hippius_vm_wait`, `hippius_vm_flavors`, `hippius_vm_images`, `hippius_billing_overview`, `hippius_ssh_key_ensure`, and earlier `hippius_vm_create`, `hippius_vm_action`, or `hippius_vm_exec` calls), of workspace tools (`skill_read`, `board_list_cards`, `project_list`, `credential_request`, board and project mutations, `board_advance_card`), and Owner workspace screenshots attached from Drive do not block a rule for `hippius_vm_exec`. Untrusted provenance carried by those tools still blocks it, for example a tainted board card or a skill imported from GitHub. This exception is limited to `hippius_vm_exec`: VM command output used to drive any other tool still blocks that tool's rule.

#### Owner sign-off on workspace planning

The board and project mutations `board_create_card`, `board_update_card`, `project_create`, and `project_update_plan` already require the **Owner** role, so they only run in Owner tasks; a task below Owner is refused by the policy engine whether or not it read untrusted content. These tools do not use the exceptions above: they use a task-level check, and any external source other than trusted workspace or VM inspection outputs makes them need the Owner's in-person approval of the exact action, even though they are otherwise allowed. An action the policy denies stays denied.

Actions the base policy already allows (for example, read-only tools) keep running in a marked task.

## Learned autonomy

When an approval card says **Approved N times before — make autonomous?** (`prior_approvals_count`), the Owner can pick:

- **Always allow** — the same tool on the same target runs without asking again.
- **Always block** — the same tool on the same target is refused automatically.

Rules are listed under **Learned autonomy** with their tool, target, bot, and number of matches. Each rule can be revoked in one click. Learned rules are managed through `GET /v1/autonomy-rules`, `POST /v1/autonomy-rules`, and `DELETE /v1/autonomy-rules/{id}`, and are restricted to the Owner, in person, on their own device.

### What Always allow cannot cover

An **Always allow** rule is only accepted for tools eligible for auto-approval. The tools below are excluded, so a learned rule never lifts their approval (whether they ask by default is set by the base policy above):

- **Mandatory approval classes:** `delete` and `external_share`.
- **Billing and payment actions** (class `Payment`), such as creating a Hippius Cloud VM (`hippius_vm_create`).
- **Remote MCP tools**, whose behavior Hippo cannot verify.
- **Bot and team expansion:** `bot_create`, `team_create`, and `team_member_add`.

**Always block** rules can be set on every tool, including these.

## Kill switch

Any member acting in person can stop one bot or **all bots** of the workspace, giving a reason (`POST /v1/kill-switch`). Only the Owner can release a kill switch. Releasing it does not restart tasks that already failed; you start them again yourself.

- **Per-bot switch:** you can only engage or release a switch on a bot you can access; a request targeting a bot that is private to another member is refused as *not found*. This protects the action only, not visibility. The kill-switch state is returned unfiltered in two responses: `GET /v1/kill-switch`, and the response of any authorized `POST /v1/kill-switch` (for example engaging the all-bots switch, or a switch on a bot you can access). Both list every bot that has a switch history entry, including bots private to another member, with the bot identifier, whether its switch is engaged, who last changed it, when, and the reason given. Do not put sensitive information in a kill-switch reason.
- **All-bots switch:** covers every bot of the workspace.

:::caution The kill switch does not interrupt a task step already in progress
For **tasks**, the switch is checked **between steps**, not during one. A step that has already started (for example an email being sent, a post being published, or a file being deleted) runs to its end, and its effect stands; the switch does not cancel or roll it back. The task then stops at the next checkpoint with a kill-switch reason, and no further step runs. To prevent a specific irreversible action, rely on approvals and **Always block** rules, which act *before* the tool runs.
:::

**The bot browser (`/screen`) works differently.** Its browsing proxy checks the **all-bots** switch on its own, not between task steps: while the all-bots switch is engaged, new browser connections are refused (HTTP 403 / kill-switch page) and tunnels already open are closed within about half a second. A per-bot switch does not act on the browser proxy. Closing a tunnel only stops further traffic: a request the remote site has already received (a form submitted, a message sent) is not cancelled or rolled back.

Next, see how teams work together in [Team Chat & Multiplayer Projects](/use/hippo/team-chat-and-multiplayer).
