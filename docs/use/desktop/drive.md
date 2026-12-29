---
id: drive
title: Your files and sync
sidebar_label: My Drive
slug: /use/desktop/drive
description: Work with your files in the Hippius Drive desktop app. Open, preview, rename, move, star and delete files, choose what syncs to this computer, solve sync conflicts, pause a folder, and stop syncing or delete a drive.
---

import Screenshot from '@site/src/components/Screenshot';

**My Drive** is where your files live in the desktop app. Everything you sync from this computer, and every drive you sync on your other computers, is listed there. This page covers what you can do with those files once they are in Hippius Drive: open and preview them, keep them tidy, decide what syncs to this computer, and clean up when you no longer need something.

:::info Before you start
- The Hippius Drive desktop app is installed and you are signed in. See [Install Hippius Drive on your computer](/use/desktop/getting-started) and [Sign in and find your way around](/use/desktop/using-the-app).
- You have set an unlock password (the app asks for it after your first sign-in).
- To add files, see [Sync your first folder](/use/desktop/using-the-app#set-up-your-first-sync-folder) and the upload steps on the same page{/* link-todo: /use/desktop/using-the-app#upload */}.
:::

## Your files are encrypted on this computer {#encryption}

Every file is encrypted on your computer before it uploads, so Hippius only ever stores a copy nobody else can read. Files are decrypted on your device when you open or download them.

The same files open on your other computers, in the mobile app, and on the web at [drive.hippius.com](https://drive.hippius.com). Each new place asks for your unlock password, so it can unlock your files there.

## Your unlock password {#unlock-password}

Your unlock password is the one password that opens your files on a new computer, on your phone and on the web. When you set it, the app also keeps an encrypted backup of your account key on Hippius, sealed with this password, so a new device can unlock your files without your recovery seed.

We never see your unlock password, so we can't reset it. If you forget it, your **recovery seed** (the 12 words that belong to your account) is how you set a new one. Keep both somewhere safe.

### Set your unlock password

The app asks for it right after your first sign-in, in a dialog called **Protect your account**. After an Apple, Google or GitHub sign-in this step can't be skipped: the app stays on it until you save a password.

1. In **Create unlock password**, type a password of at least 10 characters. The strength meter under it must read **Strong** before you can go on.
2. Type it again to confirm it.
3. Press **Save password**.

<Screenshot src="/img/desktop/settings/set-unlock-password-dialog.png" alt="The Protect your account dialog: a note that your files are encrypted with your recovery seed, not this password, fields for Create unlock password and Confirm password, and a Save password button" dark raw />

If the app never asked (for example, you signed in with an access key), set it from **Settings**, **Security**, **Encryption**: the **Unlock password** row shows **Set**, and the dialog's button reads **Create password**. Until it is set, the row says "Not set yet. Without it you can't open your files on the web."

### Change your unlock password

1. Open **Settings**, then **Security**.
2. Under **Encryption**, find **Unlock password** and press **Change**.
3. In the **Change unlock password** dialog, enter your **Current password**, then a **New password** and **Confirm new password**. The new password must be different from the current one.
4. Press **Change password**.

<Screenshot src="/img/desktop/change-unlock-password-dialog.png" alt="The Change unlock password dialog with fields for Current password, New password and Confirm new password, a Forgot current password link, and Cancel and Change password buttons" dark raw />

You're done when you see "Password updated." Sometimes the message reads "Password updated. It finishes applying to your synced folders the next time you open the app." That is normal: quit and open the app again when it suits you. Your files are not re-encrypted and stay as they are. Use the new password the next time you unlock on another computer or on the web.

Forgot the current one? This computer is already unlocked, so press **Forgot current password?** in the same dialog and choose a new password without it.

### Find your recovery seed

Open **Settings**, **Security**, and under **Encryption** press **Back up** on the **Recovery seed** row. If you lose the recovery seed and forget your unlock password, nobody can recover your files, not even us. The steps are in Settings, Recovery seed{/* link-todo: /use/desktop/settings#recovery-seed */}.

## Browse your files {#browse}

Open **My Drive** in the sidebar. The list shows every drive on your account, and each row tells you where the drive lives:

- A drive synced here shows its sync state, such as **Syncing** or **Paused**, and the line under its name is the folder on this computer, for example `/Users/alex/Work`.
- **On** followed by a computer's name, for example **On STUDIO-PC**: another of your computers syncs it.
- **Not synced here**: it is online only.

Open a drive to see its files. You can open a drive that lives on another computer too: it reads from Hippius, so nothing downloads to this computer until you download a file or sync the drive here.

<Screenshot src="/img/desktop/drive/sync-from-other-devices.png" alt="The Studio Projects drive, which another computer syncs, opened from My Drive: its folders and files with their size and date added, read from Hippius" dark raw />

Inside a drive:

- Switch between **List View** and **Card View** with the buttons at the top right of the file list.
- Sort from the menu on the drive or folder name, under **Sort by**: **Name**, **Size**, **Date Added** or **File Type**.
- Narrow the list with the **File Type**, **Size** and **Date Range** filters. Shared drives add **Added by**.
- Search the drive you are in with the search button next to **Files**, or every drive at once with **Search Files** in the top bar, ⌘F (Ctrl+F). How search works is in Sign in and find your way around, Search{/* link-todo: /use/desktop/using-the-app#search */}.

<Screenshot src="/img/desktop/file-view-modes.png" alt="A folder's files in Card View: a grid of cards with a preview or file type icon, the name, and who changed it and when, with the list and card view buttons at the top right" dark raw />

<Screenshot src="/img/desktop/drive-search-folder.png" alt="Searching inside the Projects folder: the search field next to Files holds the word floor, and the list shows the one matching file" dark raw />

<Screenshot src="/img/desktop/drive-search-global.png" alt="The Search Files palette open over the app, with the word floor typed and one matching file listed with its size and age" dark raw />

## What you can do with a file {#file-menu}

Right click a file or folder, or press its **⋯** button, to open its menu. The app only shows the items that apply, so a folder, a file that failed to sync or a file in someone else's drive each show fewer.

| Item | What it does |
| --- | --- |
| **View** | Opens a file in the built-in viewer. See [Preview files](#previews). |
| **Open**, **Open folder**, **Expand folder** | Opens a folder, or shows its contents in place. |
| **Edit image** | Opens a PNG or JPEG in the image editor (your own drives). |
| **Share** | A submenu: **Copy link**, **Share via link**, **View insights**, **Share folder** and **Manage access**, as they apply. See [Share with other people](#sharing). |
| **Rename** | Renames the item. See [Rename and make folders](#rename). |
| **Star** or **Unstar** | Adds the item to [Starred](#starred), or takes it off. |
| **Move to…** | Moves the item to another folder or drive. See [Move files and folders](#moving-files-and-folders). |
| **Save** | A submenu: **Download**, **Save to Desktop** (files on this computer) and **Reveal in Finder** (**Show in Explorer** on Windows, **Show in folder** on Linux). |
| **Retry sync** | Tries a file that failed to sync again. |
| **File details** or **Folder details** | Shows the item's details. See [File details](#file-details). |
| **Move to Trash** | Moves the item to Trash, with **Undo**. See [Delete files](#delete). |

When a submenu would hold only one item, that item shows on its own instead, so you may see **Download** or **Share via link** directly in the menu.

<Screenshot src="/img/desktop/file-context-menu.png" alt="A PDF's menu in a folder, listing View, Share via link, Rename, Move to, Save (a submenu), File details and Move to Trash" dark raw />

### File details {#file-details}

**File details** shows the name, type, size, when it was added, which drive it is in, and its Arion Hash. **View on File Tracker** opens that hash on Hipstats, so you can see where the encrypted copy is stored. Where the app that uploaded the file recorded them, it also shows:

- **Date taken**: when a photo or video was taken.
- **Date modified**: when the original was last changed, before it was uploaded.
- **Camera**: the camera or phone that took a photo.
- **Uploaded from**: the phone or computer it came from, by the name it has under [Settings, Devices](/use/desktop/settings#devices). Shown only for files you uploaded yourself.
- **Added by**: who added it, in a shared drive.

A row with nothing to show is left out.

## Preview files {#previews}

Choose **View** to open a file in the built-in viewer without leaving the app. A file that is not on this computer is fetched and decrypted first.

| Type | Formats |
| --- | --- |
| Images | JPG, PNG, GIF, WebP, AVIF, BMP, ICO, HEIC/HEIF, TIFF, SVG |
| Videos | MP4, MOV, WebM, and most other video formats (MKV, AVI, WMV and more are converted first) |
| PDFs | PDF |
| Word documents | DOCX (the first 500 pages) |
| Spreadsheets | XLSX, CSV |
| Presentations | PPTX (the first 300 slides) |
| Markdown | MD, MDX |
| HTML | HTML, HTM |
| Plain text | TXT, LOG |
| JSON | JSON |

Very large files can't be previewed: download them instead. Older Office formats (DOC, XLS, PPT) and OpenDocument files don't preview either. Save them as DOCX, XLSX or PPTX to preview them.

Videos the viewer can't play directly, such as MKV, AVI or WMV, are converted first: the viewer shows "Preparing preview…" while it works. If the viewer still can't show a file, for example a PDF on Linux, it offers **Open with system viewer** for a file on this computer, or a download.

## Rename and make folders {#rename}

To rename a file or folder, select it and press F2, or choose **Rename** in its menu. Edit the name and press **Save**. For a file, only the part before the extension is selected, so typing replaces just the name. If you change the extension, the dialog warns that the file may open in a different app.

<Screenshot src="/img/desktop/rename-file-dialog.png" alt="The Rename dialog for Timeline.pdf, with only the name before .pdf selected, and Cancel and Save buttons" dark raw />

A name can't be empty, contain `/`, `\` or `:`, end with `.`, use a name the operating system reserves, or be longer than 255 bytes. **Rename** is greyed out while an item is still uploading or downloading, or failed to sync, with the hint "This item is still syncing. Try again when sync finishes." Wait for sync to finish and try again.

To make a folder, choose **New folder** from **New** at the top of the sidebar, pick the drive under **Drive**, type a name, and press **Create**. The steps and messages are in Sign in and find your way around, New folder{/* link-todo: /use/desktop/using-the-app#new-folder */}.

## Move files and folders {#moving-files-and-folders}

You can move files and folders to another folder in the same drive, or to a different drive, for example to hand finished work to your team's shared drive.

1. Choose **Move to…** in the item's menu. To move several, select them and press **Move to…** in the selection bar.
2. The picker opens at the folder the items are in. Open folders to find the destination, or use the path at the top to go back up. **New folder** makes one right there.
3. To move to another drive, pick it from the drive list at the top of the picker. It lists your own drives and the shared drives where you are an Editor or a Manager.
4. Press **Move to** followed by the folder's name.

Inside a drive you can also drag items onto a folder. The folder you would drop into lights up, and holding over a closed folder for a moment opens it. With the keyboard, press M to pick an item up, the arrow keys to move it onto a folder, Enter to drop it, or Escape to cancel.

A move inside a drive is quick, and the message afterwards has an **Undo** button. **Move to…** is greyed out for the same items as **Rename**.

### When a name is already used

If the destination already has an item with the same name, the **Name already used** dialog asks what to do with each one:

- **Keep both** keeps both items. The one you move gets a new name.
- **Replace** replaces the item that is there. It is offered only for a file over a file, and only inside the same drive.
- **Skip** leaves that item where it is.

With more than one clash, tick **Do this for all** to answer the rest the same way. Closing the dialog skips the rest.

### Moving to another drive

Every drive has its own encryption key, so the app reads each file, encrypts it again for the new drive and uploads it. Only when every file has arrived are they all switched over in one step.

- **It takes as long as an upload.** A message shows what is moving and where, and you can keep working. One move between drives runs at a time.
- **It's all or nothing.** Press **Cancel** on the message at any point and both drives stay as they were. The same happens if anything fails, or if the app closes before the move finishes.
- **There's no Undo.** To put things back, move them again.
- **Storage moves with the files.** A file you move into someone else's drive counts toward the owner's storage, not yours.
- **Limits:** up to 2,000 files and 100 folders in one move between drives. Move fewer at a time if you hit either.

A folder moved to another drive can't take its sharing with it, because its links and invites belong to the old drive. Before you move a shared folder, the app asks **Move a shared folder?** and says what will be turned off, for example its share link and the people who have access. Only the drive's owner or a Manager can move a folder other people can open. File links keep working wherever the file goes.

If a move fails, nothing is lost: both drives stay as they were, and the message says why.

| What you see | What to do |
| --- | --- |
| "That's more than 2,000 files. Move fewer at a time." | Move part of the selection, then the rest. |
| "Up to 100 folders can move to another drive at once. Move fewer at a time." | Move fewer folders at once. |
| "There isn't enough storage left in the destination drive." | Free up space in that drive, or ask its owner to. |
| "Files in this folder are still uploading. Try again when they finish." | Wait for the uploads, then move again. |
| "An item with this name is already in that folder." | Rename one of them, or pick another folder. |
| "This folder is shared with other people, so only the drive's owner or a manager can move it to another drive." | Ask the owner or a Manager to move it. |
| "Another move to a drive is still running" | Wait for it to finish, or cancel it. |

## Star the files you use most {#starred}

Star files, folders and drives you come back to, and find them all in one place.

- Choose **Star** in an item's menu, press the star in the viewer, or select several items and choose **Star** in the selection bar.
- Choose **Unstar** to take a star off.

Open **Starred** in the sidebar, under **FILES**, to see everything you starred, from your own drives and the drives shared with you. Each item says where it is, and **Search Starred** finds items by name.

<Screenshot src="/img/desktop/drive/starred.png" alt="The Starred page listing a starred drive, a folder and three files, each with its location, size and date added" dark raw />

Your stars belong to your account, so they are the same in the desktop app, the [mobile app](/use/mobile/drive#starred) and on the web. In a drive someone shared with you, your stars are your own. You can star up to 1,000 items. Past that, the app says "You can star up to 1,000 items. Unstar some to add more."

## Delete files {#delete}

Deleting a file or folder moves it to Trash, where it waits for 30 days before it is deleted forever. Nothing asks you first: choose **Move to Trash** in the item's menu, or select items and press Delete (⌘⌫ on macOS). The message `Moved “<name>” to Trash` has an **Undo** button for a few seconds.

A file you delete from a synced folder in Finder, Explorer or your file manager also goes to Trash on Hippius, unless **Skip Trash when deleting** is on.

To delete forever instead, which always asks first and can't be undone:

- hold Option (Alt on Windows and Linux) while the menu is open, and **Move to Trash** turns into **Delete forever**, or
- press Shift+Delete (⌘⌥⌫ on macOS), or
- turn on **Skip Trash when deleting** in Settings, under **General**, **Files and links**{/* link-todo: /use/desktop/settings#files-and-links */}. It applies to your own drives.

In a drive shared with you, deletes always go to that drive's Trash, and only the owner or a Manager can delete forever. A whole drive never goes to Trash: see [Stop syncing or delete a drive](#stop-syncing-or-delete).

Share links made from a file keep working while it is in Trash, and after you delete it. Turn them off on the **Shared** page, under **Shared links**. See [Share links](/use/desktop/shared-links).

To get something back, empty Trash or change how long items stay, see [Trash](/use/desktop/trash).

## Share with other people {#sharing}

There are two ways to share, and they suit different jobs:

- **A share link** gives one file or folder to anyone, with no Hippius account needed. It is read only. Choose **Share**, then **Share via link**. See [Share links](/use/desktop/shared-links).
- **A shared drive** invites people into one of your drives with their own Hippius account and a role, so they can work in it with you. Choose **Share drive** in a drive's menu, or **Share folder** on a folder inside it. See [Shared drives](/use/desktop/shared-drives).

Drives shared with you, the drives you shared, and your links are all on the **Shared** page in the sidebar.

## Stop syncing or delete a drive {#stop-syncing-or-delete}

Each drive's menu in **My Drive**, and in **Settings**, **Synced folders**, has a way to stop syncing it on this computer. Only My Drive offers deleting it from Hippius. They do very different things:

| You want to | Choose | What happens |
| --- | --- | --- |
| Stop keeping a drive on this computer | **Stop syncing on this device** | The dialog asks `Stop syncing <name>?`. Press **Stop syncing**. The files stay online and on this computer, but the copy here is no longer kept up to date. You can sync it again later. |
| Delete a drive and everything in it | **Delete from Hippius** | The dialog **Delete drive forever?** says every file in it is deleted for good and that drives don't go to Trash. Type the drive's name, then press **Delete forever**. It is gone from every device and from the web. |

Share links to files in a deleted drive keep working. The dialog says so and offers **Open Shared Links**, where you can turn them off.

For a drive someone shared with you, the menu shows **Leave shared drive** instead. The dialog `Leave <name>?` says you lose access and it stops syncing. Files already on this computer stay. Press **Leave drive**.

## Sync a drive from another computer {#sync-to-this-computer}

A drive that lives on another computer, or online only, can be synced here as well.

1. In **My Drive**, open the drive's menu and choose **Sync to this computer**.
2. In the `Sync “<name>” to this computer` dialog, press **Choose folder** and pick where to keep it.
3. Press **Start syncing**.

From then on, changes on either side stay in sync.

To sync only part of it, choose **Choose what syncs** instead. Tick the files and folders you want (the dialog counts them as "N of M files selected"), then press **Continue** and choose a folder. What you leave out stays online.

## Leave files out of sync {#sync-exclusions}

Keep files such as build folders or temporary files out of Hippius with exclusion rules. Rules are for your own drives; a shared drive you are a member of has none.

1. Open the drive's menu in **My Drive**, or in **Settings**, **Synced folders**, and choose **Sync exclusions**.
2. In the **Excluded from sync** dialog, type a pattern, for example `node_modules/` or `*.tmp`, and press **Add**.

Files and folders that match a rule are never uploaded. A rule that ends with `/` leaves out a folder and everything inside it, and a rule that starts with `/` matches only at the top of the drive. Remove a rule with the **×** next to it. With no rules, the dialog says "Nothing is excluded. Every file in this folder syncs."

When you add a rule, files it newly matches stop syncing. Nothing is deleted, on this computer or online. Left-out files show an **Excluded** mark in the file list, and an **Excluded** filter appears so you can find them.

## Solve sync conflicts {#conflicts}

A conflict happens when the same file changed in two places before they could sync, for example on this computer and on another one. Syncing waits for your answer, and a banner says "N file conflicts found".

1. Press **Review** on the banner. The **Review changes** dialog lists what the next sync does: **Upload**, **Download**, **Delete from this computer**, **Delete online**, and the conflicts.
2. For each conflict, choose which version to keep, or answer them all at once with the bar above the list:
   - **Keep local** keeps the version on this computer.
   - **Keep online** keeps the version on Hippius and replaces the one here.
   - **Keep both** keeps your version as a renamed copy and downloads the online version.
   - **Skip for now** leaves it. It comes back on the next sync.
3. Press **Sync now**. It is available once every conflict has an answer.

Each conflict says what happened: "Changed here and online", "Changed here, deleted online", "Deleted here, changed online" or "Added here and online".

To go on syncing without deciding, close the banner ("Dismiss and go on syncing").

| What you see | What to do |
| --- | --- |
| "This drive is already syncing" | Your choices are kept. Open **Review** again in a moment and press **Sync now**. |
| "Couldn't apply your choices" | Nothing changed. The conflict comes back on the next sync: review it again then. |

## If many files go missing at once {#large-deletes}

If a lot of files disappear from a synced drive at once, for example because an external disk was unplugged or a folder was moved, the app stops before it deletes anything on the other side and shows a banner. It reads like "1,500 of 2,000 files in “Photos” are missing from this Mac" (files gone from this computer) or "12 files in “Photos” are missing from Hippius" (files gone online), and says nothing has been deleted yet.

- **Restore files** puts the missing files back. Choose it if you didn't mean to delete them. If a disk was unplugged, reconnect it first.
- **Remove from Hippius** (or **Remove from this Mac**, **Remove from this computer** on Windows and Linux) deletes them on the other side too, after one more question. Files removed from Hippius this way go to Trash (unless **Skip Trash when deleting** is on), so you can still restore them there.
- **Decide later** hides the banner for now. Nothing is deleted.

## Pause and resume syncing {#pause-and-resume}

Pause a drive when you don't want it to upload or download for a while, for example on a slow connection.

1. Open the drive's menu in **My Drive**, or in **Settings**, **Synced folders**, and choose **Pause syncing**.
2. The dialog `Pause syncing “<name>”?` says nothing is uploaded or downloaded until you resume. Press **Pause syncing**.

You'll see `Sync paused for "<name>"`, and the drive shows **Paused**. Your files on this computer are not touched. To start again, choose **Resume syncing** in the same menu. You'll see `Sync resumed for "<name>"`.

<Screenshot src="/img/desktop/pause-sync-dialog.png" alt="The Pause syncing Work dialog, which says nothing is uploaded or downloaded until you resume, with Cancel and Pause syncing buttons" dark raw />

## When you're offline {#offline}

If this computer loses its connection, a banner says "You're offline" and "Changes sync when the connection is back." You can keep working with the files on this computer. The app refreshes on its own when the connection returns, or press **Reconnect** to try now.
