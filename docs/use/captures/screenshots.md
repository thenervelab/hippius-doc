---
id: screenshots
title: Take a screenshot
sidebar_label: Take a screenshot
slug: /use/captures/screenshots
description: Take a screenshot of an area, a window or your entire screen in the Hippius desktop app or in Hippius Drive on the web (drive.hippius.com), with a keyboard shortcut or a timer, and get a share link copied as soon as it is saved.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Grab your whole screen, one window, or the part you drag over. We save the screenshot to your [captures drive](/use/captures#where-your-captures-go) and copy its link for you, ready to paste. Screenshots are unlimited on every plan.

You can take them in the desktop app, in Hippius Drive on the web (drive.hippius.com), or with the Hippius browser extension. Not sure which? See [Pick your app](/use/captures#where-you-can-use-it).

:::info Before you start
- You're signed in, and your account has Drive storage (the free 10 GB or a paid plan). An access-key account needs a plan first.
- On a Mac, the app needs your permission to record your screen. It asks before your first capture ([The first time on a Mac](#the-first-time-on-a-mac)).
- You're done when the card in the corner says the link is ready and copied.
:::

## In the desktop app {#in-the-desktop-app}

### The quickest way: the shortcut {#the-quickest-way-the-shortcut}

Press <BgStyledText>⌘⇧2</BgStyledText> (<BgStyledText>Ctrl+Shift+2</BgStyledText> on Windows and Linux) from any app. The pointer turns into a crosshair.

<Ordered>
  <li>Drag over the part of the screen you want.</li>
  <li>Let go. We save the screenshot and put its link on your clipboard. You see the card in the corner of the screen.</li>
</Ordered>

While you drag, hold <BgStyledText>Space</BgStyledText> to move the whole area, or press <BgStyledText>Esc</BgStyledText> to cancel. You can change the shortcut, or turn it off, in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording).

### With the capture bar {#with-the-capture-bar}

For a window or the whole screen, or when you want a timer, use the capture bar. Open it from any of these:

<Unordered>
  <li>The Hippius icon in your menu bar (the system tray on Windows): click it, then the <strong>Screenshot</strong> tile. The small arrow on the tile goes straight to an area, a window or the entire screen. Linux has no menu bar window, so use <strong>New</strong> or the Captures page there.</li>
  <li>The <strong>New</strong> button at the top of the sidebar: under <strong>Capture</strong>, choose <strong>Take screenshot</strong>.</li>
  <li>The <strong>Captures</strong> page: the <strong>Screenshot</strong> button at the top.</li>
</Unordered>

The bar sits at the bottom of the screen your pointer is on. Its icons are **Capture an area**, **Capture a window** and **Capture entire screen**, in the same order as in every capture menu (hover over one to see its name). Pick one, then do this:

<Unordered>
  <li><strong>Capture an area</strong>: drag out the area, adjust it by dragging or with the arrow keys, then double-click or press <BgStyledText>Enter</BgStyledText> (<BgStyledText>Return</BgStyledText> on a Mac).</li>
  <li><strong>Capture a window</strong>: the window under the pointer lights up with its name. Click it to take it. Press <BgStyledText>Space</BgStyledText> to switch to dragging an area instead.</li>
  <li><strong>Capture entire screen</strong>: click the screen you want, or press <BgStyledText>Enter</BgStyledText>.</li>
</Unordered>

Under <BgStyledText>Options</BgStyledText>, **Timer** offers **None**, **5 seconds** or **10 seconds**, which helps when you need to open a menu or hover over something first. Under **After capture** are three switches, all on to begin with: **Copy a share link after capture**, **Open the link in your browser** (shown only while the first is on) and **Show a preview in chats** (a [preview picture for chats](/use/captures/share-links#a-preview-when-you-paste-the-link-in-a-chat)). You can change them here or in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording). Where captures are saved isn't chosen on the bar: the card after each capture shows the folder, and you change it in Settings.

To keep a copy on your computer as well, turn on **Also save a copy to the Desktop** in the same Settings section. It's off to begin with, and recordings are only copied if you also turn on **Include recordings**.

### The first time on a Mac {#the-first-time-on-a-mac}

macOS needs your permission before any app can see your screen, so before your first capture the app shows a dialog called **Allow screen recording**:

<Ordered>
  <li>Press <BgStyledText>Allow</BgStyledText>, the dialog's only button at this point, then choose <strong>Open System Settings</strong> in the message macOS shows. If macOS has asked before, the dialog offers <BgStyledText>Open System Settings</BgStyledText> instead.</li>
  <li>In System Settings, Privacy &amp; Security, <strong>Screen &amp; System Audio Recording</strong> (<strong>Screen Recording</strong> on macOS 13), switch <strong>Hippius</strong> on.</li>
  <li>Press <BgStyledText>Relaunch Hippius</BgStyledText> in the dialog. macOS only applies the change after the app restarts. The button appears once macOS has asked. You're done when the next capture works.</li>
</Ordered>

macOS 15 and later asks about once a month whether Hippius can keep recording your screen. That's macOS checking in, not a lost permission: allow it to keep capturing. Settings, Screenshots &amp; Recording says the same under **Screen recording permission**.

If the app still can't capture after the relaunch, see [Nothing gets captured on a Mac](/use/captures/troubleshooting#nothing-gets-captured-on-a-mac).

### On Linux with Wayland {#on-linux-with-wayland}

On most recent Linux desktops (GNOME and KDE on Wayland), apps aren't allowed to look at the screen on their own. If you're on a recent Ubuntu or Fedora, you're probably on Wayland. There, the app hands over to your desktop's own screenshot tool, where you choose an area, a window or a whole screen. Once you've taken it, we save the screenshot to your captures drive and copy its link, as on any other computer.

There is no timer on Wayland: use your desktop tool's own delay if it has one.

The keyboard shortcut works there too, once you add it to your desktop: In Settings, Screenshots &amp; Recording, the shortcut shows a short command. Press <BgStyledText>Copy command</BgStyledText> and add it as a custom shortcut in your desktop's own keyboard settings. On GNOME, <BgStyledText>Add for me</BgStyledText> does that for you, then says *Added to your desktop's keyboard shortcuts. Change the keys there.* The shortcut then works even when the app is closed: it starts and takes the screenshot once you're signed in, as long as you sign in within 2 minutes.

:::tip On the beta channel
On the [beta channel](/use/desktop/beta-channel), the app can ask desktops that support it to set up the screenshot shortcut for you.
:::

### When it's done {#when-its-done}

A small card in the corner shows the link and who can open it. We may copy the link before the upload has finished. When that happens, the card says **Link copied, uploading…** and *Keep Hippius open until the upload finishes*. If you quit the app before then, the link won't open.

When the upload is done the card says **Public link copied**, and under it *Anyone with the link can view. Never expires.* The last part follows what you chose in Settings, General, **Links expire after**: for example *Expires in 24 hours.* for 1 day, or *Expires in 30 days.* for 30 days. The card shows the whole picture you took, and under the status, where it was saved: your captures drive, or the drive and folder when your captures folder is inside another drive, for example *Work › Captures*. From the card you can:

<Unordered>
  <li>Press <BgStyledText>Copy link</BgStyledText> if something else has taken over your clipboard.</li>
  <li>Press <BgStyledText>Show in folder</BgStyledText> to find the screenshot on your computer.</li>
  <li>Click the picture to open it in the <a href="/use/captures/edit">editor</a>, to point at something or hide a password.</li>
</Unordered>

The card's <BgStyledText>More</BgStyledText> menu has the rest: **Edit screenshot**, **Show in Finder** (**Show in Explorer** on Windows, **Show in file manager** on Linux), **Save to Desktop**, **Manage link**, **View insights** (see [Insights](/use/captures/insights)) and **Revoke link**. Items show only when they apply: there's no **Revoke link** on a capture without a link, for example. See [Share links for captures](/use/captures/share-links) for everything you can do with the link.

<Screenshot src="/img/desktop/captures/capture-card-more.png" alt="The capture card on a Mac after a screenshot has uploaded, with Show in folder, Copy link and its More menu open on Edit screenshot, Show in Finder, Save to Desktop, Manage link, View insights and Revoke link" dark raw />

The card slides away on its own once the upload and the link are done. Hover over it to keep it open.

## On drive.hippius.com {#in-the-console}

Hippius Drive on the web works in Chrome, Edge, Safari and Firefox on a computer. There's nothing to install. The capture buttons aren't shown on phones, or when the browser window is narrower than 640 pixels.

<Ordered>
  <li>Press <BgStyledText>Screenshot</BgStyledText> at the top of the <strong>Captures</strong> page, or open <strong>+ New</strong> and choose <strong>Take screenshot</strong> under Capture. The capture bar opens at the bottom of the page.</li>
  <li>Pick an area, a window or the entire screen under <strong>Screenshot</strong>, and a timer under <BgStyledText>Options</BgStyledText> if you want one.</li>
  <li>Press <BgStyledText>Capture</BgStyledText> (or <BgStyledText>Enter</BgStyledText>). Your browser asks what you want to share. Choose the screen or the window.</li>
  <li>For an area, choose the screen it's on. A still picture of that screen fills the page. Drag out the area, then double-click or press <BgStyledText>Enter</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/drive-web/captures/capture-bar-screenshot-options.png" alt="The capture bar on drive.hippius.com set to take a screenshot, with Options open: Also download a copy of each screenshot, Timer with None, 5 seconds and 10 seconds, and Show a preview in chats" dark raw />

The sharing dialog is your browser's own, and it's the only way a website can see your screen. We use it for that one picture and stop sharing straight after.

In Chrome and Edge, a small floating window then says *Go to what you want to capture, then click Take screenshot*, so you can bring the right window to the front first. In browsers without that floating window you get a few seconds to switch before the picture is taken.

If your Drive is locked (the web app forgets your unlock password when you reload the page, open a new tab, or leave the tab in the background for 5 minutes), you're asked for [your unlock password](/use/drive/web/unlock-password) before the capture uploads, because we encrypt it with your Drive's keys.

<BgStyledText>Options</BgStyledText> also has **Also download a copy of each screenshot**, off to begin with, which saves the same file to your browser's downloads folder as well.

### When it's done on the web {#when-its-done-on-the-web}

A card in the corner shows the upload, then **Link ready**, with *Anyone with the link can view. Never expires.* The link is on your clipboard. The card's buttons are <BgStyledText>Copy link</BgStyledText>, <BgStyledText>Copy image</BgStyledText>, <BgStyledText>Open</BgStyledText>, <BgStyledText>Download</BgStyledText>, <BgStyledText>Show in folder</BgStyledText> (the capture in your Captures folder) and <BgStyledText>View insights</BgStyledText>. Most are icons: hover over one to see its name.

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
