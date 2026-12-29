---
id: overview
title: Transfers
sidebar_label: Overview
slug: /use/transfers
description: Send large files and folders from your browser with a link that expires, or ask other people for files. Every transfer in Hippius Drive is encrypted on your device, and the people you send it to need no account.
pagination_prev: null
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Some files are too big for an email, and some shouldn't sit behind a link forever. With Transfer you drop your files on a page, pick how long they should be available, and get a link to send. The other person opens it in their browser, looks through the files and downloads them. They don't need a Hippius account.

It works the other way round too. When you need files from someone else, you send them a request link, and what they upload lands in a folder of your Drive.

Either way, the files are encrypted on the sender's device before they're uploaded. The key that opens them travels in the link, so the people who have the link can open the files, and we can't.

## Three things you can do

| | What happens | Does the other person need an account? |
|---|---|---|
| **[Send a link](/use/transfers/send)** | You get a link and a QR code to share wherever you like. | No |
| **[Send by email](/use/transfers/send#send-by-email)** | Hippius emails the people you choose. Only they can open it. | Yes, a free one with that email address |
| **[Request files](/use/transfers/request-files)** | You share a request link. People upload, and the files are saved to your Drive. | No. They confirm an email address with a code. |

## Where to find it

<Ordered>
  <li>Go to <a href="https://drive.hippius.com">drive.hippius.com</a> and sign in. It's the same account, the same files and the same <a href="/use/console/unlock-password">unlock password</a> as in the console and the apps.</li>
  <li>Click <BgStyledText>Transfer</BgStyledText> in the sidebar.</li>
</Ordered>

The first time, the page opens straight on the form to send files. Once you've sent, received or requested something, it opens on your lists instead, with <BgStyledText>Send files</BgStyledText> and <BgStyledText>Request files</BgStyledText> at the top.

<Screenshot src="/img/drive/transfers/sent-list.png" alt="The Transfer page in Hippius Drive on the Sent tab, listing four transfers with their size, who they were sent to, when they expire and their downloads" dark raw />

<Unordered>
  <li><strong>Sent</strong> has the transfers you made, how often they were downloaded and when they expire.</li>
  <li><strong>Received</strong> has the transfers other people emailed to you.</li>
  <li><strong>Requested</strong> has your file requests and what came in.</li>
</Unordered>

Transfer runs in the browser, on a computer or a phone. It isn't in the console, the desktop app or the mobile app.

## Transfer, share link or shared drive?

All three get files to other people. Which one fits depends on where the files are and how long you want to share them.

| | Transfer | [Share link](/use/console/shared-links) | [Shared drive](/use/console/shared-drives) |
|---|---|---|---|
| **Good for** | Handing something over once | Showing a file or folder you keep in Drive | Working in the same files together |
| **Files come from** | Your device | Your Drive | Your Drive |
| **What's behind it** | As many files and folders as you like, together | One file or one folder | A whole drive |
| **How it ends** | It expires, after 7 days unless you choose otherwise | It expires, or you revoke it | You remove the person |
| **Account needed** | No, unless you send it by email | No | Yes |

A transfer doesn't put the files in your Drive folders. They're a separate encrypted copy that is deleted when the transfer ends, so keep your own originals.

## What it costs

Transfer comes with every Drive plan. On the Free plan you can send 10 transfers every 30 days, each for up to 7 days. Paid plans allow more transfers and longer expiries, and add protections such as an email check, watermarks and NDAs. See [Limits and plans](/use/transfers/plans).

## Where to go next

<Unordered>
  <li><a href="/use/transfers/send">Send files</a>: make a link or send an email, set an expiry, a password and other protections.</li>
  <li><a href="/use/transfers/manage">Manage what you sent</a>: see who opened it, change it, recover it or stop it.</li>
  <li><a href="/use/transfers/receive">Open a transfer</a>: what the people you send to see, and saving what you receive to your Drive.</li>
  <li><a href="/use/transfers/request-files">Request files</a>: collect files from anyone into a Drive folder.</li>
  <li><a href="/use/transfers/privacy">Privacy and encryption</a>: what Hippius can and can't see.</li>
</Unordered>
