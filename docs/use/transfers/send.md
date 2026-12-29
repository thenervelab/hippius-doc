---
id: send
title: Send Files
sidebar_label: Send Files
slug: /use/transfers/send
description: Send files and folders with Hippius Transfer. Get a link and QR code or email people directly, choose when it expires, set a password, limit who can open it, and add a watermark or an NDA.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Drop your files, press one button, and you have a link to send. Everything else on this page is optional: an expiry other than 7 days, a password, or rules about who can open the files and what they can do with them.

## Get a link {#get-a-link}

<Ordered>
  <li>In <a href="https://drive.hippius.com/transfers">Hippius Drive</a>, open <BgStyledText>Transfer</BgStyledText>. If you see your lists, click <BgStyledText>Send files</BgStyledText>.</li>
  <li>Stay on the <BgStyledText>Get link</BgStyledText> tab. Drag files or folders onto the box, or use <BgStyledText>Add files</BgStyledText> and <BgStyledText>Add folder</BgStyledText>. You can mix both.</li>
  <li>Change the <strong>Title</strong> if you want to. Hippius fills it in from your files.</li>
  <li>Add a <strong>Message</strong> for the people who open it, up to 2,000 characters. It's encrypted with the files.</li>
  <li>Choose when it <strong>Expires</strong>.</li>
  <li>Click <BgStyledText>Get link</BgStyledText>. If your Drive is locked, enter your <a href="/use/console/unlock-password">unlock password</a>.</li>
</Ordered>

<Screenshot src="/img/drive/transfers/send-form.png" alt="The form to send files with three files added, a title, a message, an expiry of 7 days and the Get link button" dark raw />

:::warning Keep the tab open while it uploads
Your files are encrypted and uploaded from this tab. If you close it before it finishes, nothing is sent. Hippius asks first if you try to leave, and shows the time left.
:::

When the upload is done, you see the link and a QR code for it. Copy the link and paste it into a chat or an email, or let someone scan the code with their phone. You can copy it again later from the [Sent tab](/use/transfers/manage).

<Screenshot src="/img/drive/transfers/send-ready.png" alt="A finished transfer saying Your transfer is ready, with a QR code, the link and the buttons New transfer and View transfer" dark raw />

Anyone who has the link can open the files, unless you add a [password](#password) or choose [who can open it](#who-can-open). Copy the whole link, including everything after the `#`. That last part is the key.

## Send by email {#send-by-email}

{/* Before going live: this section, the Received tab and the request emails need the email templates of hcfs issue 1668 and the server's email switches turned on. Until then the app hides the Send by email tab. */}

Use email when the files are for certain people only. Hippius sends each of them an email, and only they can open the transfer, after signing in with the address you sent it to.

<Ordered>
  <li>Choose the <BgStyledText>Send by email</BgStyledText> tab.</li>
  <li>Type the addresses in <strong>To</strong>, and press Enter after each one. You can also paste a list.</li>
  <li>Add your files, a title, a message and an expiry, as you would for a link.</li>
  <li>Click <BgStyledText>Send</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/drive/transfers/send-email.png" alt="The Send by email tab with two addresses in the To field, three files, a title and a message" dark raw />

One transfer can go to 10 people on the Free plan and 50 on a paid plan. The email says who sent it, the title, how many files there are, their size and when it expires. It never contains the key.

:::info Open Hippius Drive again after they sign in
The key can only be handed over by your browser, because we don't have it. When someone signs in to open your transfer for the first time, Hippius Drive in your browser unlocks the files for them. Keep it open, or open it again later. Until then they see **Waiting for the sender**.
:::

If an address was refused or an email couldn't be sent, the finished page lists it, with <BgStyledText>Try again</BgStyledText> where trying again can help.

## Choose when it expires {#expiry}

A transfer stops working on its own, 7 days after you make it unless you choose something else.

| Option | It stops working |
|---|---|
| **24 hours** | One day after you make it. |
| **7 days** | One week after you make it. |
| **30 days** | One month after you make it. Starter and up. |
| **Custom date** | At the end of a day you pick, from tomorrow up to your plan's limit, and at most a year ahead. |
| **Never** | Only when you stop it yourself. Plus and up. |

You can [change the expiry](/use/transfers/manage#change-a-transfer) at any time while it's live, and the link stays the same. On a paid plan, you can also [recover](/use/transfers/manage#recover) a transfer after it has expired.

## More options {#more-options}

Click <BgStyledText>More options</BgStyledText> under the expiry to protect a transfer before you send it. All of it can also be changed later, from the transfer's details.

<Screenshot src="/img/drive/transfers/send-more-options.png" alt="More options for a transfer: who can open it, a password, what people can do, and the switches for comments, favorites, watermark and NDA" dark raw />

### Set a password {#password}

People need the password before they see anything, not even the file names. It must be at least 8 characters. Type your own, or click <BgStyledText>Generate</BgStyledText>.

The password is shown as plain text so you can copy it. Send it separately from the link, for example the link by email and the password by phone. Hippius doesn't have the password and can't tell you what it was, but you can set a new one from the transfer's details if you still know the current one.

### Choose who can open it {#who-can-open}

This is for transfers you share by link. Emailed transfers are already limited to the people you sent them to.

| Option | Who gets in | Plan |
|---|---|---|
| **Anyone with the link** | Everyone who has it. | All |
| **People who verify their email** | Anyone, once they enter a code sent to their email address. You see which address opened what. | Paid |
| **Only these people** | The email addresses you list. Add `@company.com` to let in everyone at a company. They confirm with a code too. | Paid |

### Choose what people can do {#what-people-can-do}

| Option | What it does | Plan |
|---|---|---|
| **Preview and download** | People can look at the files and download them. | All |
| **Download only** | People download the files without a preview. | All |
| **Preview only** | People can look, but there's no download button. | Paid |

:::info Preview only isn't a lock
Anything someone can see on their screen, they can photograph. Preview only takes away the easy way to keep a copy. Add a watermark if you also want to discourage screenshots.
:::

### Add protection {#protection}

<Unordered>
  <li><strong>Comments and reactions</strong> let people comment on each file and react with an emoji. Comments are encrypted, so only people with the link can read them. On paid plans this is on to begin with.</li>
  <li><strong>Favorites</strong> let people mark the files they like. You see how many people marked each one, which helps when a client is choosing photos. It's on every plan, and on to begin with.</li>
  <li><strong>Watermark previews</strong> writes the viewer's email across the preview of every file, along with the date. When we don't know their email, it says <em>Viewed</em> and the date. Downloaded files don't carry it. Paid plans.</li>
  <li><strong>Ask to accept an NDA</strong> shows your agreement first, and the files open only after people accept it. Pick one of your saved NDAs or a template, or write your own. Paid plans.</li>
</Unordered>

The NDA templates and your saved NDAs are the same ones share links use. [Ask people to accept an NDA](/use/console/shared-links#ask-people-to-accept-an-nda) explains the blanks to fill in and how to save your own text.

## How big can it be?

There's no size limit on a transfer as a whole. It has to fit in the free space of your Drive, because the files count toward your storage until the transfer ends. A single file can be up to 5 GB, and one transfer can hold up to 50,000 files.

If two files have the same name, the second one gets a number, such as `photo (1).jpg`.

## Where to go next

<Unordered>
  <li><a href="/use/transfers/manage">Manage what you sent</a></li>
  <li><a href="/use/transfers/receive">What people see when they open it</a></li>
  <li><a href="/use/transfers/plans">Limits and plans</a></li>
</Unordered>
