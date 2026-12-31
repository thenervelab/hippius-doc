---
id: troubleshooting
title: Troubleshooting & FAQ
sidebar_label: Troubleshooting & FAQ
slug: /use/captures/troubleshooting
description: What each Hippius capture message means and what to do, in the desktop app and in Hippius Drive on the web (drive.hippius.com), when a screenshot or recording can't be uploaded, a link isn't copied or won't open, or Record won't start, plus answers to common questions about captures, links, custom domains, phones and agents.
pagination_next: null
---

import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

Most capture problems come down to one of three things: the capture couldn't reach your Drive, your browser or computer said no to something, or you've hit a Free plan limit. We work hard not to lose anything along the way: a capture that can't upload is kept until it can.

:::info Before you start
- In the desktop app, update to the latest version first: Settings, **Updates**, **Check for updates**.
- Note where you were (the desktop app, or drive.hippius.com and which browser) and the exact words on the card or the capture bar. Find them in the tables below.
:::

## Troubleshooting

<a id="a-capture-couldnt-be-uploaded"></a>
<a id="capture-says-checking-your-plan-or-we-couldnt-check-your-plan"></a>
<a id="capture-says-my-account-doesnt-include-free-storage"></a>
<a id="the-capture-was-saved-but-has-no-link"></a>
<a id="record-doesnt-start"></a>

### Messages in the desktop app {#desktop-messages}

The card in the corner after a capture, and the capture bar before one, say what went wrong in these words.

| What you see | What it means | What to do |
|---|---|---|
| Checking your plan… | We check your plan before each capture, because it decides the watermark, the 5-minute limit and the 25 free recordings. | Wait a moment. Nothing is captured until the check finishes. |
| We couldn't check your plan. Check your connection and try again. | The plan check failed, usually because you're offline. Nothing was captured. | Check your connection, then press **Retry**. |
| Captures are saved to Hippius Drive, and this account has no Drive storage yet. Choose a plan to start capturing. | Your account signs in with an access key and has no plan, so there's nowhere to save captures. | Press **Upgrade** and choose a plan in Storage &amp; Plan (see [Storage & Plan](/use/desktop/billing)). |
| We couldn't check how many free recordings you've used. Check your connection and try again. | On the Free plan, we count your recordings before you record. The count couldn't be read. | Check your connection, then try again. |
| You've used your 25 free recordings | All 25 Free plan recordings are used. Nothing was recorded. | **Upgrade** for unlimited recordings, or open **Captures** and delete an older recording, then remove it from Trash (see [Free and paid plans](/use/captures/plans)). The prompt on the capture bar has only **Not now** and **Upgrade**; the dialog in the main window also has **Open Captures**. |
| You've used your 25 free recordings, so this one is kept on this computer. Upgrade, or delete an older recording and retry. | The recording was made, but the server won't take a 26th free one. It's safe on your computer. | Upgrade, or delete an older recording and remove it from Trash, then press **Retry** on the card. |
| Free recordings stop at 5 minutes. Upgrade for longer recordings. | A Free plan recording reached 5 minutes and stopped. It's saved and shared as usual. | Nothing, or **Upgrade** for longer recordings. |
| Link copied, uploading… with *Keep Hippius open until the upload finishes.* | The link is on your clipboard, but the file is still uploading. | Keep Hippius open until the card says **Public link copied**. If you quit first, the link won't open. |
| Link failed, with *The link you copied won't open because its upload failed. Retry to make a new link.* | You were given the link before the upload finished, and the upload then failed, so that link never opens. | Press **Retry**. It makes a new link: send the new one instead. |
| A notification, **Link won't open**: *The link you copied for* (the file's name) *won't open because its upload couldn't be finished. Share it again to make a new link.* | The whole file was uploaded, but we couldn't finish its link, even after the app kept trying in the background. That link is turned off. | In **Captures**, open the capture's menu and choose **Share**, then **Share via link**, and send the new link. |
| Storage is full. Upgrade your plan to upload this capture. | You're at your plan's storage limit. The capture is kept on your computer. | Delete files you no longer need and empty Trash, or upgrade, then press **Retry**. |
| You're offline. Retry when you're back online. | The upload couldn't start or finish. The capture is kept on your computer. | Reconnect, then press **Retry**. The card also comes back with Retry the next time you capture, and when you open Hippius again, even after a restart. |
| The capture couldn't be uploaded. Retry in a moment. | Something else stopped the upload. The capture is kept on your computer. | Press **Retry** after a moment. |
| No link yet, with *The link couldn't be created. Try again in a moment.* (or *You're offline. Create the link when you're back online.*) | The capture is in your Drive, but its link wasn't made. | Press **Create link**, or share it later from Captures. |
| Waiting for a folder, or *Your capture is kept on this computer. Set up your Captures folder from the Captures page to upload it.* | You haven't chosen where captures are saved yet. | Open **Captures** and set up the folder (see [Choose where captures are saved](/use/captures#choose-where-captures-are-saved)). The capture uploads once it's ready. |
| Your Captures folder was moved or deleted. Choose it again in Settings. | The folder you picked isn't where it was. We don't make a new one, so nothing already in your drive is removed. | Open [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording), then **Capture folder**, and choose it again. |
| Couldn't save to your Desktop. | **Save to Desktop** or **Also save a copy to the Desktop** couldn't write the copy. The capture in your Drive is fine. | Press **Save to Desktop** in the card's More menu to try again. |

