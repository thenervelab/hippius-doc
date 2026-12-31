---
id: troubleshooting
title: Troubleshooting the extension
sidebar_label: Troubleshooting
slug: /use/browser-extension/troubleshooting
description: Fixes for common problems with the Hippius extension for Chrome and Edge, from a turned-off extension and silent shortcuts to every message on the connect page, a camera missing from a recording, captures that won't save, and accounts with no plan.
---

import BgStyledText from '@site/src/components/BgStyledText';

Most problems come down to a permission your browser or computer hasn't given yet, or a connection that has ended. Find what you're seeing below. Nothing you've captured is lost while you sort it out.

## The extension and its button {#the-extension-and-its-button}

### Chrome turned Hippius off after an update {#chrome-turned-hippius-off-after-an-update}

When an update needs a new permission, your browser keeps the extension off until you approve it. Open the puzzle piece menu or <code>chrome://extensions</code> (<code>edge://extensions</code> in Edge), find Hippius, and accept the new permission to turn it back on.

### The Hippius button shows a "!" {#the-hippius-button-shows-a-}

Something you asked for couldn't run. Hover over the button to see why, or open the popup, which says it too. The usual reasons are a page no extension may capture (your browser's own pages, the Chrome Web Store and other extensions' pages), the Free plan's 25 recordings being used up, an account with no plan, a capture that failed to save after you closed its card, or Hippius not being able to count your recordings.

### I can't find the Hippius button {#i-cant-find-the-hippius-button}

It's probably not pinned. Click the puzzle piece at the top right of your browser and click the pin next to Hippius. See [Pin it to your toolbar](/use/browser-extension/get-started#pin-it-to-your-toolbar).

### A shortcut does nothing {#a-shortcut-does-nothing}

