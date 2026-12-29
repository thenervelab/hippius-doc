---
id: trash
title: Trash
sidebar_label: Trash
slug: /use/drive/web/trash
description: Get back a file or folder you deleted in Hippius Drive at drive.hippius.com. Restore from Trash within 30 days, delete forever, empty Trash, and how Trash works in shared drives.
---

When you delete a file or folder in Hippius Drive, it goes to **Trash** first. It stays there for 30 days, and you can put it back where it was at any time until then. After 30 days it is deleted forever.

Open Trash from **Trash** in the sidebar, under **Files**, or at [drive.hippius.com/trash](https://drive.hippius.com/trash).

## Before you start

- You're signed in and the tab is unlocked{/* link-todo: /use/drive/web/unlock-password#when-it-asks-again */}.
- Trash lists your own drives and the shared drives where you're an Editor, a Manager or the owner.

## Move something to Trash, and undo it {#move-to-trash}

Press **Move to Trash** in a file's or folder's menu, or select items and press the Delete key (Fn+Delete on a Mac keyboard). There is no question first. The message "Moved to Trash" (or "Moved N items to Trash") has **Undo**, which puts everything straight back.

A large folder can take a moment: the message counts the files as they go ("Moving ... to Trash..."). If it stops partway, the folder shows **Moving to Trash** in Trash with a **Finish** button; press it to complete the move.

## How long items stay {#retention}

"Files are permanently deleted after 30 days." The **Deleted in** column shows how long each item has left ("12 days", "Today"), and **Deleted** shows when it went to Trash and, in a shared drive, who deleted it.

The other columns are **Name**, **Location** (the drive and folder it came from) and **Size**. Search Trash with the search box, and pick one drive's Trash with the **All drives** filter when you have more than one drive.

{/* shot-todo: trash | drive-harness */}

## Restore an item {#restore-an-item}

1. Open **Trash**.
2. Press **Restore** on the item's row. To restore several, select them and press **Restore N items** in the selection bar.

You're done when the message "Restored to" and the folder's name appears. The item is back in the folder it came from.

If something with the same name is already there, the **Name already used** dialog asks what to do: **Keep both** (the restored item gets a new name), **Replace** (files only) or **Skip**. Tick **Do this for all** to answer once for every clash. Anything you skip stays in Trash, and the message says so ("... stayed in Trash: the name is taken.").

## Delete forever {#delete-forever}

Deleting forever can't be undone. You can do it in three ways:

- In **Trash**, press **Delete forever** on a row, or select items and press **Delete forever** in the selection bar.
- In **My Drive**, select items and press Shift+Delete.
- Turn on **Skip Trash when deleting** (see [Turn Trash off](#skip-trash)).

Each one asks first: **Delete forever?** (or `Delete "name" forever?`), "This action cannot be undone. After you delete this file there is no way of recovering it." Press **Delete forever** to confirm. The message then says "Deleted forever".

## Empty Trash {#empty-trash}

1. Open **Trash**.
2. Press **Empty Trash** at the top.
3. The dialog **Empty Trash?** says "N items will be deleted forever. This can't be undone." Press **Empty Trash**.

You're done when the message "Trash emptied" appears. With one drive picked in the **All drives** filter, only that drive's Trash is emptied: "Everything in Trash from ... will be deleted forever."

## Trash in shared drives {#shared-drives}

Each drive keeps its own Trash, and a shared drive's Trash is shared by its members:

| Your role | What you can do with that drive's Trash |
|---|---|
| Owner or Manager | See it, restore, delete forever and empty it |
| Editor | See it and restore. Your deletes always go to Trash, even with **Skip Trash when deleting** on. |
| Viewer | Nothing: viewers can't delete, and they don't see the drive's Trash |

If you try to delete forever without the right role, Hippius Drive says "Only the drive's owner or a manager can delete forever". A folder that was shared with you on its own (not a whole drive) has no Trash of its own here.

## What Trash doesn't hold {#drives}

A whole drive never goes to Trash. **Delete drive** in a drive's menu asks **Delete drive?** and warns: "A deleted drive does not go to Trash, so this can't be undone." Download anything you want to keep first.

## Share links and storage {#links-and-storage}

- **Share links keep working.** Deleting a file, even forever, doesn't turn off its links, because each link is its own encrypted copy. As the delete dialog says: "Share links made from it keep working. Turn them off on the Shared page, under Shared links." See Turn off a link{/* link-todo: /use/drive/web/share-links#turn-off-a-link */}.
- **Trash still uses storage.** Items in Trash count toward your plan until they are deleted forever. To free up space, delete what you don't need and empty Trash.

## Turn Trash off {#skip-trash}

In **Settings**, **Account**{/* link-todo: /use/drive/web/settings#theme */}, turn on **Skip Trash when deleting**: "Delete removes files for good instead of moving them to Trash." Every delete then asks **Delete forever?** first. It applies to your own drives and to shared drives where you're the owner or a Manager; deletes in drives where you're an Editor still go to Trash.

Turn the switch off again to go back to Trash.

## If something goes wrong {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Couldn't move ... to Trash", with a reason | The item couldn't be moved, often because of the connection or your role in a shared drive. | Try again. In a shared drive, check you're an Editor or Manager. |
| "... stayed in Trash: the name is taken." | You skipped restoring an item whose name is taken. | Restore it again and choose **Keep both** or **Replace**, or rename the item in the folder first. |
| "Only the drive's owner or a manager can delete forever" | You're an Editor in that shared drive. | Ask the owner or a Manager, or leave it to be deleted after 30 days. |
| **Trash couldn't be loaded**, "Check your connection and try again." | Trash didn't load. | Press **Try again**. |
| "Trash from one drive couldn't be loaded." | One drive's Trash didn't load; the others did. | Press **Try again**. |
| "Couldn't empty Trash" | Emptying stopped partway. | Press **Empty Trash** again. |
| "Your session is missing its identity. Please sign in again." | You were signed out. | Sign in, unlock and try again. |

## Where to next

- [Your files](/use/drive/web/files#delete): deleting, and every other file task.
- Settings{/* link-todo: /use/drive/web/settings */}: the **Skip Trash when deleting** switch.
