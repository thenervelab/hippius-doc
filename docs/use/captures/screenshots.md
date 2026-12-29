---
id: screenshots
title: Take a Screenshot
sidebar_label: Take a Screenshot
slug: /use/captures/screenshots
description: Take a screenshot of an area, a window or your entire screen in the Hippius desktop app or in Hippius Drive on the web (drive.hippius.com), with a keyboard shortcut or a timer, and get a share link copied as soon as it is saved.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Grab your whole screen, one window, or the part you drag over. The screenshot is saved to your [captures drive](/use/captures#where-your-captures-go) and its link is copied for you, ready to paste. Screenshots are unlimited on every plan.

You can take them in the desktop app, in Hippius Drive on the web, or with the Hippius browser extension. Not sure which? See [Pick your app](/use/captures#where-you-can-use-it).

:::info Before you start
- You're signed in, and your account has Drive storage (the free 10 GB or a paid plan). An access-key account needs a plan first.
- On a Mac, Hippius needs permission to record your screen. It asks before your first capture ([The first time on a Mac](#the-first-time-on-a-mac)).
- You're done when the card in the corner says the link is ready and copied.
:::

## In the desktop app {#in-the-desktop-app}

### The quickest way: the shortcut

Press <BgStyledText>Command Shift 2</BgStyledText> on a Mac, or <BgStyledText>Ctrl Shift 2</BgStyledText> on Windows and Linux, from any app. The pointer turns into a crosshair.

<Ordered>
  <li>Drag over the part of the screen you want.</li>
  <li>Let go. The screenshot is saved and its link is on your clipboard.</li>
</Ordered>

While you drag, hold <BgStyledText>Space</BgStyledText> to move the whole area, or press <BgStyledText>Esc</BgStyledText> to cancel. You can change the shortcut, or turn it off, in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording).

### With the capture bar

For a window or the whole screen, or when you want a timer, use the capture bar. You can open it from:

<Unordered>
  <li>The Hippius icon in your menu bar (the system tray on Windows and Linux): the <strong>Screenshot</strong> tile. The small arrow on the tile goes straight to an area, a window or the entire screen.</li>
  <li>The <strong>New</strong> button at the top of the sidebar: under <strong>Capture</strong>, choose <strong>Take screenshot</strong>.</li>
  <li>The <strong>Captures</strong> page: the <strong>Screenshot</strong> button at the top.</li>
</Unordered>

The bar sits at the bottom of the screen your pointer is on. Pick a mode, then:

<Unordered>
  <li><strong>Area</strong>: drag out the area, adjust it by dragging or with the arrow keys, then double-click or press <BgStyledText>Enter</BgStyledText>.</li>
  <li><strong>Window</strong>: the window under the pointer lights up with its name. Click it to take it. Press <BgStyledText>Space</BgStyledText> to switch to dragging an area instead.</li>
  <li><strong>Entire screen</strong>: click the screen you want, or press <BgStyledText>Enter</BgStyledText>.</li>
</Unordered>

Under <BgStyledText>Options</BgStyledText> you can set a timer of 5 or 10 seconds, handy when you need to open a menu or hover over something first. You can also choose what happens after the shot. By default the link is copied, opened in your browser so you can check it, and given a [preview picture for chats](/use/captures/share-links#a-preview-when-you-paste-the-link-in-a-chat). Each of these is a switch you can turn off here or in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording).

To keep a copy on your computer as well, turn on **Also save a copy to the Desktop** in the same Settings section. It's off to begin with, and recordings are only copied if you also turn on **Include recordings**.

### The first time on a Mac {#the-first-time-on-a-mac}

macOS asks you to allow Hippius to record your screen before the first capture. Hippius explains what to do and opens the right page in System Settings. Turn Hippius on there, then quit and reopen Hippius: macOS only applies the change after a restart.

### On Linux with Wayland

On most recent Linux desktops (GNOME and KDE on Wayland), apps aren't allowed to look at the screen on their own. If you're on a recent Ubuntu or Fedora, you're probably on Wayland. Hippius hands over to your desktop's own screenshot tool, where you choose an area, a window or a whole screen, and takes it from there. The screenshot is saved to your captures drive and its link is copied, as on any other computer.

The keyboard shortcut works there too. Settings shows a short command to add as a custom shortcut in your desktop's own keyboard settings, and the shortcut then works even when Hippius is closed: Hippius starts and takes the screenshot as soon as you're signed in.

:::tip On the beta channel
On the [beta channel](/use/desktop/beta-channel), Hippius can ask desktops that support it to set up the screenshot shortcut for you.
:::

### When it's done

A small card in the corner shows the link and who can open it. The link can be copied before the upload has finished. When it is, the card says **Link copied, uploading…** and *Keep Hippius open until the upload finishes*. If you quit Hippius before that, the link won't open.

When the upload is done the card says **Public link copied**, and under it *Anyone with the link can view. Expires in 30 days.* (or whatever you chose in Settings, General, **Links expire after**). From the card you can:

<Unordered>
  <li>Press <BgStyledText>Copy link</BgStyledText> if something else has taken over your clipboard.</li>
  <li>Press <BgStyledText>Show in folder</BgStyledText> to find the screenshot on your computer.</li>
  <li>Click the picture to open it in the <a href="/use/captures/edit">editor</a>, to point at something or hide a password.</li>
</Unordered>

The card's <BgStyledText>More</BgStyledText> menu has the rest: **Edit screenshot**, **Show in Finder** (**Show in Explorer** on Windows, **Show in file manager** on Linux), **Save to Desktop**, **Manage link**, **View insights** (see [Insights](/use/captures/insights)) and **Revoke link**. Items show only when they apply: there's no **Revoke link** on a capture without a link, for example. See [Share links for captures](/use/captures/share-links) for everything you can do with the link.

{/* shot-todo: desktop capture card after a screenshot, More menu open on Edit screenshot, Show in Finder, Save to Desktop, Manage link, View insights, Revoke link, "Expires in 30 days" | user */}

The card slides away on its own once the upload and link are done. Hover over it to keep it open.

## On drive.hippius.com {#in-the-console}

Hippius Drive on the web works in Chrome, Edge, Safari and Firefox on a computer. There's nothing to install. The capture buttons aren't shown on phones, or when the browser window is narrower than 640 pixels.

<Ordered>
  <li>Press <BgStyledText>Screenshot</BgStyledText> at the top of the <strong>Captures</strong> page, or open <strong>+ New</strong> and choose <strong>Take screenshot</strong> under Capture. The capture bar opens at the bottom of the page.</li>
  <li>Pick an area, a window or the entire screen under <strong>Screenshot</strong>, and a timer under <BgStyledText>Options</BgStyledText> if you want one.</li>
  <li>Press <BgStyledText>Capture</BgStyledText> (or <BgStyledText>Enter</BgStyledText>). Your browser asks what you want to share. Choose the screen or the window.</li>
  <li>For an area, choose the screen it's on. A still picture of that screen fills the page. Drag out the area, then double-click or press <BgStyledText>Enter</BgStyledText>.</li>
</Ordered>

{/* shot-todo: drive.hippius.com capture bar on Screenshot, Options open with Timer and Show a preview in chats | drive-harness */}

The browser's sharing dialog is the browser's own, and it is the only way a website can see your screen. Hippius uses it for that one picture and stops sharing straight after.

In Chrome and Edge, a small floating window then says *Go to what you want to capture, then click Take screenshot*, so you can bring the right window to the front first. In browsers without that floating window you get a few seconds to switch before the picture is taken.

If your Drive is locked (the web app forgets your unlock password when you reload the page, open a new tab, or leave the tab in the background for 5 minutes), the capture asks for your unlock password {/* link-todo: /use/drive/web/unlock-password */} before it uploads, because it is encrypted with your Drive's keys.

<BgStyledText>Options</BgStyledText> also has **Also download a copy of each screenshot**, off to begin with, which saves the same file to your browser's downloads folder as well.

### When it's done on the web

A card in the corner shows the upload, then **Link ready**, with *Anyone with the link can view. Never expires.* The link is copied, and from the card you can copy it again, copy the picture, download it, open it, find it in Captures or press **View insights**.

:::note Pop-ups and the new tab
Once the link is ready, Hippius Drive also opens it in a new tab so you can see what others will see. If your browser blocks that tab, the card says *Your browser blocked the new tab. Allow pop-ups for Hippius to open links automatically.* Allow pop-ups for drive.hippius.com, or use <BgStyledText>Open</BgStyledText> on the card.
:::

## Where to go next

<Unordered>
  <li><a href="/use/captures/recording">Record your screen</a></li>
  <li><a href="/use/captures/edit">Edit a screenshot</a></li>
  <li><a href="/use/browser-extension/screenshots">Take screenshots with the browser extension</a></li>
  <li><a href="/use/captures/troubleshooting">Troubleshooting &amp; FAQ</a></li>
</Unordered>
