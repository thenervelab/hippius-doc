---
id: screenshots
title: Take a screenshot with the extension
sidebar_label: Take a screenshot
slug: /use/browser-extension/screenshots
description: Take a screenshot of the visible page, an area you drag out, or any screen or window with the Hippius extension, with an optional timer, then copy the link, the image or a download.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

A screenshot is the quickest way to show someone what you're looking at. With Hippius, taking one also saves it to your Drive and puts a link to it on your clipboard, so the next thing you do is paste.

Screenshots are unlimited on every plan, including the Free plan.

## Pick what to capture {#pick-what-to-capture}

Click <BgStyledText>Screenshot</BgStyledText> in the popup and choose one of three:

<Unordered>
  <li><strong>Visible page</strong> when everything you need is on screen. It's taken straight away.</li>
  <li><strong>Select area</strong> to show just part of the page. The page freezes first, so a menu or dialog stays put while you drag. Drag out the area and let go; hold <BgStyledText>Space</BgStyledText> to move it while you drag. <BgStyledText>Esc</BgStyledText> cancels.</li>
  <li><strong>Screen or window</strong> for anything outside the browser, other apps included. A Hippius tab opens and your browser asks what to share. Pick a screen, a window or a tab and click <BgStyledText>Share</BgStyledText>. The picture opens in the Hippius tab: press <BgStyledText>Enter</BgStyledText> (<BgStyledText>Return</BgStyledText> on a Mac) or <BgStyledText>Use whole screen</BgStyledText> to keep all of it, or drag over the part you want and press <BgStyledText>Capture area</BgStyledText>. <BgStyledText>Esc</BgStyledText> keeps nothing.</li>
</Unordered>

<Screenshot src="/img/extension/popup-screenshot-menu.png" alt="The Screenshot menu in the popup: Visible page, Select area, and Screen or window, with their shortcuts" dark raw />

## Skip the popup with a shortcut {#skip-the-popup-with-a-shortcut}

<BgStyledText>Alt Shift S</BgStyledText> (<BgStyledText>Option Shift S</BgStyledText> on a Mac) takes the visible page. <BgStyledText>Alt Shift D</BgStyledText> (<BgStyledText>Option Shift D</BgStyledText> on a Mac) lets you drag out an area: drag, let go, and it's taken.

If a shortcut doesn't respond, your browser may not have given it its keys. [Keyboard shortcuts](/use/browser-extension/shortcuts) explains why and how to set them.

## Capture a menu or tooltip with a timer {#capture-a-menu-or-tooltip-with-a-timer}

Some things only appear while you hover over them, like a menu or a tooltip, and they vanish the moment you reach for a shortcut. The timer gives you time to set the page up. It lives on the capture bar.

<Ordered>
  <li>Click <BgStyledText>Record</BgStyledText> in the popup to open the capture bar.</li>
  <li>Pick one of the bar's <strong>Screenshot</strong> choices (the same three as in the popup), then under <BgStyledText>Options</BgStyledText> set <strong>Timer</strong> to 5 seconds or 10 seconds.</li>
  <li>Start the screenshot, open the menu or hover over the tooltip, and wait. We take the picture when the countdown ends. For a screen or window, the countdown starts once you've shared it.</li>
</Ordered>

The bar remembers the timer for next time, and you can also change it in [Settings](/use/browser-extension/captures#settings).

## When it's taken {#when-its-taken}

A small card in the corner shows us encrypting and saving the screenshot, then says **Uploaded · Public link copied**, and the link opens in a new tab so you can check it. The first time, the card offers <BgStyledText>Don't open for screenshots</BgStyledText> if you'd rather it didn't. The card also has:

<Unordered>
  <li><BgStyledText>Copy link</BgStyledText> and <BgStyledText>Open</BgStyledText>.</li>
  <li><BgStyledText>Edit</BgStyledText>, to add arrows, text or a blur in the editor in Hippius Drive before you send it (<a href="/use/captures/edit">Edit a screenshot</a>).</li>
  <li><BgStyledText>Copy image</BgStyledText>, which puts the picture itself on your clipboard, ready to paste into a chat app or an email.</li>
  <li><BgStyledText>Download</BgStyledText>, which saves a copy to your computer. It then becomes <BgStyledText>Show in Finder</BgStyledText> (<BgStyledText>Show in folder</BgStyledText> on Windows and Linux), so you can drag the file into any app.</li>
</Unordered>

[When your link is ready](/use/browser-extension/sharing#when-your-link-is-ready) has more on the card.

## Pages you can't capture {#pages-you-cant-capture}

Browsers keep some pages off limits to every extension: their own pages, such as a new tab, Settings and the extensions page, the Chrome Web Store, and other extensions' pages. On one of those, the popup says "Chrome doesn't let extensions capture this page. Open a website tab, or record or screenshot your screen or a window instead.", and **Visible page** and **Select area** are turned off. **Screen or window** still works. If you press a shortcut there, the Hippius button shows a <strong>!</strong>, and hovering over it tells you why.

## Next

Once you've got the link, [Share a link and see who watched](/use/browser-extension/sharing) shows what the people you send it to will see. Ready for video? [Record your screen](/use/browser-extension/recording).
