---
id: trash
title: Trash
sidebar_label: Trash
slug: /use/desktop/trash
description: Get back a file or folder you deleted in the Hippius Drive desktop app. Restore it from Trash within 30 days, delete it forever, empty Trash, or turn Trash off.
---

import Screenshot from '@site/src/components/Screenshot';

When you delete a file or folder in Hippius Drive, it goes to Trash first, and you have 30 days to put it back before we delete it forever. Trash is the same in all your apps: something you delete on the web or on your phone shows up here too, and the other way round.

:::info Before you start
- You are signed in to the desktop app. **Trash** is in the sidebar, under **FILES**.
- Trash holds files and folders from your own drives and from drives shared with you. A whole drive never goes to Trash.
:::

<Screenshot src="/img/desktop/trash/trash.png" alt="The Trash page: a line saying items in Trash are deleted forever after 30 days with a Trash settings link, an Empty Trash button, and a list of deleted files and a folder with their location, size, the date deleted, the days left in Deleted in, and Delete forever and Restore buttons on each row" dark raw />

## Move something to Trash, and undo it {#move-to-trash}

Choose **Move to Trash** in a file's or folder's menu, or select items and press Delete, or ⌘⌫ (Ctrl+Backspace). The app doesn't ask first. You'll see `Moved “<name>” to Trash` with an **Undo** button for a few seconds. Press **Undo** and the items go back where they were ("Put back").

A file that is still uploading can't go to Trash yet: **Move to Trash** is greyed out, and pointing at it says "Available when the upload finishes".

A file you delete from a synced folder in Finder, Explorer or your file manager also goes to Trash on Hippius, so you can restore it here (unless you turned on [Skip Trash when deleting](#skip-trash)).

<Screenshot src="/img/desktop/trash/moved-to-trash.png" alt="A folder in My Drive after a delete, with the message Moved Timeline.pdf to Trash and an Undo button at the bottom of the window" dark raw />

If **Undo** can't put an item back because something with the same name is there now, the item stays in Trash and the message tells you ("1 item stayed in Trash because its name is taken. Restore it from Trash.").

## How long items stay {#retention}

We delete items in Trash forever after 30 days. The **Deleted in** column shows how many days each item has left, then "Today". The line at the top of Trash says the same and links to **Trash settings**.

Items in Trash still use your storage until they are deleted forever. To free up space now, empty Trash or delete items forever.

## Restore an item {#restore-an-item}

1. Open **Trash** in the sidebar.
2. Find the item. **Search Trash** finds items by name, and when Trash holds items from more than one drive, a drive filter (**All drives**) narrows the list. **Location** shows where each item was.
3. Press **Restore** on its row. To restore several, select them and press **Restore** in the selection bar.

You're done when you see `Restored “<name>”`. Press **Show** on that message to open the folder it went back to.

If an item with the same name is already where it was, the **Name already used** dialog asks what to do: **Keep both** restores it under a new name, and **Skip** leaves it in Trash. With more than one clash, tick **Do this for all** to answer the rest the same way.

## Delete forever {#delete-forever}

Delete forever removes an item for good. You can't undo it, so the app always asks first.

- In Trash, press **Delete forever** on an item's row, or select items and use the selection bar.
- In your drives, skip Trash for one delete: hold Option (Alt on Windows and Linux) while the menu is open, so **Move to Trash** turns into **Delete forever**, or press Shift+Delete, or ⌘⌥⌫ (Ctrl+Alt+Backspace).

The dialog **Delete forever?** says `“<name>” will be deleted. This can't be undone.` (or "These N items will be deleted. This can't be undone." for several). Press **Delete forever**.

<Screenshot src="/img/desktop/trash/delete-forever.png" alt="The Delete forever dialog, which says Q3 Board Deck.pdf will be deleted and this can't be undone, with Cancel and Delete forever buttons" dark raw />

When you delete a screenshot or recording forever from your drives (not from Trash), and it has share links, the dialog also offers **Also turn off its links**, ticked. Leave it ticked to turn the links off too. Untick it and the links keep working. To turn off a capture's links once it is in Trash, revoke them on **Shared**, **Shared links**.

## Empty Trash {#empty-trash}

1. Open **Trash** and press **Empty Trash**.
2. The dialog **Empty Trash?** says "All N items in Trash will be deleted. This can't be undone." Press **Empty Trash**.

You're done when you see "Trash emptied" and the page says "Trash is empty".

## Trash in shared drives {#shared-drives}

When someone deletes from a shared drive, the item goes to that drive's Trash. If you are an Editor or a Manager of the drive, you see those items in your Trash and can restore them. Viewers can't delete, and don't see the drive's Trash.

- Only the drive's owner or a Manager can delete forever. For anyone else, **Delete forever** is greyed out with "Only the drive's owner or a manager can delete forever.", and **Empty Trash** leaves those items alone.
- In a shared drive, deletes always go to Trash, even with **Skip Trash when deleting** on.

## What Trash does not hold {#not-in-trash}

A whole drive never goes to Trash. **Delete from Hippius** in a drive's menu deletes the drive and everything in it for good, after you type its name. See [Stop syncing or delete a drive](/use/desktop/drive#stop-syncing-or-delete).

**Stop syncing on this device** doesn't delete anything, so nothing goes to Trash: your files stay online and on this computer.

## Links and Trash {#links}

Share links made from a file keep working while it is in Trash, and after you delete it forever, until you turn them off. Turn them off on the **Shared** page, under **Shared links**. See [Share links](/use/desktop/shared-links).

## Turn Trash off {#skip-trash}

If you'd rather delete for good every time, open **Settings**, **General**, and under **Files and links** turn on [**Skip Trash when deleting**](/use/desktop/settings#files-and-links). The setting says "Items you delete from your own drives are removed for good." From then on, every delete in the app asks first and can't be undone. A file you delete from a synced folder in Finder or Explorer is removed for good too, with no question. Deletes in shared drives still go to Trash.

Turn it off again to go back to Trash. The setting is for your account on this computer, so your other computers, your phone and the web keep their own.

## If something goes wrong {#errors}

| What you see | What it means | What to do |
| --- | --- | --- |
| "Couldn't load Trash" | The app couldn't read Trash from Hippius. | Check your connection and press **Try again**. |
| "Some drives' Trash couldn't be read." | Trash loaded for some drives but not all. | Press **Try again**. |
| "Couldn't restore it" | The restore didn't go through. | Try again. If it keeps failing, check your connection. |
| "Trash was partly emptied" | Some items couldn't be deleted. | Press **Empty Trash** again, or delete the rest one by one. |
| "Couldn't restore them. Try again.", "Couldn't empty Trash. Try again.", "Couldn't move it to Trash. Try again." or "Couldn't delete it. Try again." | The request didn't reach Hippius, so nothing changed. | Check your connection and do it again. |
