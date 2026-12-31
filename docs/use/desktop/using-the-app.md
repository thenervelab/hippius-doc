---
id: using-the-app
title: Sign in and find your way around
sidebar_label: Using the app
slug: /use/desktop/using-the-app
description: Sign in to the Hippius Drive desktop app, recover files with your recovery seed, set your unlock password, sync your first folder, upload files and learn the keyboard shortcuts.
---

import Screenshot from '@site/src/components/Screenshot';

Let's get you from a fresh install to your first synced folder, then show you where everything lives in the app. If you haven't installed the app yet, start with [Install Hippius Drive on your computer](/use/desktop/getting-started).

## Sign in {#sign-in}

When the app opens, it shows **Sign in to Hippius Drive** with four options, in this order:

- **Continue with Apple**
- **Continue with Google**
- **Continue with GitHub**
- **Continue with access key**

For Apple, Google and GitHub, the app opens your web browser. Sign in there, and the browser sends you back to the app. If you don't have a Hippius account yet, signing in this way creates one, and we start you on the Free plan with 10 GB.

To use an access key:

1. Choose **Continue with access key**. A form called **Sign in with your access key** opens.
2. Paste your 12 words into **Access key**.
3. Press **Sign in**.

An account that signs in with an access key has no free storage, so subscribe in [Storage & Plan](/use/desktop/billing) before your first upload.

You're signed in when **Overview** opens.

<Screenshot src="/img/desktop/login-screen.png" alt="The desktop app's Sign in to Hippius Drive screen, with Continue with Apple, Continue with Google, Continue with GitHub and Continue with access key, and a Recover an account with your recovery seed link" dark raw />

| What you see | What to do |
| --- | --- |
| "Couldn't open the Google sign-in page. Check that this computer has a default browser, then try again." (or Apple, or GitHub) | Set a default web browser in your system settings, then press the button again. |
| "That access key didn't work. Check the 12 words and try again." | Check each word's spelling and order, with one space between words. |
| "You're offline. Connect to the internet to sign in." | Connect to the internet. The Apple, Google and GitHub buttons wait for the connection and work again once you're online. |

