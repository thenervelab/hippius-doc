---
id: kanban-workflows
title: Unified Kanban Studio (Dev & Marketing) & Projects
sidebar_label: Kanban & Projects
description: Plan milestone-based projects with owner sign-off and run autonomous Dev and Marketing Kanban pipelines with multi-model review, 5-pillar CVE audits, and Hippius Drive media.
keywords: [hippo kanban, dev pipeline, marketing pipeline, projects, milestones, security audit, cve]
---

import Unordered from '@site/src/components/Unordered';

Hippo combines goal-level **Projects** (`/projects`) with a unified **Kanban Studio** (`/board`) supporting both software engineering (**Dev**) and content operations (**Marketing**) on top of a single encrypted task store.

## Milestone Projects (`Goal -> Draft Plan -> Approve -> Dispatch`)

:::info Feature activation
Workspace Projects and multiplayer invites require `AGENTCORE_PROJECTS_ENABLED` on the workspace.
:::

1. **Define a high-level goal (`POST /v1/projects`).** Describe the outcome you want to ship and choose project visibility (`team_public` by default, or `private`).
2. **Draft the plan.** In the project, click **Draft Plan with Hippo** to fill the editor with milestones and tasks from the goal, or ask the project lead bot to propose a plan (it uses the `project_update_plan` tool). You can also write the plan yourself.
3. **Edit the Draft Plan.** Change milestones, nested tasks, and assignees (a local bot, or an invited guest bot). **Nothing runs while `plan_state` is `draft`.**
4. **Save the Draft Plan (`POST /v1/projects/{project}/plan`).** **Save Draft Plan** sends the full milestones and tasks; the route stores the plan you send, it does not generate one.
5. **Approve & Start Plan (`POST /v1/projects/{project}/approve`).** The plan's cards already exist on the Kanban board, in **Backlog**, with `plan_state: draft` and the `manual` delivery mode. Owner approval switches them to `plan_state: approved` and wakes the guest relay; it does not by itself start a local bot. What happens next depends on the assignee:
   - **Local bot cards** stay in **Backlog** until someone starts them: an explicit **start coding** (`start_coding`, or moving the card to `coding`), or a change of the card's delivery mode away from `manual`, which lets the coordinator pick it up. A Dev card without `owner/repo` cannot be started this way (see [Repository required](#repository-required-missing_repo)).
   - **Guest bot cards** (assigned to an invited guest bot) become **eligible for sending** to the guest's own Hippo instance once the plan is approved, while they are in **Backlog** and not yet dispatched. Approval only wakes the relay (when one is configured); the relay worker then sends eligible cards asynchronously, and only if the invitation grant is still valid and the guest's peer key is verified. Approval therefore does not confirm delivery to the guest instance. The relay does not check the card's repository or delivery mode.

   Project views track per-milestone progress rings, a **Made** folder in encrypted Hippius Drive (`projects/{project_id}/`), an **Updates** log, and threaded comments (`/v1/projects/{project}/comments`).

## Dev Kanban pipeline (`board_kind: "dev"`)

Switch the board header to **Dev** to manage engineering missions across five stages (`POST /v1/board/cards/{card}/advance`):

| Stage | API Stage | What Happens |
|---|---|---|
| **1. Backlog** | `backlog` | Scoped mission brief (`#N`), target GitHub `repo`, `branch`, execution environment (`Sandbox Worktree` or `Dedicated Hippius VM`), and delivery mode. |
| **2. Coding** | `coding` | `Dev Coder` fetches `origin/main`, implements minimal strictly typed changes, runs unit/integration suites, and commits cleanly. |
| **3. Cross-Review** | `cross_review` | `Cross-Reviewer` (default main model from a different family than the coder; fallbacks or overrides can make them converge) inspects the diff and test evidence, either requesting fixes (`request_fixes`, up to 3 rounds) or approving (`approve_for_merge`). |
| **4. Merge Gate** | `merge_gate` | When the coordinator dispatches it, `Security Auditor` (default main model from a third family) runs a read-only **5-pillar Security & CVE Audit**: (1) authz & tenant confinement, (2) cryptography, secrets & browser headers, (3) live OSV/GHSA/NVD dependency CVEs & build hooks, (4) concurrency & rollback invariants, and (5) structured Merge Gate verdict. The audit is not guaranteed: in `manual` mode it is not started automatically, and if no auditor can be dispatched the coordinator falls back to the merge approval (`gate_before_merge`) or to the automatic merge (`merge_only`, `end_to_end`) without an audit. |
| **5. Shipped** | `shipped` | **Board status.** Reached by one of three paths: (1) a **direct transition** by an Owner in the board UI or API; (2) a **delegated transition**, where a bot running a task for an Owner calls `board_advance_card` with `mark_shipped` or `approve_and_ship` (two names for the same state change), which the default policy holds for an Owner approval; (3) the **automatic coordinator**, according to the card's delivery mode. None of these proves a merge, a deployment, or an audit; commit SHA, PR link, and history stay in the card detail modal. |

