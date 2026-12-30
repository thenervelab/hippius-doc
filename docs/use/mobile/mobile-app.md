---
id: mobile-app
title: Hippius Drive Mobile App
sidebar_label: Getting Started
slug: /use/mobile/getting-started
description: Install Hippius Drive on iPhone or Android, sign in, set your unlock password, find your way around, and uninstall the app safely.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

Hippius Drive puts your files on your phone. You can browse everything you store with us, upload from your camera roll, share a file or folder with a link, work in drives you share with other people, and let your photos back themselves up while you get on with your day.

It's the same account and the same files you see in the desktop app and in Hippius Drive on the web (drive.hippius.com). Anything you add in one shows up in the others.

We encrypt everything on your phone before it leaves it. What travels over the network, and what we store, can't be read without your key.

## Before you start {#before-you-start}

<Unordered>
  <li><strong>A phone</strong> with iOS 16.4 or later, or Android 7.0 or later.</li>
  <li><strong>A way to sign in</strong>: an Apple, Google or GitHub account, or the 12-word access key of an existing Hippius account. You don't need a Hippius account first.</li>
  <li><strong>Storage</strong>: Apple, Google and GitHub sign-ins come with the 10 GB Free plan. An access key account has no free storage and needs a plan before its first upload. The app sells nothing: you subscribe on the web. See <a href="#your-plan">Your plan</a>.</li>
  <li><strong>An unlock password</strong>, which the app asks you to create before your first upload if your account doesn't have one yet. See <a href="#your-unlock-password">Your unlock password</a>.</li>
</Unordered>

## Installing the app

The app is called **Hippius Drive**. It is on **Google Play** for Android phones and the **App Store** for iPhones.

### On Android {#install-android}

<Ordered>
  <li>On your Android phone, open <a href="https://play.google.com/store/apps/details?id=com.hippius.mobile">Hippius Drive on Google Play</a>, or search for <strong>Hippius Drive</strong> in the Play Store.</li>
  <li>Tap <BgStyledText>Install</BgStyledText>.</li>
  <li>Open the app when it has finished installing.</li>
</Ordered>

The app needs Android 7.0 or later.

You're done when the app opens on its introduction screen. Carry on with [Signing in](#signing-in).

### On iPhone {#install-iphone}

<Ordered>
  <li>On your iPhone, open <a href="https://apps.apple.com/app/hippius/id6794237382">Hippius Drive on the App Store</a>, or search for <strong>Hippius Drive</strong> in the App Store.</li>
  <li>Tap <BgStyledText>Get</BgStyledText>, and confirm if your iPhone asks.</li>
  <li>Open the app when it has finished installing.</li>
</Ordered>

The app needs iOS 16.4 or later. It runs on iPad too, in the iPhone layout.

You're done when the app opens on its introduction screen. Carry on with [Signing in](#signing-in).

## Signing in {#signing-in}

You don't need an account before you start. Signing in with Apple, Google or GitHub creates one for you if you don't have one yet.

If you've used Hippius before, sign in the same way you do everywhere else, and your files are waiting for you.

<Ordered>
  <li>Open the app and go through the short introduction. Tap <BgStyledText>Continue</BgStyledText>, then <BgStyledText>Proceed to log in</BgStyledText>.</li>
  <li>On <strong>Log In to Hippius</strong>, choose how you want to continue: <BgStyledText>Continue with Apple</BgStyledText>, <BgStyledText>Continue with Google</BgStyledText>, <BgStyledText>Continue with GitHub</BgStyledText>, or <BgStyledText>Continue with Access Key</BgStyledText>. All four work on iPhone and Android.</li>
  <li>Apple, Google and GitHub open a browser sheet where you approve the sign-in and come straight back to the app.</li>
  <li>For an access key, type or paste the 12-word access key of an existing Hippius account under <strong>Access Key</strong> and tap <BgStyledText>Log In</BgStyledText>. Use this if you already have one.</li>
</Ordered>

