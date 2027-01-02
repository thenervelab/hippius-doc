---
id: choose-your-app
title: Choose your app
sidebar_label: Choose Your App
slug: /use/drive/apps
description: Use Hippius Drive in the Drive web app at drive.hippius.com, the desktop app or the mobile app. What each one is best at, where to change your plan, find your recovery seed or sign out, and how to bring files from Google Drive, Dropbox or iCloud.
---

Hippius Drive is one account and one set of files in three apps. Sign in to any of them with the same account, enter your unlock password, and your files are there. Most people use more than one. Start with the section for the app you want:

- [Drive web app](/use/drive/web): the Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com).
- [Desktop app](/use/desktop/getting-started): for macOS, Windows and Linux.
- [Mobile app](/use/mobile/getting-started): for iPhone and Android.

For screenshots and screen recordings from any web page, we also make a [browser extension](/use/browser-extension).

## Compare the apps {#compare}

| | Drive web app | Desktop app | Mobile app |
|---|---|---|---|
| **Runs on** | Any up-to-date browser | macOS 11 or newer, Windows (64-bit), and Linux (`.deb` for Debian and Ubuntu, x86_64) | iPhone with iOS 16.4 or later, and Android 7.0 or later |
| **Get it** | [drive.hippius.com](https://drive.hippius.com) | [Download](/use/desktop/getting-started#installing-the-desktop-app) | **Hippius Drive** on the [App Store](/use/mobile/getting-started#install-iphone) or [Google Play](/use/mobile/getting-started#install-android) |
| **Best for** | Your files from any computer, with nothing to install | Keeping folders on your computer in sync | Your phone's photos and videos |
| **Largest upload** | 100 MB per file | No browser limit | No fixed limit. The phone needs free space for the encrypted copy while it uploads. |
| **Sync a folder on your device** | No | Yes | No. **Offline files** keeps chosen files on the phone. |
| **Back up photos** | No | No | Yes, with **Camera Uploads** |
| **Screenshots and screen recording** | Yes, on a computer (**+ New**) | Yes | No. The **Captures** tab shows the ones you made elsewhere. |
| **New share link lasts** | 1 day from **Share**, unless you choose otherwise. Links to screenshots and recordings never expire. | 1 day from the share dialog; 30 days for **Copy link** and capture links (a setting) | 7 days, unless you choose otherwise |
| **Shared drives** | Yes | Yes | Yes |
| **Trash** | Yes, 30 days | Yes, 30 days | Yes, 30 days |
| **Change your plan** | **Storage & Plan** | **Storage & Plan** in the app | On the web: **Storage & Plan** at drive.hippius.com |
| **Sign out** | Account menu, **Log Out** | Account menu, **Log Out** | Settings, **Logout** |
| **Delete your account** | Settings, Account, **Delete your account** | Not in the app: use the web app | Settings, Account, **Delete my account** |

Sharing a drive with other people needs the Plus, Max or Scale plan in every app. Our [browser extension](/use/browser-extension) also takes screenshots and recordings, in Chrome and Edge, and saves them to the same Captures drive.

## Drive web app {#web}

<span id="console"></span>

Get to your files without installing anything, for example on a computer that isn't yours, or for a quick upload, preview or share. The web app is at [drive.hippius.com](https://drive.hippius.com).

- [Get started](/use/drive/web): sign in, find your way around, sign out.
- [Unlock password](/use/drive/web/unlock-password): set it up, and get back in if you forget it.
- [Your files](/use/drive/web/files): upload, download, preview, search, move and star.
- [Trash](/use/drive/web/trash): get back something you deleted.
- [Share links](/use/drive/web/share-links) and [Link insights](/use/drive/web/insights): share files and folders, and see who opened them.
- [Shared drives](/use/drive/web/shared-drives): work in the same files with other people.
- [Storage & Plan](/use/drive/web/storage-and-plan): subscribe, change or cancel your plan, and top up.
- [Limits and errors](/use/drive/web/limits): every limit and message, with what to do.
- [Settings and your account](/use/drive/web/settings): sign-in methods, devices, deleting your account.

## Desktop app {#desktop}

<span id="desktop-app"></span>

Keep folders on your computer backed up and in sync across your computers. Our desktop app has no browser size limit on files, sorts out conflicts when the same file changes on two devices, and lets you share from Finder on a Mac and from GNOME Files, Dolphin and Nemo on Linux (Caja and Thunar after a one-time setup script). Sync runs while the app is running.

- [Install the app](/use/desktop/getting-started): install, update, sign out and uninstall.
- [Using the app](/use/desktop/using-the-app): sign in and sync your first folder.
- [Your files and sync](/use/desktop/drive): sync progress, conflicts and pausing sync.
- [Trash](/use/desktop/trash): get back something you deleted.
- [Share links](/use/desktop/shared-links), [Share from Finder](/use/desktop/share-from-finder) and [Shared drives](/use/desktop/shared-drives): share files, folders and drives.
- [Storage & Plan](/use/desktop/billing): subscribe, change or cancel your plan.
- [Settings](/use/desktop/settings): your recovery seed, devices and updates.
- [Troubleshooting](/use/desktop/troubleshooting): sign-in, sync and upload problems, and where the logs are.

## Mobile app {#mobile}

<span id="mobile-app"></span>

Use the mobile app for your files on the go, and to back up your phone's photos and videos without thinking about it.

- [Getting started](/use/mobile/getting-started): install the app and sign in.
- [Your files](/use/mobile/drive): browse, upload, open and organise, and the Trash tab.
- [Camera Uploads](/use/mobile/camera-uploads): back up your photos and videos automatically.
- [Sharing files](/use/mobile/shared-links): send a file or folder with a link.
- [Shared drives](/use/mobile/shared-drives): share a drive or a folder with people, and work in drives they share with you.
- [Plans and storage](/use/mobile/plans): how much space you have, and how to get more.
- [Settings](/use/mobile/settings): your recovery seed, devices, logging out and deleting your account.
- [Permissions](/use/mobile/permissions): photo access, notifications and background backup.
- [Troubleshooting](/use/mobile/troubleshooting): backups that stop, full storage, sign-in messages and files deleted by mistake.

## Scripts and AI agents {#scripts-and-ai-agents}

To use Drive from your own code, or to let an AI agent such as Claude Code, Cursor or Codex work with your files, use our command line with its Drive extension (`hippius drive install`, then `hippius drive files`), or the `hippius-drive` Python SDK it is built on. They encrypt files on the machine they run on, as the apps do. [AI Agents and Scripts](/use/drive/agents) covers installing them, signing in without pasting keys into a chat, and giving an agent access to one folder instead of your whole account.

## One unlock password in every app {#unlock-password}

Set your unlock password once, and the same one opens your files in every app. Each app asks for it at a different moment:

| App | Asks you to set it | Asks for it again |
|---|---|---|
| **Drive web app** | On a new account, with the **Set an unlock password** card, or the first time you upload, open or share | In every new tab, after a reload, after you sign out, and after 5 minutes with the tab in the background |
| **Desktop app** | Around your first sign-in, with **Protect your account** | When you sign in on a new computer |
| **Mobile app** | Before your first upload or Camera Uploads on a new account | Once on a new phone, right after you sign in |

If you forget it, your 12-word recovery seed sets a new one. Each app has its own steps: [Drive web app](/use/drive/web/unlock-password#forgot), [desktop app](/use/desktop/using-the-app#protect-your-account) and [mobile app](/use/mobile/settings#restore-access).

## Find your recovery seed {#recovery-seed}

Your recovery seed is the 12 words that open your files if you forget your unlock password. We never see it, so we can't reset it for you, and nobody else can either.

| App | Where it is |
|---|---|
| **Drive web app** | Shown once, when you set up your unlock password. The web app can't show it again: use the desktop or mobile app. |
| **Desktop app** | Settings, Security, under **Encryption**: **Back up** on the **Recovery seed** row. |
| **Mobile app** | Settings, Security, **Recovery Seed**. |

If you sign in with a 12-word access key, that access key is your recovery seed.

## One plan for every app {#plans}

One plan covers your whole account. Everything you upload from any app counts toward the same storage, and items in Trash count until they are deleted forever.

- In the Drive web app, and if you use the mobile app: subscribe, change or cancel on [**Storage & Plan** at drive.hippius.com](/use/drive/web/storage-and-plan). Sign in with the same account you use on your phone, and the app picks up the new plan on its own. The mobile app shows your storage but doesn't sell plans.
- In the desktop app: [Storage & Plan](/use/desktop/billing) in the app's sidebar.

Our plans and prices are the same everywhere: Free (10 GB), Starter (500 GB, $4 a month), Plus (2 TB, $7 a month), Max (10 TB, $22 a month) and Scale (25 TB, $50 a month). The Free plan comes with Apple, Google and GitHub sign-ins. An account that signs in with a 12-word access key has no free storage and needs a paid plan before its first upload.

## Download limits {#download-limits}

Each plan also limits how much can be downloaded from your Drive. These are fair-use limits and can change.

| Plan | In any 24 hours | Downloads per minute |
|---|---|---|
| Free | 50 GB | 1,000 |
| Starter | 500 GB | 2,000 |
| Plus | 1 TB | 3,000 |
| Max | 2 TB | 5,000 |
| Scale | 5 TB | 10,000 |

Every download of your files counts against your plan: yours, a shared drive member's, and anyone's through your share links. Share links stop at 80% of the limit, so there is always some left for you.

Past a limit, new downloads fail with an HTTP `429` error. The apps may not say why. Downloads already running finish, and uploading, browsing and deleting keep working. For the per-minute limit, wait a minute. For the 24-hour limit, the wait can be many hours; a [larger plan](/use/drive/web/storage-and-plan) has a higher limit.

## Bring files from Google Drive, Dropbox or iCloud {#bring-files-from-other-clouds}

We don't have a one-click import from other cloud services yet. You bring files over by getting them onto your computer first, then letting the desktop app upload them.

Before you start: install the [desktop app](/use/desktop/getting-started) and sign in. Check your plan has room for everything you're bringing over.

**Option 1: download a copy, then sync it (works everywhere).**

1. Download your files from the other service into a new folder on your computer. Google Drive offers a full download with Google Takeout; Dropbox and iCloud let you download folders from their websites.
2. Unzip the downloads into one folder, for example `From Google Drive`.
3. In the desktop app, press **New**, choose **Sync a folder** and pick that folder. See [Sync your first folder](/use/desktop/using-the-app#set-up-your-first-sync-folder).

You're done when the folder shows **On this computer** in **My Drive** and the upload in the sync panel finishes. You can then remove the copy from the other service if you no longer want it there.

**Option 2: sync the other service's folder on your computer directly.**

If the other service's own app keeps a folder on your computer (Google Drive for desktop, the Dropbox app, iCloud Drive on a Mac), you can choose that folder in **Sync a folder**. Make sure the files are really on your computer, not online-only placeholders, or each one has to download first. On a Mac, the desktop app warns that such a folder is inside iCloud Drive, Google Drive or Dropbox: Finder badges and **Share with Hippius** don't work there, and syncing waits for that service to download each file. Option 1 avoids both. More in [the desktop troubleshooting page](/use/desktop/troubleshooting#finder-problems).

For photos and videos on your phone, [Camera Uploads](/use/mobile/camera-uploads) backs up the phone's photo library. On an iPhone that keeps photos in iCloud Photos, the app downloads each one from iCloud before it backs it up.

For a handful of files, you can also upload them in the Drive web app: up to 100 MB each, with **+ New**, **Upload files** or **Upload folder** at drive.hippius.com.
