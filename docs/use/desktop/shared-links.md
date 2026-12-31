---
id: shared-links
title: Share files with a link
sidebar_label: Share links
slug: /use/desktop/shared-links
description: Share a file or folder from the Hippius Drive desktop app with a link that anyone can open, choose when it expires, add a password or rules, see who opened it, and turn links off again.
---

import Screenshot from '@site/src/components/Screenshot';

A share link lets anyone open a file or folder in their browser, no Hippius account needed. You choose when the link expires and whether it needs a password. On a paid plan you can also add rules, such as view only or an NDA, and see who opened it.

Links open in Hippius Drive on the web (drive.hippius.com). Every link you make is listed on the **Shared** page, on the **Shared links** tab, where you can copy it again, change when it expires, or turn it off.

Screenshots and recordings get a link of their own. See [Share links for captures](/use/captures/share-links).

<Screenshot src="/img/desktop/shared-links-overview.png" alt="The Shared links tab: a Your links table with each link's name, address, an Insights button, views, comments, when it was created and when it expires, and a History list below" dark raw />

:::tip A link or a shared drive?
A share link gives anyone who has it a view of one file or folder, no account needed. To work in the same files with other people, each signed in with a role (Viewer, Editor or Manager), share a drive instead. See [Shared drives](/use/desktop/shared-drives).
:::

## Before you start {#before-you-start}

- You're signed in to the desktop app.
- You have room in your storage. A file link uploads a new encrypted copy of the file, and that copy counts toward your storage. If you're full, the app tells you so instead of making the link. See [Storage & Plan](/use/desktop/billing).
- Making a link, setting a password and choosing an expiry work on every plan, Free included. Rules (view only, watermark, NDA, ask for email, allow list, links per person), insights, comments and reactions need a paid Drive plan (Starter or higher).
- Some actions need your Drive unlocked, such as copying a link the app has to unlock first, or turning on **Ask for email**. The app asks for your unlock password when it needs it.

## Share a file or folder with a link {#creating-a-share}

