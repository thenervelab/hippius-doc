---
id: getting-started
title: Getting Started
sidebar_label: Getting Started
slug: /use/console/getting-started
description: Sign in to the Hippius Console with Apple, Google, GitHub or an access key, choose your mode, and find every page, from Drive and Object Storage to Plans & Billing, with its address.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

The **Hippius Console** is the web dashboard for the Hippius distributed network. Open it at [console.hippius.com](https://console.hippius.com) in any modern desktop browser. From one place you can:

<Unordered>
  <li>Store, browse, and manage personal encrypted files with <strong>Drive</strong>.</li>
  <li>Create S3 compatible <strong>buckets</strong> and connect any S3 client.</li>
  <li>Run <strong>virtual machines</strong>, databases, Kubernetes clusters, sandboxes and apps in <a href="/use/compute">Confidential Compute</a>, and serve sites with the <a href="/use/cdn">CDN</a> and <a href="/use/dns">DNS</a>.</li>
  <li>Push container images and AI models to your <strong>Hub</strong>.</li>
  <li>Choose a <strong>plan</strong> for each product, and top up your <strong>balance</strong> by card, Bitcoin, USDC, TAO, hAlpha or <a href="/use/pay-with-gamma">gamma</a>.</li>
</Unordered>

:::info Working from a terminal, a script or an AI agent?
Signing in to the console needs a browser. For everything else, use the [command line](/cli): sign in once with `hippius auth login` and run every later step without opening the console. An agent should start at [Hippius CLI for agents](/cli/agents).
:::

## Signing In

You need a browser and one of the accounts below. Signing in is free and asks for no card.

Go to [console.hippius.com](https://console.hippius.com) and choose how you want to sign in:

<Unordered>
  <li><BgStyledText>Continue with Apple</BgStyledText>, <BgStyledText>Continue with Google</BgStyledText> or <BgStyledText>Continue with GitHub</BgStyledText>: you'll be taken to that provider's login page, then brought back to the console automatically.</li>
  <li><BgStyledText>Continue with Access Key</BgStyledText>: enter your <strong>12-word recovery phrase</strong> and click <BgStyledText>Log In</BgStyledText>. Use the eye icon to show or hide the words as you type. This creates a wallet-only account. It has no real email address, so it gets no lifecycle mail. Drive has no free plan on that account: subscribe before the first upload. Object Storage and Hub work the same as on any other account.</li>
</Unordered>

If this is your first time signing in, your account is created automatically. There is no separate sign up step. **Create an account**, under the buttons, shows the same Apple, Google and GitHub buttons.

If something goes wrong:

| What you see | What to do |
| --- | --- |
| **Invalid access key. Check for typos and extra words.** | Enter all 12 words, in order, with one space between them. <BgStyledText>Choose another log in method</BgStyledText> takes you back to the buttons. |
| You can't open a support ticket | An account that only has an access key can't open tickets yet. Link an email login first: see [Help & Support](/use/console/support#access-key). |

:::note Signed in and see $0 or no files?
You're probably signed in with a different email than the one you used before. Each email is its own account: sign out and sign in again with your original email.
:::

:::info Already using the Hippius Desktop App?
Your console account and desktop app account are the same. Sign in with the same credentials and your Drive files will be there waiting for you.
:::

<Screenshot src="/img/console/getting-started/login.png" alt="Console login screen with the Apple, Google, GitHub and Access Key buttons" dark raw />

## Choose Your Mode

The first time you sign in, a screen titled **Choose your mode** asks you to pick one of two cards. Settings calls them Normal and Pro.

**I just want the basics.** (Normal) gives you a clean, focused dashboard. You'll see your most recent file uploads, your current balance, and your storage usage. It's ideal if you're just getting started or mainly use Hippius for personal file storage.

**I'm a pro.** (Pro) expands the dashboard to show your Drive and Object Storage sections side by side, along with detailed storage and balance charts. It's the better choice if you're actively managing multiple services and want everything at a glance.

You can switch between Normal and Pro at any time from [Settings](/use/console/settings).

<Screenshot src="/img/console/getting-started/choose-mode.png" alt="Choose your mode screen with the Normal and Pro cards" dark raw />

## Getting Around

The **sidebar on the left** is how you move between sections. Every page also has its own address, so you can bookmark it or send someone straight to it:

| Sidebar | Page | Address |
| --- | --- | --- |
| | [Overview](/use/console/overview) | `console.hippius.com/dashboard` |
| **Drive** | [My Drive](/use/console/drive) | `/dashboard/storage/drive` |
| **Cloud** | Object Storage → [Buckets](/use/console/s3) | `/dashboard/storage/s3` |
| | Object Storage → [Migrations](/use/console/migrations) | `/dashboard/migrations` |
| | [CDN & WAF](/use/cdn) | `/dashboard/cdn` |
| | [DNS](/use/dns) | `/dashboard/dns` |
| | [Hermes](/use/compute/hermes) | `/dashboard/hermes` |
| | Confidential Compute → [Virtual Machines](/use/console/virtual-machines) | `/dashboard/vm` |
| | Confidential Compute → [Apps](/use/compute/app-engine) | `/dashboard/apps` |
| | Confidential Compute → [Databases](/use/compute/databases) | `/dashboard/databases` |
| | Confidential Compute → [Kubernetes](/use/compute/kubernetes) | `/dashboard/kubernetes` |
| | Confidential Compute → [Runners](/use/compute/runners) | `/dashboard/runners` |
| | Confidential Compute → [Sandboxes](/use/compute/sandboxes) | `/dashboard/sandboxes` |
| | Confidential Compute → Usage | `/dashboard/billing/compute` |
| | [Hub](/use/console/hub) | `/dashboard/registry` |
| **Account** | [Plans & Billing](/use/console/billing) | `/dashboard/billing` |
| | [Wallet](/use/console/wallet) | `/dashboard/wallet` |
| | [Referrals](/use/console/referrals) | `/dashboard/referrals` |
| **Team** | [Members](/use/console/team) | `/dashboard/team` |
| | [Projects](/use/console/projects) | `/dashboard/projects` |

**Become a provider**, at the bottom of the sidebar, opens the providers dashboard.

The **top bar** has three more things:

<Unordered>
  <li>The <strong>project switcher</strong>, which reads <strong>Default</strong> until you make another project. It decides whose resources you see. See <a href="/use/console/projects">Projects</a>.</li>
  <li>The <strong>?</strong> button: <strong>Support</strong>, to open a ticket with our team, and <strong>Docs</strong>.</li>
  <li>Your <strong>account menu</strong>, in the corner.</li>
</Unordered>

The arrow beside the logo switches between **Hippius Console** and **Hippius Drive**, the app for your files at [drive.hippius.com](https://drive.hippius.com). Both use the same account.

**Settings**, the theme, your accounts and **Log out** are in the account menu: click your identity card in the top right corner.

Something not loading? Check the [status page](/use/status) first.

## Theme

The console automatically follows your system's dark or light mode. If you'd prefer a different theme, you can override it at any time from the account menu or [Settings](/use/console/settings).

<Screenshot src="/img/console/getting-started/theme.png" alt="The Theme setting under Other Settings" dark raw />

## Where to next

<Unordered>
  <li><a href="/use/console/overview">Overview</a>: a tour of your dashboard home page.</li>
  <li><a href="/use/console/billing">Plans & Billing</a>: turn on Starter, pick a plan and top up your balance. Accounts signed in with an access key need a Drive plan before they can upload.</li>
  <li><a href="/use/drive/web">Drive web app</a>: your personal encrypted files now live at drive.hippius.com, in their own app.</li>
  <li><a href="/use/console/s3">Object Storage</a>: set up S3 compatible storage and manage access tokens.</li>
  <li><a href="/cli">Command line</a>: install <code>hippius</code>, sign in once through the browser with <code>hippius auth login</code>, and drive the whole account from a terminal or a coding agent.</li>
</Unordered>