For other sign-in messages, such as being offline or "This computer was unlinked", see sign-in problems in [the desktop troubleshooting page](/use/desktop/troubleshooting#sign-in-problems).

## Recover files with your recovery seed {#recover-an-account}

Lost access to the Apple, Google or GitHub account you signed in with? If you have your 12-word recovery seed, you can still download your files to this computer.

1. On the sign-in screen, choose **Recover an account with your recovery seed**.
2. Enter your 12 words and press **Find my accounts**.
3. Choose the account, press **Choose folder** and pick where the files should go.
4. Press **Recover files**. The dialog counts the files as they arrive, such as "12 of 340 files". Press **Stop** to end early.

You're done when the dialog says **Recovery complete** with the number of files recovered. Press **Done**.

| What you see | What to do |
| --- | --- |
| "No account found for these words. ..." | If the 12 words are your access key, close the dialog and choose **Continue with access key** instead. If they are your recovery seed, open Hippius on a computer where you're still signed in, then try again. |
| "Enter your recovery seed." | The field is empty. Type or paste your 12 words. |
| "You're offline. Connect to the internet and try again." | Connect, then press **Find my accounts** again. |

This copies your files to a folder. It doesn't sign you in or set up sync.

## The first-run tour {#first-run-tour}

After your first sign-in, we show you up to five short screens about what the app does: **Get started**, **Sync**, **Capture**, **Sharing** and **Security**. You won't see **Capture** on a computer that can't take screenshots or recordings. Press **Get started** on the first screen and **Next** on the others to go on, **Back** to go back, or **Skip** at the top right to leave the tour. The last screen's button is **Start using Hippius**. If you signed in with an access key, the tour reminds you that those 12 words are also your recovery seed, so keep a copy somewhere safe and offline.

<Screenshot src="/img/desktop/onboarding-welcome.png" alt="The first screen of the first-run tour, Step 1 of 5, titled A drive that can't read your files, with a Skip link at the top right and a Get started button" dark raw />

### Your Hippius Drive folder {#hippius-drive-folder}

On a new account with no drive yet, the **Sync** screen of the tour offers a **Hippius Drive** folder in your home folder (`~/Hippius Drive` on macOS and Linux, `C:\Users\<name>\Hippius Drive` on Windows). It becomes your first synced folder once your unlock password is set, so uploads, the tray and files you drop on the window have somewhere to go from the start.

- Keep it as it is, and press **Next**.
- Press **Change** to put it somewhere else.
- Press **Not now** to skip it. You can [sync a folder](#set-up-your-first-sync-folder) of your own later.

If a folder with that name is already there and has files in it, we never take it over: we offer `Hippius Drive 2` instead. You're done when the app says the folder was added to sync and **My Drive** lists **Hippius Drive**. If your account already has a drive, the tour doesn't offer this.

<Screenshot src="/img/desktop/first-folder-setup.png" alt="The Sync screen of the first-run tour, Step 2 of 5, titled Pick a folder. It's backed up. It offers a Hippius Drive folder at ~/Hippius Drive with Not now and Change buttons, with Next and Back below" dark raw />

## Protect your account with an unlock password {#protect-your-account}

Your unlock password lets you open your encrypted files on your other computers and on the web. After you first sign in with Apple, Google or GitHub, the app asks you to set one in a dialog called **Protect your account**. You can't skip it:

1. Type a password in **Create unlock password**. It needs at least 10 characters, and the strength meter must read **Strong**. A few unrelated words work well.
2. Type it again in **Confirm password**.
3. Press **Save password**.

The app then says "Unlock password set. Your account is now protected." If you sign in with an access key, the app doesn't ask: set one later in **Settings**, **Security**, **Unlock password**, **Set**.

Right after that, the app shows your **recovery seed** once, in **Save your recovery seed**. These 12 words are the only way back into your files if you forget your unlock password, and we can't recover them for you.

1. Press **Show the words** and write each word down in order, on paper. You can also press **Copy**, or **Encrypted file** to save the words as a password-protected file.
2. Tick **I saved my recovery seed safely**.
3. Press **Continue**.

<Screenshot src="/img/desktop/recovery-seed-setup.png" alt="The Save your recovery seed dialog: the 12 words hidden behind a Show the words button, Copy and Encrypted file buttons, an I saved my recovery seed safely checkbox, a Continue button that stays off until it is ticked, and Not now" dark raw />

Not ready? Press **Not now**. Settings, **Security**, then says "Not saved yet" on the **Recovery seed** row, with **Back up now**, so you can [back it up later](/use/desktop/settings#recovery-seed). An account that signs in with an access key skips this step, because its access key is its recovery seed.

On a computer where you've already set one, the app asks for it instead, in **Unlock your account**. We never see your unlock password, so we can't reset it for you. To learn how it works, how to change it and what to do if you forget it, see [Your unlock password](/use/desktop/drive#unlock-password).

## Overview {#overview}

**Overview** is the first page you see after you sign in. It tells you how much storage you use, split into Images, Videos, Docs and Others, and offers **Upgrade** or **Manage** to change your plan. **Upload sources** shows how much came from each place you upload from: Desktop, Web, Mobile and Other. **Recent files** lists what you uploaded last, from all your devices. If your account has no plan or is over its storage, a banner here tells you and links to **Storage & Plan**.

<Screenshot src="/img/desktop/overview.png" alt="The Overview page: a storage card showing 212 GB of 2 TB used split into images, videos, docs and others with a Manage button, a card with the number of files uploaded from desktop, web, mobile and other, and a list of recent files" dark raw />

## My Drive and the sidebar {#my-drive}

The sidebar on the left has three groups:

| Group | Items |
| --- | --- |
| ESSENTIALS | **Overview**, **My Drive** |
| FILES | **Shared**, **Captures** (only on a computer that can capture), **Starred**, **Trash** |
| ACCOUNT | **Storage & Plan**, **Settings** |

**New** sits at the top of the sidebar, and your account menu (your name) sits at the bottom. The **?** in the top bar, beside the bell, opens **Help**, **Docs** and **Keyboard shortcuts**.

**My Drive** lists your folders. Each synced folder is a drive, and its row tells you where it lives:

- A drive synced with a folder on this computer shows its sync state, such as **Up to date**, **Syncing 12 files**, **Paused** or **3 can't sync**, when it last synced, such as "Synced 2 min ago", and the folder's path under its name, for example `/Users/alex/Work`. Every state is explained in [Sync problems](/use/desktop/troubleshooting#sync-problems).
- **On** followed by a device name, for example **On STUDIO-PC**: synced from another of your computers.
- **Not synced here**: in your Hippius Drive, but not on this computer.

<Screenshot src="/img/desktop/switching-between-sync-folders.png" alt="My Drive listing four drives: three synced on this computer, two marked Up to date and Work marked Syncing 12 files, with their folder paths, and Studio Projects marked On STUDIO-PC. The top has + Add and Sync a folder buttons" dark raw />

Open a folder to see its files.

<Screenshot src="/img/desktop/folder-contents.png" alt="The Projects folder open in My Drive, with the path My Drive, Hippius, Projects at the top, the File Type, Size and Date Range filters, and its folders and files with their size and date added" dark raw />

## Sync your first folder {#set-up-your-first-sync-folder}

When you sync a folder, we keep it the same on this computer and in your Hippius Drive. We encrypt its files on this computer before they leave it.

1. Press **New** at the top of the sidebar and choose **Sync a folder**. With no folders yet, **My Drive** shows **No folders yet** with the same button.
2. In the **Sync a folder** dialog, press **Choose a folder, or drop one here**, or drag a folder onto it.
3. Press **Sync a folder**.

If this computer has no password for sync yet, the app first shows a separate dialog, **Set up sync**. Type a password in **Password** and again in **Confirm password**, then press **Set up sync**. It follows the same rule as your unlock password: at least 10 characters, and the strength meter must read **Strong**. This password protects the files you sync. To learn more, see [how we encrypt your files](/use/desktop/drive#encryption).

You're done when the app says the folder was added to sync (for example "Photos added to sync") and **My Drive** shows it marked **Syncing**, with its path under its name. Press **Open** in the message to go into it. The sync panel at the bottom right shows the upload as it happens.

<Screenshot src="/img/desktop/set-up-your-first-sync-folder.png" alt="My Drive before any folder is synced: No folders yet with a Sync a folder button, and the storage plans below it on the Free plan" dark raw />

<Screenshot src="/img/desktop/add-local-folder.png" alt="The Sync a folder dialog, with a Choose a folder, or drop one here area, and Cancel and Sync a folder buttons" dark raw />

To sync more folders, do the same again. Each folder syncs on its own. On a Mac, folders inside iCloud Drive, Google Drive or Dropbox, and the Desktop, Documents and Downloads folders, may not get Finder badges. See "Finder badges or Share with Hippius missing" in [the desktop troubleshooting page](/use/desktop/troubleshooting#finder-problems).

## Upload files or folders {#upload}

You can upload to any of your drives without syncing a folder for it.

1. Press **New**, or press ⌘N (Ctrl+N).
2. Choose **Upload files** or **Upload folder**.
3. Pick the files or folder, and the drive to upload to, then press **Upload**.

You can also drop files onto an open drive. Either way, we encrypt them on your computer before they leave it.

If something with the same name is already in that folder, the **Name already used** dialog asks what to do:

- **Keep both** adds yours under a numbered name, such as `report (1).pdf`.
- **Replace** puts your file in place of the one that is there. A folder can't be replaced, so for a folder you choose **Keep both** or **Skip**.
- **Skip** leaves that item out.

When several names are taken, tick **Do this for all** to answer the rest the same way.

<Screenshot src="/img/desktop/new-menu.png" alt="The New menu open at the top of the sidebar, with New folder and Sync a folder under Create, Upload files and Upload folder under Upload, and Record screen and Take screenshot under Capture" dark raw />

<Screenshot src="/img/desktop/upload-file-with-folder-select.png" alt="The Upload files dialog, with a Choose files, or drop them here area, an Upload to menu set to the Hippius drive, and Cancel and Upload buttons" dark raw />

## Make a folder {#new-folder}

1. Press **New** and choose **New folder**.
2. Pick the drive under **Drive** and type a name. **Create** stays greyed out until you type one.
3. Press **Create**. You see a short confirmation with the name, such as `Created "Reports"`.

If the app says "You have no drive to put a folder in yet. Sync a folder first.", [sync a folder](#set-up-your-first-sync-folder) first.

## Follow sync progress {#sync-status}

While files sync, a sync panel appears at the bottom right of the window. Its title tells you what is happening, such as **Preparing sync**, **Uploading 12 files**, **Sync complete**, **2 failed** or **Retrying sync**. Press **Show files** to see each file and **Hide files** to fold the list away. Point at the panel to see counts, speed and time left.

If files fail, see "Sync problems" in [the desktop troubleshooting page](/use/desktop/troubleshooting#sync-problems).

<Screenshot src="/img/desktop/syncing-progress-widget.png" alt="The sync panel at the bottom right of My Drive, titled Uploading 3 files, listing a file at 21%, one Pending and one Synced" dark raw />

## Find files {#search}

- **Search all your drives:** press **Search files** in the top bar, or press ⌘F or ⌘K (Ctrl+F or Ctrl+K). Before you type, it shows your **Recent uploads**. Each result shows its drive and folder under its name, such as "My Drive / Work".
- **Search one folder:** open the folder and press its search button, or press /.
- **Narrow the list:** use the filters above the files: file type, size and date range. In a shared drive you can also filter by **Added by**.

Settings has its own search: open **Settings** and press ⌘K (Ctrl+K).

## The menu bar or tray window {#menu-bar-window}

On macOS (menu bar) and Windows (system tray), the app keeps a small window you open by clicking the Hippius icon. It has:

- **Record**, **Screenshot** and **Upload** tiles (only **Upload** on a computer that can't capture).
- A **Search your files** field, which opens search in the main window.
- **Link activity**, when there is any: the latest views and comments on your links. Click one to open its Insights, or press **See all** to open your shared links.
- Your recent uploads, under **Captures** and **All files** tabs (or **Your uploads** where captures are off), with the sync state beside the tabs, such as **Up to date** or **Paused**. Point at a row and press **Copy link** to copy a link to it.
- A **More** menu with your balance, your plan, **Open Hippius Drive**, **Open captures folder**, **Settings**, **Help & Support** and **Quit Hippius Drive**.
- Your account at the bottom, with an **Open Hippius Drive** button that brings the main window to the front.

Links made with **Copy link** never expire unless you choose otherwise. To give them an end date, use **Links expire after** in [Settings](/use/desktop/settings#files-and-links).

Point at the Hippius icon to see how sync is going, such as "Hippius Drive: up to date". The icon also shows a dot: blue while files sync, amber when sync is paused or you're offline, red when something needs you. Right-click the icon for a short menu with **Open Drive** and **Quit Hippius Drive**. On Linux there is no small window: clicking the icon opens a menu that starts with the sync state, then **Open Hippius Drive** and **Quit Hippius Drive**.

<Screenshot src="/img/desktop/menu-bar-window.png" alt="The menu bar window: your balance, the notifications bell and the More menu at the top, Record, Screenshot and Upload tiles, a Search your files field, Link activity, recent uploads under the Captures and All files tabs with Up to date beside them, and your account with an Open Hippius Drive button at the bottom" dark raw />

## Keyboard shortcuts {#keyboard-shortcuts}

Mac keys first, then Windows and Linux in brackets. The app lists them too: press **?** in the top bar and choose **Keyboard shortcuts**.

| Shortcut | What it does |
| --- | --- |
| ⌘N (Ctrl+N) | Open **New** |
| ⌘F or ⌘K (Ctrl+F or Ctrl+K) | Search all your drives |
| ⌘K (Ctrl+K) on the Settings page | Search Settings |
| ⌘, (Ctrl+,) | Open Settings |
| ⌘\ (Ctrl+\) | Hide or show the sidebar |
| / | Search the folder you're in |
| ⌘R (Ctrl+R) | Refresh the folder |
| ⌘A (Ctrl+A) | Select everything in the folder |
| F2 | Rename the selected item |
| M | Move the selected item |
| Arrow keys, Enter | Move through files, open the selected one |
| ⌘⌫ (Delete) | Move the selection to Trash |
| ⌘⌥⌫ (Shift+Delete) | Delete the selection forever, after asking |
| ⌘= or ⌘+, ⌘-, ⌘0 (Ctrl with the same keys) | Zoom in, zoom out, reset to 100% |
| ⌘⇧2 (Ctrl+Shift+2) | Take a screenshot of an area, from any app |
| ⌘⌥⇧2 (Ctrl+Alt+Shift+2) | Open the capture bar, ready to record |

Zoom goes from 50% to 160% in steps of 10%, and the app remembers your choice. You can change the two capture shortcuts in [Settings](/use/desktop/settings#screenshots--recording).

## Screenshots and recordings {#screenshots-and-recordings}

The app can take a screenshot or record your screen, save it to your captures drive and copy a link to it for you. Start one from:

- the keyboard shortcuts above, from any app;
- the **Record** and **Screenshot** tiles in the menu bar or tray window (macOS and Windows);
- **New**, under **Capture**: **Record screen** or **Take screenshot**;
- the buttons at the top of **Captures** in the sidebar.

For the full guide, see [Screenshots and screen recording](/use/captures). You'll find your capture shortcuts, your captures folder and what happens after each capture in [Settings, under Screenshots & Recording](/use/desktop/settings#screenshots--recording).
