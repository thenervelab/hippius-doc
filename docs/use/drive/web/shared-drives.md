---
id: shared-drives
title: Shared drives
sidebar_label: Shared drives
slug: /use/drive/web/shared-drives
description: Work on the same files with your team from the Hippius Drive web app (drive.hippius.com). Invite people by email or link as Viewer, Editor or Manager, join a drive, remove members or leave. Plus 3, Max 8, Scale 20 people per drive.
---

import Screenshot from '@site/src/components/Screenshot';

Work on the same files as your team. A shared drive is a drive in your Drive that people with a Hippius account can open, with the role you give them. We keep it end-to-end encrypted, so only the people you let in can read it. This page covers the Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com).

To send someone a file or folder to look at, with no account needed, use a [share link](/use/drive/web/share-links) instead.

## Before you start {#before-you-start}

- The owner is on Plus, Max or Scale. On Free or Starter, **New shared drive** shows "Shared drives need Plus or higher" with **See plans**. To change your plan, see Storage & Plan {/* link-todo: /use/drive/web/storage-and-plan */}.
- There's room in the drive. Each plan allows a set number of people per drive, besides you, the owner:

  | Plan | People per shared drive |
  |---|---|
  | Plus | 3 |
  | Max | 8 |
  | Scale | 20 |

  Free and Starter can't share a drive. If you move to a smaller plan, nobody already in a drive loses access, but you can't add anyone new until there's room.
- Your Drive is unlocked with your unlock password {/* link-todo: /use/drive/web/unlock-password */}. Inviting someone hands them the drive's key, which only your unlocked browser holds.
- The person you invite needs a Hippius account and their own unlock password. They join on drive.hippius.com. An email invite must be opened with the address it was sent to.
- Joining is free. The drive's owner pays for its storage, and files that members upload count toward the owner's plan.

## Who can do what {#roles}

| Role | What they can do |
|---|---|
| Viewer | Open and download files. |
| Editor | Open, download, upload and delete files. |
| Manager | Everything an Editor can do, plus invite and remove people. |
| Owner (you) | Everything, including deleting the drive. |

When an Editor deletes something, it goes to that drive's Trash. Only the owner or a Manager can delete forever or empty the drive's Trash. See Trash {/* link-todo: /use/drive/web/trash */}.

## Make a shared drive {#new-shared-drive}

1. In the sidebar, open **Shared**. The tab **Shared drives** lists every drive shared with you or by you.
2. Press **New shared drive**.
3. Type a **Name**. Under **Invite people**, add emails separated by commas, and choose a **Role** (**Editor** or **Viewer**). You can also leave it empty and invite people later.
4. Press **Create**. If you added nobody, the drive's Share dialog opens next so you can invite people by email or with a link.

You're done when you see `Created "<name>"`, or `Created "<name>" and invited 2 people` (with your count), and the drive is in the list. We email an invite to the people you added. If some invites fail, the message names the addresses; invite them again from the drive's Share dialog.

To share a drive you already have, press **Share a drive you already have** in the same dialog and pick it from your drives.

<Screenshot src="/img/drive-web/shared-drives/shared-drives-empty.png" alt="The Shared drives tab before you have any shared drives: A place for teamwork, with a New shared drive button and a How shared drives work link" dark raw />

<Screenshot src="/img/drive-web/shared-drives/shared-drives-rows.png" alt="The Shared drives tab with three drives, each with its owner and your role, the number of members, size and date, and a New shared drive button at the top right" dark raw />

## Share a drive you already have {#share-a-drive}

1. In **My Drive**, open the menu on the drive and choose **Share drive**.
2. The `Share "{name}"` dialog opens with two tabs, **By email** and **By link**.

### Invite by email {#invite-by-email}

Type an address in the **Add people by email** field, choose **Viewer** or **Editor** in the menu next to it (its accessible name is "Access for the person you invite"), and press **Send invite**. Each person gets an invite of their own.

By email you can give **Viewer** or **Editor**. To make someone a Manager, invite them as an Editor, then change their role in the list below.

They can join once they open the invite while Hippius Drive is open and unlocked in your browser, because that is where the drive's key comes from. If you can't wait, press **Approve** next to them under **People with access** in this dialog, or on their row under **Pending invites** in the drive's **Members** tab.

If our mail service refuses an invite, we cancel it and the dialog offers **Create invite link**, so you can send a link yourself.

### Invite with a link {#invite-links}

On **By link**, choose **Access** (the role the link gives) and when it expires under **Link expires**: **1 day**, **7 days** (the default), **30 days** or **Never**. Press **Create link**, then copy it and send it.

- Anyone with the link can join until it expires or you revoke it, up to 50 people.
- A Manager link works once and expires in 24 hours.
- The drive's people limit still applies: when the drive is full, the link lets nobody new in.

