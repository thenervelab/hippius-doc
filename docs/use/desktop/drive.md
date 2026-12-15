---
id: drive
title: Drive
sidebar_label: Drive
slug: /use/desktop/drive
description: Manage your Drive in Hippius Desktop — sync folders across your devices, upload and browse files, star what you use most, search your whole account, and keep everything end-to-end encrypted.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Icon from '@site/src/components/Icon';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

Your **Drive** is where your files live in Hippius Desktop. It is powered by the Hippius File System, a distributed approach to storage built with a strong focus on security and privacy. All files are encrypted on your device before syncing to the Hippius network, so only you can read them.

The desktop app supports **multi-folder sync**, allowing you to sync multiple folders from your device simultaneously. Each folder syncs independently and can be managed, paused, or removed individually.

## Encryption {#encryption}

Hippius uses end-to-end encryption to protect your files. Every file is encrypted on your device before it leaves your machine, so the Hippius network only ever stores ciphertext that no one else can read.

### How It Works

When you sign in for the first time, the app prompts you to set an **unlock password**. This password is used to derive a cryptographic key from your mnemonic seed. That key encrypts and decrypts every file in your sync folders.

<Ordered>
  <li>Files are encrypted <strong>locally</strong> on your device before upload.</li>
  <li>Files are decrypted <strong>locally</strong> on your device after download.</li>
  <li>The Hippius network and servers never see your plaintext data.</li>
</Ordered>

You do not need to set a separate encryption password. Your unlock password handles both file encryption and account recovery automatically.

:::danger Important
Your unlock password cannot be recovered. If you forget it, you will need your mnemonic seed to restore access to your files. Store both your password and mnemonic seed safely.
:::

### What the Unlock Password Does

Your unlock password serves multiple purposes:

