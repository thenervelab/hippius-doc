---
id: limits
title: Limits and errors
sidebar_label: Limits and errors
slug: /use/drive/web/limits
description: Every limit in the Hippius Drive web app (drive.hippius.com) in one place, with the exact message you see when you reach it and what to do next. Upload size, names and paths, storage, Trash, previews, downloads, search, moves, recordings, share links, shared drives, unlock password, sign-in and rate limits.
---

Here is every limit in the Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com), the message you see when you reach it, and what to do next. Search this page for the message on your screen, whether you're reading it yourself or an agent is working for you.

Messages are quoted exactly as the app shows them. Parts in braces, like `{name}`, are filled in for you.

## Uploads, names and folders {#uploads}

If an upload is refused, the reason is in this table.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| File size in the browser | 100 MB per file. Screen recordings made in the browser aren't limited. | "N files exceed the 100 MB limit" in the upload dialog, or "File too large: 100 MB max." | Upload large files with the desktop app. |
| Files per upload | No limit. Files go up one at a time. | None | None |
| Folder depth | 64 levels | An error that starts "Invalid filename:" and mentions the depth. | Move the files into a shallower folder, then upload. |
| Name of an uploaded file or folder | 255 bytes per name (fewer characters for accented letters, emoji or non-Latin scripts) | An error that starts "Invalid filename:". | Shorten the name. |
| Name of a folder you make with **New folder** | 100 characters, without `/ \ : * ? " < > \|` | "Folder name must be 100 characters or fewer", or `Names can't contain / \ : * ? " < > \|` | Shorten the name, or remove those characters. |
| Path length | 4,096 characters for the whole path | An error that starts "Invalid filename:". | Use shorter folder names or fewer levels. |
| A name that's already taken | One item per name in a folder | "\{name\}" already exists in this folder. Or "A file with this name already exists in this folder. Rename your file and try again." | Rename the file and upload again. Uploads never replace a file. |
| Names that differ only in capitals | "a.txt" and "A.txt" can't sit in the same folder | "a.txt" and "A.txt" can't both be uploaded. Names can't differ only in capital letters. | Rename one of them. |
| Locked Drive | Uploads need your unlock password | "Locked. Unlock to upload." | Unlock your Drive with your unlock password, then try again. |
| Signed out | Uploads need a live session | "Session expired. Sign in again." | Sign in again. |
| Connection | | "Network error. Try again." | Check your connection and try again. |

Uploading, naming and moving files are explained on Your files {/* link-todo: /use/drive/web/files */}.

## Storage and plans {#storage}

What happens when you run out of room or have no plan.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| Your plan's storage | Free 10 GB, Starter 500 GB, Plus 2 TB, Max 10 TB, Scale 25 TB | "You're out of storage" with **View plans**, or "You're over your plan's storage" with "Uploads are paused, your files stay available." | Upgrade, or free up space. Items in Trash still count until you delete them forever. |
| Uploads while you're over your storage | Uploads pause; your files stay available | In **+ New**, **Upload files** and **Upload folder** are greyed out. Dropping files opens "You're over your free storage" or "You're over your plan's storage" with **Upgrade**. | Press **Upgrade**, or free up space. |
| No plan | No storage at all | "You don't have a subscription plan". We permanently delete files already uploaded after 30 days without a plan. | Choose a plan in Storage & Plan. |
| Access key account | No free storage | "You need a plan to store files" | Choose a plan before your first upload. |
| Over the Free plan | 10 GB | "You're over the 10 GB free tier" | Choose a plan, top up so the automatic move can be paid, or delete files. |
| Someone else's shared drive is full | The owner's plan | "This drive's owner is out of storage. Ask them to free up space or move to a larger plan." | Ask the drive's owner. |
| Storage cap on Max and Scale | 20 TB (Max) or 50 TB (Scale) by default, and you can change it | "Uploads are paused" with "Your Drive has reached its storage cap." | Raise the cap, upgrade, or free up space. |
| Card top up | $10 to $10,000 per payment | "Paying by card starts at $10." | Enter at least $10. |
| Other top ups | BTC from $20, USDC $5 to $10,000, TAO from $20 | The dialog shows the minimum under the amount. | Enter at least the minimum. |

