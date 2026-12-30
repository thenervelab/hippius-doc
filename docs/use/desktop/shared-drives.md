---
id: shared-drives
title: Shared drives
sidebar_label: Shared drives
slug: /use/desktop/shared-drives
description: Share a drive or a single folder from the Hippius Drive desktop app, invite people by email or with a link, set their role, manage or remove access, and open or sync drives other people share with you.
---

import Screenshot from '@site/src/components/Screenshot';

A shared drive lets a group of people work in the same encrypted files, each signed in to their own Hippius account. You can share a drive, or a single folder inside it, from the desktop app. You can open drives other people share with you from the network, or sync them to your computer.

Every drive belongs to one person, its owner. The owner pays for its storage and decides who gets in and what each person can do. You can manage the same shared drives in Hippius Drive on the web (drive.hippius.com) and in the mobile app.

:::tip A shared drive or a link?
A shared drive is for people who sign in and keep working in the same files with you. To send one file or folder to anyone, with no account needed, use a share link instead. See [Share files with a link](/use/desktop/shared-links).
:::

## Before you start {#before-you-start}

- To share a drive you own, you need the **Plus**, **Max** or **Scale** plan. On Free and Starter, the app shows "Sharing is available on Plus, Max and Scale plans." See [Storage & Plan](/use/desktop/billing).
- The app must be unlocked to send email invites and to show invite links. If it's locked, it asks for your unlock password.
- The person you invite needs a Hippius account. An email invite needs an account with that email address (Apple, Google or GitHub): they open it on drive.hippius.com and sign in with the address you invited. Someone who signs in with an access key has no email address, so they join with an invite link instead.
- Joining is free on every plan. The invite page tells people so: "Joining is free. The drive's owner pays for its storage."

## Who can do what {#roles}

When you let someone into a drive, you give them one of three roles:

| Role | What they can do |
|---|---|
| **Viewer** | Open and download files. |
| **Editor** | Open, download, upload and delete files. |
| **Manager** | Everything an Editor can do, plus invite people, change other people's roles, remove people, revoke links and approve email invites. |

A Manager helps you run the drive, but the drive stays yours. Nobody can change their own role (a member leaves instead), and nobody can change or remove the owner.

A single folder can be shared as **Viewer** or **Editor**. The drive's owner and its Managers look after who has it.

## How many people a drive holds {#people-limits}

How many people a shared drive holds depends on the owner's plan. The owner isn't counted.

| Owner's plan | People per shared drive |
|---|---|
| Free, Starter | Sharing not included |
| Plus | 3 |
| Max | 8 |
| Scale | 20 |

When a drive is full, the Share dialog says "This drive is full" with the count, for example "3 of 3 people, plus you. Upgrade your plan to add more." A Manager sees "Remove someone, or ask the owner to upgrade their plan." Links you've already shared let nobody new in until there's room. On a drive you manage for someone else, the owner's plan is the one that counts.

## Share a drive {#sharing-a-drive}

1. Open **My Drive** in the sidebar and find the drive under **Your folders**.
2. Open its menu (⋮) and choose **Share drive**.
3. In the Share dialog, choose **By email** to invite someone by their address, or **By link** to create an invite link and send it yourself.
4. Press **Done** when you're finished. Everything you did has already taken effect, so there's nothing to save.

<Screenshot src="/img/desktop/shared-drives/share-drive-menu.png" alt="My Drive in the desktop app with the menu of the Work drive open. The menu lists Open, Star, Pause syncing, Open in Finder, Share drive, Sync exclusions, Stop syncing on this device and Delete from Hippius" dark raw />

You're done when the person shows under **People with access**, or their invite shows as **Invite sent**. Once people have joined, the drive's row shows **Shared with** and the number of people, with **Manage access** beside it.

You can also start from the **Shared** page: open **Shared** in the sidebar, stay on the **Shared drives** tab, press **Share a drive**, pick one of your drives and press **Continue**. To share a new, empty drive, press **New drive** in the same picker, give it a name and press **Create drive**; the Share dialog opens straight away. A new drive lives on Hippius without a folder on your computer and shows as **Not synced here** until you choose **Sync to this computer** in its menu.

<Screenshot src="/img/desktop/shared-drives/share-a-drive-picker.png" alt="The Share a drive dialog: a list of your drives to choose from, a New drive button, and Cancel and Continue buttons" dark raw />

<Screenshot src="/img/desktop/shared-drives/share-dialog.png" alt="The Share dialog for the Work drive on the By email tab: a field to add people by email, and People with access listing your account address, marked (you), as Owner, then one Editor and one Viewer, with a Done button" dark raw />

### Invite people by email {#invite-by-email}

On **By email**, type an address, pick **Viewer** or **Editor**, and press **Send invite**. The invite is for that one person, works once and lasts 7 days. We put no key in the email, so a forwarded invite is useless to anyone else.

To add a Manager, invite them as an Editor, then change their role once they join. Or send them a Manager invite link (below).

If the app is locked, it asks for your unlock password first, then sends the invite. If you cancel, nothing is sent and the address stays in the box.