1. In **My Drive** (or any drive), find the file or folder.
2. Right-click it, or open the menu (⋮) on its row. Choose **Share**, then **Share via link**. (When **Share via link** is the only share item, it's in the menu directly.)
3. The **Share link** dialog opens (**Share folder link** for a folder). Under **Expires**, choose **Never**, **1 day**, **7 days** or **30 days**. A new link starts on **7 days**.
4. To lock the link, turn on **Require a password** (see [Add a password](#requiring-a-password)).
5. Choose the switches you want, if the dialog offers them: **Insights**, **Comments**, **Reactions**, and **Show a preview in chats** for pictures and videos.
6. Press **Create share link**. The dialog shows "Encrypting…", "Uploading…" and "Finishing up…" while it works.

You're done when the dialog shows the link in a field with **Open in browser** and **Copy link**. The link is already copied to your clipboard, and it works straight away. Press **Done** to close the dialog.

<Screenshot src="/img/desktop/shared-links/share-link-made.png" alt="The Share link dialog after a link is made: the link in a field with open and copy buttons, Expires choices Never, 1 day, 7 days and 30 days with 7 days picked, switches for Insights, Comments and Reactions, More settings, Revoke link and Done" dark raw />

After the link is made, the same dialog also shows the expiry and switches, **More settings** (the link's rules, links per person and emails), and **Revoke link**.

If the file or folder already has a live link, **Share via link** first shows "This file already has a link" (or "This folder already has a link"), with the link, **View insights**, **Create a new link** and **Manage in Shared Links**. **Create a new link** makes a separate link; the one you already have keeps working.

**Copy link** in a file's menu copies a link the file already has. It never makes a new one.

### Links the app makes for you

Some links are made in one press, without the dialog: **Copy link** on a recent upload in the menu bar (tray) panel, **Create link** in a capture's Insights on the Captures page, and links made after a screenshot or recording. These are public and last as long as **Links expire after** says, in **Settings**, **General**, **Files and links**: **1 day**, **7 days**, **30 days** or **Never**. It starts on **Never**, so these links work until you revoke them. This setting does not change the **Share link** dialog, which starts on **7 days**.

### Add a password {#requiring-a-password}

Turn on **Require a password** before you press **Create share link**. The app fills in a strong password for you, and you can change it. It needs at least 8 characters. Press **Copy password** to copy it.

:::warning Copy the password now
We show the password once, in this dialog. We don't keep it, so nobody can recover or change it later. Send it to the person separately from the link, for example in a different app. If you lose it, revoke the link and make a new one.
:::

The **Show a preview in chats** switch is only in the dialog where you make the link, before and right after you press **Create share link**. Once you close that dialog, the only way to remove the preview is to revoke the link.

A password link never gets a chat preview, can't have comments (they could only be read on the link's page, so the dialog says "Comments are off for password links."), and can't have an NDA.

### Share a folder {#sharing-a-folder}

Choose **Share via link** on a folder to share everything in it. Expiry and password work the same way as for a file.

:::info A folder link shows the folder as it is now
"Recipients can browse the folder and download files. The link always shows the current contents." Anything you add later is visible to everyone who has the link. If you want a fixed set, share single files instead.
:::

A link to a folder in your drives uploads nothing, so it uses no extra storage. A folder from outside your drives (shared from Finder or your file manager) is uploaded as a copy: later changes don't reach the link, and we remove the copy when the link expires or you revoke it.

Recipients can browse subfolders, preview files, download one file, or download the whole folder as a zip.

:::warning Replace old folder links
Older folder links carry your drive's key, so anyone who ever had one keeps that key, even after the link stops working. A new folder link opens only that folder's files. On the **Shared links** tab they have an **Old link** badge. Choose **Reshare with a safer link** in the row's menu: the app makes a new link to the same folder and turns the old one off. Send the new link instead.
:::

## Control what people can do {#control-what-people-can-do}

A file link can do more than hand over the file. You can let people look without taking a copy, put their email on every page of a PDF, ask them to accept your terms first, and pick the day the link stops working. These are the link's rules.

To find them, press **More settings** in the **Share link** dialog once the link is made (the back arrow returns you). Later, open the link's Insights and press the gear at the top (**Link settings**). Each rule says whether it's on. Click one to change it. Changes apply straight away and the link stays the same, so there's nothing to send again.

Most rules are for file links. A folder link has an expiry, a password if you set one when you made it, and the rules for asking for an email, the allow list and an NDA, behind the gear in its Insights.

The rules need a paid Drive plan. On the Free plan a rule shows an upgrade prompt instead. You can turn a rule off on any plan.

### Choose the day a link ends {#choose-the-day-a-link-ends}

A file link's **Expiry** rule offers **24 hours**, **7 days**, **30 days**, **Until I revoke it** and **On a date**. Pick a day and the link works until the end of that day, on this computer's clock. The day can be from 2 hours to a year away. For anything longer, choose **Until I revoke it**.

### Make a link view only {#make-a-link-view-only}

Open the **Download** rule and turn off **Allow download**. People can still open the file in their browser, but the download buttons are gone. View only discourages copying but can't prevent it: the viewer's browser holds the file to show it, and anyone can take a screenshot. Unless you've set the watermark yourself, a PDF on a view only link also gets the watermark.

### Put a watermark on a PDF

The **Watermark** rule writes each viewer's email and the date across every page of a shared PDF, so a screenshot carries it too. When the viewer isn't known, it reads *Viewed* and the date. Watermarks are for PDFs only.

### Ask people to accept an NDA {#ask-people-to-accept-an-nda}

Open the **NDA** rule, turn on **Ask to accept an NDA**, write or paste your terms and press **Save**. Anyone who opens the link reads your text first, ticks that they agree, and can type their name before the file opens.

**Save to my NDAs** keeps the text in your account for next time; **Choose a saved NDA** fills the box from one, and **Manage saved NDAs** renames or deletes them. The link keeps its own copy of the text, so changing a saved NDA later never changes a link that already uses it.

To see who accepted, open the link's Insights and choose the **NDA** tab. An acceptance of text you've since changed says **Earlier text**. **Export** saves every acceptance as a CSV file, and **Record** on a row saves one acceptance as a text file with the full text and its SHA-256 fingerprint. Export before the link expires: after that, acceptances can't be listed.

Your text is encrypted with the link's key, so we can't read it. A typed name isn't checked, so an acceptance shows that someone with the link agreed, not who they are.

### Ask for an email {#ask-for-an-email}

Turn on **Ask for email** and people must confirm an email address before the link opens: they type it, we email them a code, and they enter it. A PDF watermark then shows their email. It works on file and folder links, and needs your Drive unlocked to turn on.

### Choose who can get in {#allow-list}

The **Allow list** rule decides which email addresses may open the link. Add emails or whole domains (such as `company.com`) to **Only allow**, and anyone else is turned away. Add some to **Block** to keep specific people out. Saving the lists turns on **Ask for email** for you.

### Give each person their own link {#links-per-person}

Under **More settings**, **Links per person** lets you type names or emails, and each person gets their own link to the same file. You can copy one, copy them all, or revoke one person's link while the others keep working. We never send these links; you choose how to share them.

## Manage your links {#manage-your-links}

Open **Shared** in the sidebar, then the **Shared links** tab. **Your links** lists every live link on your account, including links made on another computer or in the browser. Press the refresh button to read the list again.

Open a row's menu for these actions:

- **Copy link** copies the full link. You'll see "Link copied" with a reminder: "Share the whole link. The part after # is its key." A link made on another device may not be copyable here ("The link can only be copied from the device that created it."). A password link still needs the password you set.
- **Change expiry**: **Never**, **1 day**, **7 days** or **30 days**. The new expiry applies straight away ("Link expiry updated", or "Link will stay active until you revoke it" for **Never**), and the link stays the same. To end a file link on a set day, use its [Expiry rule](#choose-the-day-a-link-ends).
- **Revoke** turns the link off (see [Turn off a link](#turn-off-a-link)).

A folder link whose folder is in Trash shows **Paused**: it's off while the folder is in Trash.

### History

**History** lists links that ended on this computer, marked **Expired**, **Revoked** or **Revoked elsewhere** (revoked from another device or the browser). To tidy it, choose **Remove from history** in a row's menu, or press **Clear all**, then **Clear history** in "Clear all share history?". This only removes the entries from this computer; the links have already ended.

<Screenshot src="/img/desktop/shared-links-history.png" alt="The History list on the Shared links tab: ended links marked Expired, Revoked or Revoked elsewhere, with a Clear all button" dark raw />

## Turn off a link {#turn-off-a-link}

1. On **Shared**, **Shared links**, open the link's menu and choose **Revoke**. (Or press **Revoke link** in the link's dialog.)
2. In "Revoke this link?", press **Revoke link**. **Keep link** closes the question and leaves the link as it is.

You're done when you see "Share link revoked" and the link moves to **History** as **Revoked**. Anyone with the link loses access at once, and you can't undo it. We delete the encrypted copy, and the storage comes back within a few minutes.

You can revoke links made on any device. To stop a single person's link from [Links per person](#links-per-person), revoke just that one.

To remove a link's chat preview, turn off **Show a preview in chats** before you close the dialog you made the link in. After that, revoke the link and make a new one with the switch off.

### Deleting a file does not turn off its links

Each file link is its own encrypted copy, so it keeps working after you delete or replace the original, until you revoke it or it expires. Moving a file to Trash asks nothing. When you delete forever, the confirmation reminds you: "Share links made from it keep working. Turn them off in Shared Links." When you delete a screenshot or recording forever, the confirmation has **Also turn off its links**, ticked, to revoke them at the same time. See [Captures](/use/captures/share-links).

## What recipients see {#what-recipients-see}

The link opens a page in Hippius Drive on the web, in the recipient's browser, for example `https://drive.hippius.com/share/...` for a file or `https://drive.hippius.com/share/folder/...` for a folder. No Hippius account is needed.

The decryption key is the part of the link after the `#`. Browsers never send that part to a server, so we never see the key. Send the whole link.

- A password link shows "This link is password protected" and asks for the password.
- A link with an NDA shows "Review and accept to continue"; the person accepts and presses **Accept and Open**.
- Common file types (images, videos, PDFs and many documents) preview on the page. Other files show a download card. A **Download** button is there unless you made the link [view only](#make-a-link-view-only).
- A link that has expired or been revoked shows "This link is no longer available" and "Ask the person who shared it for a new link."

The page is the same whichever app made the link. See [What recipients see](/use/drive/web/share-links#what-recipients-see).

## Views, comments and reactions {#views-comments-and-reactions}

With **Insights** on, you can see how many people opened a link and how much they saw. **Comments** and **Reactions** let people respond under it. These switches are in the **Share link** dialog for each file you share, and need a paid Drive plan. On the Free plan, turning one on shows an upgrade prompt.

Open a link's Insights from its row on the **Shared links** tab, or from Captures. They open in a panel with **Comments**, **Viewers** and **Reactions** tabs (plus **People**, **Pages** and **NDA** when they apply), and the link's rules behind the gear. A comment that tags you with `@` says **Mentioned you**. See [Insights, comments and reactions](/use/captures/insights).

- **Viewers** lists everyone who opened the link, with their visits and how much they saw. On a paid plan, click a viewer to see each visit.
- **Pages** shows, for a PDF, Word document or PowerPoint, where people stopped reading and how long they spent on each page.
- **Folder links** show which files in the folder were opened and how often. Folder links start with Insights off: turn them on behind the gear.
- **Export CSV** saves who viewed, how often, when they last looked and how many pages they read.

### Get notified about new views {#link-activity}

While the app is running, it checks your file links every couple of minutes and notifies you of new views, one notification per link, for example *3 new views on Series A deck.pdf*. When more than three links have new views at once, you get one notification for all of them. Click it to open that link's Insights. New views also appear under **Link activity** in the menu bar (tray) panel, with **See all** to open your links.

To stop these, untick **Link activity** in [Settings, Notifications](/use/desktop/settings#notifications).

### Get emails about your links {#link-emails}

Notifications only reach you while the app is open. Emails reach you anywhere. Choose them in **Settings**, **Notifications**, under **Emails about your links**: First views, Return visits, New comments, NDA accepted, Refused viewers and a Summary. What each one sends is in [Settings, Emails about your links](/use/desktop/settings#emails-about-your-links). They are the same emails as on drive.hippius.com, so a change in one place applies in the other.

The **Share link** dialog also has **Email me when any of my links is first opened**, shown while **Insights** is on. It's the same switch as **First views**, for your whole account.

To change the emails for one file link, use **Emails about this link** under **More settings**, or in the link's **Link settings**: **Every visit**, **First visit** or **None**. **None** also stops that link's comment, return visit, NDA and refused viewer emails. **Every visit** and **First visit** need Insights on for the link ("Turn on Insights to get these") and **First views** on in Settings ("Turn on First views in Settings to get these").

If you signed in with an access key, your account has no email address, so the app says "To get an email when your links are opened, sign in with Google or Apple."

## Storage used by links {#storage-usage}

Every file link stores a separate encrypted copy of the file:

- It counts toward your storage, on top of the file in your drive. Sharing a 1 GB file uses another 1 GB while the link is live, and sharing it twice uses 2 GB.
- We delete it when you revoke the link or it expires, and the space comes back within a few minutes. A link that never expires uses space until you revoke it.
- The chat preview picture doesn't count toward your storage.

A link to a folder in your drives uploads nothing and uses no extra storage. Revoke links you no longer need.

## If something goes wrong {#errors}

| What you see | What it means | What to do |
| --- | --- | --- |
| "Not enough storage", or "You're over your plan's storage" | The link's copy doesn't fit in your storage. | Free up space or choose a bigger plan on [Storage & Plan](/use/desktop/billing), then try again. |
| "Use at least 8 characters." | The password is too short. | Make it 8 characters or longer. |
| "Couldn't create share link" | The app couldn't make the link. | Press **Try again**. Check your connection if it keeps failing. |
| "Modified moments ago. If it is still downloading, wait for it to finish before sharing." | The file changed seconds ago and may not be complete. | Wait until it has finished downloading or saving, then share it. |
| **Unlock to copy link** in a file's menu | The link's key is locked. | Choose it and enter your unlock password. |
| "This link was made on another device or in the browser, so its key isn't on this computer." | This computer can't rebuild the link. | Copy it on the device that made it, or use **Share via link** to make a new one. |
| "Your account has as many links asking for an email as it can have. Remove one to add another." | You reached the limit of links with **Ask for email** on. | Turn off **Ask for email** on a link you no longer need, or revoke it. |
| "Couldn't load shared links" | The app couldn't load the list. Your links still work ("Links you sent still work."). | Press the refresh button, or try again in a moment. |
| "Could not revoke share link: ..." | The revoke did not go through. | Check your connection and try again. |
| An upgrade prompt on a rule or switch | That feature needs a paid Drive plan. | Choose a plan on [Storage & Plan](/use/desktop/billing), or leave it off. |

## Where to next {#where-to-next}

- [Share from Finder or your file manager](/use/desktop/share-from-finder): make a link with a right-click, outside the app.
- [Shared drives](/use/desktop/shared-drives): work in the same files with people who have a Hippius account.
- [Choose your app](/use/drive/apps): what you can do in each Hippius Drive app.
- [Storage & Plan](/use/desktop/billing): check you have room before sharing large files.
