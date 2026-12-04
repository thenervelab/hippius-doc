---
id: usage-and-companion-apps
title: Usage Limits, Desktop & Mobile Companion
sidebar_label: Usage Limits & Apps
description: Set monthly, daily routine, and per-task spending limits for Hippo bots, and use the macOS Desktop app and the iOS/Android Mobile Companion.
keywords: [hippo, spend cap, usage, desktop, macos, mobile companion, ios, android]
---

## Spending limits

Open **Billing & VM** → **Usage & Spend Limits** to set three limits in USD. Leave a field empty to use the default limit. The limits are saved on the **owner account** (the account that owns the Hippo instances), not on one instance.

| Limit | Scope | What it stops |
|---|---|---|
| **Monthly cap** | Owner account, all Hippo instances together | Hippius-billed router usage of the calendar month (UTC) |
| **Routine daily cap** | Each routine, on each instance | The usage of **one** routine in one day (UTC); it is not a daily pot shared by all routines |
| **Per-task cap** | Each task, on each instance | The usage of a single task |

The routine daily and per-task caps only apply to calls that carry a routine or task attribution; see [What the limits cover](#what-the-limits-cover). Routines also have their own **limit per run**, set when you create or edit the routine.

### How the monthly cap is shared between instances

The monthly cap is an account budget, not a budget per workspace. Hippo turns it into one envelope per active instance, recalculated from the usage data it has already imported:

1. It adds up the Hippius-billed usage of the current month that has already been imported for **every** Hippo instance the owner account has had this month, including instances that were deleted and project instances. Deleting an instance and launching a new one does not reset the month.
2. The remaining budget is the monthly cap minus that total (never below zero).
3. Each **active** instance receives an envelope: its own imported spend this month plus an equal share of the remaining budget.

Example: with a $100 monthly cap, $40 already imported for this month (including $10 by a deleted instance) and two active instances, $60 remains and each active instance can spend $30 more this month. Adding a third instance does not add budget: the remaining $60 is split three ways.

If the account balance is exhausted, or the monthly cap is set to $0, every instance gets an envelope of zero.

:::caution The monthly cap is not a real-time shared counter
The router enforces each instance's envelope separately; it does not keep one live counter for the whole account. Envelopes are recalculated from usage that has already been imported (by default the import runs every few minutes and the router's client list is resynchronized about every minute), so a change of cap, a new instance, or recent spend is not taken into account instantly. For example, if an instance spends and is then replaced before that spend is imported, the new split can briefly overestimate the remaining budget. Treat the monthly cap as a spending control, not as a strict guarantee on the account's total for the month.
:::

### What the limits cover

The limits cover calls **billed by Hippius through the router**. The monthly cap applies to all of them; the routine daily cap and the per-task cap only apply when the call is attributed to a routine or a task. The table gives the main examples and is not exhaustive:

| Usage | Monthly cap | Routine daily cap | Per-task cap |
|---|---|---|---|
| Model calls (inference) with Hippo-managed keys during a task or routine | Yes | Yes, when the task belongs to a routine | Yes |
| Web search and page fetch by a bot during a task | Yes | Yes, when the task belongs to a routine | Yes |
| Managed audio (speech-to-text and text-to-speech) | Yes | No: audio calls carry no task or routine attribution | No |
| The bot's browser (`/screen`) through the billed browsing proxy | Yes | No: the screen is not tied to a task | No |

Each web search and each page fetch reserves budget before it runs and is refused when a limit is reached. The browsing proxy reserves budget for each tunnel in chunks as data flows.