### Share with an invite link {#invite-link}

On **By link**, pick the role the link gives and how long it lasts, then press **Create link**. Press **Copy** and send the link yourself.

<Screenshot src="/img/desktop/shared-drives/share-dialog-link.png" alt="The Share dialog on the By link tab after a link is created: the invite link with a Copy button, a line saying Editor, Expires in 7 days, Up to 10 uses, and Create another link and Revoke" dark raw />

| Link | Who it lets in | How long it lasts |
|---|---|---|
| **Viewer** or **Editor** link | Up to 50 people, and no more than the drive holds | **24 hours**, **7 days**, **30 days** or **Never expires** (works until you revoke it) |
| **Manager** link | One person | 24 hours |

A new link starts on **7 days**.

:::warning Treat an invite link like a password
Anyone holding the full link can join. The secret that lets them in is the part after the `#`. The app hides that part on screen, but **Copy** copies the whole link. Send it only to the people it's meant for, and revoke it when you no longer need it.
:::

### Replace old links that carry the drive key {#replace-old-links}

Older invite links carry the drive's key in the part after the `#`, so anyone who ever held one holds the key, even after the link stops working. In **Manage access**, those links have an **Old invite link** badge. Open the link's menu and choose **Replace with a safer link**. The app makes a new link with the same role and the time it had left, copies it, and turns the old one off. Send the new link instead.

## Keys are delivered for you {#keys-are-delivered-for-you}

When you send an email invite to someone who already uses Hippius, we seal the drive's key into the invite, and they join as soon as they open it.

Someone new to Hippius needs the key delivered after they create their account. While you're signed in to the desktop app and it's unlocked, the app does this in the background, and the person joins shortly after. If the key couldn't go into the invite when you sent it, the app says "They may need approving when they open it." Your Managers' apps do the same, and so does drive.hippius.com while it's open and unlocked.

If nobody on your side is online, the invite waits and shows as **Opened**. To let them in yourself, find the invite in **Manage access** and press **Approve**.

## Share a single folder {#sharing-a-single-folder}

You can share one folder inside a drive you own or manage, such as the files for one client. The person sees that folder and everything in it, and nothing else, not even the drive's name.

1. Open the drive and find the folder.
2. Open the folder's menu and choose **Share**, then **Share folder**.
3. On **By email**, type their address, pick **Viewer** or **Editor** and press **Send invite**. Or on **By link**, pick the role and how long the link lasts (**24 hours**, **7 days** or **30 days**), press **Create link**, and send the link to the one person it's for.

<Screenshot src="/img/desktop/shared-drives/share-folder-dialog.png" alt="The Share dialog for the Projects folder on the By email tab, with the people who have access and a note that people with access to the whole drive can open this folder too" dark raw />

A Viewer can open and download what's in the folder. An Editor can also upload, rename and delete files inside it, but nothing outside it.

- Each folder invite is for one person. A folder link works once, for the first person who opens it, and lasts up to 30 days. Make one link per person.
- People who have the whole drive can open the folder too. They appear in the folder's list as "Has the whole drive", but you manage their access on the drive.
- You can't change someone's role on a folder they already have. Remove them and invite them again.

## Manage who has access {#manage-access}

Press **Manage access** beside a shared drive or folder. A side panel lists **People**, **Pending invites** and **Links**. On a big drive, search with "Search people, invites and links", or filter by Viewer, Editor or Folder access, and Active or Ended links.

<Screenshot src="/img/desktop/shared-drives/manage-access.png" alt="The Manage access side panel for the Work drive, listing People with their roles and an Invite button, active Links with a Copy button each and a New link button, and a Share button at the bottom" dark raw />

If you own the drive or are one of its Managers, you can:

- **Change someone's role** from the menu beside their name. Changes apply right away.
- **Remove someone** with **Remove access** in the same menu. They can't open the drive any more and it stops syncing to their computer. Files they already downloaded or synced stay on their computer.
- **Change which folders someone has**, for a person you gave single folders to, with **Change folders**. They must keep at least one folder; to take everything away, remove them.
- **Cancel an invite** that hasn't been accepted ("Cancel this invite?": the link in the email stops working), or **Approve** one that is waiting.
- **Copy or revoke a link.** A revoked link lets nobody new in, and people who already joined keep their access.
- **Invite more people** with **Invite**, or make a new link with **New link**.

Removing someone, cancelling an invite, revoking a link and lowering someone's role each ask you to confirm in the row. When you move a Manager to another role, the invite links they created stop working too.

Viewers and Editors see **Who has access** instead, with the same list and nothing to change.

If the panel says "Links are locked. Enter your unlock password to show and copy them.", enter your unlock password.

## Join a drive someone shared with you {#joining}

1. Open the invite link, or the link in your invite email. It opens on drive.hippius.com.
2. Sign in with the address the invite was sent to, and unlock if asked.
3. Press **Join drive** (or **Join folder**).

