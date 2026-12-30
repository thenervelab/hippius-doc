---
id: captures
title: Find and manage your captures
sidebar_label: Find and manage captures
slug: /use/browser-extension/captures
description: Find your screenshots and recordings in the Hippius extension's popup and in Hippius Drive, upload a file you already have, download or delete a capture and its links, save a capture that couldn't upload, and change what happens after each capture.
---

import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Everything you capture is kept in your Hippius Drive, and the extension's popup is the quickest way back to it.

## Find a capture {#find-a-capture}

Click the Hippius button to see everything in your Captures drive, newest first and grouped by day, including captures from the Hippius desktop app and from Hippius Drive on the web. Choose **All**, **Recordings** or **Screenshots**, or type in **Search by name**. Each capture is named after the moment you took it, such as <code>Recording 2026-10-22 at 15.46.24.mp4</code>, and the list shows it as "Recording at 3:46 PM".

<Screenshot src="/img/extension/popup-captures.png" alt="The connected popup with Record, Screenshot and Upload at the top, a list of captures grouped by day, and the account at the bottom marked Connected" dark raw />

Click a capture to open it in Hippius Drive. Hover over it to copy its link, and use its three-dot menu for the rest:

<Unordered>
  <li><strong>View in Hippius</strong> opens it on the Captures page at drive.hippius.com.</li>
  <li><strong>View insights</strong>, for a capture with a live link, shows who opened it (<a href="/use/browser-extension/sharing#see-who-watched">more</a>).</li>
  <li><strong>Edit</strong>, for a screenshot, opens it in the editor in Hippius Drive (<a href="/use/captures/edit">Edit a screenshot</a>).</li>
  <li><strong>Copy link</strong> and <strong>Open link</strong>.</li>
  <li><strong>Download</strong> saves a copy to your computer.</li>
  <li><strong>Delete from Drive</strong> (<a href="#delete-a-capture">below</a>).</li>
</Unordered>

<Screenshot src="/img/extension/popup-row-menu.png" alt="The menu of a capture with no link yet: View in Hippius, Copy link, Download and Delete from Drive" dark raw />

At the bottom of the popup, next to your account, two buttons open **Captures** and **My Drive** at drive.hippius.com.

## Share a file you already have {#share-a-file-you-already-have}

Click <BgStyledText>Upload</BgStyledText> in the popup. A tab opens called **Upload to your Captures**: choose files or drop them on it. Each one is encrypted in your browser and saved to your Captures drive like a capture, and its link is copied for you. You're done when its row says **Saved · Link copied**.

## Where your captures live {#where-your-captures-live}

Your captures are files in your Captures drive, a drive in your Hippius Drive that holds screenshots and recordings. It's called **Hippius Captures**. The extension, Hippius Drive on the web and the Hippius desktop app all save to the same one, so a recording you made in your browser at work shows up on your laptop at home, and the other way round.

To see your captures outside the extension, sign in at [drive.hippius.com](https://drive.hippius.com) and open **Captures** in the sidebar. A capture is an ordinary file there, so you can rename, move, download or share it like any other. The Hippius desktop and mobile apps show them too. [Screenshots and recording](/use/captures) covers the other apps that capture.

## Delete a capture {#delete-a-capture}

A share link keeps its own encrypted copy of the file, so on its own it would keep working after the file is deleted. To avoid that, deleting from the popup turns off the capture's share links first, including links made at drive.hippius.com, in the desktop app or in another browser, then deletes the capture.

1. Open the capture's three-dot menu and choose <BgStyledText>Delete from Drive</BgStyledText>.
2. It changes to <BgStyledText>Click again to delete</BgStyledText>, with a line saying its links will be turned off. Click it.

You're done when the capture leaves the list. It's deleted for good: it doesn't go to Trash, so it can't be restored, and nobody can open it from an old link.

If a link can't be turned off, nothing is deleted and the popup says "Couldn't check its share links, so nothing was deleted. Try again." If the links were turned off but the file couldn't be deleted, the popup says so, and you can try again.

On the Free plan, deleting a recording this way gives you one of your 25 recordings back ([Plans and limits](/use/browser-extension/plans#when-youve-used-all-25-recordings)).

## If a capture isn't saved yet {#if-a-capture-isnt-saved-yet}

Nothing is lost when a capture can't be saved straight away. It stays in your browser and sits at the top of the popup's list under **Not saved yet**, with a short note on why: **Waiting to connect**, **Waiting to save**, **Couldn't upload**, **Needs a plan to save**, **Saved, no link yet** or **Saved for another account**.

We try again by ourselves when your connection comes back and whenever you open the popup. To deal with one yourself, click <BgStyledText>Retry</BgStyledText> on its row (<BgStyledText>Save</BgStyledText> if it hasn't been tried yet). That opens its capture card, which offers the right next step:

<Unordered>
  <li><BgStyledText>Retry</BgStyledText> when you were offline or we couldn't be reached.</li>
  <li><BgStyledText>Connect account</BgStyledText> when you're not connected, for example after a browser restart. Once you've connected, every capture that was waiting saves by itself.</li>
  <li><BgStyledText>Upgrade</BgStyledText> when your storage is full or your free recordings are used up, or <BgStyledText>Choose a plan</BgStyledText> when your account has no storage plan yet. Make room or pick a plan, then click Retry.</li>
  <li><BgStyledText>Create link</BgStyledText> when the file reached your Drive and only the link is missing.</li>
</Unordered>

The card's <BgStyledText>Download</BgStyledText> keeps a copy on your computer whatever happens. A capture saved for another account opens only once that account is connected.

<Screenshot src="/img/extension/popup-not-saved.png" alt="The popup with captures under Not saved yet, each with a note on why it's waiting and a Retry or Save button" dark raw />

A capture taken while you were connected is encrypted from the start, and it only ever uploads to the account that took it. A capture taken while you weren't connected waits unencrypted until you connect ([why](/use/browser-extension/account#captures-you-take-while-youre-not-connected)).

## Settings {#settings}

Settings decide what happens after each capture. Click the gear at the top of the popup to open them. They're the same settings as <BgStyledText>Options</BgStyledText> on the capture bar, and they're kept in this browser only.

| Section | Setting | Starts |
|---|---|---|
| After capture | **Copy a share link after capture** | On |
| | **Open the link after recordings** | On |
| | **Open the link after screenshots** | On |
| | **Download a copy of each screenshot** | Off |
| | **Download a copy of each recording** | Off |
| Screenshots | **Timer**: None, 5 seconds or 10 seconds | None |
| Recordings | **Countdown**: None, 3 seconds or 5 seconds | 3 seconds |
| | **Microphone** | On |
| | **Camera** | Off |
| | **Floating controls**: keep the timer, Pause and Stop in a small window above your apps while you record. With the camera on, they always float. | Off |
| Keyboard shortcuts | The keys each shortcut has now, with <BgStyledText>Set</BgStyledText> for any that has none, and <BgStyledText>Change shortcuts in your browser</BgStyledText> | |
| Account | Your account and plan, with <BgStyledText>Disconnect</BgStyledText> | |

A downloaded copy goes to your Downloads folder as soon as you capture. The copy in your Drive and its link stay the same.

<Screenshot src="/img/extension/popup-settings.png" alt="The extension's Settings: After capture switches, the screenshot timer, the recording countdown, microphone, camera and Floating controls" dark raw />

## Next

Capture often? [Keyboard shortcuts](/use/browser-extension/shortcuts) saves you a trip to the popup. Running low on recordings or space? [Plans and limits](/use/browser-extension/plans) explains what each plan includes. Something not working? [Troubleshooting](/use/browser-extension/troubleshooting).
