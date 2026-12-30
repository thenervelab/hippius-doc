---
id: recording
title: Record your screen with the extension
sidebar_label: Record your screen
slug: /use/browser-extension/recording
description: Record a tab, an area, a screen or a window, or just your camera, with the Hippius extension for Chrome and Edge. Add your microphone and a camera bubble, pause and resume, stop from the toolbar or a shortcut, and get a share link when you stop.
---

import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

A short recording often says more than a long message: walk a teammate through a page, show a bug as it happens, or explain a design while you point at it. The extension records what you choose, with your voice and your face if you want them, and gives you a link to the video as soon as you stop.

## Open the capture bar {#open-the-capture-bar}

Click <BgStyledText>Record</BgStyledText> in the popup, or press <BgStyledText>Alt Shift M</BgStyledText> (<BgStyledText>Option Shift M</BgStyledText> on a Mac). The capture bar opens at the bottom of the page. It remembers your choices, so next time the shortcut starts recording straight away with the same setup.

<Screenshot src="/img/extension/capture-bar.png" alt="The capture bar on a web page, set to Record this tab with the camera and microphone on, and the camera bubble in the corner" dark raw />

Some pages can't show the capture bar, such as your browser's own pages. There, the popup says "Chrome doesn't let extensions capture this page. Open a website tab, or record or screenshot your screen or a window instead." and its **Record** lets you choose **Screen or window**, the **Microphone** and the **Camera bubble**, then **Start recording**.

<Screenshot src="/img/extension/popup-record-setup.png" alt="Recording set up from the popup: This tab or Screen or window, Microphone, Camera bubble, and Start recording" dark raw />

## Choose what to record {#choose-what-to-record}

The bar's **Record** group has three choices:

<Unordered>
  <li><strong>Record this tab</strong> records only the page you're on. Notifications, other windows and the recording controls never end up in the video, and your camera bubble is recorded right where you put it on the page. Most of the time, this is the one you want.</li>
  <li><strong>Record an area</strong> records a part of the screen you drag out. Its <strong>This tab</strong> option drags over part of the page you're on, with no sharing dialog, and keeps recording that part even as you scroll. Its <strong>My screen</strong> option lets you drag over any part of a screen, other tabs and apps included.</li>
  <li><strong>Record a screen or window</strong> records a whole screen, one window or another tab, which you pick in your browser's sharing dialog.</li>
</Unordered>

For a quick video message, record just your camera: turn off the switch on the row that names what you record (**This tab**, **Area** or **Screen**) and keep the camera on. The bar then says **Recording the camera only**.

### Your microphone and camera {#your-microphone-and-camera}

Turn your microphone and camera on or off, and pick which ones to use if you have more than one. The microphone shows a live level, so you can see it hears you before you start. With the camera on, a round camera bubble appears on the page. Drag it anywhere, and hover over it to make it small, large or full size.

