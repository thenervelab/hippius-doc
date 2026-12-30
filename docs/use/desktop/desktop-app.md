---
id: desktop-app
title: Install Hippius Drive on your computer
sidebar_label: Getting Started
slug: /use/desktop/getting-started
description: Install the Hippius Drive desktop app on macOS, Windows or Linux, keep it running so your folders stay in sync, update it, sign out and uninstall it.
---

import DownloadLinks from '@site/src/components/DownloadLinks';
import Screenshot from '@site/src/components/Screenshot';

The Hippius Drive desktop app keeps folders on your computer in sync with your Hippius Drive. Files are encrypted on your computer before they are uploaded, so we can't read them. This page covers installing the app, keeping it running, updating it, and removing it again.

<Screenshot src="/img/desktop/overview.png" alt="The Overview page of the Hippius Drive desktop app: the sidebar with Overview, My Drive, Shared, Captures, Starred, Trash, Storage & Plan and Settings, a storage card showing 212 GB of 2 TB used, a card with the number of files uploaded, and a list of recent files" dark raw />

## Before you start {#before-you-start}

You need:

- **A Hippius account, or a way to make one.** Signing in with Apple, Google or GitHub gives you the Free plan with 10 GB. An account that signs in with a 12-word access key gets no free storage: subscribe in [Storage & Plan](/use/desktop/billing) before your first upload.
- **A default web browser.** Signing in with Apple, Google or GitHub opens it.
- **A computer the app supports:**

| System | What it needs | File to download |
| --- | --- | --- |
| macOS | macOS 11 or newer. One download for Apple silicon and Intel Macs. | `Hippius_universal.dmg` |
| Windows | 64-bit Windows | `Hippius_<version>_x64-setup.exe` (or `Hippius_<version>_x64_en-US.msi`) |
| Linux | Debian or Ubuntu on 64-bit x86 | `Hippius_<version>_amd64.deb` |

There is no build for other Linux distributions, and no AppImage or .rpm. Screen recording has its own requirements, listed in [Record your screen](/use/captures/recording).

## Install the app {#installing-the-desktop-app}

