---
id: receive
title: Open a Transfer
sidebar_label: Open a Transfer
slug: /use/transfers/receive
description: Someone sent you files with Hippius. How to open the link without an account, preview and download the files, get past a password, email code or NDA, and save a transfer you got by email to your own Drive.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Someone sent you files with Hippius. If you got a link, open it in any browser, on a computer or a phone. You don't need an account and there's nothing to install. If you got an email, see [A transfer sent to your email](#received).

## Open a link {#open-a-link}

The page shows who sent the files, their message, the list of files and when the transfer expires.

<Screenshot src="/img/drive/transfers/recipient-open.png" alt="The page someone sees when they open a transfer, with the sender's name, the title and message, a folder and two files, and a Download all button" dark raw />

<Unordered>
  <li>Click the eye to preview a file. In the preview, use the arrow keys to move through the files and Esc to go back.</li>
  <li>Click the download icon to save one file, or <BgStyledText>Download all</BgStyledText> to get everything as a single zip.</li>
  <li>Click a folder to look inside it.</li>
  <li>Click the star to mark a favorite, if the sender left that on. They see how many people marked each file, not who.</li>
</Unordered>

The files are decrypted in your browser. Large downloads are easiest on a computer, with the tab kept open until they finish.

Pictures, videos, PDFs, Office documents and text files open in the preview. Some files are too big or of a type that can't be shown. Those can still be downloaded, unless the sender turned downloads off.

### If it asks for something first

<Unordered>
  <li><strong>A password.</strong> The sender set one and should have given it to you separately. Hippius doesn't have it.</li>
  <li><strong>Your email address.</strong> Enter it, and type in the code you get by email. If your address isn't on the sender's list, ask them to add you.</li>
  <li><strong>An agreement.</strong> Read it, tick the box and click <BgStyledText>Accept and open</BgStyledText>. The sender can see that you accepted it.</li>
</Unordered>

<Screenshot src="/img/drive/transfers/recipient-password.png" alt="A transfer that asks for a password before it opens" dark raw />

### If there's no download button

The sender chose preview only. You can look at the files in your browser but not save them. A preview can also carry a watermark with your email address, or the word *Viewed*, and the date.

<Screenshot src="/img/drive/transfers/recipient-watermark.png" alt="A picture in a preview only transfer with a faint repeated watermark across it" dark raw />

### Comment and react

If the sender left comments on, open a file's preview to read them and add your own. You need to be signed in to Hippius to comment or react. Comments are encrypted with the transfer's key, so only people with the link can read them.

<Screenshot src="/img/drive/transfers/recipient-comments.png" alt="A PDF from a transfer open in the preview, with a comment beside it and emoji reactions below" dark raw />

## A transfer sent to your email {#received}

{/* Before going live: needs the email templates of hcfs issue 1668 and the server's email switches turned on. */}

When someone sends you a transfer by email, only you can open it, so you sign in first.

<Ordered>
  <li>Open the email and follow its button.</li>
  <li>Sign in to Hippius <strong>with the address the email was sent to</strong>, or create a free account with it.</li>
  <li>Unlock your Drive. On a new account, you <a href="/use/drive#3-create-a-folder-and-set-your-unlock-password">set an unlock password</a> first.</li>
</Ordered>

If the page says **Waiting for the sender**, everything is fine on your side. The files are locked with a key that only the sender's browser has, and it hands you the key the next time they open Hippius Drive. The page opens by itself when that happens, or you can come back later. If you're in a hurry, ask them to open Hippius Drive.

Every transfer you're sent is also listed on the **Received** tab of the Transfer page until it expires.

<Screenshot src="/img/drive/transfers/received-list.png" alt="The Received tab listing three transfers with who sent them and when they expire, and the buttons Open and Save to Drive" dark raw />

The bin takes a transfer off your list. It doesn't change anything for the sender or for other people.

### Save it to your Drive {#save-to-drive}

A transfer disappears when it expires. To keep the files, click <BgStyledText>Save to Drive</BgStyledText> on the Received tab or on the open transfer, and pick a folder in one of your own drives.

The files are copied into your Drive and stay there after the transfer ends. They count toward your storage. Nothing you already have is overwritten: if a file with that name exists, the new one is saved as `name (1)`. Empty files are left out.

You can't save a transfer that is preview only. Transfers you opened from a link don't have this button either. Download the files, then upload them to your Drive.

## Add files as an editor

If the sender made you an editor, open the link and sign in with the email address they added. You get an <BgStyledText>Add files</BgStyledText> button, and you can delete the files you added yourself.

## Where to go next

<Unordered>
  <li><a href="/use/transfers/troubleshooting#open">When a transfer won't open</a></li>
  <li><a href="/use/transfers/privacy">Who can see the files</a></li>
  <li><a href="/use/drive">Get your own Drive, with 10 GB free</a></li>
</Unordered>