<Screenshot src="/img/mobile/sign-in.png" alt="Log In to Hippius with Continue with Apple, Continue with Google, Continue with GitHub and Continue with Access Key" dark raw phone />

You're done when the app opens on **Overview**. If your account already has an unlock password, the app first shows **Unlock Your Account**: enter that password to carry on. If sign-in fails, see [Signing in and unlocking](/use/mobile/troubleshooting#signing-in-and-unlocking).

:::warning
Your access key is the key to your files, not just a password. Anyone who has it can read everything you store. Keep it somewhere only you can reach, and never send it to anyone, including us. We will never ask for it.
:::

How you sign in also decides whether your account includes free storage. Apple, Google and GitHub accounts come with the 10 GB **Free** plan. Access key accounts need a plan before their first upload. See [Plans and Storage](/use/mobile/plans).

## Your unlock password

Your **unlock password** protects an encrypted copy of your recovery seed that we keep for your account. It is the same password you use in the desktop app and in Hippius Drive on the web. It is not your Apple, Google or GitHub password.

When the app asks for it depends on the situation:

<Unordered>
  <li><strong>New account, first upload or Camera Uploads.</strong> The app asks you to create an unlock password before anything is encrypted. It needs at least 10 characters and a <strong>Strong</strong> rating. For an Apple, Google or GitHub account, this is also when your recovery seed is created. Afterwards, a <strong>Save your recovery seed</strong> card appears on Overview. Tap <BgStyledText>View seed</BgStyledText> and <a href="/use/mobile/settings#backing-up-your-mnemonic-seed">write it down</a>.</li>
  <li><strong>Existing unlock password, new phone.</strong> After you sign in, the app asks you to enter the password once so it can open your seed on this device.</li>
  <li><strong>Any time from Settings.</strong> You can set, change, or restore the password under <a href="/use/mobile/settings#unlock-password">Settings → Security</a>.</li>
</Unordered>