:::warning BYOK calls are not counted, the rest of the task still is
Model calls made with your own provider key ([BYOK](/use/hippo/getting-started#bring-your-own-key-byok)) are relayed by the router before the spend-limit check: they are recorded in the usage export at a Hippius cost of zero, do not count toward the limits, and keep running when a limit is at zero or reached.

Audio (speech-to-text and text-to-speech) depends on the active BYOK connector:

- **No BYOK connector**: audio goes through the Hippo-managed router, is billed by Hippius, and counts toward the monthly cap.
- **OpenAI or SayGM connector**: audio goes through that connector and is billed by the provider account; it is recorded at a Hippius cost of zero and keeps working with a monthly cap at zero.
- **Anthropic connector**: audio is refused with an invalid-request error (HTTP `422`). It does **not** fall back to managed audio: the router is not called and Hippius bills nothing. To use audio, change the connector in **LLM settings** (switch to OpenAI or SayGM, or remove the BYOK connector to use managed audio).

Control BYOK spending on the provider side, in the console of your Anthropic, OpenAI, or SayGM account (usage limits, budgets, or alerts where the provider offers them), or revoke the connector in **LLM settings**. The other Hippius-billed calls, such as web searches, page fetches, managed audio when no BYOK connector is configured, or the billed browsing proxy, are still billed by Hippius and still subject to the limits in the table above.
:::

### When a limit is reached

What happens depends on which call is refused:

- **A model call (inference) is refused**: the task stops with a budget reason, and Hippo tells you why:
  - a bot shows **Paused: spend cap reached**;
  - a task shows **This task reached its spending cap and stopped.**, with a button to open **Billing & VM**;
  - a routine run shows **stopped at cap**.
- **A web search or a page fetch is refused**: only that tool call fails. The refusal, with the cap that was reached, is returned to the bot as a tool error, and the task is **not** stopped by it: the bot can continue with other steps. This matters most with [BYOK](/use/hippo/getting-started#bring-your-own-key-byok), where model calls are not capped, so a task can keep running after its web calls are refused.
- **A managed audio call is refused**: the transcription or speech request fails with a spend-cap API error (`cost_cap_exceeded`) shown to the caller; it is not a tool error returned to a bot.
- **The bot's browser is refused**: a new connection fails. For `https` pages, Chromium shows its own tunnel/proxy error rather than a Hippo page; plain `http` pages show the proxy's error page (HTTP 402 for a spend cap). A tunnel already open keeps running with the budget it has already reserved, then closes when that budget is used up.

:::caution Lowering a cap does not cut tunnels that are already open
The router reads the caps when a `/screen` tunnel opens and keeps using those same values each time it extends that tunnel's reservation; the periodic check on an open tunnel only verifies that the instance is still an authorized client, it does not reload its caps. Two different situations follow:

- **An extension is refused** under the caps the tunnel opened with (the cap is reached): the tunnel finishes on the budget it has already reserved, then closes.
- **The Owner lowers the cap after the tunnel opened**: a tunnel that was already open can keep reserving budget under the cap it opened with until it ends (idle, maximum duration or size, closed by the page, or instance no longer authorized), whatever the new value.

Once the router has picked up the new cap, it applies to **new** connections only, and each new connection must first reserve an initial chunk of budget:

- **Lowered, but budget remains** (the new cap minus what is already committed still covers the initial reservation): new connections are **still accepted**, and are refused only once the remaining budget no longer covers that reservation.
- **Lowered below what is committed plus the initial reservation**: new connections are refused (HTTP 402 / tunnel error), while open tunnels continue as described above.
- **Set to $0**: every new connection is refused; open tunnels still continue until they end.

A cap is therefore a way to stop **future** browser spending, not a way to close tunnels that are already open.
:::

To resume capped work, raise the limit or wait for the next period, then start the task again.

## Desktop app (macOS)

The Hippo Desktop app for macOS is a universal build (Apple Silicon and Intel) shipped as a signed and notarized `.dmg`. It connects to your workspace instance with Hippius SSO and gives you the bots, board, and approvals of the web app. Its native **Screen** page shows the screen status and the handoff buttons but does not display the VNC stream: to see or control the bot's browser, click **Open Interactive Screen in Browser** (it opens `/bots/{bot}/screen` if a bot is selected, or the site root otherwise, without the instance ID), check in the browser that you are on the same instance and signed in as the same member, wait for the browser session to connect in control mode, then request control. See [Desktop: open the interactive screen first](/use/hippo/screen-and-coding-vms#desktop-open-the-interactive-screen-first).

## Mobile Companion (iOS & Android)

The **Mobile Companion** signs in with Hippius SSO (OAuth 2.0 with PKCE `S256`, no client secret stored on the phone). It has five tabs:

| Tab | On mobile |
|---|---|
| **Bots** | Follow your bots and chat with them |
| **Kanban** | Check the **Dev** and **Marketing** Kanban boards |
| **Approvals** | Approve or reject pending actions; actions with mandatory approval stay manual |
| **VMs** | **`+ New Coding VM`** asks a bot to launch a Coding VM on your workspace capacity. The button is visible to every member, but the request becomes an ordinary bot task and the VM tools require the **Owner** role: a Member's task is refused before any approval. For an Owner's task, `hippius_vm_create` waits for approval, then setup (`hippius_vm_exec`) needs a separate approval by default (an eligible **Always allow** rule lifts it only when the provenance check of that specific `hippius_vm_exec` action allows it: in an Owner task, outputs of Hippius Cloud controls and workspace tools do not block it, while emails, web pages, other bots' messages, or a tainted card do (the `/screen` browser exception does not apply to `hippius_vm_exec`); see [Approvals & Autonomy](/use/hippo/approvals-and-autonomy#exceptions-where-a-learned-rule-still-applies)); the VM is created and billed before setup, even if the task later fails, so check the VM list before retrying. The mobile request asks for Ubuntu 24.04 LTS and describes the stack to the bot (for example PyTorch CPU for `python_ml`) instead of passing the Web bootstrap script ([details](/use/hippo/screen-and-coding-vms#preset-from-the-mobile-companion-vms-tab)) |
| **Team Chat** | List the encrypted rooms and create a new room (when Team Chat is enabled) |

:::note Team Chat on mobile
The mobile app does not show room messages and cannot send messages yet. Read and write in Team Chat from Hippo Web or the Desktop app.
:::

Back to the [Hippo overview](/use/hippo/overview).
