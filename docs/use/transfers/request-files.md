---
id: request-files
title: Request Files
sidebar_label: Request Files
slug: /use/transfers/request-files
description: Collect files from anyone with a Hippius request link. They upload in their browser without an account, everything is encrypted for you, and the files are saved to the Drive folder you chose.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Waiting for signed contracts, event photos or a client's logo? Send one link, and people upload straight to you. They don't need an account, they can't see what others sent, and the files end up in the Drive folder you picked.

## Make a request

<Ordered>
  <li>Open <BgStyledText>Transfer</BgStyledText> in <a href="https://drive.hippius.com/transfers">Hippius Drive</a> and click <BgStyledText>Request files</BgStyledText>.</li>
  <li>Under <strong>What do you need?</strong>, say what you want in a few words, such as <em>Signed contract and ID scans</em>. The people you ask see this.</li>
  <li>Under <strong>Save to</strong>, choose a folder in one of your own drives.</li>
  <li>Choose when the request <strong>Closes</strong>: after 24 hours, 7 days or 30 days, or on a date up to a year away.</li>
  <li>Set a <strong>Max total size</strong> if you want to limit how much people can send in all.</li>
  <li>Click <BgStyledText>Create request link</BgStyledText>, and enter your unlock password if you're asked.</li>
</Ordered>

<Screenshot src="/img/drive/transfers/request-form.png" alt="The Request files form with a title, the folder to save to, when it closes, a maximum size and the switch Email me when files arrive" dark raw />

Copy the link and send it to everyone you want files from. The same link works for all of them. <BgStyledText>Show QR code</BgStyledText> is handy on a poster or a slide.

<Screenshot src="/img/drive/transfers/request-link.png" alt="A finished request with its link, a Copy link button and a QR code" dark raw />

If you don't have a folder yet, Hippius creates one called **My Files** together with the request.

## What people see

They open the link, click <BgStyledText>Add files</BgStyledText>, and choose files or a folder. Then they enter their email address, add a message if they like, and type in the code we email them. After that the upload starts, and they need to keep the tab open until it finishes.

<Screenshot src="/img/drive/transfers/request-upload.png" alt="The page someone uses to answer a request, with two files added, their email address, a message and the Transfer button" dark raw />

The code shows that they can read mail at the address they typed, so you know who sent what. When they're done, they can send more files with the same link while the request is open.

## Get the files {#get-the-files}

Files are saved to your folder by your browser, because only you have the key that opens them. That happens **on its own while a Transfer page is open and your Drive is unlocked**. You don't have to click anything.

When you're not there, uploads wait for you. The **Requested** tab shows how many are new. Unlock your Drive, and they're saved.

<Screenshot src="/img/drive/transfers/requested-list.png" alt="The Requested tab with a note that new uploads are waiting, and three requests with the files received, the folder they save to and when they close" dark raw />

Click a request to see who sent what and read their message. Uploads that aren't saved yet can be saved one file at a time or all together, or discarded.

<Screenshot src="/img/drive/transfers/request-uploads.png" alt="A request with one upload waiting, showing the sender's email, their message, two files with Save buttons, and Discard and Save all" dark raw />

:::warning Unsaved uploads are deleted 30 days after the request closes
Open Transfer and unlock your Drive before then. Each waiting upload shows its date. Files that are already saved to your Drive aren't affected.
:::

Uploads count toward your storage, both while they wait and after they're saved. They don't count as transfers you sent.

### Emails about your request

{/* Before going live: needs the templates file_request_arrived and file_request_reminder of hcfs issue 1668 and the server's email switches turned on. */}

With **Email me when files arrive** on, Hippius emails you when someone has uploaded something, and again 7 days before anything unsaved is deleted. These emails don't name the files or the people, because we can't see either. Turn the switch off in the request's settings if you'd rather not get them.

## Change, close or delete a request

Open the menu on the request's row.

<Unordered>
  <li><BgStyledText>Edit</BgStyledText> changes the title, the folder, the closing date, the maximum size and the email switch. The link stays the same.</li>
  <li><BgStyledText>Close now</BgStyledText> stops new uploads. <BgStyledText>Open again</BgStyledText> brings the same link back, with a new date 7 days away if the old one has passed.</li>
  <li><BgStyledText>Delete</BgStyledText> removes the request and everything you haven't saved from it. Files already in your Drive stay.</li>
</Unordered>

You can have 3 requests open at the same time on the Free plan, 20 on Starter and 100 on the bigger plans. A closed request doesn't count.

## Where to go next

<Unordered>
  <li><a href="/use/transfers/send">Send files yourself</a></li>
  <li><a href="/use/transfers/privacy#requests">What Hippius can see of a request</a></li>
  <li><a href="/use/transfers/troubleshooting#requests">When a request doesn't work</a></li>
</Unordered>
