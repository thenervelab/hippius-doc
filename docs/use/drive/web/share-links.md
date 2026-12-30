---
id: share-links
title: Share links
sidebar_label: Share links
slug: /use/drive/web/share-links
description: Share a file or folder from Hippius Drive on the web (drive.hippius.com) with a link anyone can open, choose when it expires, add a password or rules like Ask for email and NDA, change or turn off the link, and see what the people you send it to will see.
---

import Screenshot from '@site/src/components/Screenshot';

A share link lets anyone open a file or folder from your Drive in their browser, with no Hippius account. You choose how long the link works, whether it needs a password, and on a paid plan, rules such as asking for an email or an NDA first. This page covers Hippius Drive on the web at [drive.hippius.com](https://drive.hippius.com).

If you want people to sign in and work in the same files with you, share a drive instead. See [Shared drives](/use/drive/web/shared-drives).

## Before you start {#before-you-start}

- You're signed in at drive.hippius.com and your Drive is unlocked with your unlock password {/* link-todo: /use/drive/web/unlock-password */}. Sharing needs the key that only your unlocked browser holds.
- The file is in your Drive. A file you share can be up to 5 GB.
- You have room in your plan. A file link stores its own encrypted copy, and that copy counts toward your storage (see [Storage](#storage)).
- Links, expiry and passwords work on every plan, Free included. The rules under [Control what people can do](#control-what-people-can-do) need a paid Drive plan (Starter or higher).

## How sharing works {#how-sharing-works}

Every file in your Drive is end-to-end encrypted with a key only you hold, so a plain link to it would be useless to anyone else. When you share a file, your browser makes a separate copy for the link:

1. It downloads your encrypted file and decrypts it on your device.
2. It encrypts it again with a new key made just for this link.
3. It uploads that copy. This is what the people you send the link to open.

The new key is the part of the link after the `#`. Browsers never send that part to a server, so we store the encrypted copy but never see the key that opens it. That is also why sharing a large file takes a moment: the dialog shows each step while it runs.

A folder link works differently. It uploads nothing: the people you send it to browse the folder's own encrypted files, and they always see what is in the folder now.

Links open on drive.hippius.com, for example `https://drive.hippius.com/share/...` for a file and `https://drive.hippius.com/share/folder/...` for a folder.

## Share a file or folder {#share}

1. In **My Drive**, open the menu on a file or folder and choose **Share**. On a whole drive the item is **Share via public link**, to set it apart from **Share drive**, which invites people with an account.
2. The **Share link** dialog opens (**Share folder link** for a folder). Under **Expires**, choose **Never**, **1 day**, **7 days** or **30 days**. It starts on **1 day**, so pick a longer time now if the link should last.
3. Optional: turn on **Require a password**. See [Require a password](#password).
4. Press **Create share link**.

You're done when the dialog shows the link. It's already on your clipboard and works straight away. Press **Copy link** to copy it again, then **Done**.

For a file, the finished dialog also shows the link's **Expires** row, any rules your plan offers, and **Links per person**. Changes there apply to the link at once, and the link itself stays the same, so there is nothing to send again.

:::note Screenshots and recordings
A screenshot or recording you take in Drive on the web gets its link the moment it's saved, and that link never expires until you turn it off. A link you make with **Share** starts on 1 day. See [Share links for captures](/use/captures/share-links).
:::

<Screenshot src="/img/drive-web/sharing/share-new-link.png" alt="The Share link dialog on drive.hippius.com before the link is made: Expires with Never, 1 day, 7 days and 30 days, the Require a password and Email me when any link is first opened switches, and Cancel and Create share link buttons" dark raw />

### When it already has a link {#existing-link}

Choose **Share** on a file or folder that already has a live link, and the dialog shows that link first ("This file already has a link" or "This folder already has a link"), so you don't end up with several links by accident. From there you can copy it, press **Manage in Shared Links**, or **View insights** for a file.

To make a second, separate link, for example with a different expiry for someone else, press **Create a new link**. The first link keeps working.

If the dialog says the link was made on another device or in the desktop app, this browser doesn't hold its key. Copy it on the device that made it, or make a new link.

### Require a password {#password}

Turn on **Require a password** before you press **Create share link**. We fill in a strong password for you, and you can type your own instead: it must be at least 8 characters. The password is shown in plain text on purpose, because you have to read it off the screen and pass it on.

:::warning Send the password separately
Send it through a different channel than the link. It can't be recovered or changed later, because it is part of the key that opens the file. If you lose it, turn the link off and make a new one.
:::

A password link can't have an NDA, Links per person or a chat preview.

### Folder links are live {#folder-links}

People with a folder link browse the folder and its subfolders, preview files and download them, one at a time or all at once. They always see the folder as it is now: add a file tomorrow and they see it, delete one and it's gone for them too. To share a fixed set of files, share them one by one.

A folder link can count views, ask for an email and ask people to accept an NDA. The other rules on this page are for file links.

:::warning Replace old folder links
Some older folder links carry your drive's key, and anyone who has such a link holds that key, even after the link stops working. In **Shared links** these rows have an **Old link** badge. Choose **Reshare without the drive key** from the row's menu, press **Create new link** and send the new link. The old one is turned off once the new one exists.
:::

<Screenshot src="/img/drive-web/sharing/folder-recipient.png" alt="A shared folder opened from its link by someone without an account: the folder's name, a Search this folder field, a Download all button, and its folders and files with their size and upload date" dark raw />

## Control what people can do {#control-what-people-can-do}

Sending a contract, a pitch deck or a draft? A file link can do more than hand over the file. These are the link's **Rules**. You'll find them in the share dialog right after the link is made, and later under **Link settings** on the link's insights page (see [Link insights](/use/drive/web/insights)). Press a rule to change it. Changes apply at once and the link stays the same.

On the Free plan these rules carry a **Paid** label and pressing one offers an upgrade instead. Turning a rule off always works on any plan, so a link never gets stuck. On the Free plan, a switch you turn back to its free setting can't be changed again without upgrading, and the app warns you under the switch first.

<Screenshot src="/img/drive-web/sharing/share-done-rules.png" alt="The Share link dialog after a file link is made: the link with open and copy buttons, Expires, the Insights, Comments and Reactions switches, and the Rules list with Ask for email, Allow list, NDA, Watermark, Download and Password, each with its setting" dark raw />

### Ask for an email first {#ask-for-email}

Turn on **Ask for email** and viewers confirm their email with a code before the file opens. You then see who opened it by email address in its insights.

Under **Allow list** you can go further: type emails or whole domains under **Only allow** to let only those people in, or under **Block** to keep them out. Each list takes up to 500 entries. The block list wins over the allow list.

When the allow list turns someone away, you can get a "Refused viewers" email. Its **Allow** button opens a page on drive.hippius.com that asks "Let \{email\} open your file?" (sign in as yourself if it asks). Press **Allow** to add them to the allow list. The button works for about seven days. Anyone holding the link can type any address, so the email tells you what was typed, not who tried.

### Ask people to accept an NDA {#ask-people-to-accept-an-nda}

With an NDA on the link, anyone who opens it reads your terms first, and the file opens only after they accept.

1. Open the **NDA** rule and turn on **Ask to accept an NDA**.
2. To start from something ready made, open **Choose an NDA** and pick one of your saved NDAs or a template: **Mutual NDA**, **One-way NDA** or **Confidentiality notice**. Or type or paste your own text.
3. Press **Save**.

Your text can include `{date}` (the day they open it), `{file_name}` and `{viewer_email}` (the email they confirmed, on a link that uses **Ask for email**). A line like "Recipient: \{viewer_email\}" is left out when the email isn't known.

Press **Save to my NDAs** to keep a text for next time. You can keep up to 50 saved NDAs. They are end-to-end encrypted with your account's key, so your Drive must be unlocked to see them. Each link keeps its own copy of the text, so changing a saved NDA later doesn't change links that already use it. The text on one link can be up to 64 KB.

To see who accepted, open the link's insights and press **NDA**. A password link can't ask for an NDA.

### Make a file view only {#make-a-link-view-only}

Open the **Download** rule and turn off **Allow Download**. People can still open the file in their browser, but there's no download button. A file that can't be previewed shows "Downloads are off for this link." instead. A PDF on a view-only link also gets a watermark unless you've set the **Watermark** rule yourself.

:::note View only discourages copying, it can't prevent it
To show the file, the viewer's browser has to hold all of it, and anyone can take a screenshot. If someone must never have a copy, don't send them the file.
:::

### Put a watermark on a PDF {#put-a-watermark-on-a-pdf}

The **Watermark** rule draws the viewer's email (when the page knows it) and the date faintly across every page of a shared PDF. It's drawn into the page, so a screenshot carries it, but a copy someone downloads doesn't. Watermarks are for PDFs only.

### Choose the day a link ends {#choose-the-day-a-link-ends}

Right after you make a file link, the dialog's **Expires** row has **Pick a date**. Pick the day in the date field and press **Save**. The link works until the end of that day in your own time zone. The day can be from about 2 hours to just under a year away. For longer, choose **Never** and turn the link off yourself when you're done.

### Give each person their own link {#links-per-person}

Under **Links per person**, type one or more names or emails and press **Add**. Each person gets their own link to the same copy, so insights show who opened what, and you can turn off one person's link while the others keep working. We never send these links: copy one, press **Copy all links**, or use the mail button to open your mail app.

A file can have up to 100 live links in all, its first link included. Links per person aren't offered on password links.

### Count views, comments and reactions {#views-comments-and-reactions}

The **Insights**, **Comments** and **Reactions** switches choose what a link collects. On a paid plan, links to PDF, Word (DOCX) and PowerPoint (PPTX) files start with Insights on, screenshots and recordings start with all three on, and other files start with all three off. Folder links start with Insights on. On the Free plan everything starts off. What each number means is on [Link insights](/use/drive/web/insights).

### Which plans include what {#plans}

| | Free | Starter, Plus, Max, Scale |
|---|---|---|
| File and folder links, with expiry and password | Yes | Yes |
| Change the expiry, or end a link on a date | Yes | Yes |
| First view emails | Yes | Yes |
| Ask for email and Allow list | No | Yes |
| NDA | No | Yes |
| View only and PDF watermark | No | Yes |
| Links per person | No | Yes |
| Insights, comments and reactions | No | Yes |

To change your plan, see Storage & Plan {/* link-todo: /use/drive/web/storage-and-plan */}.

## Get an email when a link is opened {#link-emails}

In the share dialog, turn on **Email me when any link is first opened**. This is one setting for all your links. For a link that counts views, **Emails about this link** chooses **Every visit**, **First visit** or **None** for that link alone.

More emails (New comments, Return visits, NDA accepted, Refused viewers, and a summary) are in Settings, under Notifications {/* link-todo: /use/drive/web/settings */}. Accounts that sign in with an access key have no email address, so they can't get link emails.

## Your links {#your-links}

Every live link is on the **Shared** page in the sidebar, tab **Shared links**. It lists links you made anywhere: here, in the desktop app or on your phone. Each row shows the link's rules, views, size, and when it was made and expires. Press **Insights** on a row (it reads **Insights off** when the link counts nothing), or choose **View insights** from its menu, to see who opened it.

To copy a link again, choose **Copy link** from the row's menu. The key is kept in your account, locked with your unlock password, so after a reload or on another computer the item reads **Unlock to copy link**: enter your unlock password and we rebuild the same link. A few older links can be copied only in the session that made them. Their row says **Not available in this session**. To share one of those again, turn it off and make a new link.

Below your live links, **History** lists links that ended, on this device only: Expired, Revoked, or Revoked elsewhere (on another device or app).

<Screenshot src="/img/drive-web/sharing/shared-links-tab.png" alt="The Shared links tab of the Shared page: each link with its name, address and copy button, rules, an Insights button, views, when it expires, and a menu" dark raw />

## Change the expiry {#change-the-expiry}

1. Go to **Shared**, tab **Shared links**.
2. Open the menu on the link's row and choose **Change expiry**.
3. In **Change link expiry**, choose the new expiry under **Link expires**: **24 hours**, **7 days**, **30 days** or **Until I revoke it**.
4. Press **Update expiry**.

You're done when you see "Share expiry updated". The new time counts from now, applies to everyone holding the link straight away, and the link doesn't change. This works for file and folder links. To end a file link on a set day, use **Pick a date** or the **Expiry** rule instead (see [Choose the day a link ends](#choose-the-day-a-link-ends)).

A file link that already expired can't come back, because its copy is gone. Its menu offers **Reshare**, which finds the file in your Drive and opens the share dialog so you can make a fresh link.

## Turn off a link {#turn-off-a-link}

Turning a link off is how you clean up after sharing.

- Revoke a link: in **Shared links**, choose **Revoke** from the row's menu, then **Revoke** in "Revoke this link?". Anyone with the link loses access right away, and a file link's copy is deleted, so its storage comes back. Your file stays in your drive. This can't be undone; to share again, make a new link. You can also press **Revoke Link** in **Link settings** on the insights page.
- Remove a chat preview: if you turned on **Show a preview in chats**, choose **Remove chat preview** from the row's menu. The preview picture is deleted and the link keeps working. A chat that already showed the preview keeps its own copy.
- Clear your history: press **Clear all history** above History, then **Clear History** in "Clear Share History". Or choose **Remove from history** on one entry. This only changes what this device shows.

Deleting a file does not end its links: "Share links made from it keep working. Turn them off on the Shared page, under Shared links." A folder link pauses while its folder is in Trash and works again when you restore the folder to where it was. See Trash {/* link-todo: /use/drive/web/trash */}.

## What recipients see {#what-recipients-see}

The people you send a link to open it in any browser with no account. Images, videos, PDFs and most documents preview on the page, and a **Download** button is there unless the link is view only. Everything is decrypted in their browser.

Depending on the link, they may see one of these first:

| What they see | Why | What they do |
|---|---|---|
| "This link is password protected" | The link has a password. | Enter it. A wrong one shows "Incorrect password. Try again." |
| "Enter your email to view" | The link uses **Ask for email**. | Enter their email, press **Send code**, type the code and press **Verify and open**. |
| "Review and accept to continue" | The link asks to accept an NDA. | Read the text, optionally type a **Full name**, tick "I've read and agree to these terms" and press **Accept and Open**. Afterwards **Download my copy** saves their own record. |
| "This link is no longer available" with "Ask the person who shared it for a new link." | The link expired or was turned off. The page doesn't say which. | Ask you for a new link. |
| "This link is incomplete" with "Copy the whole link and open it again." | Part of the link, often the key after the `#`, was cut off. | Copy the whole link again. |

A folder link opens a page where they can browse, **Search this folder**, preview files, and press **Download all** to save the folder as a zip that's built in their own browser. The page lists up to 10,000 files.

<Screenshot src="/img/drive-web/sharing/recipient-password.png" alt="The This link is password protected page, with a Password field and an Unlock button" dark raw />

<Screenshot src="/img/drive-web/sharing/recipient-email-code.png" alt="The Enter your email to view page after an email is entered: it says a code was sent to that address, with a Code field, a Verify and open button, and Send a new code and Use another email links" dark raw />

<Screenshot src="/img/drive-web/sharing/recipient-nda.png" alt="The Review and accept to continue page: the non-disclosure agreement text, an optional Full name field, the I've read and agree to these terms tick box and an Accept and Open button" dark raw />

<Screenshot src="/img/drive-web/sharing/recipient-ended.png" alt="The This link is no longer available page, which says to ask the person who shared it for a new link" dark raw />

## Storage {#storage}

- A file link stores its own encrypted copy, and it counts toward your storage on top of the file in your Drive. Sharing a 1 GB file uses another 1 GB while the link is live. Each link you make of the same file is its own copy.
- The copy is deleted when you revoke the link or it expires, and the space comes back within a few minutes. A link set to **Never** keeps using space until you revoke it.
- Links per person share one copy, so they don't add storage.
- A folder link uploads nothing and uses no extra storage.
- If you're out of storage, the link isn't made and the dialog shows a message that mentions "Drive storage quota exceeded. Upgrade your plan or free space to upload." Free up space or change your plan, then press **Try again**.

## Errors and limits {#limits}

| What you see | What it means | What to do |
|---|---|---|
| "File too large to share (max 5.0 GB)." | Files over 5 GB can't be shared as a link. | Share a folder that holds it, or split the file. |
| "Use at least 8 characters." | The link's password is too short. | Use a longer password. |
| "A file can have up to 100 links. Revoke one to add another." | The file has 100 live links. | Revoke links you no longer need. |
| "Each list takes up to 500 entries." | An allow or block list is full. | Remove entries, or use a domain instead of single addresses. |
| "Links per person are available on paid Drive plans." | You're on the Free plan. | Upgrade, or send the same link to everyone. |
| "Unlock your Drive to change these" | Some rules need your unlock password. | Unlock your Drive with your unlock password, then try again. |
| "Couldn't create share. Try again." | The upload of the copy failed. | Check your connection and press **Try again**. |
| A message that mentions "Drive storage quota exceeded. Upgrade your plan or free space to upload." | The link's copy doesn't fit in your plan. | Free up space or change your plan, then press **Try again**. |
| "Session expired. Sign in again." | Your sign-in ended. | Sign in again, then share the file again. |

Every limit across Drive on the web, with its message, is on Limits and errors {/* link-todo: /use/drive/web/limits */}.

## Where to next {#where-to-next}

- [Link insights](/use/drive/web/insights): who opened a link, for how long, and how far they read.
- [Shared drives](/use/drive/web/shared-drives): invite people with an account into a drive or a folder.
- [Share links for captures](/use/captures/share-links): links for screenshots and recordings.
- Share from the [desktop app](/use/desktop/shared-links) or the [mobile app](/use/mobile/shared-links). Links made there show up in your Shared links here too.