Recording on each system has its own requirements. The messages are listed in [Record your screen](/use/captures/recording): [On a Mac](/use/captures/recording#on-a-mac), [On Windows](/use/captures/recording#on-windows) and [On Linux](/use/captures/recording#on-linux).

<a id="the-console-opened-no-new-tab"></a>

### Messages on drive.hippius.com {#web-messages}

| What you see | What it means | What to do |
|---|---|---|
| Checking your plan... | The plan is being checked before the capture. | Wait a moment. |
| We couldn't check your plan. Check your connection and try again. | The plan check failed. Nothing was captured. | Check your connection, then press **Retry**. |
| Accounts signed in with an access key don't include free storage, so there's nowhere to save captures. Pick a plan to start capturing. | Your access-key account has no plan. | Choose a plan in [Storage &amp; Plan on drive.hippius.com](/use/drive/web/storage-and-plan). |
| We couldn't check how many free recordings you've used. Check your connection and try again. | The Free plan count couldn't be read. | Check your connection, then try again. |
| You've used your 25 free recordings | All 25 Free plan recordings are used. Nothing was recorded. | **Upgrade**, or **Open Captures** and delete an older recording, then remove it from Trash. |
| This recording is longer than the Free plan's 5 minutes, so it wasn't uploaded. Upgrade your plan to upload it. | The server refused a Free plan recording over 5 minutes. | Upgrade, then press **Retry**. |
| Storage full. Upgrade your plan or free up space. | You're at your plan's storage limit. | Delete files and empty Trash, or press **Upgrade**, then **Retry**. |
| Waiting for unlock, with *Unlock your Drive to save this capture.* | Your Drive is locked, so the capture can't be encrypted for it. | Press **Unlock** and enter your unlock password. |
| Couldn't reach your Drive. Try again. | The upload couldn't reach our servers. | Check your connection, then press **Retry**. |
| Saved, no link yet, with *Saved to your Drive, but the link couldn't be made.* | The capture is in your Drive, but its link wasn't made. | Press **Create link**, or share it later from Captures. |
| Sign in again to save this capture. | Your session ended. | Sign in again in this tab, then retry. |
| Kept in this browser until it is saved. Retry now, or later from Captures. | The capture didn't upload, and it's stored encrypted in this browser. It survives closing the tab or reloading, but only in this browser on this computer. | Press **Retry** now, or later at the top of the **Captures** page, where you can also **Discard** it. |
| Only in this tab until it is saved. Keep this tab open. | The browser couldn't keep a copy (for example in a private window, or while your Drive was locked). | Keep the tab open, fix the cause above, and press **Retry**. |
| Too large to keep in this browser. Keep this tab open until it is saved. | Captures kept in the browser can take up to 512 MB in all, and this one doesn't fit. | Keep the tab open until the card says **Link ready**. |
| Your browser blocked the new tab. Allow pop-ups for Hippius to open links automatically. | The link is ready, but your browser stopped Hippius Drive from opening it in a new tab. | Allow pop-ups for drive.hippius.com, or press **Open** on the card. |
| The link could not be copied. Select it and copy it instead. | The browser didn't let Hippius Drive use the clipboard. | Press **Copy link** again, or open the link and copy it from the address bar. |
| No screen was chosen, so nothing was captured. | You closed the browser's sharing dialog without choosing. | Start again and choose a screen, window or tab. |
| Your computer is not letting this browser record the screen. Allow it in your system's privacy settings (on a Mac: System Settings, Privacy and Security, Screen Recording), then try again. | Your system hasn't given your browser permission to see the screen. | Turn your browser on in that settings page, restart the browser, then try again. |
| Microphone access is blocked. Allow it in the browser's site settings (the icon beside the address), then try again. (or *Camera access is blocked...*) | The browser isn't allowed to use the microphone or camera on drive.hippius.com. | Allow it from the icon beside the address, then try again. |
| Recording an area needs Chrome or Edge. Screenshots of an area work here. | Safari and Firefox can't record an area. | Record a window or the entire screen, or use Chrome, Edge or the desktop app. |
| This browser cannot record the screen. Try the latest Chrome, Edge, Firefox or Safari on a computer. | The browser has no way to record the screen, as on a phone. | Use one of those browsers on a computer, or the desktop app. |

A capture kept in the browser shows at the top of the **Captures** page with a reason such as **Your storage is full** or **Your Drive couldn't be reached**, and **Retry** and **Discard** buttons. We also remind you about it the next time you unlock your Drive.

### The link wasn't copied {#the-link-wasnt-copied}

Sometimes the system or the browser doesn't let the app use the clipboard, for example when you've clicked into another app while the upload finished. Press <BgStyledText>Copy link</BgStyledText> on the card. If that doesn't work either, open the link and copy it from the address bar, or copy it from **Shared**, **Shared links**.

### Someone says my link no longer works {#someone-says-my-link-no-longer-works}

A link stops working when you revoke it, when it expires, or when you delete the capture forever with **Also turn off its links** ticked. Desktop capture links never expire unless you changed **Links expire after** in Settings, General. Make a new link for the capture: in **Captures**, open its menu and choose **Share**, then **Share via link** (desktop) or **Share** (web). See [Share links for captures](/use/captures/share-links#who-can-open-a-capture-link).

<a id="theres-no-screenshot-or-record-button-in-the-console"></a>

### There's no Screenshot or Record button {#theres-no-screenshot-or-record-button}

In the desktop app, they're in the **New** menu at the top of the sidebar (under **Capture**), on the **Captures** page, and in the window that opens from the Hippius icon in your menu bar (the system tray on Windows; Linux has no such window). If **Captures** isn't in the sidebar at all, this computer can't capture: check the requirements in [Pick your app](/use/captures#where-you-can-use-it).

On drive.hippius.com, they're on the **Captures** page and in the **+ New** menu, under Capture, on a computer. They're hidden on phones, in a drive someone else shared with you, and when the browser window is narrower than 640 pixels. Make the window wider, or use the desktop app.

### Record an area is greyed out {#record-an-area-is-greyed-out}

Recording an area on drive.hippius.com needs Chrome or Edge. In Safari and Firefox, record the window or the entire screen instead. Screenshots of an area work in every browser.

### My camera isn't in the recording {#my-camera-isnt-in-the-recording}

On drive.hippius.com, Safari and Firefox only record the camera with **Entire screen**, and Firefox doesn't offer the camera at all. Use Chrome or Edge, or the desktop app, to have your camera in window and area recordings. In the desktop app on Linux with Wayland, a window recording doesn't film the camera: record the entire screen or an area. Also check that your browser or computer is allowed to use the camera.

### My keyboard shortcut doesn't work {#my-keyboard-shortcut-doesnt-work}

In the desktop app, check the keys in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording). If another app already uses them, press **Change** and pick new ones, or **Reset** to put the original keys back. **Turn off** stops a shortcut altogether. The app won't take keys your system uses for its own screenshots.

On Linux with Wayland, apps can't listen for keys on their own, so the shortcut only works once you've added it in your desktop's keyboard settings. Settings shows the command for each shortcut: press **Copy command** and add it as a custom shortcut. On GNOME, **Add for me** adds the screenshot shortcut for you. The recording shortcut always needs adding by hand: copy its command (it ends in `--record`) from Settings.

On drive.hippius.com, the stop shortcut (<BgStyledText>⌥⇧X</BgStyledText>, or <BgStyledText>Alt+Shift+X</BgStyledText> on Windows and Linux) only works while the Hippius Drive tab or its floating controls window is in front.

### The recording controls showed up in my video {#the-recording-controls-showed-up-in-my-video}

That depends on where you recorded. In the desktop app on a Mac and Windows they're never filmed, but on Linux they always are, because Linux doesn't let an app hide a window from a recording. On drive.hippius.com, recording the entire screen films the floating controls window; record a window or an area instead to keep them out. See [Keep the controls out of the video](/use/captures/recording#keep-the-controls-out-of-the-video).

### Nothing gets captured on a Mac {#nothing-gets-captured-on-a-mac}

macOS needs your permission before any app can see the screen. In the **Allow screen recording** dialog, follow the steps to switch Hippius on in System Settings, then press **Relaunch Hippius**. macOS only applies the change after the app restarts. The steps are in [The first time on a Mac](/use/captures/screenshots#the-first-time-on-a-mac).

If the app still can't record after you relaunch it, macOS is holding an old entry for it. The dialog says so and its button changes to **Allow again**. In System Settings, Privacy &amp; Security, **Screen &amp; System Audio Recording** (**Screen Recording** on macOS 13), select Hippius and remove it with the minus button, then press **Allow again** in Hippius. **Allow again** can also remove the old entry for you; if it can't, the dialog says so.

On macOS 15 and later, macOS asks about once a month whether Hippius can keep recording your screen. Allow it, and capturing carries on as before.

Screen recording also needs macOS 13 or later, and recording your microphone needs macOS 15 or later. On an older Mac, Record is shown greyed out with the reason.

<a id="theres-no-record-on-windows"></a>

### Record doesn't work on Windows {#record-doesnt-work-on-windows}

Screen recording needs Windows 10 version 2004 or later, and on the N editions of Windows it needs the Media Feature Pack. The exact messages and fixes are in [On Windows](/use/captures/recording#on-windows).

The Windows installer isn't code signed yet, so Windows may show "Windows protected your PC" when you install the app. The install steps for [Windows](/use/desktop/getting-started#install-windows) show how to get past it.

### I can't find my captures folder {#i-cant-find-my-captures-folder}

In the desktop app, open [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording): **Capture folder** says where your captures are saved, and **Show in Finder** (**Show in folder** on Windows and Linux) opens it. Unless you chose another place, it's the `hippius-captures` folder in your Documents folder. If you picked a folder inside another drive, the Captures page tells you where it is and opens it.

### The link shows no picture in a chat {#the-link-shows-no-picture-in-a-chat}

A chat preview needs **Show a preview in chats** to be on when the link is made, and a link with a password never gets one. Some chat apps also keep the first preview they saw for a link, so a link pasted before the preview was ready may stay plain in that chat. See [chat previews](/use/captures/share-links#a-preview-when-you-paste-the-link-in-a-chat).

### Insights ask me to unlock before showing comments {#insights-ask-me-to-unlock-before-showing-comments}

We encrypt comments end to end with the link's key. On drive.hippius.com, Hippius Drive only asks when it can't find that key anywhere in your browser: not in this tab, not in your Drive if it's unlocked, and not in another Hippius Drive tab you have open. Enter your unlock password and the comments appear. For a link with a password, comments can only be read on the link's own page. See [Insights, comments and reactions](/use/captures/insights#privacy).

<a id="i-dont-see-insights-in-the-desktop-app"></a>

### A capture's Insights button is grey {#a-captures-insights-button-is-grey}

That capture has no share link yet, so there's nothing to count. Click the button and then <BgStyledText>Create link</BgStyledText> in the panel: the link is made and copied, and its Insights appear. See [A capture without a link yet](/use/captures/insights#a-capture-without-a-link-yet).

## FAQ

**Can I use my own domain for capture links?**

Not yet. It's something we'd like to offer.

**Can I get a shorter link?**

Not yet. A Hippius link is long because it carries the key that decrypts your capture, after the `#`. That key is what keeps the capture private from everyone without the link, including us.

**Can I take a screenshot or a recording on my phone?**

No. Captures are taken on a computer, in the desktop app, on drive.hippius.com or with the browser extension. Everything you capture there shows up in the mobile app's **Captures** tab and in Captures on drive.hippius.com, and the links work on any device.

**Is there a browser extension?**

Yes, for Chrome and Edge. It takes screenshots and records your screen from your browser's toolbar, without the browser differences described in [Record your screen](/use/captures/recording#browser-differences). See [Pick your app](/use/captures#where-you-can-use-it).

**Can people comment on my captures?**

Yes, when comments are on for the link. Anyone with the link can read them, and posting needs a Hippius account. People can tag you, or each other, by typing `@`. We encrypt comments end to end. You can delete a comment or block its author from that link in Insights. See [Insights, comments and reactions](/use/captures/insights).

**Who can see my captures?**

Only you, until you share them. Every capture gets a link that anyone holding it can open, so share it with care, and turn it off in **Shared**, **Shared links** once it has done its job. See [Share links for captures](/use/captures/share-links).

**How long does a capture's link last?**

Until you turn it off, in every app. In the desktop app you can give new capture links an end date instead: 1 day, 7 days or 30 days, under **Links expire after** in Settings, General. See [How long capture links last](/use/captures#how-long-capture-links-last).

**Can I stop links being made automatically?**

In the desktop app, yes: turn off **Copy a share link after capture** in the capture bar's Options or in Settings. On drive.hippius.com every capture gets a link; turn off the ones you don't need in **Shared**, **Shared links**.

**Can I turn capture off completely?**

There's no setting that turns capture off in the apps. You can turn off or change the desktop shortcuts (**Turn off**) in [Settings, Screenshots &amp; Recording](/use/desktop/settings#screenshots--recording), and nothing is captured unless you start it.

**If I delete a capture, does its link stop working?**

Not when you move it to Trash: the link keeps working, and you can still restore the capture. When you delete it forever from Captures or a drive (not from Trash), the desktop app and drive.hippius.com offer **Also turn off its links**, ticked to begin with. In the [browser extension](/use/browser-extension/captures#delete-a-capture), deleting a capture from the popup turns its links off for you. See [Delete a capture and its links](/use/captures/share-links#deleting-a-capture-doesnt-end-its-link) and [Remove a capture completely](/use/captures/share-links#remove-a-capture).

**Do captures use my storage?**

Yes, like any other file, and so does each link's copy and anything in Trash. See [Free and paid plans](/use/captures/plans#storage).

**Can a script or an AI agent take captures?**

No. We don't offer a capture API: a person takes screenshots and recordings in the desktop app, on drive.hippius.com or with the browser extension. A script can do the next best thing with the [Hippius Drive SDK](https://github.com/thenervelab/hippius-drive-sdk): upload a picture or a video it already has, and create a share link for it with the SDK's `client.shares.create`. Those files carry no watermark.

## Still stuck? {#still-stuck}

Get in touch through [Help &amp; Support](/use/help-support). Tell us whether you were in the desktop app (and which version, from Settings, Updates) or on drive.hippius.com (and which browser), and what the card said.
