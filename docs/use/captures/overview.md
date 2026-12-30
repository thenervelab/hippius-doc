---
id: overview
title: Screenshots and recording
sidebar_label: Overview
slug: /use/captures
description: Take a screenshot or record your screen in the Hippius desktop app or in Hippius Drive on the web (drive.hippius.com), and get a link to paste straight away. Learn which app to use, where captures are saved, how long their links last, and what stays encrypted.
pagination_prev: null
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import Screenshot from '@site/src/components/Screenshot';

Some things are quicker to show than to explain. Take a screenshot or record your screen with Hippius, and by the time you let go, we've saved the capture and put its link on your clipboard. Paste it into a chat, an email or a ticket, and the person on the other end opens it in their browser. They don't need an account.

The difference is where your captures live. Most screen recorders keep your videos on their servers in a form they can read. We encrypt every capture on your computer before it leaves it, and store it in a drive in your own account. The key that opens it travels inside the link, so the people you send it to can watch it, and we can't.

A link can do more than play the video. You can see how many people opened it and, on a paid plan, how far into a recording they got. The people you sent it to can comment right next to it, and we encrypt their comments with the same key as the capture.

:::info Before you start
- A Hippius account with Drive storage: the free 10 GB you get when you sign in with Apple, Google or GitHub, or any paid plan. An account that signs in with an access key has no free storage, so it needs a plan before its first capture (see [Free and paid plans](/use/captures/plans)).
- A computer. Phones can't take captures, but they can open and share them (see [On a phone](#on-a-phone)).
- A person at the computer. We don't offer a capture API, so a script or an AI agent can't take a capture. Agents can open and share capture links like any other link.
:::

## What happens when you capture {#what-happens-when-you-capture}

<Ordered>
  <li>You choose what to capture: an area you drag out, one window, or your entire screen.</li>
  <li>Hippius takes the screenshot, or records until you stop.</li>
  <li>We encrypt the capture on your computer and upload it to your captures drive.</li>
  <li>We make a share link for it and copy the link to your clipboard. Anyone with that link can view the capture in their browser, without a Hippius account.</li>
</Ordered>

You don't name a file or start an upload. The desktop app asks once where to keep your captures, and every capture goes there after that. A capture is still an ordinary file in your Drive, so you can rename it, move it or share it again later.

## Pick your app {#where-you-can-use-it}

You can capture in the desktop app or in Hippius Drive on the web (drive.hippius.com). Both save to the same captures drive, so a recording you make in one shows up in the other.

<Unordered>
  <li>The <a href="/use/captures/screenshots#in-the-desktop-app">desktop app</a> on Mac, Windows and Linux is the quickest. Press a shortcut from any app, drag, and you're done. If your connection drops, the capture waits on your computer until it can upload.</li>
  <li><a href="/use/captures/screenshots#in-the-console">Hippius Drive on the web</a> at drive.hippius.com works in Chrome, Edge, Safari and Firefox on a computer. There's nothing to install, so it's handy on a computer that isn't yours. In Safari and Firefox it can't record an area or add your camera to a window recording (<a href="/use/captures/recording#browser-differences">the details</a>).</li>
  <li>The <a href="/use/browser-extension">browser extension</a> for Chrome and Edge puts screenshots and recording in your browser's toolbar. Its own guide starts from installing it.</li>
</Unordered>

