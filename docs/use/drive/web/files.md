---
id: files
title: Your files
sidebar_label: Your files
slug: /use/drive/web/files
description: Upload (up to 100 MB per file), download, preview, search, organise and delete your files in the Hippius Drive web app at drive.hippius.com.
---

import Screenshot from '@site/src/components/Screenshot';

Your files are all in one place in the Hippius Drive web app at drive.hippius.com, under **My Drive** ([drive.hippius.com/drive](https://drive.hippius.com/drive)). Here is how to do the everyday things with them: make folders, upload, download, preview, search, move, star and delete.

## Before you start

- You're signed in at drive.hippius.com{/* link-todo: /use/drive/web#sign-in */} and you've set an unlock password{/* link-todo: /use/drive/web/unlock-password#set-up */}.
- The tab is unlocked. Each new tab and each reload asks for your unlock password again; uploads, downloads, previews and moves all need it.
- To upload, you need room on your plan. With an Apple, Google or GitHub account, we start you on the Free plan (10 GB). With an access-key account, you need a paid plan first.

## Drives and folders {#drives-and-folders}

Your files are organised into **drives**, the top-level folders you see on **My Drive**. Everything you upload sits inside one. A drive you share with other people is a shared drive, and the drives other people share with you are under **Shared**.

- Pressing **New folder** on **My Drive** itself makes a new drive. Inside a drive, it makes an ordinary folder.
- If you have no drive yet, we make one called **My Files** on your first upload.
- Drives can't be renamed or moved. Folders and files can.
- If you use the Drive command line for [scripts and AI agents](/use/drive/agents), refer to each drive by its name (its label).

## Make a folder or a drive {#new-folder}

1. Open the drive or folder you want it in (or stay on **My Drive** to make a drive).
2. Press **+ New**, then **New folder**.
3. Type a name and press **Create**.

Names can be up to 100 characters and can't contain `/ \ : * ? " < > |`. Two names in the same place can't differ only in capital letters.

## Upload files and folders {#upload}

We encrypt your files in your browser before they leave your device.

1. Open the drive or folder you want to upload into.
2. Press **+ New**, then **Upload files** or **Upload folder**. You can also drag files or folders onto the page. If **Upload files** and **Upload folder** are greyed out, your storage is full or you have no plan (see [If an upload fails](#upload-errors)).
3. Check where the files will go: the dialog shows "Upload to" and the folder's name, or has an **Upload to** list when you start from **My Drive**. Then press the upload button (**Upload file**, **Upload files**, **Upload folder**, **Upload folders** or **Upload selected items**, depending on what you picked).

You can follow the progress in the transfers panel at the bottom right. Keep this tab open until the uploads finish, because they run in it.

Limits in the browser:

| Limit | Value |
|---|---|
| Size of one file | 100 MB. Screen recordings made in Hippius Drive are not limited. |
| Files per upload | No limit. Files go up one at a time. |
| Folder depth | 64 levels |
| Name of one file or folder | 255 bytes: 255 plain letters and digits, fewer with accents, non-Latin scripts or emoji |
| Whole path | 4,096 characters |

For files over 100 MB, use our [desktop app](/use/desktop/getting-started), which has no browser size limit.

:::note Empty folders
Chrome and Edge keep empty folders when you pick a folder with **Upload folder**. Other browsers keep them only when you drag the folder onto the page.
:::

### A file with that name is already there {#name-taken}

Uploading never replaces a file, so you can't overwrite one by accident. If the folder already holds a file with the same name, that file fails with `"<name>" already exists in this folder.` and the rest of the upload carries on. Rename your copy, or delete the old one first, then upload again.

Names that differ only in capital letters count as the same name, so `Report.pdf` can't go next to `report.pdf`.

### If an upload fails {#upload-errors}

| What you see | What it means | What to do |
|---|---|---|
| "N files exceed the 100 MB limit", and the upload button is off | One or more files are over 100 MB. | Remove them from the list (**Remove file** or **Remove folder** on the row), or upload them with the desktop app. |
| "File too large: 100 MB max." | The file is over 100 MB. | Use the desktop app for that file. |
| "File is empty." | The file has 0 bytes. | Empty files can't be uploaded. |
| `"<name>" already exists in this folder.` | A file with that name is already there. | Rename your copy, or delete the old file, then upload again. |
| `"<name>" is already here. Names can't differ only in capital letters.` | The name matches one already there except for capitals. | Rename it so it differs by more than case. |
| `"A" and "a" can't both be uploaded. Names can't differ only in capital letters.` | Two names in what you're uploading match except for capitals. | Rename one of them, then upload again. |
| "Invalid filename: ..." | The path is too deep (more than 64 levels), or a name or path is too long. | Shorten the names or flatten the folders. |
| "Locked. Unlock to upload." | The tab locked during the upload. | Unlock and upload the failed files again. |
| "Session expired. Sign in again." | You were signed out. | Sign in, unlock and upload again. |
| "Network error. Try again." or "Server error. Try again." | Your connection or our server failed. | Try again in a moment. |
| "Your plan couldn't be checked just now. Try again in a moment." | We couldn't check your plan. Nothing is wrong with your file. | Try again. |
| **Upload files** and **Upload folder** are greyed out in **+ New**; dropping files opens **You're over your free storage** or **You're over your plan's storage**, "Uploads are paused, your files stay available.", with **Upgrade** | You use more than your plan holds. Your files stay available. | Free up space (empty Trash too), or press **Upgrade** and choose a bigger plan on **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */}. |
| **You're out of storage**, with **View plans** | Your plan is full. | Free up space (empty Trash too), or choose a bigger plan on **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */}. |
| **You don't have a subscription plan**, with **Subscribe** | The account has no plan. We permanently delete files already uploaded after 30 days without one. | Press **Subscribe**, or subscribe on **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */}. |
| **You need a plan to store files** | We don't include free storage with access-key accounts. | Subscribe on **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */}. |
| "This drive's owner is out of storage. Ask them to free up space or move to a larger plan." | A shared drive uses its owner's storage, and it's full. | Ask the owner. Your own plan doesn't change this. |

<Screenshot src="/img/drive-web/files/my-drive.png" alt="My Drive on drive.hippius.com: storage used with File types and Upload sources and an Upgrade button, Recent files, and an Overview list of three drives with their size and upload date, with + New at the top right" dark raw />

<Screenshot src="/img/drive-web/files/new-menu.png" alt="The + New menu open inside the Personal drive, with New folder under Create, Upload files and Upload folder under Upload, and Record screen and Take screenshot under Capture" dark raw />

<Screenshot src="/img/drive-web/files/upload-too-large.png" alt="The Upload to Personal dialog with three files listed, one marked as over the 100 MB limit with a remove button beside it, and the Upload files button turned off" dark raw />

<Screenshot src="/img/drive-web/files/transfers-panel.png" alt="The transfers panel at the bottom right of a drive, titled Uploading 3 files, with one file at 46% and two Pending" dark raw />

## Download a file or a folder {#download}

You get your files back decrypted, ready to open. Open the menu of a file, folder or drive (the three dots on its row, or right-click) and press **Download**. For several things at once, select them and press **Download** in the selection bar.

- A file downloads as it is. We decrypt it in your browser.
- A folder, a drive or a selection downloads as one zip file.
- In Chrome and Edge on a computer, a zip of 1 GB or more first asks where to save it. That lets a stopped download carry on: "The connection dropped. Resume carries on from where it stopped."
- If your browser can't save one large download, for example in a private window, the zip comes in parts of up to 500 MB: "Downloaded ... in N parts, because this browser can't save one download that large."

You can cancel a download, or resume one that stopped, from the transfers panel. For very large folders, the desktop app is faster.

| What you see | What to do |
|---|---|
| "No progress for 30 seconds. Keep waiting, or cancel and use the desktop app for large folders." | Wait, or cancel and use the desktop app. |
| "Your Drive locked during the download. Unlock it and try again." | Unlock, then download again. |
| "This browser can't save large downloads in one go here, for example in a private window. ..." | Use a normal window, download a smaller folder, or use the desktop app. |
| "Couldn't reach the server. Check your connection and try again." | Check your connection and try again. |

## Preview files {#previews}

You can look at most files without downloading them. Click a file's name, or double-click its row, to open it. A single click elsewhere on the row selects it; to select several, tick their boxes, or Shift-click or Ctrl-click (Cmd-click on a Mac) the rows. Use the arrow keys, or **Previous file** and **Next file**, to move through the folder. Files over the preview size open with "File is too large to preview, use download instead."

| Kind of file | Previews up to |
|---|---|
| Images | 200 MB (SVG: 5 MB) |
| Videos | Any size while the browser can stream; 200 MB in a private window or after a hard reload |
| PDF | 100 MB, first 1,000 pages |
| Word (`.docx`) | 25 MB |
| Excel (`.xlsx`) and CSV | 20 MB, up to 50,000 rows and 1,000 columns |
| PowerPoint (`.pptx`) | 40 MB, first 300 slides |
| HTML | 25 MB |
| Plain text (`.txt`) and JSON | 2 MB |
| Markdown | 1 MB |

Videos in `mp4`, `m4v`, `mov`, `webm`, `ogg` and `ogv` play as they are. `mkv`, `m2ts`, `mts`, `3gp` and `3g2` are repackaged in the browser to play, and `wmv` and `asf` are converted first. `avi`, `flv`, `mpg`, `mpeg`, `vob`, `rm`, `rmvb` and `divx` can only be downloaded.

<Screenshot src="/img/drive-web/files/preview-pdf.png" alt="A PDF open in the preview: page thumbnails on the left, the first page in the middle with a page counter, Share, Download and Details buttons at the top, and the other files of the folder along the bottom" dark raw />

## Search and filter {#search}

Find a file without remembering where you put it. Type in **Search Files** at the top of the page. Search starts at 3 characters ("Type at least 3 characters to search").

- On **My Drive**, it searches every drive you own.
- Inside a drive, it searches that whole drive, not only the folder you have open.
- Narrow it down with **File type**, **Size**, **Date range** and **Added by**.

For a link that opens My Drive with a search already typed, add `?q=`: [drive.hippius.com/drive?q=report](https://drive.hippius.com/drive?q=report).

## See how much space you use {#usage}

Check how much of your plan you've used at the top of **My Drive** (for example "2.4 GB of 10 GB used"), split by **File types** or **Upload sources** (Desktop, Web, Mobile, Other). The storage card in the sidebar shows the same and opens **Storage & Plan**. Items in Trash count until they are deleted forever.

## File details {#details}

To see a file's name, type, size, dates and, for photos, the camera, press **Details** in its menu. This opens **File Details** (or **Folder Details**, **Drive Details**). You'll also find the file's Arion hash there, with **View on File Tracker** to look it up on the public file tracker. The file menu has the same link as **View on Explorer**.

## Rename {#rename}

Press **Rename** in the file's or folder's menu, type the new name and press **Save**. Names follow the same rules as new folders, and we warn you if a new extension might make the file open in a different app. Drives can't be renamed.

## Move files and folders {#moving-files-and-folders}

Press **Move to…** in the menu (or select several items first), or drag items onto a folder.

1. In the dialog (`Move "name"` or "Move N items"), pick the drive in the **Drive** list at the top. Your own drives come first, under **Your drives**, then **Shared with you**.
2. Open the folder you want. **Search folders** finds one, and **New folder** then **Create folder** makes one on the spot.
3. Press **Move to** and the folder's name (**Move here** on a phone).

A move inside one drive is quick. For a move to another drive, we copy and re-encrypt each file in your browser, so it shows in the transfers panel; keep the tab open until it finishes. One move to another drive can carry up to 2,000 files and 100 folders, and no single file over 500 MB.

If a name is already used in the destination, the **Name already used** dialog asks what to do with each one: **Keep both** (the moved item gets a new name) or **Skip**. For a move inside the same drive it also offers **Replace** (files only). When there are several clashes, tick **Do this for all** to answer once. Closing the dialog cancels the move.

| What you see | What to do |
|---|---|
| "Up to 2,000 files can move to another drive at once. Move fewer items" | Move the items in smaller groups. |
| "Up to 100 folders can move to another drive at once. Move fewer items" | Move fewer folders at a time. |
| "Files over 500 MB can't be moved to another drive in the browser" | Move those files with the desktop app. |
| "Drives can't be moved" | A drive stays at the top of My Drive. Move the folders inside it instead. |
| "Can't move a folder into itself" | Pick a folder outside the one you're moving. |

<Screenshot src="/img/drive-web/files/move-picker.png" alt="The Move dialog for Brand Guidelines 2027.pdf: a drive menu set to Personal, a Search folders field, the folders inside Projects, a New folder link, and Cancel and Move to Projects buttons" dark raw />

<Screenshot src="/img/drive-web/files/name-already-used.png" alt="The Name already used dialog, which says Q4 Investor Update.pdf is already in Projects, with Skip, Replace and Keep both buttons" dark raw />

## Starred {#starred}

Star the things you use often to keep them one click away: press **Star** in a file's, folder's or drive's menu, and **Unstar** to take it off. **Starred** in the sidebar lists everything you starred, from every drive you can open, with its own search.

You can star up to 1,000 items. Past that you see "You can star up to 1,000 items. Unstar some to add more."

<Screenshot src="/img/drive-web/files/starred.png" alt="The Starred page listing a drive, a folder and three files, each with its location, size and upload date" dark raw />

## Delete {#delete}

Press **Move to Trash** in a file's or folder's menu, or select items and press the Delete key (Fn+Delete on a Mac keyboard). They go to Trash with no question, and the message "Moved to Trash" has **Undo**. We keep them in **Trash** for 30 days, so you can restore them. See [Trash](/use/drive/web/trash).

- To delete for good instead, press Shift+Delete (Shift+Fn+Delete on a Mac keyboard), or [turn Trash off](/use/drive/web/trash#skip-trash) for this browser. Both ask **Delete forever?** first.
- A whole drive never goes to Trash. **Delete drive** in a drive's menu asks **Delete drive?**: "A deleted drive does not go to Trash, so this can't be undone."
- Deleting a file doesn't turn off its share links. "Share links made from it keep working. Turn them off on the Shared page, under Shared links." The exception is a screenshot or recording: its delete question offers **Also turn off its links**, ticked.

<Screenshot src="/img/drive-web/files/toast-moved-to-trash.png" alt="A drive after a delete, with the message Moved to Trash and an Undo button at the bottom of the page" dark raw />

## Where to next

- [Trash](/use/drive/web/trash): restore, delete forever and empty Trash.
- Share links{/* link-todo: /use/drive/web/share-links */}: share a file or folder with a link.
- Shared drives{/* link-todo: /use/drive/web/shared-drives */}: work on a drive with other people.