### Repository required (`missing_repo`)

A Dev card must name a GitHub repository (`owner/repo`) before coding can start, because the Coder bot clones it. Without one:

- **Automatic pickup** of an approved card (a card created directly with a non-`manual` delivery mode, a delivery mode changed away from `manual` on an idle card, a resume after a credential is saved, or an approved escalation that would continue coding) does not start a task: the card is moved back to, or kept in, `backlog` with the verdict `missing_repo` and the reason *"set a GitHub repository (owner/repo) on this Dev card before starting coding"*. Plan approval alone does not set this verdict, since it does not start local cards.
- **Manual start** (`start_coding`, or an update that moves the card to `coding`) is refused with **HTTP 409 Conflict** and the same reason; the card is not changed.

The board shows the card with a **Repository required** badge. To resume, open the card, enter the target `owner/repo`, and click **Set repo & start coding**. Marketing cards do not need a repository.

### Coordinator delivery modes (`/v1/board/coordinator-policy`)

Owners set a workspace default or per-card `delivery_mode`. The mode tells the **automatic coordinator** how far to drive a card on its own: **`end_to_end`** (autonomous coding, review, audit, and ship), **`merge_only`** (auto-merge, pause before deploy), **`gate_before_merge`** (a pause of the coordinator: it stops at Merge Gate and opens a human approval request instead of merging by itself; this is not a guarantee that an audit ran or that a decision will be recorded, since an Owner can still ship the card (directly, or through an approved delegated `board_advance_card`) and cancel the pending request), or **`manual`** (the coordinator never ships a card by itself). After an approving review, a `manual` card still moves to `merge_gate`, then waits for an Owner. `manual` is not applied automatically to every card that touches untrusted content: see [Untrusted inputs and cards](#untrusted-inputs-and-cards) for when it is imposed.

### Untrusted inputs and cards

Three separate things are involved, and none of them alone guarantees a pause:

- **`touched_untrusted` (task flag).** Set on a *task* once it has read untrusted content (email, web page, file, another bot's output). It is a summary flag: whether a learned **Always allow** rule still applies is decided per action from the sources the task read, with same-host `/screen` browsing (a learned browser rule targets `web:<host>`, without scheme or port) and `hippius_vm_exec` exceptions; board and project mutations use a stricter task-level check (attached inputs, non-member origin, shared context, truncated sources, or an earlier failure also require the Owner's approval) (see [Approvals & Autonomy](/use/hippo/approvals-and-autonomy#prompt-injection-protection)); it does not by itself change a card's `delivery_mode`.
- **`tainted` (card flag).** Stored on the *card*. Coding tasks dispatched for a tainted card run isolated as untrusted, and the coordinator does not auto-approve scope-split escalations on it. A bot update without an in-person Owner approval keeps the flag as it is (it can latch to `true`, never clear). The flag is cleared only when an **Owner acting in person** approves the exact bot action (`board_update_card`) of a task that touched untrusted content, or fulfils a CVM Vault credential request that resumes the card. **Direct Owner actions also clear it, without any bot approval or Vault step:** a direct stage transition by an Owner (board UI or API) runs without the taint and saves the card untainted, and a direct card edit by an Owner that sets `stage` or `delivery_mode` clears it too (an edit that only changes, say, the title keeps it). Changing the delivery mode by hand therefore also lifts the taint, and later coding tasks for that card are no longer isolated as untrusted. A transition **delegated** to a bot (`board_advance_card`) keeps the flag.
- **`delivery_mode` (card setting).** The board and project tools (`board_create_card`, `board_update_card`, `board_advance_card`, `project_create`, `project_update_plan`) require the **Owner** role. A task running below Owner (for example a Member relay task) that asks a bot to create a card is **refused by the policy engine** before the tool runs; this refusal is the normal behaviour, and no card is created. The card handler also contains a defensive fallback (force `manual`, confine to `sandbox` with no `repo`, do not start, mark `tainted`) for a non-Owner caller, but the standard policy never lets such a call reach it, so it is not a user path. When the caller is an **Owner** (an untrusted-free Owner chat, or a tainted Owner chat whose exact `board_create_card` action the Owner approved in person), the card keeps the explicit mode or takes the workspace default (which can be `end_to_end`), and is stored untainted.

In short: bots create and update cards only in Owner tasks; an in-person Owner approval lets a card created or updated from an untrusted context proceed in an automatic mode. Setting `manual` (or `gate_before_merge`) yourself gives a **pause of the coordinator**, not a guarantee of isolation or of validation: that same direct edit clears the `tainted` flag, and an Owner can still ship the card. Check the card history.

:::caution `shipped` is a board status
Delivery modes constrain the coordinator, not every transition. The Owner role is required to mark a card that has left `backlog` as shipped, but the action is not necessarily performed by the Owner in person: it can be a direct Owner transition, or a bot calling `board_advance_card` (`mark_shipped` / `approve_and_ship`, aliases) in an Owner's task, which the default policy holds for an Owner approval; members, and tasks below Owner, cannot. In every case the board does not check that the PR was merged, that the code was deployed, that the security audit passed, or that an approval was granted (a pending approval on the card is cancelled as superseded). Check the PR and the card history when you need proof of a merge or a review: look for the Security Auditor verdict and for the approval decision in the history; neither is implied by the delivery mode or by the `shipped` status.
:::

## Marketing Kanban pipeline (`board_kind: "marketing"`)

Switch the board header to **Marketing** to run multi-agent editorial workflows with multimodal Drive assets:

| Stage | API Stage | What Happens |
|---|---|---|
| **1. Brief / Ideas** | `backlog` | Campaign brief with target `channel` (`X`, `LinkedIn`, `Blog`, `Newsletter`, `Launch`), `target_date` (e.g. `2026-12-05` or `W49`), and optional `media_path` in Hippius Drive. |
| **2. Drafting** | `coding` | `Content Strategist` reads the brief and inspects attached Hippius Drive visuals (`media_path`) using multimodal vision to draft channel-ready copy. |
| **3. Brand & Fact Review** | `cross_review` | `Brand & Fact Reviewer` verifies every product claim, URL, and tone rule (default main model from a different family than the drafter), requesting revisions if needed. |
| **4. Approval Gate** | `merge_gate` | Reached when the reviewer approves the draft, in every delivery mode (including `manual`) and without a human decision. From here: with `gate_before_merge`, the coordinator opens a human approval request and the card waits; with `end_to_end` or `merge_only`, the coordinator moves the card to `shipped` unless the escalation policy opens an approval; with `manual`, the card stays here and is never shipped automatically. |
| **5. Published** | `shipped` | **Board status only:** the content is marked done. This transition does not post anything to X, LinkedIn, a blog, or a newsletter. |

### Board status vs. real publication

Moving a Marketing card to **Published** (`shipped`) changes the card state; it is not proof that a human approved it or that the content went live. Two separate controls apply:

- **The board transition.** Two different things can open a human approval on a card:
  - *The pause built into the mode:* `gate_before_merge` makes the coordinator open an approval request instead of shipping the card by itself. It is a pause of the coordinator, not a guarantee: an Owner can still ship the card (directly, or through an approved delegated `board_advance_card`), which cancels the pending request without a decision.
  - *Escalation policy:* in any automatic mode (`gate_before_merge`, `merge_only`, `end_to_end`), the coordinator's escalation policy can open an approval request at a stage (for example after coding or review) when its conditions are met. This is conditional, not guaranteed.

  `manual` does not create an approval record: an approved draft moves to `merge_gate` without human intervention and then waits for an Owner to act, and the Owner who marks it shipped does so without a recorded approval. An Owner acting in person can mark a card shipped by hand in any mode. `gate_before_merge` stops the coordinator from shipping on its own, but does not guarantee a recorded sign-off on every card. When you need proof, check the approval decision in the card history.
- **The external publication.** Actually posting the content is a separate tool action by a bot, of class `publish`, governed by the approval policy described in [Approvals & Autonomy](/use/hippo/approvals-and-autonomy). It is independent of the card's delivery mode.

Next, see how bots use isolated browser sessions and dedicated build machines in [Confidential Screen & Coding VMs](/use/hippo/screen-and-coding-vms).