The first time, your browser asks you to allow them for Hippius ([why you only allow them once](/use/browser-extension/get-started#allow-your-camera-and-microphone)). If the bar says "Hippius needs your permission to use the camera.", click <BgStyledText>Allow</BgStyledText> next to it.

### Your camera with Screen {#your-camera-with-screen}

With **Record a screen or window** and the camera on, your camera and the recording controls float together in one small window above every tab and app. You can see yourself while you switch windows, and stop, pause or mute right under your camera. What ends up in the video depends on what you share:

<Unordered>
  <li><strong>A window or a tab</strong>: your camera is drawn into the video in the bottom-left corner, at the size you pick in the camera menu. The floating window is there only for you and is never in the video.</li>
  <li><strong>Your entire screen</strong>: the video shows your camera wherever the floating window is, even as you move it, and never the window's controls or title bar. If you hide your camera, that spot shows a soft blur instead. With more than one display, your browser asks once to let Hippius see where they are, so the camera lands in the right place.</li>
</Unordered>

With **Record an area** and the camera on, you place your camera inside the area before you start, and it's always in the video there.

<Screenshot src="/img/extension/area-on-screen.png" alt="An area drawn on a picture of the screen, with the camera bubble placed inside it" dark raw />

### Options {#options}

<BgStyledText>Options</BgStyledText> on the bar shows where the recording is saved (**Hippius Captures**, or "This browser, until you connect"), and sets:

<Unordered>
  <li><strong>Recording countdown</strong>: None, 3 seconds or 5 seconds.</li>
  <li><strong>Floating controls</strong>, under While recording (<a href="#floating-controls">below</a>).</li>
  <li>After capture: <strong>Copy a share link after capture</strong>, <strong>Open the link after recordings</strong> and <strong>Download a copy</strong>.</li>
</Unordered>

These are the same switches as the popup's [Settings](/use/browser-extension/captures#settings).

## Start recording {#start-recording}

Click <BgStyledText>Record</BgStyledText> on the bar, or press <BgStyledText>Enter</BgStyledText> (<BgStyledText>Return</BgStyledText> on a Mac). For **Record this tab**, you can also click the page. What happens next depends on whether anything needs to float over your screen.

**With the camera off** (and Floating controls off, as they start):

<Unordered>
  <li><strong>Record this tab</strong>: the countdown starts on your tab.</li>
  <li><strong>Record a screen or window</strong>: your browser's sharing dialog opens straight away. Pick an entire screen, a window or a tab and click <BgStyledText>Share</BgStyledText>. To record a tab's sound, such as a video playing in it, turn on <strong>Also share tab audio</strong>. The countdown starts on your tab.</li>
  <li><strong>Record an area</strong> of <strong>This tab</strong>: drag over the part of the page, then press <BgStyledText>Record</BgStyledText>.</li>
  <li><strong>Record an area</strong> of <strong>My screen</strong>: pick the screen in the sharing dialog. A picture of it opens in a Hippius tab: drag over the part to record, adjust it with the mouse or the arrow keys, and press <BgStyledText>Enter</BgStyledText> (<BgStyledText>Return</BgStyledText> on a Mac) or double-click. <BgStyledText>Esc</BgStyledText> cancels. Your last area is drawn again next time.</li>
</Unordered>

Nothing floats over your screen in these recordings, so nothing of Hippius ends up in the video. The countdown tells you how to stop and pause the first few times.

**With the camera on, or with Floating controls on**, a Hippius tab opens next to yours first, titled **Start your recording**, with a preview of your camera. Click its button: <BgStyledText>Start recording</BgStyledText> for this tab or your camera alone, or <BgStyledText>Choose what to share</BgStyledText> for a screen, a window or an area of your screen, then pick in the browser's dialog and click <BgStyledText>Share</BgStyledText>. You're taken back to your tab, where the countdown starts.

Why the extra tab and the extra click? Browsers only let an extension open a window that floats over other apps from a click on the extension's own page, and this is that click.

<Screenshot src="/img/extension/start-tab.png" alt="The Hippius tab before a screen recording with the camera on: Start your recording, the numbered steps, a preview of the camera, and Choose what to share" dark raw />

<Screenshot src="/img/extension/sharing-tab.png" alt="The Hippius tab while the browser's sharing dialog is open, saying Click Share to return to your original tab" dark raw />

:::note
Keep the Hippius tab open until you stop. It holds the recording and the floating window, which is why it stays pinned while you record.
:::

## While you record {#while-you-record}

A short countdown runs first. Click it, or press <BgStyledText>Enter</BgStyledText> (<BgStyledText>Return</BgStyledText> on a Mac), to start straight away. The Hippius button in your toolbar shows **REC**.

When the controls float, you see the time and everything you need to mute, hide your camera, pause, start over or stop, right under your camera. Move the floating window by dragging it and resize it from its edges. The camera menu in the controls changes the camera's size, or switches to another camera, without stopping.

<Screenshot src="/img/extension/recording-controls.png" alt="The recording controls with the time, microphone, camera, pause, restart, stop and discard buttons, next to the camera bubble" dark raw />

### Pause, start over or stop {#pause-start-over-or-stop}

Wherever the controls are, these always work:

<Unordered>
  <li><strong>Stop and save</strong>: press <BgStyledText>Alt Shift M</BgStyledText> again (<BgStyledText>Option Shift M</BgStyledText> on a Mac), or click the Hippius button, then <BgStyledText>Stop recording</BgStyledText>. For a screen or window, your browser's own <strong>Stop sharing</strong> bar stops it too.</li>
  <li><strong>Pause and resume</strong>: <BgStyledText>Alt Shift K</BgStyledText> (<BgStyledText>Option Shift K</BgStyledText> on a Mac), or <BgStyledText>Pause</BgStyledText> in the popup. The toolbar button shows <strong>II</strong> while you're paused. Paused time is left out of the video.</li>
  <li><strong>Start over or throw it away</strong>: <BgStyledText>Restart</BgStyledText> or <BgStyledText>Discard</BgStyledText> in the popup or the controls. Both ask first once you've recorded more than 5 seconds ("Restart this recording?", "Discard this recording?"), so a misclick never costs you a take.</li>
</Unordered>

<Screenshot src="/img/extension/popup-recording.png" alt="The Hippius popup during a recording, with the time, Pause, Restart, Stop recording and Discard" dark raw />

On the Free plan a recording stops on its own at 5 minutes, and the timer counts down the last minute. Paused time doesn't count. See [Plans and limits](/use/browser-extension/plans).

### Floating controls {#floating-controls}

With the camera off, nothing floats over your screen by default, and you stop from the toolbar or with the shortcut. If you'd rather see the timer, Pause and Stop while you work in other apps, turn on **Floating controls** in Settings or under Options on the bar. The controls then float in a slim window above every app, and they're kept out of the video: where they sit over a recorded screen or area, the video shows a soft blur instead.

With the camera on, the controls always float with your camera. In an area recording, keep that window outside the area; the countdown warns you when it's inside.

### If your camera disappears from a tab recording {#camera-disappears}

In a tab recording, your camera bubble is drawn inside the tab. If the tab moves to another website, your browser won't let Hippius draw there until you click the Hippius button on the new page. On that tab, open the popup and click <BgStyledText>Put my camera back</BgStyledText>.

## When you stop {#when-you-stop}

A small card in the corner shows us encrypting and saving the recording. When it's done, the link is on your clipboard. A new tab opens the moment you press Stop, shows the recording being saved, and turns into the recording's page as soon as the link is ready, so you can watch it back. You can turn that off in [Settings](/use/browser-extension/captures#settings). If the link can't be made, the tab says why, with <BgStyledText>Retry</BgStyledText>. [When your link is ready](/use/browser-extension/sharing#when-your-link-is-ready) explains the card.

## If something goes wrong, your recording is safe {#your-recording-is-safe}

The recording is written to your computer as you record, a second at a time, so if your browser closes in the middle of one, what you recorded until then is kept. If it can't be saved straight away, for example because you're offline, it waits in your browser until it can. See [If a capture isn't saved yet](/use/browser-extension/captures#if-a-capture-isnt-saved-yet).

## Next

Your video's link is on your clipboard. [Share a link and see who watched](/use/browser-extension/sharing) shows who can open it and how to see who watched.
