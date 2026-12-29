---
id: settings
title: Settings
sidebar_label: Settings
slug: /use/desktop/settings
description: Change how the Hippius Drive desktop app works on this computer. Set the theme, Skip Trash and how long quick links last, choose notifications, manage synced folders and capture settings, back up your recovery seed, unlink devices, update the app and change the RPC endpoint.
---

import Screenshot from '@site/src/components/Screenshot';

Settings is where you change how the desktop app works on this computer. Open it from **Settings** in the sidebar, under **ACCOUNT**, or from the account menu at the bottom of the sidebar.

The sections are listed on the left in three groups:

- **GENERAL**: [General](#general), [Notifications](#notifications), [Synced folders](#synced-folders), [Screenshots & Recording](#screenshots--recording)
- **ACCOUNT**: [Security](#security), [Devices](#devices)
- **APP**: [Updates](#updates), [Network](#network)

To find a setting fast, press Cmd+K (Ctrl+K on Windows and Linux) or click **Search settings** at the top of the list, and type what you are looking for, such as "dark" or "password". Most switches save as soon as you change them.

Your plan, payments and invoices are not in Settings: they are on **Storage & Plan** in the sidebar. See [Storage & Plan](/use/desktop/billing).

## General {#general}

The everyday choices: how the app looks, what Delete does, how long quick links last, and this computer's name.

{/* shot-todo: settings-general | harness */}

### Appearance {#appearance}

**Theme**: **Light**, **Dark**, or **System** to follow your computer. The change applies right away, and only on this computer. You can also switch it from the account menu.

### Files and links {#files-and-links}

- **Skip Trash when deleting**: off by default. Turn it on and what you delete from your own drives is removed for good instead of going to Trash: "Items you delete from your own drives are removed for good." A delete in the app then always asks you first. A file you delete from a synced folder in Finder or Explorer is removed for good too, with no question. Deletes in drives shared with you still go to Trash. See Trash{/* link-todo: /use/desktop/trash */}.
- **Links expire after**: **1 day**, **7 days**, **30 days** or **Never**. It is **30 days** until you change it. It applies "For links made with Copy link or after a capture", that is, the links the app makes in one click. Links you make in the **Share via link** dialog have their own expiry, chosen in the dialog. See [Share links](/use/desktop/shared-links).

### This computer {#this-computer}

- **Show "Share with Hippius" in Finder** (macOS only): "Right-click a file in your Hippius folder to share it." Turn it off to take the item out of Finder's menu. See [Share from your file manager](/use/desktop/share-from-finder).
- **Device name**: "Shown on your other devices and on files you upload here." Press the edit button next to the name, type a new one (for example "Work MacBook") and save it. The same name shows in [Devices](#devices) and in a file's **Uploaded from** detail.

## Notifications {#notifications}

Choose what the app tells you about, in the app and by email. Every switch saves as you change it.

### In the app {#in-the-app}

| Switch | What it covers |
| --- | --- |
| **Account balance** | Low balance warnings and completed top ups. |
| **Drive** | Finished syncs and failures. |
| **Chat** | New messages and mentions in team chat, where your team uses chat in the app. |
| **Link activity** | New views on your shared links. See [Get notified about new views](/use/desktop/shared-links#link-activity). |

Only the kinds you turn on show in the bell and on the Notifications page. See [Notifications](/use/desktop/notifications).

<Screenshot src="/img/desktop/settings/settings-notifications.png" alt="The In the app notification switches" dark />
{/* shot-todo: settings-notifications | harness */}

### Email {#email}

**Email notifications** turns all account emails on or off. Under it, choose **Low account balance alerts**, **Zero balance alerts** and **Marketing emails & newsletter** one by one.

Emails go to the address of your Apple, Google or GitHub sign-in. If you signed in with an access key, there is no address to write to, and the section says "Sign in with Apple, Google or GitHub to manage email notifications."

<Screenshot src="/img/desktop/settings/email-preference.png" alt="The Email notification switches" dark />
{/* shot-todo: settings-notifications | harness */}

### Emails about your links {#emails-about-your-links}

Hippius can email you about your share links and their [insights](/use/captures/insights):

- **First views**: when a link is opened for the first time.
- **Return visits**: when people come back to a link a day or more later.
- **New comments**: comments are encrypted, so the email says how many, not what they say.
- **NDA accepted**: when people accept the NDA on a link.
- **Refused viewers**: when your allow list turns someone away, with a link to let them in.
- **Summary**: views and comments across all your links, **Weekly**, **Daily** or **Off**.

These switches cover your whole account and are the same on the web. The share dialog's "Email me when any of my links is first opened" is the same switch as **First views**. Link emails need an account with an email address, so an access-key account gets none. More in [Get emails about your links](/use/desktop/shared-links#link-emails).

<Screenshot src="/img/desktop/captures/settings-link-emails.png" alt="Emails about your links with First views, New comments and a weekly Summary" dark raw />
{/* shot-todo: settings-link-emails | harness */}

## Synced folders {#synced-folders}

The folders this computer syncs, under **On this computer**. To add one, press **Sync a folder**, then choose a folder or drop one on the dialog. Its files are encrypted on this computer, then kept in sync with your other devices. You'll see "Folder added. Your sync will start soon." With nothing added yet, the list says "No synced folders yet".

<Screenshot src="/img/desktop/settings/sync-and-storage-settings.png" alt="Synced folders in Settings" dark />
{/* shot-todo: settings-synced-folders | harness */}

Each folder's menu offers:

- **Open**: opens it in My Drive.
- **Pause syncing** or **Resume syncing**. See Pause and resume syncing{/* link-todo: /use/desktop/drive#pause-and-resume */}.
- **Open in Finder** (**Open in Explorer** on Windows, **Open in file manager** on Linux).
- **Sync exclusions**: leave files out of sync, on your own drives. See Leave files out of sync{/* link-todo: /use/desktop/drive#sync-exclusions */}.
- **Stop syncing on this device**: the dialog asks `Stop syncing <name>?` and says its files stay on this computer but are no longer kept up to date. Press **Stop syncing**. Nothing is deleted, online or here.
- **Leave shared drive**, instead of the item above, for a drive someone shared with you. The dialog `Leave <name>?` says you lose access and it stops syncing. Files already on this computer stay. Press **Leave drive**.

<Screenshot src="/img/desktop/settings/settings-folder-menu.png" alt="A synced folder's menu" dark />
{/* shot-todo: settings-folder-menu | harness */}

To delete a drive and everything in it, or to sync a drive from another computer, use the drive's menu in **My Drive**. See Stop syncing or delete a drive{/* link-todo: /use/desktop/drive#stop-syncing-or-delete */} and Sync a drive from another computer{/* link-todo: /use/desktop/drive#sync-to-this-computer */}.

<Screenshot src="/img/desktop/settings/settings-delete-server-dialog.png" alt="The Delete drive forever confirmation" dark />
{/* shot-todo: settings-delete-server-dialog | harness */}

<Screenshot src="/img/desktop/settings/settings-sync-destination-dialog.png" alt="Choosing where to sync a drive from another computer" dark />
{/* shot-todo: settings-sync-destination-dialog | harness */}

## Screenshots & Recording {#screenshots--recording}

Your capture shortcuts, where captures are saved, and what happens after each one. This section shows only on a computer where Hippius can take [screenshots and recordings](/use/captures). If this computer can take screenshots but not recordings, a **Screen recording** row says why.

<Screenshot src="/img/desktop/captures/settings-captures.png" alt="The Screenshots and Recording settings" dark raw />
{/* shot-todo: settings-capture | harness */}

### Shortcuts

- **Screenshot shortcut**: Command Shift 2 on a Mac, Ctrl Shift 2 on Windows and Linux. "From any app, drag over an area to capture it and copy its link."
- **Recording shortcut**: Option Shift Command 2 on a Mac, Ctrl Alt Shift 2 on Windows and Linux. "From any app, open the capture bar ready to record. Press again to stop." Shown where Hippius can record.

Press **Change** and then the new keys to pick others (Esc cancels). **Turn off** and **Turn on** do what they say. Hippius won't let both shortcuts use the same keys, and refuses keys your system already uses for its own screenshots.

:::note On Linux with Wayland
Apps can't grab keys there on their own, so each shortcut shows a short command to add as a custom shortcut in your desktop's keyboard settings. Some desktops ask you to confirm the screenshot shortcut instead.
:::

### Saving

- **Capture folder**: where screenshots and recordings are kept on this computer. **Show in Finder** (**Show in folder** on Windows and Linux) opens it. **Change** saves new captures to another folder, any name, even a folder inside one of your drives; the captures you already took stay where they are. Before your first capture the button reads **Set up**, and the first capture suggests a folder called `hippius-captures` in Documents. See [Choose where captures are saved](/use/captures#choose-where-captures-are-saved).
- **Also save a copy to the Desktop**: off by default. Every screenshot is also copied to your Desktop, as well as the one in your drive.
- **Include recordings**: off by default, and only once the switch above is on. Recordings can be large.
- **When saving an edited image**: what **Save** does in the [screenshot editor](/use/captures/edit): **Ask**, **Save a copy** or **Replace**.

### Sharing

These start on, except where your plan doesn't include them. Most are also in the capture bar's **Options** menu, and changing them in either place changes both.

- **Copy a share link after capture**: each capture gets a link that anyone can view, copied once it's uploaded. Turn it off and captures are only saved to your drive, so you can share them later. The link lasts as long as **Links expire after** in [General](#files-and-links) says. See [Share links for captures](/use/captures/share-links).
- **Open the link in your browser**: opens each capture's link as soon as it's ready. Needs the switch above.
- **Show a preview in chats**: a pasted link shows the picture. The preview picture and file name aren't encrypted. See [chat previews](/use/captures/share-links#a-preview-when-you-paste-the-link-in-a-chat).
- **Track views, comments and reactions**: links to your captures count how many people view them and for how long, and let viewers comment and react. On paid Drive plans. On the Free plan it is marked as a paid feature and stays off. See [Insights, comments and reactions](/use/captures/insights).

### Recording

- **Countdown**: **None**, **3 seconds** or **5 seconds** after you press Record. 3 seconds until you change it.
- **Record system audio**: off by default. Adds what your computer plays, where your computer supports it. Use headphones so your voice isn't recorded twice.

## Security {#security}

Your account address, your recovery seed and your unlock password.

<Screenshot src="/img/desktop/settings/security-settings-tab.png" alt="The Security section" dark />
{/* shot-todo: settings-security | harness */}

### Account {#account}

**Account address** shows the address of your Hippius account. **Copy** copies it ("Address copied"), and **View on Hipstats** opens it on Hipstats.

### Back up your recovery seed {#recovery-seed}

Your **recovery seed** is the 12 words that belong to your account. If you lose it and forget your unlock password, you lose your encrypted files for good. Nobody can recover it for you, not even us.

1. Under **Encryption**, press **Back up** on the **Recovery seed** row.
2. The dialog **Secure your recovery seed** lists how to keep it safe: on paper, a second copy in another place, never shared (not even with support), never in email, cloud storage or a photo. Press **Show my recovery seed**.
3. In **Your recovery seed**, press **Show the words** and write down each word in order. You can also press **Copy**, or press **Encrypted file** and then **Save encrypted file** to save the words as a password-protected ZIP file where you choose. That password needs at least 8 characters. Keep the file and its password apart.
4. Press **I have written it down**.

You're done when the dialog closes. Hide the words again before you step away.

:::warning
Anyone with your recovery seed can open your files. Never type it into a website or send it to anyone, including Hippius support.
:::

### Unlock password {#unlock-password}

The row says whether your unlock password is set, and opens your files on the web and on other computers. Press **Set** to create one, or **Change** to change it. The steps, rules and messages are in [Your unlock password](/use/desktop/drive#unlock-password).

<Screenshot src="/img/desktop/change-unlock-password-dialog.png" alt="The Change unlock password dialog" dark />
{/* shot-todo: settings-change-password | harness */}

## Devices {#devices}

The phones and computers linked to your account. Every phone with the [mobile app](/use/mobile/getting-started) and every computer with the desktop app that has signed in is listed, with its name, what it is and when it was last active ("Active today").

This computer comes first, marked **This device**. It is added the first time you sign in. It has no **Unlink** here, and signing out doesn't remove it: it stays in the list, and signing in again is the same computer. To remove it, unlink it from **Devices** on your phone, another computer or [drive.hippius.com](https://drive.hippius.com).

<Screenshot src="/img/desktop/settings/devices.png" alt="The Devices section with this computer and a phone" dark raw />
{/* shot-todo: settings-devices | harness */}

### Unlink a device {#unlink-a-device}

To remove a phone or computer you no longer use, press **Unlink** on its row. The dialog `Unlink <name>?` says what will happen. Press **Unlink** to confirm. You'll see `"<name>" unlinked`.

- **A phone**: files kept offline on it are deleted from it, and Camera Uploads stops on it.
- **A computer**: it's signed out the next time it's open and online, and stops syncing.

Everything the device uploaded stays in your drive. Sign in on it again any time to link it back, and a phone's backup carries on where it left off.

### When this computer is unlinked {#when-this-computer-is-unlinked}

If you unlink this computer from somewhere else, the app signs out the next time it is open and online, and the sign-in screen says **This computer was unlinked**. Sign in again to link it back. The files in your synced folders on this computer are not touched.

## Updates {#updates}

Which version you run, and which builds this computer gets.

- The **App updates** row shows the version you run, for example "Version 0.7.0". Press **Check for updates** to look for a newer one now.
- **Release channel**: **Stable** (the default) or **Beta**. "The beta channel gets new features first, before they are fully stabilized." Choosing the other one opens a dialog to confirm. See [Beta channel](/use/desktop/beta-channel).

On macOS and Windows, the app downloads the update and restarts. On Linux it can't install a new version by itself: download the new `.deb` from the [releases page](https://github.com/thenervelab/hippius-desktop/releases) and install it the same way you installed the app.

<Screenshot src="/img/desktop/beta-channel/leave-beta.png" alt="The Updates section with the release channel" dark />
{/* shot-todo: settings-updates | harness */}

## Network {#network}

**RPC endpoint** is the address Hippius uses to reach the blockchain. The default is `wss://rpc.hippius.network`. Change it only to use a provider you trust or your own node, for example to improve speed in your region.

1. Under **Blockchain**, press the edit button on **RPC endpoint** and enter the new address. It must start with `wss://`. Plain `ws://` works only for a node on this computer (localhost).
2. Press **Save changes**. The app checks that the endpoint answers first.
3. In the **Confirm RPC endpoint** dialog, press **Update & Restart**. The app restarts to use it.

To go back, enter `wss://rpc.hippius.network` again the same way.

| What you see | What to do |
| --- | --- |
| "Invalid endpoint format. The URL must start with ws:// or wss://." | Check the address. Use `wss://` for any node that is not on this computer. |
| "Plaintext ws:// is only allowed for localhost. Use wss:// for remote nodes." | Change `ws://` to `wss://`. |
| "Connection refused. The server might be down or not accepting connections." | Check the address and that the node is running. |
| "Connection timed out. The server might be too slow to respond or unreachable." | Try again, or use another endpoint. |
| "SSL/TLS certificate error. The connection is not secure or the certificate is invalid." | The node's certificate is not valid. Use a provider you trust. |

<Screenshot src="/img/desktop/settings/settings-rpc.png" alt="The RPC endpoint setting" dark />
{/* shot-todo: settings-network | harness */}
