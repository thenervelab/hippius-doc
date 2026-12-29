---
id: privacy
title: Privacy and Encryption
sidebar_label: Privacy and Encryption
slug: /use/transfers/privacy
description: How Hippius transfers and file requests are encrypted on your device, where the key is, what Hippius can and can't see, and what a password, a watermark or an NDA does and doesn't protect.
---

import Unordered from '@site/src/components/Unordered';

You use a transfer for things you don't want lying around: contracts, ID scans, unfinished work. So it's worth knowing exactly who can see what.

The short answer: we store your files, but we can't open them. We do see some facts around them, such as file names and sizes. The tables below list both.

## How a transfer is protected

Your browser encrypts every file before it uploads. Each transfer gets its own new key, and nothing you keep in your Drive uses that key.

The key is in the link, after the `#`. Browsers never send that part of an address to a server, so it doesn't reach us when someone opens the link. Their browser downloads the encrypted files and decrypts them on their own device.

That makes the link itself the thing to protect. Anyone who has the whole link can open the transfer, unless you added a password or chose who can open it.

<Unordered>
  <li><strong>With a password</strong>, the key in the link is locked too. The link alone is no longer enough, and we don't have the password.</li>
  <li><strong>Sent by email</strong>, the key isn't in the email at all. Your browser locks it for each person's account and hands it over once they've signed in.</li>
  <li><strong>With an email check</strong>, our servers ask for a code before they give out the encrypted files. The link still contains the key, but it's no use without the files.</li>
</Unordered>

## What Hippius can see

| | Can Hippius read it? |
|---|---|
| What's in your files | No |
| Your message | No |
| Comments | No. Only people with the link can. |
| The text of your NDA | No |
| The password | No |
| The title, and the names and sizes of files and folders | Yes |
| When it expires and which options are on | Yes |
| The email addresses you send it to | Yes. We need them to send the emails. |
| How often it was opened and downloaded | Yes. We have to count it. |
| Emoji reactions and favorites | Yes. We have to count them. |

If a file name gives something away, rename the file before you send it.

## What Hippius can see of a request {#requests}

A request link contains a key that can only lock files, not open them. Everything people upload is locked with it in their browser, and the key that opens it is stored locked for your account. Not even someone who has the request link can read what others sent.

| | Can Hippius read it? |
|---|---|
| What's in the uploaded files | No |
| The names of the uploaded files | No |
| The uploader's message | No |
| The uploader's email address | We use it to send the code. With the upload we keep only a scrambled form of it, not the address itself. |
| Your request's title and the folder it saves to | Yes |
| How many files were sent, and their size | Yes |

## What the people you send to can see

People who open your link see your Hippius display name, the title, your message and the files. They don't see your email address, your other files or who else opened it.

## What protection does and doesn't do

<Unordered>
  <li><strong>Preview only</strong> takes away the download button. It can't stop someone from taking a screenshot.</li>
  <li><strong>A watermark</strong> makes people think twice about sharing a screenshot, because their email address is on it. It's drawn on the preview, not in the file.</li>
  <li><strong>An NDA</strong> records that someone accepted your terms. Whether it holds up depends on your text and the law where you are.</li>
  <li><strong>Stopping a transfer</strong> deletes our copy. It can't delete a copy that somebody already downloaded.</li>
</Unordered>

## Where to go next

<Unordered>
  <li><a href="/use/transfers/send#more-options">Add a password and other protection</a></li>
  <li><a href="/use/console/shared-links#how-sharing-works">How share links are encrypted</a></li>
  <li><a href="/use/console/unlock-password">Your unlock password</a></li>
</Unordered>