:::warning
We cannot reset your unlock password or recover it for you. If you forget it, your recovery seed can restore access and set a new one. See [Restore Access](/use/mobile/settings#restore-access).
:::

## Finding your way around {#finding-your-way-around}

The app has two main screens, **Overview** and **Drive**. Switch between them with the bar at the bottom of the screen.

<Screenshot src="/img/mobile/overview.png" alt="Overview with Recents, the Storage card, Starred and Offline, and the Overview and Drive bar at the bottom" dark raw phone />

**At the top** of both screens:

<Unordered>
  <li><strong>Your account</strong>: your picture and your email, GitHub name or wallet address. Under it, a line shows what is uploading, such as <strong>Backing up 120 of 340</strong>, or <strong>Upload activity</strong> when nothing is. Tap the line to open your uploads.</li>
  <li>The <strong>upload</strong> button opens <strong>Your Uploads</strong>, where you can follow, pause or cancel anything that is uploading or backing up. Its icon shows a progress ring while something is uploading.</li>
  <li>The <strong>bell</strong> opens your <a href="#notifications">notifications</a>. A badge counts the ones you have not read.</li>
  <li>The <strong>gear</strong> opens <a href="/use/mobile/settings">Settings</a>.</li>
</Unordered>

**At the bottom**:

<Unordered>
  <li><strong>Overview</strong> is your home screen. See below.</li>
  <li><strong>Drive</strong> is your files, in four tabs: <strong>My drives</strong>, <strong>Shared</strong>, <strong>Captures</strong> and <strong>Trash</strong>. Browse, search, upload, preview, download, and organise them into folders. See <a href="/use/mobile/drive">Your Files</a>.</li>
  <li>The <BgStyledText>+</BgStyledText> button adds something: <strong>Upload Photos</strong>, <strong>Upload files</strong>, <strong>Create Folder</strong>, or <strong>Take photo or video</strong>. See <a href="/use/mobile/drive#adding-files">Adding files</a>.</li>
</Unordered>

### Overview {#overview}

Overview shows, from top to bottom:

<Unordered>
  <li><strong>Recents</strong>: the files you added most recently. Tap the arrow to go to Drive.</li>
  <li>The <strong>Storage</strong> card: how full your Drive is. See <a href="/use/mobile/plans#what-the-app-shows">Plans and Storage</a>.</li>
  <li><strong>Save your recovery seed</strong>, only for a new Apple, Google or GitHub account after its first upload. Tap <BgStyledText>View seed</BgStyledText> to back the seed up. <BgStyledText>Later</BgStyledText> hides the card for good, so only tap it once the seed is safe.</li>
  <li>Cards that ask for something only when it's needed, such as <a href="/use/mobile/camera-uploads#waiting-for-encryption">Protect your account to back up photos</a> or, on iPhone, <a href="/use/mobile/camera-uploads#keeping-it-running-iphone">Keep backing up in the background</a>.</li>
  <li>A card to set up <a href="/use/mobile/camera-uploads">Camera Uploads</a>. Once you have set it up, it is replaced by <strong>Storage Distribution</strong>, a breakdown of what is using your storage.</li>
  <li><strong>Starred</strong>: the files, folders and drives you starred. Tap the arrow to open them all. See <a href="/use/mobile/drive#starred">Starred</a>.</li>
  <li><strong>Offline</strong>: the files and folders you keep on this phone to open without a connection. Tap the arrow to open them all. See <a href="/use/mobile/drive#offline-files">Offline files</a>.</li>
</Unordered>

## Notifications {#notifications}

Tap the **bell** to see your notifications. The app sends these:

<Unordered>
  <li><strong>Hello from Hippius</strong>, once, when you first sign in.</li>
  <li><strong>Hippius updated to v1.6.0</strong> (with the version you installed), after you install a new version from the App Store or Google Play.</li>
  <li><strong>Backup finished</strong>, when Camera Uploads has backed up your photos, for example <strong>Backed up 12 new photos</strong>. If some could not be backed up, it says how many need attention. If none could, it reads <strong>Backup Didn't Finish</strong>. Its <strong>Open</strong> button, such as <BgStyledText>Open Camera Uploads</BgStyledText>, takes you to your backup folder. You can turn these off with <a href="/use/mobile/settings#backup-notifications">Backup notifications</a>.</li>
  <li><strong>Backup paused</strong>, on iPhone, when iOS stops a backup that was running in the background. Open the app to carry on.</li>
  <li><strong>New views</strong> on your share links, on a paid plan, for example <strong>Deck.pdf, 3 new views</strong>. See <a href="/use/mobile/shared-links">Sharing Files</a>.</li>
</Unordered>

All but Hello from Hippius also appear on your phone, so you know without opening the app. Tapping one opens the app on that notification.

In the list, tap a notification to read it, press and hold it to mark it as read or unread or delete it, or swipe it left to delete it. **Mark all as read** clears the unread badge.

## Home screen widgets {#home-screen-widgets}

Widgets put Hippius on your home screen, so you can start an upload or check on a backup without opening the app.

### On Android {#android-widgets}

To add one, press and hold an empty spot on your home screen, tap **Widgets**, find **Hippius Drive**, and drag the widget you want into place. You can resize them.

There are four:

| Widget               | What it shows                                                                                    | Tap it to                      |
| -------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------ |
| **Upload & Backup**  | The progress of your uploads and your Camera Uploads backup, as it happens. See below.           | Open Your Uploads              |
| **Quick Actions**    | Four buttons: **Create Folder**, **Upload files**, **Upload Photos** and **Take photo or video** | Jump straight into that action |
| **Storage**          | How full your Drive is                                                                           | Open the Storage screen        |
| **Storage Overview** | How full your Drive is, with the space used by videos, images, docs and others                   | Open the Storage screen        |

A new **Storage** widget reads **Open to refresh** until the app has filled it in. All the widgets are cleared when you log out.

#### The Upload & Backup widget {#upload-backup-widget}

This widget shows your upload activity on your home screen, so you can follow a backup or a big upload without opening the app. It shows the same progress as the line under your name in the app:

<Unordered>
  <li><strong>While something is uploading</strong>, what is happening, such as <strong>Backing up 120 of 340</strong> or <strong>Uploading 4 of 12</strong>, with a percentage and a progress bar. It reads <strong>Scanning backup…</strong> while the app is still counting your photos.</li>
  <li><strong>While it is paused</strong>, <strong>Backup paused</strong> or <strong>Uploads paused</strong>. This includes while <strong>Upload on Wi-Fi only</strong> is holding uploads on mobile data.</li>
  <li><strong>When something failed</strong>, how many items need you, such as <strong>3 backup items failed</strong>.</li>
  <li><strong>When it is done</strong>, how it went, such as <strong>Backed up 340 photos</strong> or <strong>Uploaded 5 files</strong>. Once you clear it in Your Uploads, it reads <strong>Up to date</strong>. With nothing to report, it reads <strong>No active uploads</strong> and <strong>All caught up</strong>.</li>
</Unordered>

It keeps updating while Camera Uploads runs in the background. Tap it to open **Your Uploads**, where you can pause, resume, retry or skip. See [Following the backup](/use/mobile/camera-uploads#following-the-backup).

<Screenshot src="/img/mobile/widgets/android.png" dark="/img/mobile/widgets/android.png" alt="The Upload & Backup, Storage and Quick Actions widgets on an Android home screen" raw phone />
{/* shot-todo: Android widgets on a home screen, light only (mobile/widgets/android) | user */}

### On iPhone {#iphone-widgets}

To add one, press and hold an empty spot on your Home Screen until the apps jiggle, tap **Edit**, then **Add Widget**. Search for **Hippius Drive**, pick a widget and tap **Add Widget**.

iPhone widgets need iOS 17 or later. They are shortcuts: each one opens the app straight into an action.

| Widget               | Size   | Tap it to                                   |
| -------------------- | ------ | ------------------------------------------- |
| **Create Folder**    | Small  | Create a new folder                         |
| **Upload Photos**    | Small  | Pick photos or videos to upload             |
| **Upload Files**     | Small  | Pick files to upload                        |
| **Take Photo/Video** | Small  | Open the camera and upload what you capture |
| **Quick Actions**    | Medium | All four actions in one widget              |

There is no upload progress or storage widget on iPhone. To follow a backup, open the app and tap the upload button at the top.

## Keeping the app up to date {#updates}

The app checks for a new version by itself shortly after it opens. If there is one, it tells you and offers to update. Tap <BgStyledText>Not now</BgStyledText> to be reminded a day later.

You can check yourself any time with <a href="/use/mobile/settings#help-and-app-information">Settings → Check for Updates</a>, which also tells you when you are already on the latest version.

Small updates install inside the app. Tap <BgStyledText>Update now</BgStyledText>, wait a few seconds for the download, then tap <BgStyledText>Restart now</BgStyledText>. Uploads that were in progress carry on after the restart.

### On Android {#updates-android}

Bigger updates come from Google Play. Tap <BgStyledText>Update now</BgStyledText> and Google Play installs the new version for you without leaving the app. If it can't, the button reads <BgStyledText>Open Play Store</BgStyledText> instead. It takes you to Hippius Drive on Google Play, where you tap **Update**.

### On iPhone {#updates-iphone}

Bigger updates come from the App Store. Tap <BgStyledText>Open App Store</BgStyledText>, then tap **Update** on the Hippius Drive page.

## What you can do

<Unordered>
  <li><strong>Your files.</strong> Upload, preview, download, rename and move. See <a href="/use/mobile/drive">Your Files</a>.</li>
  <li><strong>Trash.</strong> What you delete stays in Trash for 30 days, so you can get it back. See <a href="/use/mobile/drive#trash">Trash</a>.</li>
  <li><strong>Camera Uploads.</strong> Back up your photos and videos on their own. See <a href="/use/mobile/camera-uploads">Camera Uploads</a>.</li>
  <li><strong>Shared links.</strong> Send a file or folder to someone who does not have Hippius. See <a href="/use/mobile/shared-links">Sharing Files</a>.</li>
  <li><strong>Shared drives.</strong> Let people into a drive or a folder with their own Hippius account, and open drives other people share with you. See <a href="/use/mobile/shared-drives">Shared Drives</a>.</li>
  <li><strong>Starred and offline files.</strong> Keep what you use most close at hand, and open it without a connection. See <a href="/use/mobile/drive#starred">Starred</a> and <a href="/use/mobile/drive#offline-files">Offline files</a>.</li>
  <li><strong>Your plan and storage.</strong> See how much space you have and what is using it. See <a href="/use/mobile/plans">Plans and Storage</a>.</li>
</Unordered>

## Coming back {#coming-back}

After your first sign-in, the app remembers you. Open it and you land on Overview, with nothing to type.

Now and then a session runs out. The app renews it by itself when it can. When it can't, it returns to **Log In to Hippius** with **Your session expired. Sign in again.** Sign in the same way as before. Your files are safe in your Drive, and the files you keep offline open again once you are signed in with the same account.

If this phone is unlinked on another device, the app signs out, deletes the files kept offline on it, and says **This phone was removed**. Your files are still in your Drive. Sign in again to use the app.

If you turn on **Biometric lock** in Settings, the app asks for your fingerprint or face before it opens. That lock is only on this phone, separate from your unlock password.

## Your plan {#your-plan}

The app shows your storage, not your plan: how much you have and how much you have used, on the **Storage** card. The app doesn't sell plans, and has no in-app purchases. You subscribe, change or cancel a plan on **Storage & Plan** in Hippius Drive on the web, at [drive.hippius.com/billing](https://drive.hippius.com/billing) {/* link-todo: /use/drive/web/storage-and-plan */}, signed in the same way as on your phone.

Once you subscribe there, the app picks the plan up on its own. There is nothing to enter twice. [Plans and Storage](/use/mobile/plans) walks through it step by step, and shows what the app looks like before and after.

## Uninstall the app {#uninstall}

Uninstalling removes the app from your phone, not your files. Everything you uploaded stays in your Drive.

<Unordered>
  <li><strong>What goes</strong> with the app: the files you kept offline on this phone and the app's cache.</li>
  <li><strong>What stays</strong>: your files, your plan and your share links. This phone also stays listed in <strong>Settings</strong>, <strong>Devices</strong> on your other devices until you unlink it there.</li>
  <li><strong>If you give the phone away or sell it</strong>: first remove your offline copies with <strong>Settings</strong>, <strong>Offline files</strong>, <BgStyledText>Remove all offline files</BgStyledText>, because logging out keeps them on the phone, locked. Then log out (<strong>Settings</strong>, <BgStyledText>Logout</BgStyledText>, confirm <BgStyledText>Logout</BgStyledText>) and delete the app. Last, unlink the phone from another device, or from Settings, Devices in Hippius Drive on the web {/* link-todo: /use/drive/web/settings */}. A phone can't unlink itself.</li>
</Unordered>

To uninstall, delete **Hippius Drive** the way you remove any app: on iPhone, press and hold its icon and tap **Remove App**, then **Delete App**. On Android, press and hold its icon and choose **Uninstall**, or use the Play Store.

If you install the app again on the same phone, sign in with the same account and [Camera Uploads](/use/mobile/camera-uploads#reinstalling-the-app) continues this phone's backup.

## Where to next

<Unordered>
  <li><a href="/use/mobile/drive">Your Files</a>: upload, preview, download and organise.</li>
  <li><a href="/use/mobile/camera-uploads">Camera Uploads</a>: back up your photos automatically.</li>
  <li><a href="/use/mobile/plans">Plans and Storage</a>: your plan, your storage, and subscribing on the web.</li>
  <li><a href="/use/mobile/settings">Settings</a>: security, biometric lock, Wi-Fi only uploads, appearance, account.</li>
</Unordered>
