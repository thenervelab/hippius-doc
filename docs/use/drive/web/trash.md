---
id: trash
title: Trash
sidebar_label: Trash
slug: /use/drive/web/trash
description: Get back a file or folder you deleted in the Hippius Drive web app at drive.hippius.com. We keep it in Trash for 30 days. Restore it, delete it forever, or empty Trash, including in shared drives.
---

import Screenshot from '@site/src/components/Screenshot';

Deleted something by mistake? In the Hippius Drive web app at drive.hippius.com, the files and folders you delete go to **Trash** first. We keep them there for 30 days, and you can put them back where they were at any time until then. After that, we delete them forever.

Open Trash from **Trash** in the sidebar, under **Files**, or at [drive.hippius.com/trash](https://drive.hippius.com/trash).

## Before you start

- You're signed in and the tab is unlocked{/* link-todo: /use/drive/web/unlock-password#when-it-asks-again */}.
- You see the Trash of your own drives. You can see a shared drive's Trash too when you're its Editor or Manager: pick it in the drive filter, where it's listed as "name (shared)". Viewers don't see a shared drive's Trash.

## Move something to Trash, and undo it {#move-to-trash}

Press **Move to Trash** in a file's or folder's menu, or select items and press the Delete key (Fn+Delete on a Mac keyboard). You aren't asked to confirm, because you can undo it. The message "Moved to Trash" (or "Moved N items to Trash") has **Undo**, which puts everything straight back.

A large folder can take a moment: the message counts the files as they go ("Moving ... to Trash..."). If it stops partway, the folder shows **Moving to Trash** in Trash with a **Finish** button; press it to complete the move.

## How long items stay {#retention}

You have 30 days to change your mind. Trash says it too: "Files are permanently deleted after 30 days." The **Deleted in** column shows how long each item has left ("12 days", "Today"), and **Deleted** shows when it went to Trash and, in a shared drive, who deleted it.

Each row also shows the **Name**, the **Location** (the drive and folder it came from) and the **Size**. To find an item, search with the **Search Files** box. The drive filter (it reads **All drives** until you change it) picks one drive. **All drives** means every drive you own; shared drives you can edit are listed with "(shared)" after the name. The filter only shows when you can reach more than one drive.

<Screenshot src="/img/drive-web/trash/trash.png" alt="The Trash page on drive.hippius.com: an Empty Trash button, filters, and deleted files and a folder with their location, size, when they were deleted, the days left in Deleted in, and Delete forever and Restore buttons on each row" dark raw />

## Restore an item {#restore-an-item}

Put an item back where it was.

1. Open **Trash**.
2. Press **Restore** on the item's row. To restore several, select them and press **Restore N items** in the selection bar.

You're done when the message "Restored to" and the folder's name appears. The item is back in the folder it came from.

If something with the same name is already there, the **Name already used** dialog asks what to do: **Keep both** (the restored item gets a new name), **Replace** (files only: the file that's there now moves to Trash) or **Skip**. When there are several clashes, tick **Do this for all** to answer once. Anything you skip stays in Trash. If you skipped everything, the message says "Skipped" (one item) or "Nothing restored" (several).

When you restore a folder and some files inside it now clash with files already in that folder, the rest of the folder comes back and those files stay in Trash: "Restored to Reports. 2 files stayed in Trash: the name is taken."

## Delete forever {#delete-forever}

Once you delete something forever, we can't get it back. You can do it in three ways:

- In **Trash**, press **Delete forever** on a row, or select items and press **Delete forever** in the selection bar.
- In **My Drive**, select items and press Shift+Delete (Shift+Fn+Delete on a Mac keyboard).
- Turn on **Skip Trash when deleting** (see [Turn Trash off](#skip-trash)).

Each one asks first: **Delete forever?** (or `Delete "name" forever?`), "This action cannot be undone. After you delete this file there is no way of recovering it." Press **Delete forever** to confirm. The message then says "Deleted forever".

## Empty Trash {#empty-trash}

Clear out everything at once.

1. Open **Trash**.
2. Press **Empty Trash** at the top.
3. The dialog **Empty Trash?** says "N items will be deleted forever. This can't be undone." Press **Empty Trash**.

You're done when the message "Trash emptied" appears. With one drive picked in the drive filter, only that drive's Trash is emptied: "Everything in Trash from ... will be deleted forever."

On **All drives**, Empty Trash empties the Trash of the drives you own. To empty a shared drive's Trash, pick it in the filter first (owner or Manager only).

## Trash in shared drives {#shared-drives}

Each drive keeps its own Trash, and a shared drive's Trash is shared by its members:

| Your role | What you can do with that drive's Trash |
|---|---|
| Owner or Manager | See it, restore, delete forever and empty it |
| Editor | See it and restore. Your deletes always go to Trash, even with **Skip Trash when deleting** on. |
| Viewer | Nothing: viewers can't delete, and they don't see the drive's Trash |

If you try to delete forever without the right role, the web app says "Only the drive's owner or a manager can delete forever". A folder that was shared with you on its own (not a whole drive) has no Trash of its own here.

## What Trash doesn't hold {#drives}

A whole drive never goes to Trash, so deleting one can't be undone. [Delete](/use/drive/web/files#delete) in the files guide has the details. Download anything you want to keep first.

## Share links and storage {#links-and-storage}

Deleting a file, even forever, doesn't turn off its share links, because each link is its own encrypted copy. To stop a link working, turn it off{/* link-todo: /use/drive/web/share-links#turn-off-a-link */}. Screenshots and recordings are handled differently: see [Delete](/use/drive/web/files#delete).

Items in Trash still count toward your plan until they are deleted forever. To free up space, delete what you don't need and empty Trash.

## Turn Trash off {#skip-trash}

In **Settings**, **Account**{/* link-todo: /use/drive/web/settings#skip-trash */}, turn on **Skip Trash when deleting**: "Delete removes files for good instead of moving them to Trash." Every delete then asks **Delete forever?** first. It applies to your own drives and to shared drives where you're the owner or a Manager; deletes in drives where you're an Editor still go to Trash.

The switch is saved in this browser only. Other browsers, and the desktop and mobile apps, keep using Trash.

Turn the switch off again to go back to Trash.

## If something goes wrong {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Couldn't move ... to Trash", with a reason | We couldn't move the item, often because of the connection or your role in a shared drive. | Try again. In a shared drive, check you're an Editor or Manager. |
| "Restored to ... N files stayed in Trash: the name is taken." | You restored a folder, and some files in it have the same name as files already there. The rest of the folder is back. | Rename or move the files that are in the way, then restore the remaining files from Trash. |
| "Only the drive's owner or a manager can delete forever" | You're an Editor in that shared drive. | Ask the owner or a Manager, or leave it to be deleted after 30 days. |
| **Trash couldn't be loaded**, "Check your connection and try again." | Trash didn't load. | Press **Try again**. |
| "Trash from one drive couldn't be loaded." | One drive's Trash didn't load; the others did. | Press **Try again**. |
| "Couldn't empty Trash" | Emptying stopped partway. | Press **Empty Trash** again. |
| "Your session is missing its identity. Please sign in again." | You were signed out. | Sign in, unlock and try again. |

## Where to next

- [Your files](/use/drive/web/files#delete): deleting, and every other file task.
- Settings{/* link-todo: /use/drive/web/settings */}: the **Skip Trash when deleting** switch.