| Purpose                 | Description                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------- |
| **File encryption**     | Encrypts and decrypts files on your device during sync                                |
| **Multi-device access** | Lets you access your files when you log in on a new device                            |
| **Console access**      | Lets you preview and download files on [Hippius Console](https://console.hippius.com) |

The app sets up encryption automatically using your unlock password, so you only need to remember one password for everything.

:::info When is the unlock password required?

<Unordered>
  <li><strong>First login</strong>: The app prompts you to set your unlock password right after signing in for the first time.</li>
  <li><strong>New device</strong>: The app asks for your unlock password to decrypt your files on the new device.</li>
  <li><strong>Hippius Console</strong>: Enter your unlock password to preview or download files from the web.</li>
</Unordered>
:::

## Unlock Password {#unlock-password}

The unlock password is the single password that protects your encrypted files, both on your device and across all other devices and [Hippius Console](https://console.hippius.com).

### How It Works

When you set your unlock password, the app uses it to encrypt your files locally and also creates an encrypted backup of your account key on the server. This backup can only be decrypted with your unlock password, so no one else can access it.

When you log in on a new device, the app asks for your unlock password to decrypt this backup and set up your files. On Hippius Console, the same password lets you preview and download your files directly from the web. Without the password, the encrypted backup remains locked and your files stay inaccessible.

### Setting Your Unlock Password

The app prompts you to set your unlock password on your first sign-in. This is required before you can use the app.

<Screenshot src="/img/desktop/settings/set-unlock-password-dialog.png" alt="Set unlock password dialog" dark />

<Ordered>
  <li>Enter a strong password: at least 10 characters, and the strength meter must read <strong>Strong</strong>.</li>
  <li>Confirm the password.</li>
  <li>Click <BgStyledText>Save Password</BgStyledText>.</li>
</Ordered>

Once set, file encryption is configured automatically. You can start adding sync folders right away without any additional setup.

### Changing Your Unlock Password

You can change your unlock password at any time from Settings.

<Screenshot src="/img/desktop/change-unlock-password-dialog.png" alt="Change unlock password dialog" dark />

<Ordered>
  <li>Go to <BgStyledIconWithText text="Settings" icon="Settings" /> → <BgStyledIconWithText text="Security" icon="SecuritySafe" />.</li>
  <li>Click <BgStyledText>Change Unlock Password</BgStyledText>.</li>
  <li>Enter your current password.</li>
  <li>Choose a new password and confirm it.</li>
  <li>Click <BgStyledText>Change password</BgStyledText>.</li>
</Ordered>

Changing the password re-encrypts the sealed backup on the server. Your mnemonic seed and encrypted files are not affected. Your desktop app access continues to work normally regardless of this change.

## Uploading Files

Files uploaded to Hippius are automatically added to your sync folder and encrypted for security. This ensures your data remains private and protected.

<Ordered>
  <li>Click on <BgStyledIconWithText text="Drive" icon="Category" /> in the sidebar.</li>
  <li>Click the <BgStyledText>+ New File</BgStyledText> button.</li>
  <li>If you have multiple sync folders, select the destination folder from the <strong>Upload to folder</strong> dropdown.</li>
  <li>Drag and drop or click to select one or more files to upload.</li>
  <li>Click the <BgStyledText>Upload File</BgStyledText> button in the modal to start the upload process.</li>
</Ordered>

<Screenshot src="/img/desktop/upload-file-with-folder-select.png" alt="Upload file modal" dark />

:::info Private & Encrypted
All files uploaded are stored privately and encrypted. Files are added to your sync folder and secured automatically.
:::

:::warning Sync Must Be Active
If syncing is stopped for a folder, you will be prompted to resume syncing from **Settings → Sync & Storage** before you can upload files. An alert will appear if you try to add files to a stopped folder.
:::

## Uploading Folders

You can upload entire folders to Hippius. Like individual files, folders are encrypted and synced securely.

<Ordered>
  <li>Click on <BgStyledIconWithText text="Drive" icon="Category" /> in the sidebar.</li>
  <li>Click the <BgStyledText>+ New Folder</BgStyledText> button.</li>
  <li>If you have multiple sync folders, select the destination folder from the dropdown.</li>
  <li>Click <BgStyledText>Select Folder</BgStyledText> and choose the folder you want to upload from your device.</li>
  <li>Click <BgStyledText>Upload Folder</BgStyledText> in the modal to start the upload process.</li>
</Ordered>

A toast notification will confirm: **"Folder added. Your sync will start soon."**

## Browsing Files

The Drive page shows the files and folders in your active sync folder. You can navigate through your folder structure by clicking on folders, and the breadcrumb at the top of the page tracks your location.

### Switching Between Sync Folders

Hippius Desktop shows one sync folder at a time. The folder you are currently viewing appears in the breadcrumb (for example, **Drive › my-folder**), and your selection is remembered the next time you open the app.

Every folder on your account is in one list, **Your Folders**. To switch to another one:

<Ordered>
  <li>Click <BgStyledText>Drive</BgStyledText> at the start of the breadcrumb to go back to the list.</li>
  <li>Click the folder you want to view.</li>
  <li>The Drive page opens that folder, and the breadcrumb updates to show your location.</li>
</Ordered>

The line under each folder's name tells you where it lives: its path on this computer, the name of another computer that syncs it, or **Not synced here**. A cloud next to the name means the folder isn't on this computer.

<Screenshot src="/img/desktop/switching-between-sync-folders.png" alt="The Your Folders list on the Drive page, used to switch between folders" dark />

### Folders From Your Other Devices

Folders you sync on another computer are in the same list, with a cloud next to the name and the computer that syncs them underneath (for example, **On work-laptop**).

Click one to open it like any other folder. You can:

<Unordered>
  <li>Navigate through its subfolders, with the breadcrumb tracking where you are.</li>
  <li>See real file sizes.</li>
  <li>Preview and download individual files.</li>
  <li>Share a file or the folder itself via link.</li>
</Unordered>

All of this reads straight from the server, so **nothing is downloaded to this computer** just because you opened the folder. Only the files you explicitly download land on disk. That is the point: you can get at a file from your work laptop without syncing the whole folder onto your personal one.

Contents load a page at a time as you scroll, so a folder holding a large camera roll opens immediately rather than waiting for the whole listing. The app also reopens wherever you left off.

To keep a copy on this computer as well, open the folder's menu and choose <BgStyledText>Sync to this computer</BgStyledText>.

<Screenshot src="/img/desktop/drive/sync-from-other-devices.png" alt="A folder from another computer, opened on the Drive page" dark />

### File Actions (Context Menu)

Right click any file or folder (or click the <BgStyledIconWithText icon="More" paddingClassName="px-1 py-1" /> menu) to access the full set of actions:

| Action                            | Applies To        | Description                                                            |
| --------------------------------- | ----------------- | ---------------------------------------------------------------------- |
| **Open**                          | Folders           | Navigate into the folder                                               |
| **Download**                      | Files & Folders   | Download the item to your local device                                 |
| **Star / Unstar**                 | Files, Folders & Drives | Add the item to [Starred](#starred), or take it off               |
| **View**                          | Previewable files | Open in the built-in viewer, see [Previewing Files](#previewing-files) |
| **Retry sync**                    | Failed files      | Re-attempt syncing a file that failed to sync                          |
| **Reveal in Finder**              | Files & Folders   | Show the item in your operating system's file manager                  |
| **File Details / Folder Details** | Files & Folders   | View detailed metadata, see [File Details](#file-details)              |
| **View on Explorer**              | Uploaded files    | Open the file's Arion Hash tracker on hipstats.com                     |
| **Share via link**                | Synced files      | Create a shareable link to the file                                    |
| **Rename**                        | Files & Folders   | Rename the item on this device; the change syncs to the network        |
| **Move to…**                      | Files & Folders   | Move the item to another folder or drive, see [Moving Files and Folders](#moving-files-and-folders) |
| **Delete**                        | Files & Folders   | Remove the item (disabled while syncing)                               |

<Screenshot src="/img/desktop/file-context-menu.png" alt="File context menu" dark />

### File Details {#file-details}

<BgStyledText>File Details</BgStyledText> opens a panel with the file's name, type, size, dates, sync status and Arion hash. Where the app that uploaded the file recorded them, it also shows:

<Unordered>
  <li><strong>Date Taken</strong>: when a photo or video was taken.</li>
  <li><strong>Date Modified</strong>: when the original was last changed, before it was uploaded.</li>
  <li><strong>Camera</strong>: the camera or phone that took a photo.</li>
  <li><strong>Uploaded from</strong>: the phone or computer it was uploaded from, by the name it has under <a href="/use/desktop/settings#devices">Settings → Devices</a>. It is shown only for files you uploaded yourself.</li>
</Unordered>

A row with nothing to show is left out.

### Previewing Files

Choose <BgStyledText>View</BgStyledText> from the context menu to open a file in the built-in viewer without leaving the app. Cloud-only files that aren't synced to this device are fetched and decrypted first.

| Type               | Formats                                             |
| ------------------ | --------------------------------------------------- |
| **Images**         | JPG, PNG, GIF, WebP, AVIF, BMP, ICO, HEIC/HEIF, SVG |
| **Videos**         | MP4, WebM, MOV                                      |
| **PDFs**           | PDF                                                 |
| **Word documents** | DOCX                                                |
| **Spreadsheets**   | XLSX, CSV                                           |
| **Presentations**  | PPTX                                                |
| **Markdown**       | MD, MDX                                             |
| **HTML**           | HTML, HTM                                           |
| **Plain text**     | TXT, LOG                                            |
| **JSON**           | JSON                                                |

Very large files can't be previewed. Download them instead. Older Office formats (DOC, XLS, PPT) and OpenDocument files don't preview either. Save them as DOCX, XLSX, or PPTX to make them previewable.

Other file types have no <BgStyledText>View</BgStyledText> action. Download them, or use <BgStyledText>Reveal in Finder</BgStyledText> and open them from your file manager.

:::note
The built-in viewer relies on the media support of your system's web view. If a video's format or codec can't be played there, such as MKV or HEVC video, the viewer offers <BgStyledText>Open with System Player</BgStyledText> for files on this device, along with <BgStyledText>Download File</BgStyledText>. On Linux, the web view has no PDF viewer, so PDFs offer <BgStyledText>Open with System Viewer</BgStyledText> instead.
:::

### Renaming Files and Folders

You can rename any file or folder that is fully synced on this device. Renaming happens on disk and the change is propagated to the Hippius network as a true rename on the next sync cycle, so the item keeps its place across all your devices.

<Ordered>
  <li>Right click the file or folder (or open the <BgStyledIconWithText icon="More" paddingClassName="px-1 py-1" /> menu) and select <BgStyledText>Rename</BgStyledText>.</li>
  <li>In the <strong>Rename File</strong> (or <strong>Rename Folder</strong>) dialog, edit the name. The field is prefilled with the current name, and for files the extension is left out of the selection so typing replaces only the name part.</li>
  <li>Click <BgStyledText>Rename</BgStyledText> to confirm.</li>
</Ordered>

<Screenshot src="/img/desktop/rename-file-dialog.png" alt="Rename file dialog" dark />

The name is validated as you type. A name cannot be empty, contain `/`, `\`, or `:`, end with a `.`, use an operating-system reserved name, or exceed 255 bytes. If you change a file's extension, the dialog warns that the file may open in a different app.

:::info When can I rename an item?
The <strong>Rename</strong> action is only available for items that are synced and present on this device. It is disabled while a file is uploading, downloading, or failed, and for cloud-only items that exist on another device but are not synced here. Wait for sync to finish and try again.
:::

### Moving Files and Folders {#moving-files-and-folders}

Tidying up a project, or handing finished work over to your team's shared drive? You can move files and folders to another folder in the same drive, or to a different drive.

<Ordered>
  <li>Right click a file or folder (or open its <BgStyledIconWithText icon="More" paddingClassName="px-1 py-1" /> menu) and choose <BgStyledText>Move to…</BgStyledText>. To move several items, select them and click <BgStyledText>Move</BgStyledText> in the selection bar.</li>
  <li>The picker opens at the folder the items are in. Click into folders to find the destination, or use the breadcrumb to go back up. <BgStyledText>New folder</BgStyledText> makes one right there if you need it.</li>
  <li>To move to another drive, pick it from the drive list at the top of the picker. It lists your own drives and the shared drives where you're an Editor or a Manager.</li>
  <li>Click <BgStyledText>Move to</BgStyledText> followed by the folder's name.</li>
</Ordered>

Within a drive you can also drag items onto a folder, the way Finder works. The folder you'd drop into lights up, and holding over a closed folder for a moment opens it. A move within a drive is quick, and the message afterwards has an <BgStyledText>Undo</BgStyledText> button. Move is available for the same items as Rename, so if it's greyed out, wait for the item to finish syncing.

#### Moving to another drive

Every drive has its own encryption key, so moving to another drive isn't just a rename. Hippius Drive reads each file (straight from this computer when the drive is synced here), encrypts it again for the new drive and uploads it. Only when every file has arrived are they all switched over in one step, and folders synced on this computer are updated to match.

<Unordered>
  <li><strong>It takes as long as an upload.</strong> A message shows what is moving and where, and you can keep working while it runs. One move between drives runs at a time.</li>
  <li><strong>It's all or nothing.</strong> Click <BgStyledText>Cancel</BgStyledText> on the message at any point, and both drives stay as they were. The same is true if anything fails, or if the app closes before the move finishes.</li>
  <li><strong>A move holds room in the destination</strong> while it runs, so the files are sure to fit. If the app closed partway, it lets go of that room the next time it starts. A move running in the console or on your phone is never touched.</li>
  <li><strong>There's no Undo.</strong> To put things back, move them again.</li>
  <li><strong>Storage moves with the files.</strong> A file you move into someone else's drive counts toward the owner's storage, not yours.</li>
  <li><strong>Name clashes</strong> offer Keep both or Skip. Replace isn't offered between drives, so nothing is deleted before the move is safely done.</li>
</Unordered>

#### What happens to links and access

File links keep working wherever the file goes, because each one is its own encrypted copy. Within one drive, a folder keeps its folder links and the people it's shared with. A folder moved to another drive can't take its sharing along, because its links and invites belong to the old drive. Before you move a shared folder, the app asks <strong>Move a shared folder?</strong> and says what will be turned off, for example *Moving it to another drive turns off its share link, removes access for 2 people and cancels its open invite.* Invites that nobody has accepted yet are cancelled too. The count takes in every live link on the folder, including links other people made, so nothing stops working without warning. Only the drive's owner or a Manager can move a folder other people can open.

#### If a move fails

Nothing is lost: both drives stay as they were, and the message says what stopped it. If a file can't be read, Hippius names it, so you can move that file out of the way and try again. Other common reasons are a name that's already taken in the destination, files that are still uploading, or a destination drive without enough storage left.

| Limit | Value |
|---|---|
| Files in one move between drives | 2,000 |
| Folders in one move between drives | 100 |
| Empty folders | Move like any other folder, even a folder that holds only empty folders. |

### View Modes

The Drive page supports two display layouts:

<Unordered>
  <li><strong>List View</strong>: A traditional table format showing file name, size, modified date, and sync status in columns.</li>
  <li><strong>Card View</strong>: A grid layout with file thumbnails for quick visual browsing.</li>
</Unordered>

Toggle between views using the view mode buttons at the top of the Drive page. Your selection is remembered across sessions.

<Screenshot src="/img/desktop/file-view-modes.png" alt="File view modes" dark />

### Creating Folders

To add a folder to a sync folder, you can:

<Unordered>
  <li>Upload an existing folder with <BgStyledText>+ New Folder</BgStyledText> (see <a href="#uploading-folders">Uploading Folders</a> above).</li>
  <li>Create the folder inside your synced folder using your operating system's file manager, then add files to it. They sync to the Hippius network automatically on the next sync cycle.</li>
</Unordered>

## Starred {#starred}

Star the files, folders and drives you come back to, and find them all in one place.

<Unordered>
  <li>To star something, right click it (or open the <BgStyledIconWithText icon="More" paddingClassName="px-1 py-1" /> menu) and choose <BgStyledText>Star</BgStyledText>. This works for a file, a folder, and a whole drive in your folder list.</li>
  <li>In the viewer, click the <strong>star</strong> button.</li>
  <li>To star several at once, select them and choose <BgStyledText>Star</BgStyledText> in the selection bar.</li>
</Unordered>

A starred item shows a small star beside its name. Choose <BgStyledText>Unstar</BgStyledText> to take it off again. Your stars belong to your account, so they are the same in the desktop app, the [mobile app](/use/mobile/drive#starred) and the [Hippius Console](/use/console/drive#starred). In a drive someone shared with you, your stars are your own: the other members don't see them.

Click <BgStyledText>Starred</BgStyledText> in the sidebar, under Drive, to see everything you starred, from your own drives and the drives shared with you. The star in the sidebar fills in while you are on the page.

<Unordered>
  <li>Starred looks and works like your Drive, in <strong>List View</strong> or <strong>Card View</strong>. Each item says where it is, such as <strong>Documents / Work</strong>.</li>
  <li>Click the arrow beside a starred folder or drive to expand it in place, or open it to browse it right on the Starred page. The path at the top starts at <strong>Starred</strong>, so you can always step back to the list.</li>
  <li>Files preview in the built-in viewer, and every item has the same actions as in your Drive. A starred drive offers only <BgStyledText>Open</BgStyledText> and <BgStyledText>Unstar</BgStyledText>, since its other actions would act on the whole drive folder.</li>
  <li>The search box finds items by name, and the column headers sort the list.</li>
</Unordered>

<Screenshot src="/img/desktop/drive/starred.png" alt="The Starred page with starred drives, folders and files" dark raw />

You can star up to 1,000 items. Deleting a starred item takes it off the list.

## Sharing With Other People

There are two ways to give someone your files, and they suit different jobs:

<Unordered>
  <li><strong>A share link</strong> hands one file or folder to anyone, with no Hippius account needed. It is read only. See <a href="/use/desktop/shared-links">Shared Links</a>.</li>
  <li><strong>A Hippius shared drive</strong> invites people into one of your drives with their own Hippius account and a role, so they can keep working in it with you. Choose <BgStyledText>Share drive…</BgStyledText> in a drive's menu, or <BgStyledText>Share folder</BgStyledText> on a folder inside it to share just that folder. See <a href="/use/desktop/shared-drives">Shared Drives</a>.</li>
</Unordered>

Drives and folders other people have shared with you are on the <strong>Shared Drives</strong> page in the sidebar, next to the drives you've shared yourself. You can open them from there, and sync a whole drive to this computer. See <a href="/use/desktop/shared-drives#drives-shared-with-you">The Shared Drives page</a>.

## Searching Your Files

Hippius Desktop offers two ways to find files, depending on whether you want to search the folder you're in or your entire account.

### Search within a folder

The **Search file** box at the top of the Drive page searches the sync folder you are currently viewing, including all of its nested subfolders — not just the rows currently on screen.

<Ordered>
  <li>Open the sync folder you want to search.</li>
  <li>Type in the <BgStyledText>Search file</BgStyledText> box at the top-right of the file list.</li>
  <li>Results update as you type. Combine it with the <strong>File Type</strong>, <strong>Size</strong>, and <strong>Date Range</strong> filters to narrow down further.</li>
</Ordered>

<Screenshot src="/img/desktop/drive-search-folder.png" alt="In-folder search on the Drive page" dark />

### Search across everything

The **Search Files** box at the top of the sidebar opens a global search palette that queries the Hippius server directly. It searches your **entire account** — every sync folder and files uploaded from any device — so it can find files even when they aren't synced to this computer.

<Ordered>
  <li>Click <BgStyledText>Search Files</BgStyledText> in the sidebar, or press <strong>Ctrl + F</strong> (<strong>⌘ + F</strong> on macOS) from anywhere in the app.</li>
  <li>With the box empty, the palette shows your <strong>Last uploads</strong> for quick access.</li>
  <li>Start typing to search your whole account. Use <strong>↑</strong> / <strong>↓</strong> to move between results and <strong>Enter</strong> to open the highlighted file; press <strong>Esc</strong> to close.</li>
</Ordered>

<Screenshot src="/img/desktop/drive-search-global.png" alt="Global search palette opened from the sidebar" dark />

:::tip
Use the in-folder **Search file** box when you know which folder a file lives in, and the global **Search Files** palette (Ctrl / ⌘ + F) to find a file anywhere in your account — including files uploaded from your other devices.
:::

## Sync Progress

Whenever files are syncing, the **Sync Queue** widget appears in the **sidebar footer**, at the bottom-left of the app. It provides real-time feedback on sync operations.

The widget header always shows the **overall progress** — a percentage and progress bar with a live status, such as the current transfer speed while syncing or **Complete** when finished. By default the widget is collapsed, showing only this header. Hover the progress bar for more detail, including the estimated time remaining and a count of files synced.

### Expanded View

Click the **Sync Queue** header (or the chevron) to reveal the file list. Each row shows:

<Unordered>
  <li><strong>File name and icon</strong></li>
  <li><strong>Size or transfer progress</strong> — for example, <code>1.2 MB / 4.5 MB</code> while a file is transferring</li>
  <li><strong>Status badge</strong> — <strong>Pending</strong>, <strong>Encrypting</strong>, a live percentage, <strong>Synced</strong>, <strong>Downloaded</strong>, <strong>Deleted</strong>, or <strong>Error</strong></li>
</Unordered>

<Screenshot src="/img/desktop/syncing-progress-widget.png" alt="Sync Queue widget expanded" dark />

### Minified View

Click the **✕** to shrink the widget into a compact circular progress ring that keeps tracking progress:

<Unordered>
  <li><strong>Percentage arc</strong>: Files are actively syncing</li>
  <li><strong>Checkmark</strong>: Sync completed successfully</li>
  <li><strong>Red ring</strong>: Some files failed to sync</li>
</Unordered>

Click the ring to restore the full widget. The ring also appears whenever the sidebar is collapsed.

<Screenshot src="/img/desktop/sync-progress-minified.png" alt="Sync Queue minified progress ring" dark />

:::tip
Dismissing the widget with **✕** does not stop syncing — it only minimizes the widget to the progress ring. The full card reopens automatically when a new sync starts.
:::

## Conflict Resolution

When the same file has been modified on multiple devices or both locally and remotely, **sync conflicts** may arise. Hippius detects these automatically and gives you full control over how to resolve them.

### Conflict Detection

When conflicts are detected during a sync cycle, a **conflict banner** appears at the top of the Drive page:

> **"X file conflict(s) detected during sync."**

Click <BgStyledText>Review & Resolve</BgStyledText> to open the Staged Changes dialog, or click the dismiss icon to skip the review and let sync continue with default behavior.

### Reviewing Staged Changes

The **Staged Changes** dialog organizes pending sync operations into clear sections:

<Ordered>
  <li><strong>Upload</strong> — Files that will be uploaded to the server</li>
  <li><strong>Download</strong> — Files that will be downloaded from the server</li>
  <li><strong>Delete Locally</strong> — Files that will be removed from your device</li>
  <li><strong>Delete from Server</strong> — Files that will be removed remotely</li>
  <li><strong>Conflicts</strong> — Files with conflicting changes that require your decision</li>
</Ordered>

### Resolving Conflicts

For each conflicting file, choose a resolution from the dropdown:

| Resolution        | What It Does                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| **Keep Local**    | Use your local version of the file                                                                 |
| **Accept Remote** | Replace your local file with the remote version                                                    |
| **Keep Both**     | Create a renamed copy of your local file (e.g., `file_conflict_...`) and accept the remote version |
| **Skip**          | Do nothing, leave the file unresolved for now                                                      |

You can use the <BgStyledText>Apply to all</BgStyledText> buttons to apply the same resolution to all conflicts at once. The <BgStyledText>Sync Now</BgStyledText> button remains disabled until every conflict has a resolution selected.

### Conflict Types

Hippius identifies the following conflict scenarios:

| Conflict Type                          | Description                                                 |
| -------------------------------------- | ----------------------------------------------------------- |
| **Both modified**                      | The file was changed on both your device and another device |
| **Modified locally, deleted remotely** | You edited the file, but it was deleted on another device   |
| **Deleted locally, modified remotely** | You deleted the file, but it was changed on another device  |
| **Both created**                       | The same file was created independently on multiple devices |

## Pause and Resume Syncing

You can pause syncing for individual folders at any time. When a folder's sync is paused:

<Unordered>
  <li>Files in the folder are <strong>not</strong> uploaded or downloaded.</li>
  <li>Your local files remain on your device untouched.</li>
  <li>The folder shows a <strong>Paused</strong> status on its card.</li>
  <li>You can resume syncing at any time.</li>
</Unordered>

You can manage this from either the **Drive** page's **Local** view or **Settings → Sync & Storage** — both surfaces list your sync folders and share the same actions.

### Pausing Sync

<Ordered>
  <li>Open the <strong>Local</strong> view (click <BgStyledText>Local</BgStyledText> in the breadcrumb on the Drive page) or go to <BgStyledIconWithText text="Settings" icon="Settings" /> → <strong>Sync & Storage</strong>.</li>
  <li>Find the folder you want to pause under <strong>Local Sync Folders</strong>.</li>
  <li>Select <BgStyledText>Pause Sync</BgStyledText> from the folder's menu.</li>
  <li>Confirm in the <strong>Pause Sync</strong> dialog that appears.</li>
</Ordered>

<Screenshot src="/img/desktop/pause-sync-dialog.png" alt="Pause sync dialog" dark />

### Resuming Sync

<Ordered>
  <li>Open the <strong>Local</strong> view or go to <BgStyledIconWithText text="Settings" icon="Settings" /> → <strong>Sync & Storage</strong>.</li>
  <li>Find the paused folder and select <BgStyledText>Resume Sync</BgStyledText>.</li>
  <li>Syncing resumes and your files are synchronized again.</li>
</Ordered>

:::tip
The **Pause Sync** and **Resume Sync** actions are available on both the **Drive** page's **Local** view and the **Settings → Sync & Storage** page, so you can manage syncing wherever is convenient.
:::

## Connectivity Status

The app monitors your connection to the Hippius sync network and displays alerts when connectivity changes:

<Unordered>
  <li><strong>Connected</strong>: Sync is operating normally.</li>
  <li><strong>Reconnecting</strong>: Temporarily lost connection, attempting to reconnect.</li>
  <li><strong>Disconnected</strong>: Unable to reach the sync network. Files will sync when connection is restored.</li>
</Unordered>
