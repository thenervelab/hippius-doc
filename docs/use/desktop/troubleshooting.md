---
id: troubleshooting
title: Troubleshooting the desktop app
sidebar_label: Troubleshooting
slug: /use/desktop/troubleshooting
description: Fix Hippius Drive desktop app problems with sign-in, the unlock password, sync, uploads, Finder and file manager menus, and find the logs to send to support.
---

Something not working? Find the message you see, or the problem that sounds like yours, and follow the steps next to it. We quote every message exactly as the app shows it, so you can search this page for the words on your screen.

## Before you start {#before-you-start}

- **Update the app first.** We fix many problems in newer versions. Open **Settings**, then **Updates**, and press **Check for updates**. On Linux, see [Update the app](/use/desktop/getting-started#update-the-app).
- **Check that you're online.** Sign-in, unlock and sync all need a connection.
- **Keep the app running.** Folders sync only while the app is open. Closing the window keeps it running in the menu bar or tray, except on a Linux desktop that shows no tray icons, where closing the window quits it. See [Keep sync running](/use/desktop/getting-started#keep-sync-running).

## Sign-in problems {#sign-in-problems}

| What you see | What it means | What to do |
| --- | --- | --- |
| "Couldn't open the Google sign-in page. Check that this computer has a default browser, then try again." (or Apple, or GitHub) | The app sends you to your web browser to sign in, and no browser opened. | Set a default browser in your system settings, then press the sign-in button again. |
| "Enter your access key." | The access key field is empty. | Paste or type your 12-word access key. |
| "That access key didn't work. Check the 12 words and try again." | The words don't match an account. | Check each word's spelling and order, with one space between words. |
| "You're offline. Connect to the internet and try again." | This computer has no connection. | Connect, then press **Sign in** again. |
| "You're offline. Connect to the internet to sign in." on the sign-in screen | This computer has no connection, so the Apple, Google and GitHub buttons wait until it's back. | Connect to the internet. The buttons work again as soon as you're online. |
| "Signing you in" stays on screen with "Taking longer than usual." | The browser hasn't sent you back to the app yet. | Finish signing in in your browser. If you closed it or it's stuck, press **Back to sign in** and start again. |
| "We couldn't sign you in" | The sign-in in your browser didn't finish, or it wasn't the one this app started. | Press **Back to sign in** and try again. |
| "Your session has expired. Sign in again to keep syncing." | Your sign-in on this computer ran out, so sync has stopped. | Press **Sign in again** in the message, then sign in. Your synced folders carry on where they left off. |
| "This computer was unlinked" | This computer was removed from your account on another device. Everything it uploaded stays in your drive. | Sign in again to link it back. |

## Unlock problems {#unlock-problems}

On a new computer, or after you sign in again, the app asks for your unlock password before it can open your files. You'll see a dialog called **Unlock your account**.

| What you see | What it means | What to do |
| --- | --- | --- |
| "Wrong password. Try again." | The unlock password doesn't match the one you set. | Type it again. It's the unlock password you set in the app or on the web, not your Apple, Google or GitHub password. |
| You've forgotten the unlock password | We never see your unlock password, so we can't reset it for you. Your recovery seed can. | Press **Forgot your password?**, then **Use your recovery seed**. In **Restore access**, enter your recovery seed and a new unlock password, then press **Restore and set password**. If you sign in with an access key, you'll see **Set a new password** and **Sign in with your access key** instead: choose either one. |
| "Check your connection" | The app couldn't reach our recovery service. | Make sure you're online, then press **Try again**. |

On a computer that is still signed in, you'll find your recovery seed in **Settings**, **Security**, **Recovery seed**, [**Back up**](/use/desktop/settings#recovery-seed). If you sign in with an access key, your access key is your recovery seed. Without either the unlock password or the recovery seed, nobody can open your encrypted files, and that includes us. For how the unlock password works, see [Your unlock password](/use/desktop/drive#unlock-password).

## Sync problems {#sync-problems}

The sync panel at the bottom right of the window shows what is syncing. Press **Show files** to see each file and where it's up to.

To see how sync is going without opening the window, point at the Hippius icon in the menu bar or tray. Its tooltip says, for example, "Hippius Drive: up to date", "Hippius Drive: syncing 12 files" or "Hippius Drive: 3 files can't sync". The icon has a blue dot while files sync, an amber dot when syncing is paused or you're offline, and a red dot when something needs you, such as signing in again, full storage or files that can't sync. With no dot, everything is up to date. On Linux the icon's menu starts with the same state in a line of its own.

Each synced folder in **My Drive** says the same thing in a word or three, with when it last synced, such as "Synced 2 min ago":

| State | What it means |
| --- | --- |
| **Up to date** | Everything in the folder is synced. |
| **Syncing 12 files** | Files are on their way. |
| **Paused** | You paused the folder. Choose **Resume syncing** in its menu. |
| **Offline** | This computer has no connection. Syncing picks up again when you're back online. |
| **Sign in to sync** | Your sign-in ran out. Sign in again. |
| **Storage full** | Your storage is full. Upgrade your plan or free up space. See [Storage & Plan](/use/desktop/billing). |
| **3 can't sync** | Some files failed. See "N failed" below. |

| What you see | What it means | What to do |
| --- | --- | --- |
| "You're offline", "Changes sync when the connection is back." | This computer lost its connection. Your changes are safe. | Press **Reconnect**, or wait: sync carries on when you're back online. |
| "Sync server unreachable" or "Sync server responding slowly" | This computer is online, but our sync server isn't answering, or is slow. | Wait. Sync carries on by itself. If it lasts, check our [status page](https://status.hippius.com). |
| "Retrying sync" in the sync panel | A sync step failed and the app is trying again by itself. | Wait a moment. If it stays this way, check your connection. |
| "N failed" in the sync panel, such as "2 failed" | Some files didn't sync. | Press **Show files** to see which ones, then choose **Retry sync** from a file's menu. If it fails again, [send us the logs](#logs). |
| "N file conflicts found", "Syncing waits for your answer." | A file changed both on this computer and online, or was deleted in one place and changed in the other. That drive waits for you to choose, so nothing is overwritten. | Press **Review**, pick what to keep for each file, then press **Sync now**. See [conflicts in the Drive guide](/use/desktop/drive#conflicts). |
| "This drive is already syncing" | The drive was mid-sync when you pressed **Sync now**. Your choices are kept. | Open **Review** and press **Sync now** again in a moment. |
| "Couldn't apply your choices" | The app couldn't apply your conflict choices. | Open **Review** and try again. If it keeps failing, [send us the logs](#logs). |
| **Sync a folder** is greyed out, with the tip "Storage full. Upgrade or subscribe to sync a folder." | Your account has no room for a new synced folder. | Open **Storage & Plan** to subscribe or upgrade. See [Storage & Plan](/use/desktop/billing). |

## Upload problems {#upload-problems}

| What you see | What it means | What to do |
| --- | --- | --- |
| "You don't have a subscription plan" | Your account has no storage plan, so you can't upload anything new. Files you have already uploaded are permanently deleted after 30 days without a plan. | Press **Subscribe**, or open **Storage & Plan**. Accounts that sign in with an access key always need a plan. |
| "You're over your free storage" | You've used more than the Free plan's 10 GB. Uploads are paused, and your files stay available. | Press **Upgrade**, or free up space. See [what happens over your storage](/use/desktop/billing#without-a-plan). |
| "You're over your plan's storage" | You've used all of your plan's storage. Uploads are paused, and your files stay available. | Press **Upgrade** for a larger plan, or free up space. |
| "Not enough storage" | You've used the storage you have. Uploads are paused, and your files stay available. | Press **Upgrade**, or press **Not now** and free up space. |
| "Name already used" | Something with the same name is already in that folder. | Press **Keep both** to add yours with a number, such as "report (1).pdf", **Replace** to put your file in place of the old one, or **Skip**. With several names taken, tick **Do this for all**. A folder can't be replaced, so a folder offers **Keep both** or **Skip**. |

Files in Trash still use storage until they're deleted forever. To free up space, delete files you no longer need and [empty Trash](/use/desktop/trash#empty-trash).

## Finder badges or "Share with Hippius" missing {#finder-problems}

### On a Mac

| What you see | What it means | What to do |
| --- | --- | --- |
| "Turn on the Hippius Finder extension" | macOS leaves the Finder extension switched off, so **Share with Hippius** is missing when you right-click a file. | Choose **Enable**. If that doesn't work, on recent macOS open System Settings, then General, then Login Items & Extensions, then File Providers, and turn on Hippius. If Hippius isn't listed, restart your Mac. |
| "Another copy of Hippius has the Finder extension" | macOS gives the extension to only one copy of the app. | Quit Hippius, move the other copy to the Trash, then open this one and turn the extension on again. |
| "This folder is inside iCloud Drive. Finder badges and "Share with Hippius" are unavailable here, and syncing waits for iCloud Drive to download each file first." (or Google Drive, Dropbox, OneDrive, Box) | The folder belongs to another cloud storage app. macOS doesn't show other apps' Finder badges or menus there, and every sync scan makes that app download the files first. | Sync a folder outside that cloud storage app, such as a new folder in your home folder. |
| A note that Finder may not show badges or "Share with Hippius" on Desktop, Documents, Downloads or Applications | macOS treats those folders as special and may skip them. If iCloud's Desktop & Documents Folders option is on, the app names them as iCloud Drive. | Badges may be missing, but sync still works. For badges and the menu, sync a folder of your own instead. |

To switch the Finder item on or off yourself, use **Finder integration** in **Settings**, **General**, **This computer**. It covers both the sync badges and **Share with Hippius**. Finder can take a moment to load the extension after you turn it on. To learn how sharing from Finder works, see [Share from Finder](/use/desktop/share-from-finder).

### On Linux

The `.deb` adds **Share with Hippius** to GNOME Files, Dolphin and Nemo. If it's missing, restart your file manager, or log out and back in. For GNOME Files:

```bash
nautilus -q
```

On MATE (Caja) and Xfce (Thunar), run this once for your user, then restart the file manager. Run it only on MATE or Xfce: on other desktops you would see the item twice.

```bash
/usr/share/hippius/shell-integration/install-shell-integration.sh
```

### On Windows

File Explorer doesn't have a **Share with Hippius** item yet. Share from inside the app instead: see [Share files with a link](/use/desktop/shared-links#creating-a-share).

## "Windows protected your PC" when installing {#windows-smartscreen}

Our Windows installer isn't code signed yet, so Windows doesn't recognize it. Press **More info**, then **Run anyway**. See [Install on Windows](/use/desktop/getting-started#install-windows).

## Where the logs are {#logs}

If you need our help, the logs tell us what happened. The app writes a log file for each day and keeps the last 7. It removes secrets such as keys and tokens before it writes a line.

- macOS and Linux: `~/.hippius/logs`
- Windows: `%USERPROFILE%\.hippius\logs`

To send them to us:

1. Press **?** in the top bar and choose **Help**.
2. Press **+ New ticket**.
3. Tick **Include application logs**, tell us what went wrong, and press **Submit ticket**.

You're done when the app says "Ticket created". The **Help** page also has a **System status** card that says whether Hippius is up, slow or down. Check it first if several things fail at once.

Tickets need an Apple, Google or GitHub sign-in. An account that signs in only with an access key sees **Add a sign-in method** instead. For more on tickets, see [Help & Support](/use/help-support).

## Screenshots and recordings {#captures}

For problems with screenshots, screen recordings and their links, see [troubleshooting for screenshots and recordings](/use/captures/troubleshooting).
