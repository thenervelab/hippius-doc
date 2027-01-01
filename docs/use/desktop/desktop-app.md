---
id: desktop-app
title: Install Hippius Drive on your computer
sidebar_label: Getting started
slug: /use/desktop/getting-started
description: Install the Hippius Drive desktop app on macOS, Windows or Linux, keep it running so your folders stay in sync, update it, sign out and uninstall it.
---

import DownloadLinks from '@site/src/components/DownloadLinks';
import Screenshot from '@site/src/components/Screenshot';

The Hippius Drive desktop app keeps folders on your computer in sync with your Hippius Drive. We encrypt your files on your computer before they leave it, so nobody else can read them, including us. Here you'll install the app, keep it running, update it, and remove it again if you need to.

<Screenshot src="/img/desktop/overview.png" alt="The Overview page of the Hippius Drive desktop app: the sidebar with Overview, My Drive, Shared, Captures, Starred, Trash, Storage & Plan and Settings, a storage card showing 212 GB of 2 TB used, a card with the number of files uploaded, and a list of recent files" dark raw />

## Before you start {#before-you-start}

You'll need:

- **A Hippius account, or a way to make one.** When you sign in with Apple, Google or GitHub, we give you the Free plan with 10 GB. An account that signs in with a 12-word access key has no free storage, so subscribe in [Storage & Plan](/use/desktop/billing) before your first upload.
- **A default web browser.** Signing in with Apple, Google or GitHub happens there.
- **A computer the app supports:**

| System | What it needs | File to download |
| --- | --- | --- |
| macOS | macOS 11 or newer. One download for Apple silicon and Intel Macs. | `Hippius_universal.dmg` |
| Windows | 64-bit Windows | `Hippius_<version>_x64-setup.exe` (or `Hippius_<version>_x64_en-US.msi`) |
| Linux | Debian or Ubuntu on 64-bit x86 | `Hippius_<version>_amd64.deb` |

We don't make a build for other Linux distributions yet, and there is no AppImage or .rpm. Screen recording has a few extra requirements, listed in [Record your screen](/use/captures/recording).

## Install the app {#installing-the-desktop-app}

