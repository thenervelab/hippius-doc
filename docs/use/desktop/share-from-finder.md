---
id: share-from-finder
title: Share from Finder or your file manager
sidebar_label: Share from Finder or Linux
slug: /use/desktop/share-from-finder
description: Make a Hippius share link with a right-click in macOS Finder or a Linux file manager (GNOME Files, Dolphin, Nemo, Caja, Thunar), without opening the desktop app first.
---

import Screenshot from '@site/src/components/Screenshot';

You can make a share link straight from your computer's file manager. Right-click a file or folder, choose **Share with Hippius**, and the desktop app opens the same **Share link** dialog you get inside the app. The file doesn't have to be in one of your drives.

This works in Finder on macOS and in the common Linux file managers. We haven't brought it to Windows yet, so on Windows, share from inside the app (see [Share files with a link](/use/desktop/shared-links#creating-a-share)).

## Before you start {#before-you-start}

- The Hippius Drive desktop app is installed, in its latest version, and you're signed in.
- On macOS, the app must be running. On Linux, it starts by itself when you choose **Share with Hippius**.
- You have room in your storage: a file link, or a link to a folder from outside your drives, uploads an encrypted copy that counts toward your storage.

## Share a file or folder {#share-a-file-or-folder}

1. Right-click a file or folder in Finder or your file manager.
2. Choose **Share with Hippius**.
3. The app comes to the front with the **Share link** dialog (**Share folder link** for a folder). Choose when the link expires under **Expires** (**Never**, **1 day**, **7 days** or **30 days**; it starts on **7 days**). Turn on **Require a password** if you want one.
4. Press **Create share link**.

You're done when the dialog shows the link with **Copy link**. The link is already on your clipboard. If you turned on a password, copy it with **Copy password** now and send it separately. We show it only once.

<Screenshot src="/img/desktop/share-from-finder-menu.png" alt="Share with Hippius in the Finder right-click menu" dark />

The dialog and its options are the same as inside the app. See [Share files with a link](/use/desktop/shared-links) for passwords, rules and what recipients see.

<Screenshot src="/img/desktop/share-from-finder-dialog.png" alt="The Share link dialog the app opens after Share with Hippius, for Q4 Investor Update.pdf, with Expires set to 7 days, Require a password off, the Insights, Comments and Reactions switches, and Cancel and Create share link buttons" dark raw />

### Sharing a folder

A folder that is in one of your drives gets a live link: people see the folder as it is now, including files you add later. A folder from anywhere else is uploaded as a copy, so the link shows the folder as it was when you shared it. We remove the copy when the link expires or you revoke it.

## macOS: Finder {#macos}

**Share with Hippius** works on any file or folder in your home folder.

- If the app isn't running, or you're signed out, the menu shows **Open Hippius to share** instead. Choose it, sign in if asked, then right-click the file again.
- Files in your drives also show Hippius badges in Finder: **Synced**, **Syncing**, **Shared** and **Failed**.
- Folders inside another sync app's folder, such as iCloud Drive or Dropbox, don't get badges or **Share with Hippius**, because macOS gives that folder to the other app. Move the file to a folder outside that app, such as a new folder in your home folder, or share it from inside the Hippius app.

### Turn the Finder item on or off

Open **Settings**, **General**, and under **This computer** turn **Finder integration** on or off. It covers both the sync badges and **Share with Hippius**, which turn on and off together. If the item is missing from Finder's menu, check this switch first.

## Linux: your file manager {#linux}

The `.deb` package adds **Share with Hippius** for every user in:

- **GNOME Files** (Nautilus, the Ubuntu default)
- **Dolphin** (KDE)
- **Nemo** (Cinnamon)

After you install or update the app, restart your file manager so it shows the item. Log out and back in, or for GNOME Files run:

```bash
nautilus -q
```

**Caja** (MATE) and **Thunar** (XFCE) need a one-time step for your user. Run the script the package installs, then restart the file manager. Run it only on MATE or Xfce: it also adds copies for GNOME Files, Dolphin and Nemo, so on those you would see the item twice.

```bash
/usr/share/hippius/shell-integration/install-shell-integration.sh
```

In Caja, the item is under **Scripts** in the right-click menu. In Thunar, it's a custom action. If the script says it couldn't add the Thunar action, add it in Thunar under **Edit**, **Configure custom actions**, using the file the script names.

### Turn the item off on Linux

The app has no switch for this on Linux yet. Uninstalling the app removes the item it added for GNOME Files, Dolphin and Nemo.

:::note Items added by the install script
The install script copies the item into your own folders, and uninstalling the app does not remove those copies. Delete the ones you don't want:

- `~/.local/share/nautilus/scripts/Share with Hippius`
- `~/.config/caja/scripts/Share with Hippius`
- `~/.local/share/kio/servicemenus/hippius-share.desktop`
- `~/.local/share/nemo/actions/hippius-share.nemo_action`
- the Hippius action in Thunar's **Configure custom actions**
:::

## If something goes wrong {#errors}

| What you see | What it means | What to do |
| --- | --- | --- |
| **Share with Hippius** is missing (macOS) | The Finder item is turned off, or the file is outside your home folder or inside another sync app's folder. | Turn on **Finder integration** in **Settings**, **General**. Or share the file from inside the app. |
| **Share with Hippius** is missing (Linux) | The file manager hasn't loaded the item yet, or it needs the install script. | Restart the file manager or log out and in. For Caja and Thunar, run the install script above. |
| **Open Hippius to share** (macOS) | The app isn't running, or you're signed out. | Choose it, sign in, then right-click the file again. |
| "This folder has no files to share." | The folder is empty. | Add files to it, or share a different folder. |
| "Not enough storage", or "You're over your plan's storage" | The link's copy doesn't fit in your storage. | Free up space or choose a bigger plan on [Storage & Plan](/use/desktop/billing). |
| "Modified moments ago. If it is still downloading, wait for it to finish before sharing." | The file changed seconds ago and may not be complete. | Wait until it has finished downloading or saving, then share it again. |

## Manage the links you made {#manage}

Links you make from Finder or your file manager are listed with all your other links on **Shared**, on the **Shared links** tab. Copy them, change their expiry, or revoke them there. See [Manage your links](/use/desktop/shared-links#manage-your-links) and [Turn off a link](/use/desktop/shared-links#turn-off-a-link).