It may have no keys, or another extension may use them. Open Settings in the popup and use <BgStyledText>Set</BgStyledText> under Keyboard shortcuts, or see [Change a shortcut](/use/browser-extension/shortcuts#change-a-shortcut). On a page no extension may capture, a shortcut can't run either: the button shows a **!**.

## Connecting and your password {#connecting-and-your-password}

### Hippius asks me to connect again {#hippius-asks-me-to-connect-again}

You probably restarted your browser. We keep the connection to your account only while the browser is open, so after a restart the popup shows **Connect your Hippius account** again. Click <BgStyledText>Connect account</BgStyledText>, then <BgStyledText>Connect</BgStyledText> on the page that opens at drive.hippius.com, and enter your unlock password if it asks.

If the browser was open the whole time, the connection ended another way: you disconnected, or the Hippius Drive sign-in you connected with ran out after 30 days. The popup says **Your session ended** and offers to connect again. To switch to another Hippius account instead, choose <BgStyledText>Use a different account</BgStyledText>.

Anything you captured in the meantime saves once you're connected. Captures taken while you weren't connected wait on your computer unencrypted until then ([why](/use/browser-extension/account#captures-you-take-while-youre-not-connected)).

### The connect page asks me to set an unlock password {#the-console-asks-for-a-password-i-never-made}

The page says **Set an unlock password to connect** when your account doesn't have one yet. That's normal for a new account. Press <BgStyledText>Set unlock password</BgStyledText>, choose a password of at least 10 characters (the meter must read **Strong**), save your 12-word recovery seed, and press <BgStyledText>Continue to connect</BgStyledText>. Connecting carries on by itself. [Set your unlock password](/use/browser-extension/get-started#set-your-unlock-password) has more.

### Hippius Drive keeps asking for my password when I connect {#the-console-keeps-asking-for-my-password-when-i-connect}

Hippius Drive needs your unlock password to hand the extension the key to your Captures drive ([why](/use/browser-extension/account#why-the-console-asks-for-your-password)), and every new tab asks for it again. It's the password you set in Hippius, not the password of your Apple, Google or GitHub account. If you've forgotten it, click <BgStyledText>Forgot your password?</BgStyledText> in the **Unlock Drive** dialog and use your recovery seed or access key.

### Messages on the connect page {#connect-page-messages}

| What the page says | What it means | What to do |
|---|---|---|
| "The Hippius extension didn't answer. Check it's installed and turned on in this browser, then try again." | The page couldn't reach the extension in this browser. | Check Hippius is installed and turned on at <code>chrome://extensions</code> (<code>edge://extensions</code> in Edge). Then click <BgStyledText>Connect account</BgStyledText> in the extension again, in the same browser. |
| "The extension is connected to a different Hippius account. ..." | The extension already holds another account. | [Disconnect](/use/browser-extension/account#disconnect) in the popup, then click <BgStyledText>Connect account</BgStyledText> again while signed in to the account you want. |
| "This Connect request has expired or was already used. Press Connect in the Hippius extension to start again." | The connect tab is older than 15 minutes, or it was already used. | Click <BgStyledText>Connect account</BgStyledText> in the extension again and use the new tab it opens. |
| "This page was opened by an older version of the Hippius extension. ..." | Your extension is out of date. | Open <code>chrome://extensions</code>, turn on <strong>Developer mode</strong>, click <strong>Update</strong> (or restart the browser), then connect again. |
| "This isn't the Hippius extension" | The page was opened by something other than the Hippius extension. Nothing was shared. | Click <BgStyledText>Connect account</BgStyledText> in the Hippius popup to start again. |
| "Your session has ended. Sign in again, then press Connect." | You were signed out of Hippius Drive while connecting. | Sign in at drive.hippius.com, then click <BgStyledText>Connect account</BgStyledText> in the extension again. |
| "The extension couldn't save the connection. Try again from the extension." or "Something went wrong while connecting. Try again." | Connecting failed partway. | Click <BgStyledText>Connect account</BgStyledText> in the extension again. |

## Recording and the camera {#recording-and-the-camera}

### My camera isn't in my recording {#my-camera-isnt-in-my-recording}

Your camera is in every recording while it's on: drawn in the corner of a window or tab you share, over the floating window when you share an entire screen, and wherever you placed it in an area. Check you didn't hide it with the camera button in the controls, and that the camera switch on the bar was on before you started. [Your camera with Screen](/use/browser-extension/recording#your-camera-with-screen) explains.

### My camera disappeared from a tab recording {#my-camera-disappeared-from-a-tab-recording}

In a tab recording, your camera bubble is drawn inside the tab. If the tab moves to another website, your browser won't let Hippius draw there until you click the Hippius button on the new page. On that tab, open the popup and click <BgStyledText>Put my camera back</BgStyledText>.

### I can't see any controls while I record {#no-controls-while-recording}

That's how recording starts with the camera off: nothing floats over your screen, so nothing of Hippius gets into the video. Stop with <BgStyledText>Alt Shift M</BgStyledText> (<BgStyledText>Option Shift M</BgStyledText> on a Mac), the Hippius button and <BgStyledText>Stop recording</BgStyledText>, or your browser's **Stop sharing** bar. To see the timer, Pause and Stop while you record, turn on **Floating controls** in Settings ([more](/use/browser-extension/recording#floating-controls)).

### The camera or microphone shows Allow again {#the-camera-or-microphone-shows-allow-again}

Your browser no longer lets Hippius use them, for example because they were allowed only once, or taken back in the browser's settings. Click <BgStyledText>Allow</BgStyledText> and allow them for Hippius again.

### The sharing dialog lists no screens or windows (Mac) {#the-sharing-dialog-lists-no-screens-or-windows-mac}

macOS needs to allow your browser to record the screen, and Hippius tells you when it doesn't. Open **System Settings**, then **Privacy & Security**, then **Screen & System Audio Recording** (**Screen Recording** on older versions of macOS), turn your browser on, and restart it.

### Record says it couldn't count your recordings {#record-says-it-couldnt-count-your-recordings}

On the Free plan, Hippius checks how many recordings you have before starting. When it can't (you're offline, or we couldn't be reached), it doesn't start, so it never records something it can't save. Check your connection and click <BgStyledText>Retry</BgStyledText>.

## Saving {#saving}

### A capture says Not saved yet {#a-capture-says-not-saved-yet}

It couldn't be uploaded straight away, for example because you were offline, you weren't connected, or your Drive is full. It waits in your browser. Click <BgStyledText>Retry</BgStyledText> (or <BgStyledText>Save</BgStyledText>) on its row to open its card, which offers the next step. See [If a capture isn't saved yet](/use/browser-extension/captures#if-a-capture-isnt-saved-yet). Don't remove the extension while captures are waiting: they live only in this browser.

### The capture card says Your storage is full {#storage-full}

Your Drive has no room left. Delete files you no longer need and [empty Trash](/use/drive/web/trash#empty-trash), or click <BgStyledText>Upgrade</BgStyledText> to choose a bigger plan at drive.hippius.com, then click <BgStyledText>Retry</BgStyledText> on the card.

### The popup says No storage plan yet {#the-popup-says-no-storage-plan-yet}

Your account has no free storage, which is usual for accounts that sign in with an access key, so there's nowhere to save captures. Click <BgStyledText>Choose a plan</BgStyledText> to pick one at drive.hippius.com. See [No plan](/use/browser-extension/plans#no-plan).

## Start fresh {#start-fresh}

If the extension keeps misbehaving, [disconnect](/use/browser-extension/account#disconnect), restart your browser and connect again. If that doesn't help, [remove the extension](/use/browser-extension/get-started#remove-the-extension) and install it again from the Chrome Web Store. Your saved captures stay in your Drive either way.

## Something else {#something-else}

Click the help button at the top of the popup and choose <BgStyledText>Copy diagnostics</BgStyledText>. It copies a short report of what Hippius did recently, with no account details, links or keys, which you can paste when you contact us. **Contact support** in the same menu starts an email to support@hippius.com, or see [Help and support](/use/help-support). [Questions and answers](/use/browser-extension/faq) may also have your answer.