You're done when the page says "You joined" with the drive's name. The drive then shows in the desktop app on the **Shared** page, under **Shared with you**. If the page says "Waiting to join", the owner or a Manager still has to approve you: keep the page open or come back to the link later.

Joining from the Drive web app works the same way. See [Shared drives in the Drive web app](/use/drive/web/shared-drives).

## The Shared page {#drives-shared-with-you}

**Shared** in the sidebar, on the **Shared drives** tab, lists everything that's shared: your own drives you've shared, and the drives and folders other people invited you into. Use the filter menu ("Filter shared drives") to show **All**, **Shared with you** or **Shared by you**. **Total size** shows the size of what's listed.

<Screenshot src="/img/desktop/shared-drives/shared-with-me.png" alt="The Shared page on the Shared drives tab: a drive you own and share, drives and a folder other people shared with you with their role, Total size at the top, a filter menu and a Share a drive button" dark raw />

Until anything is shared, the page says "A place for teamwork" and offers **Share a drive**. If the list can't load, the page says so and offers **Try again**, and it loads again by itself once you're back online.

A drive someone shared with you shows its name, your role, who shared it, how many people are in it and its size. From its row you can:

- **Open it.** Click the row to browse the drive from the network. Nothing is downloaded until you download a file.
- **Sync it.** Choose **Sync to this computer** in the row's menu and pick a folder. From then on it syncs like your own folders, and the row shows **Synced here**.

What you can change depends on your role. Anything you upload counts toward the owner's storage, not yours. Editors and Managers can move files into or out of a shared drive with **Move to…**. Moving a shared folder to another drive turns off its links and members, and only the owner or a Manager can do it. See [Moving files and folders](/use/desktop/drive#moving-files-and-folders).

In a shared drive, the **Added by** column shows who put each file there. Files added before we started recording this show as **Owner**; the **Added by** filter lists them as **Not recorded (shown as Owner)**.

If the owner's account runs into a billing limit, the drive is marked **Frozen** ("This drive is frozen. Files can be opened but not changed."). You can still open and download files, but nobody can change anything until the owner sorts out their plan.

A folder shared with you on its own gets its own row, marked **Folder in a drive**. Click it to open the folder. A single folder can't be synced to your computer, so you always open it from the network.

## Leave a shared drive {#leaving}

- On the **Shared** page, open the drive's menu and choose **Leave drive**.
- If you sync the drive, you can also choose **Leave shared drive** from its menu in **My Drive**.
- For a folder shared with you on its own, choose **Leave folder**. You also lose any other folders of the same drive shared with you.

You lose access to its files and the drive stops syncing. Anything already on this computer stays. The owner can invite you again. You can also leave from the bottom of the **Manage access** or **Who has access** panel.

## Sharing and your plan {#plans}

Sharing a drive or folder, sending email invites, creating invite links and approving invites need the **Plus**, **Max** or **Scale** plan. See [How many people a drive holds](#people-limits).

On Free and Starter, the Share dialog still opens, but an upgrade prompt stands in for the parts that add people. On the **Shared** page, **Share a drive** carries a **Plus** label. **Upgrade plan** takes you to [Storage & Plan](/use/desktop/billing). Drives other people share with you open on any plan. Anyone who already has access to your drives keeps it, and you can still see and remove them.

If you cancel or move down to a plan without sharing, shared drives you own keep everyone in them, but you can't invite anyone new.

<Screenshot src="/img/desktop/shared-drives/upgrade-card.png" alt="The Share dialog on a plan without sharing: a card says Sharing is available on Plus, Max and Scale plans, with an Upgrade plan button, above the people who already have access" dark raw />

## If something goes wrong {#errors}

| What you see | What it means | What to do |
| --- | --- | --- |
| "Sharing is available on Plus, Max and Scale plans." | Your plan doesn't include sharing. | Choose Plus, Max or Scale on [Storage & Plan](/use/desktop/billing). |
| "This drive is full" | The drive holds as many people as the owner's plan allows. | Remove someone, or upgrade the owner's plan. |
| "Nothing was sent. This drive is full." | The invite was refused because the drive is full. | As above, then send the invite again. |
| "This person already has access to the whole drive." | They're already a member. | Nothing to do, or change their role in **Manage access**. |
| "This person already has access to this folder, a folder inside it, or a folder around it." | They already have this folder through another share. | Change their folders in **Manage access** instead. |
| "Links are locked. Enter your unlock password to show and copy them." | The app is locked. | Enter your unlock password. |
| "Shared drives aren't available on your server yet." | Sharing is switched off on the server you use. | [Contact us](/use/help-support). |
| "This invite has expired" (on drive.hippius.com) | The invite ran out, was used up or was cancelled. | Ask whoever sent it for a new one. |
| "This invite link is not valid" (on drive.hippius.com) | The link was copied incompletely. | Ask for the link again and copy all of it. |

## Where to next {#where-to-next}

- [My Drive](/use/desktop/drive): your drives, sync folders and files.
- [Share files with a link](/use/desktop/shared-links): share with someone who has no Hippius account.
- [Storage & Plan](/use/desktop/billing): the plans that include sharing.