| Where | Screenshots | Screen recording |
|---|---|---|
| Desktop app on macOS | Yes | Yes, on macOS 13 or later |
| Desktop app on Windows | Yes | Yes, on Windows 10 version 2004 or later |
| Desktop app on Linux | Yes | Yes |
| Hippius Drive on the web, Chrome or Edge on a computer | Yes | Yes |
| Hippius Drive on the web, Safari or Firefox on a computer | Yes | Yes, with a few differences (see [Record your screen](/use/captures/recording#browser-differences)) |
| [Browser extension](/use/browser-extension), Chrome or Edge on a computer | Yes | Yes |
| Phones | No | No |

### On a phone {#on-a-phone}

Phones can't take captures. Everything you capture on a computer shows up in the **Captures** tab on the mobile app's Drive screen, and in **Captures** on drive.hippius.com, and the links work on any device. See [Your files in the mobile app](/use/mobile/drive).

## Where your captures go {#where-your-captures-go}

Every screenshot and recording goes to your captures drive. The desktop app's capture bar calls it **Hippius Captures**, and on your computer it's the `hippius-captures` folder unless you picked another. The desktop app and the web use the same drive, so a recording you made on your laptop is in the list when you open drive.hippius.com at work, and the other way round.

We name each capture after the moment you took it, so they sort in order:

<Unordered>
  <li><code>Screenshot 2026-10-12 at 14.03.11.png</code></li>
  <li><code>Recording 2026-10-12 at 14.05.40.mp4</code> (some browsers save a <code>.webm</code> video instead)</li>
</Unordered>

To see them, open **Captures** in the sidebar. In the desktop app it sits under **FILES**, and it's only shown on computers where the app can capture. On drive.hippius.com it's under Files in the sidebar. Captures lists your newest first, with the same search, filters and row menu as any drive, plus a button on each row that opens the [Insights](/use/captures/insights) of that capture's link.

<Screenshot src="/img/drive-web/captures/captures-free-plan.png" alt="The Captures page on drive.hippius.com on the Free plan: 3 of 25 free recordings used at the top, All, Screenshots and Recordings tabs, and rows of screenshots and recordings with their views button, size and upload date" dark raw />

### Choose where captures are saved {#choose-where-captures-are-saved}

In the desktop app, your first capture asks once where to keep your captures on your computer. We suggest a `hippius-captures` folder in Documents, and you can pick any other folder instead, with any name you like. The capture you just took waits on your computer while you decide, and uploads as soon as the folder is ready.

<Screenshot src="/img/desktop/captures/captures-folder.png" alt="The A folder for your captures dialog in the desktop app, suggesting Documents › hippius-captures, with Choose another location, Not now and Create folder" dark raw />

Captures go straight into the folder you choose. If that's a big folder, like your home folder, Documents, Desktop, Downloads or the top of a drive, we make a `hippius-captures` folder inside it so the whole folder is never uploaded. The dialog shows you exactly where before you confirm.

You can also pick a folder inside a drive you already back up, your main drive for example. Captures are then saved in that drive instead of in a drive of their own. A folder inside a drive someone else shared with you can't be used.

To move it later, open [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording) and press **Change** next to **Capture folder**. New captures go to the new place, and the ones you already took stay where they are.

On a Mac, macOS asks once before an app may use your Documents, Desktop or Downloads folder. The app tells you before macOS asks: choose **Allow**.

On drive.hippius.com there's nothing to choose: we make your captures drive on your first capture, with the same `hippius-captures` name. If you rename the folder, or picked one with another name, we still know it's your captures drive, so it keeps showing up in Captures in both apps. If your captures live in a folder inside another drive, the desktop app's Captures page says where they are and opens that folder for you.

## How long capture links last {#how-long-capture-links-last}

We make a capture's link for you, so how long it lasts depends on the app that made it:

| Made in | The link lasts | To change it |
|---|---|---|
| Desktop app | 30 days, unless you changed it. The card after a capture says "Anyone with the link can view. Expires in 30 days." | Settings, General, **Files and links**, **Links expire after**: 1 day, 7 days, 30 days or Never. It applies to new capture links and to **Copy link**. |
| Hippius Drive on the web | Until you turn it off. The card says "Anyone with the link can view. Never expires." | Change one link's expiry in **Shared**, **Shared links**. |
| Browser extension | Until you turn it off. | See [the extension's sharing guide](/use/browser-extension/sharing#who-can-open-a-link-and-for-how-long). |

When a link expires or you turn it off, nobody can open it any more. See [Share links for captures](/use/captures/share-links) for changing a link's expiry and turning a link off.

## Privacy and encryption {#privacy-and-encryption}

Captures get the same protection as the rest of your Drive. We encrypt your screenshot or recording on your computer, in the app or in your browser, before any of it is sent, so we never see what's in it. Sharing adds a few details we can read: a share link keeps the file's name, type and size in plain text, and when chat previews are on, a small preview picture that isn't encrypted. The table below lists them all.

When you share a capture, the key that opens it sits at the end of the link, after the `#`. Browsers never send that part of an address to a server, so the key never reaches us. That's also why the whole link matters: without the part after the `#`, nobody can open the capture.

| | Encrypted so we can't read it? |
|---|---|
| Your screenshots and recordings | Yes |
| Comments on your share links, and the names people comment under | Yes, with the link's key, so only people who have the link can read them. We do know which account posted each comment, even one posted as *Anonymous viewer* |
| Reactions on your share links | No. We can see which emoji were chosen and, on a recording, the moment each one was added, because we have to count them |
| View counts and watch time | No. They're counted with a random ID kept in the viewer's browser, with no account or IP address attached. That browser uses the same ID on every link it opens |
| A shared capture's file name, type and size | No. They're stored in plain text with the link. The automatic names only say when it was taken, so rename a capture first if its name would say too much |
| The preview picture chat apps show | No, while [chat previews](/use/captures/share-links#a-preview-when-you-paste-the-link-in-a-chat) are on |

Anyone who has the link can view the capture, so treat the link like the capture itself. If a link reaches someone it shouldn't, turn it off in **Shared**, then **Shared links**. See [Turn a link off](/use/captures/share-links#turn-a-link-off). The details for comments and views are in [Insights, comments and reactions](/use/captures/insights#privacy).

## Where to go next

<Unordered>
  <li><a href="/use/captures/screenshots">Take a screenshot</a> in the desktop app or on drive.hippius.com.</li>
  <li><a href="/use/captures/recording">Record your screen</a>, with your microphone, your camera and your computer's sound.</li>
  <li><a href="/use/captures/share-links">Share links for captures</a>: who can open them, how long they last, and how to turn one off or remove a capture completely.</li>
  <li><a href="/use/captures/insights">Insights, comments and reactions</a>: see how many people watched, and read what they said.</li>
  <li><a href="/use/captures/edit">Edit a screenshot</a> with arrows, text, blur and more.</li>
  <li><a href="/use/captures/plans">Free and paid plans</a>: what the Free plan includes.</li>
  <li><a href="/use/captures/troubleshooting">Troubleshooting &amp; FAQ</a> when something doesn't go to plan.</li>
</Unordered>
