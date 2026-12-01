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
| **Monthly cap** | All router usage of the workspace for the month |
| **Routine daily cap** | Usage of scheduled routines per day |
| **Per-task cap** | A single task |

Routines also have their own **limit per run**, set when you create or edit the routine.

### When a limit is reached

Hippo stops the work before running more tools and tells you why:

- A bot shows **Paused: spend cap reached**.
- A task shows **This task reached its spending cap and stopped.**, with a button to open **Billing & VM**.
- A routine run shows **stopped at cap**.

Raise the limit or wait for the next period, then start the task again.

## Desktop app (macOS)

The Hippo Desktop app for macOS is a universal build (Apple Silicon and Intel) shipped as a signed and notarized `.dmg`. It connects to your workspace instance with Hippius SSO and gives you the same bots, board, Screen, and approvals as the web app.

## Mobile Companion (iOS & Android)

The **Mobile Companion** signs in with Hippius SSO (OAuth 2.0 with PKCE `S256`, no client secret stored on the phone). Use it to:

- Follow your bots and their tasks.
- Check the **Dev** and **Marketing** Kanban boards.
- Read and write in the encrypted **Team Chat** (when enabled for your workspace).
- Approve or reject pending actions. Actions with mandatory approval stay manual.
- Start machines using the capacity of your workspace.

Back to the [Hippo overview](/use/hippo/overview).
