---
id: usage-and-companion-apps
title: Usage Limits, Desktop & Mobile Companion
sidebar_label: Usage Limits & Apps
description: Set monthly, daily routine, and per-task spending limits for Hippo bots, and use the macOS Desktop app and the iOS/Android Mobile Companion.
keywords: [hippo, spend cap, usage, desktop, macos, mobile companion, ios, android]
---

## Spending limits

Open **Billing & VM** → **Usage & Spend Limits** to set three limits in USD. Leave a field empty to use the default limit.

| Limit | What it stops |
|---|---|
| **Monthly cap** | Hippius-billed router usage of the workspace for the month |
| **Routine daily cap** | Usage of scheduled routines per day |
| **Per-task cap** | A single task |

Routines also have their own **limit per run**, set when you create or edit the routine.

:::warning Limits do not cover BYOK provider charges
These limits apply only to inference billed by Hippius. Calls made with your own provider key ([BYOK](/use/hippo/getting-started#bring-your-own-key-byok)) are relayed by the router before the spend-limit check: they are recorded in the usage export at a Hippius cost of zero, do not count toward the monthly, routine daily, or per-task limits, and keep running when a limit is at zero or reached. Control BYOK spending on the provider side, in the console of your Anthropic, OpenAI, or SayGM account (usage limits, budgets, or alerts where the provider offers them), or revoke the connector in **LLM settings**.
:::

### When a limit is reached

Hippo stops the work before running more tools and tells you why:

- A bot shows **Paused: spend cap reached**.
- A task shows **This task reached its spending cap and stopped.**, with a button to open **Billing & VM**.
- A routine run shows **stopped at cap**.

Raise the limit or wait for the next period, then start the task again.

## Desktop app (macOS)

The Hippo Desktop app for macOS is a universal build (Apple Silicon and Intel) shipped as a signed and notarized `.dmg`. It connects to your workspace instance with Hippius SSO and gives you the bots, board, and approvals of the web app. Its native **Screen** page shows the screen status and the handoff buttons but does not display the VNC stream: to see or control the bot's browser, click **Open Interactive Screen in Browser** (it opens `/bots/{bot}/screen` if a bot is selected, or the site root otherwise, without the instance ID), check in the browser that you are on the same instance and signed in as the same member, wait for the browser session to connect in control mode, then request control. See [Desktop: open the interactive screen first](/use/hippo/screen-and-coding-vms#desktop-open-the-interactive-screen-first).

## Mobile Companion (iOS & Android)

The **Mobile Companion** signs in with Hippius SSO (OAuth 2.0 with PKCE `S256`, no client secret stored on the phone). It has five tabs:

| Tab | On mobile |
|---|---|
| **Bots** | Follow your bots and chat with them |
| **Kanban** | Check the **Dev** and **Marketing** Kanban boards |
| **Approvals** | Approve or reject pending actions; actions with mandatory approval stay manual |
| **VMs** | **`+ New Coding VM`** asks a bot to launch a Coding VM on your workspace capacity. The button is visible to every member, but the request becomes an ordinary bot task and the VM tools require the **Owner** role: a Member's task is refused before any approval. For an Owner's task, `hippius_vm_create` waits for approval, then setup (`hippius_vm_exec`) needs its own approval; the VM is created and billed before setup, even if the task later fails, so check the VM list before retrying. The mobile request asks for Ubuntu 24.04 LTS and describes the stack to the bot (for example PyTorch CPU for `python_ml`) instead of passing the Web bootstrap script ([details](/use/hippo/screen-and-coding-vms#preset-from-the-mobile-companion-vms-tab)) |
| **Team Chat** | List the encrypted rooms and create a new room (when Team Chat is enabled) |

:::note Team Chat on mobile
The mobile app does not show room messages and cannot send messages yet. Read and write in Team Chat from Hippo Web or the Desktop app.
:::

Back to the [Hippo overview](/use/hippo/overview).