Plans, payments and what happens without a plan are explained on [Storage & Plan](/use/drive/web/storage-and-plan).

## Trash {#trash}

Deleted something by mistake? We keep it in Trash for 30 days.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| How long Trash keeps items | 30 days, then we delete them forever | "Files are permanently deleted after 30 days." at the top of Trash | Restore what you need before then. |
| Storage | Items in Trash still count toward your plan | None | Delete forever or empty Trash to get the space back. |

How Trash works is on Trash {/* link-todo: /use/drive/web/trash */}.

## Previews and downloads {#previews-and-downloads}

A file that's too big to preview can still be downloaded.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| Videos that stream in your browser | No size limit | None | None |
| Images, and videos that can't stream (some private windows, after a hard reload) | 200 MB | "File is too large to preview, use download instead." | Download the file. |
| SVG images | 5 MB | "This SVG is too large to preview" | Download the file. |
| PDF | 100 MB, first 1,000 pages shown | Same message | Download the file. |
| PowerPoint (PPTX) | 40 MB, first 300 slides shown | Same message | Download the file. |
| Word (DOCX) and HTML | 25 MB | Same message | Download the file. |
| Excel (XLSX) and CSV | 20 MB, up to 50,000 rows and 1,000 columns shown | Same message | Download the file. |
| Plain text and JSON | 2 MB | Same message | Download the file. |
| Markdown | 1 MB | Same message | Download the file. |
| Folder download in a browser that can't save one large file | Split into 500 MB parts | "Downloaded \{folder\} in N parts, because this browser can't save one download that large. The desktop app saves it in one go." | Nothing: every part is there. Unzip them all. |
| A download that drops | Can resume | "The connection dropped. Resume carries on from where it stopped." | Press **Resume** in the transfers panel. |

Previews and downloads are explained on Your files {/* link-todo: /use/drive/web/files */}.

## Finding and organising files {#organising}

Searching, starring and moving have these limits.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| Search | At least 3 characters | "Type at least 3 characters to search" | Type more of the name. |
| Starred | Up to 1,000 items | "You can star up to 1,000 items. Unstar some to add more." | Unstar items you no longer need. |
| Moves to another drive | Up to 2,000 files and 100 folders at once | "Up to 2,000 files can move to another drive at once. Move fewer items" or "Up to 100 folders can move to another drive at once. Move fewer items" | Move in smaller batches. |
| Large files moving to another drive | Each file up to 500 MB in the browser | "Files over 500 MB can't be moved to another drive in the browser" | Move it with the desktop app. |
| Drives | A drive itself can't move | "Drives can't be moved" | Move the folders inside it instead. |

## Screen recordings {#recordings}

The Free plan includes a set number of recordings. Paid plans record with no time limit.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| Recordings on the Free plan | 25 | "You've used your 25 free recordings" with "Upgrade your plan to record more, or delete an older recording." | Press **Upgrade**, or **Open Captures** and delete an older recording. |
| Length of a recording on the Free plan | 5 minutes, with a small Hippius mark | "Free recordings carry a small Hippius mark and stop at 5 minutes." | Move to a paid plan to record longer. |

## Share links and comments {#share-links}