Download the file for your computer from the [latest release](https://github.com/thenervelab/hippius-desktop/releases/latest) or with the buttons below, which download the right file from the same release.

<DownloadLinks/>

### macOS {#install-macos}

1. Open `Hippius_universal.dmg`. A window opens with the **Hippius** app on the left and a shortcut to your **Applications** folder on the right.
2. Drag **Hippius** onto **Applications**.
3. Open **Hippius** from Applications.

We sign the app and Apple notarizes it, so macOS opens it without any workaround. The first time, macOS asks whether you want to open an app downloaded from the internet. Choose **Open**, and the sign-in screen appears.

### Windows {#install-windows}

1. Run `Hippius_<version>_x64-setup.exe`.
2. If Windows shows **Windows protected your PC**, press the **More info** link under the message, then the **Run anyway** button that appears.
3. Follow the installer, then open **Hippius** from the Start menu.

Windows shows that warning because our Windows installer isn't code signed yet, so Microsoft Defender SmartScreen doesn't recognize it. We'll remove this step once signed builds ship. The `.msi` installs the same app, for organizations that deploy software as MSI packages.

:::note Check the download (optional)
Each release lists a SHA256 checksum for every file in `SHA256SUMS`. Compare it with the checksum of the file you downloaded. If they differ, delete the file and download it again.

```powershell
# Windows (PowerShell)
Get-FileHash .\Hippius_<version>_x64-setup.exe
```

```bash
# macOS
shasum -a 256 Hippius_universal.dmg
# Linux
sha256sum Hippius_<version>_amd64.deb
```
:::

### Linux {#install-linux}

Install the `.deb` with apt from the folder you downloaded it to. Keep the `./`: it tells apt to use your file rather than look for a package online.

```bash
cd ~/Downloads
sudo apt install ./Hippius_<version>_amd64.deb
```

apt also installs the packages the app needs, such as GStreamer and the Python support for the **Share with Hippius** item in GNOME Files. Then open **Hippius** from your app menu.

Screen recording needs the packages the app recommends, and apt installs those by default. If you install with `--no-install-recommends`, or recording tells you your system is missing codecs, install them yourself:

```bash
sudo apt install gstreamer1.0-pipewire gstreamer1.0-plugins-ugly gstreamer1.0-libav xdg-desktop-portal xdg-desktop-portal-gnome
```

On KDE use `xdg-desktop-portal-kde`, and on wlroots desktops such as Sway use `xdg-desktop-portal-wlr`, in place of `xdg-desktop-portal-gnome`.

## Sign in and sync your first folder {#sign-in-and-sync}

When the app opens, sign in with Apple, Google, GitHub or your access key. [Sign in and find your way around](/use/desktop/using-the-app) walks you through [each option](/use/desktop/using-the-app#sign-in). On a new account, setup offers a **Hippius Drive** folder in your home folder, which becomes your first synced folder. To sync a folder of your own, see [sync your first folder](/use/desktop/using-the-app#set-up-your-first-sync-folder).

You're all set when:

- **Overview** opens after you sign in.
- **My Drive** lists your folder with its path on your computer under its name (for example `/Users/alex/Photos`), marked **Syncing** followed by a file count while it uploads, then **Up to date**.
- The sync panel at the bottom right says your files are done, for example **Uploaded 12 files** or **Sync complete**.

## Keep sync running {#keep-sync-running}

Your folders sync only while the app is running. We keep it running for you:

- **Closing the window doesn't quit the app.** It keeps syncing in the menu bar on a Mac, or in the system tray on Windows and Linux. The first time, a notification says "Hippius Drive is still running" and how to quit.
- **It opens when you log in to your computer.** It starts quietly in the menu bar or tray, without a window, so your files keep syncing after a restart. To turn this off, open **Settings**, **General**, and under **This computer** turn off **Open at login**.

To quit for real, press ⌘Q on a Mac, or right-click the Hippius icon in the menu bar or tray and choose **Quit Hippius Drive**. On Linux, open the Hippius icon's menu in the top bar and choose **Quit Hippius Drive**.

On a Linux desktop that shows no tray icons, the app can't stay in the tray: closing the window quits it, and **Open at login** opens it with its window. KDE, XFCE and Ubuntu's GNOME show tray icons. Plain GNOME needs the AppIndicator extension for them.

## Update the app {#update-the-app}

On macOS and Windows the app checks for updates when it opens and every hour while it runs, and tells you when one is ready. To check yourself:

1. Open **Settings**, then **Updates**.
2. Press **Check for updates**. If you're up to date, nothing else is needed.
3. If a new version is listed, press **Update**, then restart the app when it asks.

On Linux the app can't install updates itself. **Check for updates** shows the new version with a **Download** button that opens the release page. Download the new `.deb` and install it with the same command you used the first time:

```bash
cd ~/Downloads
sudo apt install ./Hippius_<version>_amd64.deb
```

Your synced folders, settings and sign-in stay as they are. Want new versions before everyone else? See [Beta channel](/use/desktop/beta-channel).

## Sign out or remove the app {#sign-out-and-uninstall}

### Sign out {#sign-out}

Open the account menu (your name at the bottom of the sidebar) and choose **Sign out**. The app doesn't ask to confirm.

Signing out stops sync and removes your sign-in from this computer. The files in your synced folders stay on your computer and in your Hippius Drive. This computer stays in your list of devices, and when you sign in again we treat it as the same computer. To remove it from the list, unlink it from another device: see [Devices](/use/desktop/settings#devices).

### Uninstall {#uninstall}

Quit the app first. If you want the app to remove your sign-in from this computer's keychain or credential store, sign out before you quit. Then:

- **macOS:** drag **Hippius** from Applications to the Trash. The Finder extension goes with it.
- **Windows:** open **Settings**, then **Apps**, then **Installed apps** (**Apps & features** on Windows 10), find **Hippius** and choose **Uninstall**.
- **Linux:** run `sudo apt remove hippius`.

Uninstalling doesn't delete your synced folders on this computer, or anything in your Hippius Drive.

### Remove what the app kept on this computer {#local-data}

The app keeps its own data in a `.hippius` folder in your home folder: its database, logs, preview and thumbnail caches, and the sync state of each drive. Delete that folder after you uninstall to remove the app's data from this computer. Your captures folder (`hippius-captures` unless you chose another) is a normal folder, so delete it yourself if you don't want the copies.

:::note Where the folder is
- macOS and Linux: `~/.hippius`
- Windows: `%USERPROFILE%\.hippius`

Screenshots and recordings that haven't finished uploading wait in this folder too, so let them finish before you delete it.
:::

### Delete your account {#delete-your-account}

You can't delete your account from the desktop app. Use Hippius Drive on the web at [drive.hippius.com](https://drive.hippius.com): open **Settings**, then **Account**, then [**Delete your account**](/use/drive/web/settings#delete-your-account).

## Something not working? {#something-not-working}

[Troubleshooting](/use/desktop/troubleshooting) covers sign-in, unlock, sync and upload problems, and tells you where to find the logs.