Download the file for your computer from the [latest release](https://github.com/thenervelab/hippius-desktop/releases/latest) or with the buttons below, which download the right file from the same release.

<DownloadLinks/>

### macOS {#install-macos}

1. Open `Hippius_universal.dmg`.
2. Drag **Hippius** into the **Applications** folder.
3. Open **Hippius** from Applications.

The app is signed and notarized by Apple, so macOS opens it without any workaround. The first time, macOS asks whether you want to open an app downloaded from the internet: choose **Open**.

{/* shot-todo: dmg-window | user */}

### Windows {#install-windows}

1. Run `Hippius_<version>_x64-setup.exe`.
2. If Windows shows **Windows protected your PC**, press **More info**, then **Run anyway**.
3. Follow the installer, then open **Hippius** from the Start menu.

Windows shows that warning because our Windows installer isn't code signed yet, so Microsoft Defender SmartScreen doesn't recognize it. We will remove this step when signed builds ship. The `.msi` installs the same app, for organizations that deploy software as MSI packages.

{/* shot-todo: smartscreen | user */}

:::note Check the download (optional)
Each release lists a SHA256 checksum for every file in `SHA256SUMS`. Compare it with the checksum of the file you downloaded:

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

Install the `.deb` with apt from the folder you downloaded it to. The `./` matters: it tells apt to use the file rather than look for a package online.

```bash
cd ~/Downloads
sudo apt install ./Hippius_<version>_amd64.deb
```

apt also installs the packages the app needs, such as GStreamer and the Python support for the **Share with Hippius** item in GNOME Files. Then open **Hippius** from your app menu.

Screen recording needs the packages the app recommends. apt installs them by default. If you install with `--no-install-recommends`, or recording says your system is missing codecs, install them yourself:

```bash
sudo apt install gstreamer1.0-pipewire gstreamer1.0-plugins-ugly gstreamer1.0-libav xdg-desktop-portal xdg-desktop-portal-gnome
```

On KDE use `xdg-desktop-portal-kde`, and on wlroots desktops such as Sway use `xdg-desktop-portal-wlr`, in place of `xdg-desktop-portal-gnome`.

## Sign in and sync your first folder {#sign-in-and-sync}

When the app opens, sign in with Apple, Google, GitHub or your access key. [Sign in and find your way around](/use/desktop/using-the-app) explains each option{/* link-todo: /use/desktop/using-the-app#sign-in */}. Then [sync your first folder](/use/desktop/using-the-app#set-up-your-first-sync-folder).

You're done when:

- **Overview** opens after you sign in.
- **My Drive** lists your folder marked **Syncing**, with its path on your computer under its name (for example `/Users/alex/Photos`).
- The sync panel at the bottom right says your files are done, for example **Uploaded 12 files** or **Sync complete**.

## Keep sync running {#keep-sync-running}

Your folders sync only while the app is running.

- **macOS:** closing the window keeps the app running in the menu bar. To stop it, right-click the Hippius icon in the menu bar and choose **Quit Hippius Drive**.
- **Windows and Linux:** closing the main window quits the app, and sync stops with it. Minimize the window instead to keep syncing. During a screen recording, closing the window only hides it, so the recording isn't lost.

The app doesn't start by itself when you turn on your computer. After a restart, open Hippius again and it picks up where it left off.

## Update the app {#update-the-app}

On macOS and Windows the app checks for updates when it opens, and every hour while it runs, and tells you when one is ready. To check yourself, open **Settings**, then **Updates**, and press **Check for updates**. Press **Update**, then restart the app when it asks.

On Linux the app can't install updates itself. **Check for updates** shows the new version with a **Download** button that opens the release page. Download the new `.deb` and install it with the same command you used the first time:

```bash
cd ~/Downloads
sudo apt install ./Hippius_<version>_amd64.deb
```

Your synced folders, settings and sign-in stay as they are. To get new versions before everyone else, see [Beta channel](/use/desktop/beta-channel).

## Sign out or remove the app {#sign-out-and-uninstall}

### Sign out {#sign-out}

Open the account menu (your name at the bottom of the sidebar) and choose **Log Out**. The app doesn't ask to confirm.

Signing out stops sync and removes your sign-in from this computer. The files in your synced folders stay on your computer and in your Hippius Drive. This computer stays in your list of devices, and signing in again is the same computer. To remove it from the list, unlink it from another device: see [Devices](/use/desktop/settings#devices).

### Uninstall {#uninstall}

Quit the app first. If you want the app to remove your sign-in from this computer's keychain or credential store, sign out before you quit. Then:

- **macOS:** drag **Hippius** from Applications to the Trash. The Finder extension goes with it.
- **Windows:** open **Settings**, then **Apps**, then **Installed apps** (**Apps & features** on Windows 10), find **Hippius** and choose **Uninstall**.
- **Linux:** run `sudo apt remove hippius`.

Uninstalling doesn't delete your synced folders on this computer or anything in your Hippius Drive.

### Remove what the app kept on this computer {#local-data}

The app keeps its own data in a `.hippius` folder in your home folder: the app's database, logs, preview and thumbnail caches, and the sync state of each drive. Delete it after you uninstall to remove the app's data from this computer. Your captures folder (`hippius-captures` unless you chose another) is a normal folder: delete it yourself if you don't want the copies.

:::note Where the folder is
- macOS and Linux: `~/.hippius`
- Windows: `%USERPROFILE%\.hippius`

Screenshots and recordings that haven't finished uploading wait in this folder too, so let them finish first.
:::

### Delete your account {#delete-your-account}

The desktop app can't delete your account. Use Hippius Drive on the web at [drive.hippius.com](https://drive.hippius.com): **Settings**, then **Account**, then **Delete your account**{/* link-todo: /use/drive/web/settings#delete-your-account */}.

## Something not working?

See [Troubleshooting](/use/desktop/troubleshooting) for sign-in, unlock, sync and upload problems, and where the logs are.