These apply to the links you send and the comments people leave on them.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| File size for a link | 5 GB | "File too large to share (max 5.0 GB)." | Share a folder that holds it instead. |
| Storage a file link uses | Another full copy of the file, for each link, while it's live | None | Revoke links you no longer need. |
| Link password | At least 8 characters | "Use at least 8 characters." | Use a longer password. |
| Links per file | Up to 100 live links, the first one included | "A file can have up to 100 links. Revoke one to add another." | Revoke links you no longer need. |
| Allow and block lists | Up to 500 entries each | "Each list takes up to 500 entries." | Use a domain instead of single addresses. |
| Saved NDAs | Up to 50 | "Your saved NDAs are full." | Delete saved NDAs you don't use. |
| NDA text on one link | 64 KB | "The text is too long." | Shorten the text. |
| Link expiry on a date | About 2 hours to just under a year ahead | Days outside the range can't be picked. | For longer, choose **Never** and turn the link off yourself. |
| Comments | Up to 2,000 characters each, and 500 per link | "That comment is too long. Try a shorter one." or "This link has reached its limit of 500 comments." | Shorten it. The link's owner can delete old comments. |
| Commenting fast | Rate limited | "You're commenting too fast. Wait a moment and try again." | Wait a moment. |
| Email codes on a link that asks for email | Rate limited | "Too many codes were asked for. Try again later." | Wait, then ask for a new code. |
| NDA tries | Rate limited | "Too many tries. Wait a minute and try again." | Wait a minute. |
| Folder link page | Lists up to 10,000 files | None | Search the folder, or press **Download all**. |

How links work is on Share links {/* link-todo: /use/drive/web/share-links */}.

## Shared drives and invites {#shared-drives}

Plus and up let you share a drive with other people.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| People per shared drive | Plus 3, Max 8, Scale 20, not counting the owner. Free and Starter can't share a drive. | "This drive is full" or "Shared drives need Plus or higher" | Remove someone, or move to a bigger plan. |
| Invite link uses | Up to 50 people per drive link. Folder links and Manager links work once. | "This invite has expired" | Ask for a new invite. |
| Invite link expiry | 1 day, 7 days, 30 days or Never. Folder invites up to 30 days; Manager links 24 hours. | "This invite has expired" | Ask for a new invite. |
| Email invites | Rate limited per address, per hour, per day and per drive | "This address was invited to this drive a few minutes ago.", "You've sent too many invites to this address today.", "You've sent too many invites in the last hour.", "You've sent too many invites today." or "This drive has sent too many invites today.", each followed by "Try again in \{wait\}." | Wait the time shown, or press **Create invite link** and send the link yourself. |

How shared drives work is on Shared drives {/* link-todo: /use/drive/web/shared-drives */}.

## Account and security {#account}

We use these limits to protect your account. We can't reset your unlock password, so keep your recovery seed safe.

| Limit | Value | What you see | What to do |
|---|---|---|---|
| Unlock password | At least 10 characters, and the meter must read **Strong** | The meter reads **Too short**, **Weak** or **Almost there**, and the button stays off. | Make it longer and add another unrelated word until the meter reads **Strong**. |
| Unlocked tab | Locks again after 5 minutes in the background, on every reload, and in every new tab or window | "Your Drive is locked again after 5 minutes in the background. Enter your unlock password." | Press **Unlock** and enter your unlock password. |
| Sign-in | Lasts 30 days | Drive asks you to sign in again, or an upload shows "Session expired. Sign in again." | Sign in again. |
| Email codes when you add an email sign-in method | Expire after 15 minutes | "We sent a code to \{address\}. It expires in 15 minutes." | If it ran out, ask for a new code. |
| Recovery with your recovery seed or access key | Rate limited | "You've hit the rate limit for recovery operations. Please wait a few minutes and try again." | Wait a few minutes. |
| Changes to sign-in methods | Rate limited | "Too many attempts. Try again in an hour." | Try again in an hour. |
| Codes to confirm deleting an account that signs in with email | Up to 3 an hour | "Too many codes requested. Try again in an hour." | Try again in an hour. |
| Attachment on a support ticket | 1 MB per file (PNG, JPEG, GIF, WebP, PDF or text). Large photos are made smaller. | "This file is over 1 MB. Attach a smaller file." or "This picture can't be made smaller than 1 MB. Attach a smaller one." | Attach a smaller file. |

Your unlock password and recovery seed are explained on Unlock password {/* link-todo: /use/drive/web/unlock-password */}, and sign-in methods and account deletion on Settings {/* link-todo: /use/drive/web/settings */}.
