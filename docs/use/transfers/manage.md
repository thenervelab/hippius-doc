---
id: manage
title: Manage What You Sent
sidebar_label: Manage What You Sent
slug: /use/transfers/manage
description: See who opened or downloaded a Hippius transfer, copy its link again, change the expiry, password or protection, add or remove files, let others add files, recover an expired transfer, or stop it.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

A transfer isn't final once you've sent it. You can check whether it was opened, fix the message, swap a file, give people more time or take the whole thing back. All of that happens on the **Sent** tab of the Transfer page.

Each row shows who it was sent to, when it expires and what has happened so far, such as **4 downloads**, **Opened by 2** or **Not opened yet**. Transfers that expire today or tomorrow are marked. Use the search box to find one by its title.

## Copy the link again

Click <BgStyledText>Copy link</BgStyledText> on the row. The first time in a tab, Hippius asks for your unlock password, because the link contains the key and only you can rebuild it.

If the transfer has a password, the copied link doesn't include it. People still have to type it.

## Open the details {#details}

Click a row to open its details on the right. Everything you can see or change about the transfer is in this panel.

<Screenshot src="/img/drive/transfers/sent-details.png" alt="The details of a transfer next to the Sent list, with its link, message, expiry, protection, editors, counts, activity and files" dark raw />

### Change a transfer {#change-a-transfer}

| To change | Do this |
|---|---|
| **Title** | Click the pencil next to it. |
| **Message** | Click <BgStyledText>Edit</BgStyledText>, or <BgStyledText>Add</BgStyledText> if there isn't one. |
| **Expires** | Pick a new expiry. The link stays the same. |
| **Who can open** | Choose anyone, people who verify their email, or only certain people. |
| **Password** | Set, change or remove it. This makes a new link, see below. |
| **Protection** | Click <BgStyledText>Edit</BgStyledText> to change what people can do, the watermark, the NDA, comments and favorites. Each change is saved right away. |

The options are explained in [Send files](/use/transfers/send#more-options).

<Screenshot src="/img/drive/transfers/protection.png" alt="The Protection dialog of a transfer, with Preview and download, Download only and Preview only, and switches for watermark, NDA, comments and reactions, and favorites" dark raw />

:::warning Changing the password makes a new link
The old link stops working at once, so send the new one to everybody who should still have it. People you sent the transfer to by email get the new link by themselves.
:::

### Add or remove files {#files}

Under **Files**, click <BgStyledText>Add files</BgStyledText> or <BgStyledText>Add folder</BgStyledText>. The new files appear behind the same link when the upload is done, so people don't need anything new from you.

To remove a file, click the bin next to it. You can't remove the last one. To take everything back, [stop the transfer](#stop).

If you left favorites on, each file also shows how many people marked it.

### Let others add files {#editors}

Editors can add files to your transfer and delete the ones they added. They can't touch your files or your settings.

<Ordered>
  <li>Next to <strong>Editors</strong>, click <BgStyledText>Manage</BgStyledText>.</li>
  <li>Add their email addresses, up to 50.</li>
  <li>Send them the link yourself. Hippius doesn't email editors.</li>
</Ordered>

An editor opens the link, signs in to Hippius with that email address and gets an <BgStyledText>Add files</BgStyledText> button. The list shows **Invited** until they do, and **Joined** after that. What they add counts toward your storage.

## See who opened it {#activity}

Every plan shows how many **Downloads** and **Views** a transfer has had and how many **People** opened it, with an activity log below. Someone who opens it on their phone and their laptop counts as two people.

On a paid plan, click <BgStyledText>Who opened what</BgStyledText> to see it per file or per person. For documents you also see how far each person read and how long they spent on each page. People show up as *Viewer* and a short code, or with their email address if you asked them to [verify it](/use/transfers/send#who-can-open).

<Screenshot src="/img/drive/transfers/who-opened-what.png" alt="Who opened what for a transfer, showing 9 views by 2 people and, for one PDF, where people stopped reading and the time per page" dark raw />

## Follow an emailed transfer {#emailed}

The details of a transfer you sent by email list every person and how far they got.

<Screenshot src="/img/drive/transfers/sent-by-email.png" alt="The Sent by email list with four people marked Saved to Drive, Opened, Waiting to open and Sent, and a field to add more" dark raw />

| Status | What it means |
|---|---|
| **Sent** | The email went out. They haven't signed in yet. |
| **Waiting to open** | The files are unlocked for them, or will be the next time your browser checks. They haven't opened them yet. |
| **Opened on** a date | They opened the transfer. |
| **Saved to Drive** | They saved the files to their own Drive. |
| **Waiting for your approval** | They signed in, but Hippius couldn't confirm by itself that it's really them. Click <BgStyledText>Approve</BgStyledText>. |
| **Doesn't match** | The person who signed in isn't at the address you sent it to. Remove them and send it again. |

If <BgStyledText>Approve</BgStyledText> asks you to confirm a key, check it with the person first, by phone or chat. A key is a short code that shows which account is asking. The transfer's row on the Sent tab says **Needs approval** when someone is waiting.

You can also use <BgStyledText>Send again</BgStyledText> to send the email another time, <BgStyledText>Remove</BgStyledText> to take away someone's access, or the field below the list to add more people.

## Recover an expired transfer {#recover}

On a paid plan, an expired transfer isn't gone right away. It stays on the Sent tab, marked **Expired**, with the number of days you have left to bring it back.

Click <BgStyledText>Recover</BgStyledText> and pick a new expiry. It comes back with the same link and the same files, so nobody needs a new link.

| Plan | How long you can recover it |
|---|---|
| Free | Not available. The files are deleted when it expires. |
| Starter | 7 days |
| Plus | 30 days |
| Max and Scale | 90 days |

An expired transfer you can still recover keeps using your storage. If you don't need it any more, stop it and the space comes back.

## Stop a transfer {#stop}

Click <BgStyledText>Stop sharing and delete</BgStyledText> at the bottom of the details, or choose it from the row's menu. The link stops working and the files are deleted. This can't be undone, on any plan.

Copies that people have already downloaded, or saved to their own Drive, stay with them.

## Where to go next

<Unordered>
  <li><a href="/use/transfers/receive">What people see when they open a transfer</a></li>
  <li><a href="/use/transfers/request-files">Request files from other people</a></li>
  <li><a href="/use/transfers/troubleshooting">Troubleshooting &amp; FAQ</a></li>
</Unordered>
