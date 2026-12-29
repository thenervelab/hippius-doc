---
id: choose-your-app
title: Choose Your App
sidebar_label: Choose Your App
slug: /use/drive/apps
description: Use Hippius Drive in the console, the desktop app or the mobile app. What each one is best at, how your unlock password works across them, and where to find each app's guide.
---

import Unordered from '@site/src/components/Unordered';

Drive is one account and one set of files in three apps. Sign in to any of them with the same account, enter your unlock password, and your files are there. Most people use more than one.

| | Console | Desktop App | Mobile App |
|---|---|---|---|
| **Runs on** | Any web browser | Windows, macOS and Linux | iPhone and Android |
| **Get it** | [console.hippius.com](https://console.hippius.com) | [Download](/use/desktop/getting-started#installing-the-desktop-app) | [App Store](/use/mobile/getting-started#install-iphone) or [Google Play](/use/mobile/getting-started#install-android) |
| **Best for** | Getting to your files from any computer | Keeping folders on your computer in sync | Your phone's photos and videos |

## Console

Use the console when you want your files without installing anything. Upload files of up to 100 MB each, open them in the browser, download a whole folder as a zip, and share links.

<Unordered>
  <li><a href="/use/console/getting-started">Getting Started</a>: sign in and find your way around.</li>
  <li><a href="/use/console/drive">Drive</a>: browse, upload, preview and download.</li>
  <li><a href="/use/console/unlock-password">Unlock Password</a>: set it up, and restore access with your recovery seed.</li>
  <li><a href="/use/console/shared-links">Shared Links</a>: share files and folders, and manage your links.</li>
  <li><a href="/use/console/billing#drive-plans">Billing</a>: choose, change or cancel your Drive plan.</li>
</Unordered>

## Desktop App

Use the desktop app to keep folders on your computer backed up and in sync across your computers. It has no browser size limit on files. It also sorts out conflicts when the same file changes on two devices, and on macOS you can share straight from Finder.

<Unordered>
  <li><a href="/use/desktop/getting-started">Getting Started</a>: install the app.</li>
  <li><a href="/use/desktop/using-the-app">Using the App</a>: sign in and set up your first sync folder.</li>
  <li><a href="/use/desktop/drive">Drive</a>: uploads, sync progress, conflicts and pausing sync.</li>
  <li><a href="/use/desktop/shared-links">Shared Links</a> and <a href="/use/desktop/share-from-finder">Share from Finder</a>: share files and folders.</li>
  <li><a href="/use/desktop/billing">Billing</a>: choose, change or cancel your Drive plan.</li>
</Unordered>

## Mobile App

Use the mobile app for your files on the go, and to back up your phone's photos and videos without thinking about it.

<Unordered>
  <li><a href="/use/mobile/getting-started">Getting Started</a>: install the app and sign in.</li>
  <li><a href="/use/mobile/drive">Your Files</a>: browse, upload, open and organise.</li>
  <li><a href="/use/mobile/camera-uploads">Camera Uploads</a>: back up your photos and videos automatically.</li>
  <li><a href="/use/mobile/shared-links">Sharing Files</a>: send a file or folder with a link.</li>
  <li><a href="/use/mobile/troubleshooting">Troubleshooting</a>: when a backup stops or doesn't start.</li>
</Unordered>

## Transfers

To hand files to someone once, or to collect files from other people, use Transfer in Hippius Drive on the web, at [drive.hippius.com](https://drive.hippius.com). You sign in with the same account and unlock password. See the [Transfers guide](/use/transfers).

## Scripts and AI Agents

To use Drive from your own code, or to let an AI agent such as Claude Code, Cursor or Codex work with your files, use the Hippius command line with its Drive extension (`hippius drive install`, then `hippius drive files`), or the `hippius-drive` Python SDK it is built on. They encrypt files on the machine they run on, just like the apps. [AI Agents and Scripts](/use/drive/agents) covers installing them, signing in without pasting keys into a chat, and giving an agent access to one folder instead of your whole account.

## One unlock password in every app {#unlock-password}

You set your unlock password once, and the same one then opens your files in every app. Each app asks for it at a different moment:

| App | Asks you to set it | Asks for it again |
|---|---|---|
| **Console** | The first time you upload a file or create a folder | The first time you upload, preview or download in each browser session |
| **Desktop App** | Right after your first sign-in | When you sign in on a new computer |
| **Mobile App** | Before your first upload on a new account | Once on a new phone, after you sign in |

If you forget it, your 12-word recovery seed restores access. The [Console](/use/console/unlock-password#if-you-forget-your-password) and [Mobile App](/use/mobile/settings#restore-access) guides walk you through it.

## One plan for every app

Your Drive plan covers your whole account. Everything you upload from any app counts toward the same storage. You can subscribe, change or cancel a plan in the [console](/use/console/billing#drive-plans) or the [desktop app](/use/desktop/billing). The mobile app shows your storage but can't change your plan.
