---
id: shortcuts
title: Keyboard shortcuts
sidebar_label: Keyboard shortcuts
slug: /use/browser-extension/shortcuts
description: The Hippius extension's keyboard shortcuts for recording, pausing and screenshots, the Mac equivalents, and how to set or change them in Chrome and Edge.
---

import Ordered from '@site/src/components/Ordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Once you capture often, shortcuts save you a trip to the popup. There are four, one to start and stop a recording, one to pause it, and two for screenshots.

## The shortcuts {#the-shortcuts}

| Shortcut | On a Mac | What it does |
|---|---|---|
| <BgStyledText>Alt Shift M</BgStyledText> | <BgStyledText>Option Shift M</BgStyledText> | Start recording with your last setup; press again to stop. The first time, it opens the capture bar so you can choose what to record. |
| <BgStyledText>Alt Shift K</BgStyledText> | <BgStyledText>Option Shift K</BgStyledText> | Pause or resume the recording |
| <BgStyledText>Alt Shift S</BgStyledText> | <BgStyledText>Option Shift S</BgStyledText> | Screenshot of the visible page |
| <BgStyledText>Alt Shift D</BgStyledText> | <BgStyledText>Option Shift D</BgStyledText> | Screenshot of an area you drag out |

To check which keys each one has right now, open Settings (the gear at the top of the popup) and look under **Keyboard shortcuts**. The welcome tab lists them too.

<Screenshot src="/img/extension/popup-shortcuts.png" alt="The Keyboard shortcuts section of the popup's Settings, listing the four shortcuts, with Set next to the ones that have no keys and Change shortcuts in your browser below" dark raw />

## When a shortcut has no keys {#when-a-shortcut-has-no-keys}

Your browser, not us, decides which keys an extension gets. It hands them out when the extension is installed, and it skips any key that another extension already uses, so a shortcut can arrive with no keys at all. Wherever Hippius lists its shortcuts, one without keys has a <BgStyledText>Set</BgStyledText> button that takes you to the page below.

## Change a shortcut {#change-a-shortcut}

<Ordered>
  <li>Click <BgStyledText>Change shortcuts in your browser</BgStyledText> under Keyboard shortcuts in the popup's Settings, or type <code>chrome://extensions/shortcuts</code> into the address bar (<code>edge://extensions/shortcuts</code> in Edge).</li>
  <li>Find <strong>Hippius</strong> and click the pencil next to the shortcut.</li>
  <li>Press the keys you want. They need Ctrl or Alt (Command or Option on a Mac).</li>
</Ordered>

<Screenshot src="/img/extension/chrome-shortcuts.png" alt="Chrome's Keyboard shortcuts page with Hippius's four shortcuts and their keys, Alt + Shift + K, M, S and D, and Activate the extension not set" dark raw />

You're done when the new keys show next to the shortcut, both on that page and in the popup's Settings.

On the same page you can add a key that opens the Hippius popup (**Activate the extension**), and choose whether each shortcut works only in the browser or everywhere on your computer.

## Next {#next}

Shortcuts start captures; [Settings](/use/browser-extension/captures#settings) decide what happens after them, like whether the link opens in a new tab.