<Screenshot src="/img/drive-web/shared-drives/share-dialog-email-link.png" alt="The Share dialog for a drive on the By link tab: Access set to Editor, Link expires set to 7 days, a Create link button, and the people with access with their roles" dark raw />

## Share one folder {#sharing-a-single-folder}

Let someone into one folder and keep the rest of the drive private. On the folder's menu:

- **Invite people** invites an account into that folder only, with a role. Only the drive's owner or a Manager sees it.
- **Share** makes a public [share link](/use/drive/web/share-links) that anyone can open with no account. That is a different thing.

A folder invite link works once, for the first person who opens it, and lasts up to 30 days (7 days by default).

## Join a shared drive {#joining}

When someone invites you, you get an email or a link that opens on drive.hippius.com. Joining costs you nothing.

1. Open the invite. You see "You're invited to a shared drive" (or "a shared folder") and "Joining is free. The drive's owner pays for its storage."
2. If you're signed out, press **Sign in to join** and sign in with the account the invite was sent to. Then press **Unlock to continue** and enter your unlock password. If you have no unlock password yet, the card says "Set an unlock password to join": press **Set unlock password**. If you use the desktop app with this account, set it there instead, then open the invite link again.
3. Press **Join drive** (or **Join folder**).

You're done when you see "You joined \{name\}" and the drive opens. It's in **Shared**, tab **Shared drives**.

If you see "Waiting to join", the owner's browser needs to hand over the drive's key: you'll join as soon as they approve, so keep the page open or come back to the link later. The page shows your invite key fingerprint. If the owner asks before approving, read it out: they should see the same account and fingerprint. You can find it any time in Settings, Security, **Invite key** {/* link-todo: /use/drive/web/settings */}.

<Screenshot src="/img/drive-web/shared-drives/invite-page.png" alt="The You're invited to a shared drive page: it says joining is free and the owner pays for storage, shows the drive's name and who invited you, and has a Join drive button" dark raw />

## Manage members {#members}

See who's in your drive and change it at any time. Open the drive and choose the **Members** tab, or choose **Manage access** from the drive's menu. Owners and Managers can change things here; everyone else sees who has access.

- People with access: change someone's role, or remove them ("Remove this member", **Remove**). Someone you remove loses access straight away.
- **Pending invites**: email invites nobody has used yet. When an invitee has opened theirs and is waiting, press **Approve** on that invite's row. Cancel one with "Cancel the invite to \{address\}?" and **Cancel invite**.
- **Invite links**: each link's role, expiry and uses left. **Revoke** ends a link. **Replace link** swaps an old link that carries the drive's key for one that doesn't.

Search with "Search people, invites and links".

<Screenshot src="/img/drive-web/shared-drives/members-tab.png" alt="The Members tab of a shared drive: the people with access with their roles and Remove buttons, Pending invites with a Cancel button, and Invite links, locked until you enter your unlock password, with a New invite link button and Revoke" dark raw />

## Leave a shared drive {#leave}

1. In **Shared**, tab **Shared drives**, open the menu on the drive and choose **Leave drive** (or **Leave folder** for a folder shared with you).
2. In "You're about to leave \{name\}", press **Leave drive** (or **Leave folder**).

You lose access to the drive and anything added to it later. Files you already downloaded stay on your device. To come back, ask for a new invite.

The owner doesn't leave their own drive: they delete it, which can't be undone because a drive never goes to Trash.

## Errors and limits {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Shared drives need Plus or higher" | Your plan is Free or Starter. | Press **See plans** and choose Plus, Max or Scale. |
| "This drive is full" with "N of M people, plus you. Upgrade your plan to add more." | The drive has as many people as your plan allows. | Remove someone, or move to a bigger plan. |
| "This drive is full" with "The owner's plan allows N people. Ask the owner to remove someone or upgrade their plan." | You tried to join a full drive. | Ask the owner. |
| "This invitation was sent to a different email address." | You're signed in with another account. | Sign out and sign in with the invited address. |
| "This invite has expired" | It ran out, was used up or was cancelled. | Ask whoever sent it for a new one. |
| "This invite link is not valid" | The link was copied incompletely. | Copy the whole link again, or ask for a new one. |
| "This address was invited to this drive a few minutes ago. Try again in \{wait\}." | You invited this address a few minutes ago. | Wait, or send an invite link. |
| "You've sent too many invites to this address today.", "You've sent too many invites in the last hour.", "You've sent too many invites today." or "This drive has sent too many invites today." | Email invites are rate limited. | Wait the time shown, or press **Create invite link** and send it yourself. |
| "Your Drive is locked. Unlock it to invite people." | Inviting needs your unlock password. | Unlock your Drive. |

## Where to next {#where-to-next}

- [Share links](/use/drive/web/share-links): send a file or folder to anyone, no account needed.
- [Shared drives in the desktop app](/use/desktop/shared-drives) and [on your phone](/use/mobile/shared-drives).
