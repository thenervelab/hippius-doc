---
id: troubleshooting
title: Troubleshooting
sidebar_label: Troubleshooting
slug: /use/mobile/troubleshooting
description: Fix common problems in the Hippius Drive mobile app, such as Camera Uploads that stop, full storage, getting more space, sign-in errors and files deleted by mistake, with the exact message you see and what to do.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';

## Introduction

Most problems in the app come down to one of a few things: a permission your phone has not granted, your phone pausing the app in the background, a Wi-Fi setting, storage running out, or signing in with a different account. Start with the problem that matches what you see.

## I deleted something by mistake {#deleted-by-mistake}

Deleted files and folders go to Trash and stay there for 30 days.

<Ordered>
  <li>Right after the delete, tap <strong>Undo</strong> in the bar at the bottom of the screen.</li>
  <li>Later, open <strong>Drive</strong>, then the <strong>Trash</strong> tab. For a drive someone shares with you, open that drive and choose <strong>Trash</strong> in its <strong>…</strong> menu.</li>
  <li>Tap the item and tap <BgStyledText>Restore</BgStyledText>. It goes back to the folder it came from.</li>
</Ordered>

Items deleted forever, items deleted with **Skip Trash when deleting** on, items older than 30 days, and whole drives can't be restored. See [Move to Trash](/use/mobile/drive#deleting).

## Backups {#backups}

### Camera Uploads stopped when I left the app {#backup-stops-in-background}

Whatever the cause, opening the app picks the backup up again from where it stopped. Photos that were already backed up are not uploaded again.

#### On Android {#backup-stops-android}

Android can stop apps in the background to save battery, and Camera Uploads with them. Check these, in order:

<Ordered>
  <li>Open <BgStyledText>Settings</BgStyledText> → <BgStyledText>Camera Uploads</BgStyledText>. If <strong>Continuous camera uploads</strong> reads <strong>Off</strong>, tap it, then <BgStyledText>Stop optimizing battery</BgStyledText>, and allow Hippius to run in the background. See <a href="/use/mobile/permissions#battery-optimization">Battery optimization</a>.</li>
  <li>Open your backup folder in Drive. If there is a <strong>warning triangle</strong> in its header, tap it and complete what it lists.</li>
  <li>Check your phone's own battery settings for Hippius, such as <strong>Unrestricted</strong>, <strong>Autostart</strong> or <strong>Allow background activity</strong>. The names differ from one phone maker to the next. See <a href="/use/mobile/permissions#phone-battery-managers">When your phone stops backups anyway</a>.</li>
  <li>Don't use <strong>Force stop</strong> on Hippius. It stops backups until you open the app again.</li>
</Ordered>

Even with all of this done, **some Android phones still close Hippius in the background**, often within about 15 minutes of leaving it. The phone maker's own battery manager does this, whatever you have allowed, and the app can't prevent it. You can tell it has happened when the **Hippius Camera Uploads** notification disappears before the backup is finished. Open Hippius to carry on. For a big backup, keep your phone on Wi-Fi and plugged in, and open the app now and then.

#### On iPhone {#backup-stops-iphone}

On iOS 26 and later, a backup you start yourself keeps going after you leave the app, with iOS's own progress card. If iOS ends it early, it reads **Paused**, not failed, and a **Backup paused** notification asks you to open Hippius. Tap <BgStyledText>Continue in background</BgStyledText> on the card in the app to start it again. On earlier versions, iOS pauses backups shortly after you leave the app. Either way, iOS picks up new photos in the background only when it chooses, often hours later. Check these:

<Unordered>
  <li><strong>Background App Refresh</strong> is on for Hippius, under <strong>Settings → General → Background App Refresh</strong>.</li>
  <li><strong>Low Power Mode</strong> is off. It turns Background App Refresh off for every app.</li>
  <li>You haven't swiped Hippius away in the app switcher. iOS doesn't run it in the background again until you open it yourself.</li>
</Unordered>

For a big backup, use [Fast backup](/use/mobile/camera-uploads#fast-backup): the app open on screen, on Wi-Fi and plugged in. If the app says **Background backup isn't available right now**, keep it open to finish, or turn on Background App Refresh. See [How iOS runs backups in the background](/use/mobile/permissions#ios-background).

### Camera Uploads stopped after a long time without opening the app (Android) {#backup-stopped-after-months}

Android removes permissions from apps you haven't opened for a few months, and photo access goes with them. Open the app. If **Upload from** on the Camera Uploads screen reads **Not allowed**, allow photo access again. Then switch off **Pause app activity if unused** for Hippius so it doesn't happen again. See [Pause app activity if unused](/use/mobile/permissions#pause-app-activity).

### The backup is paused {#backup-paused}

The header reads **Backup paused**, and the progress in **Your Uploads** is grey. There are two reasons:

<Unordered>
  <li><strong>Someone tapped Pause.</strong> A pause lasts until you resume, even across restarts. Open <strong>Your Uploads</strong> and tap the resume button (▶).</li>
  <li><strong>Upload on Wi-Fi only is on and you are on mobile data.</strong> The backup carries on by itself once you are on Wi-Fi. If you tap resume, the app says <strong>Wi-Fi required to resume</strong>. See <a href="#nothing-uploads-on-mobile-data">Nothing uploads on mobile data</a>.</li>
</Unordered>

### Camera Uploads stopped after I restarted my phone (Android) {#after-restart}

Restarting your phone ends a running backup. Android's background checks carry on a batch at a time after the restart, but the quickest fix is to open Hippius once. The backup picks up where it left off.

### Nothing uploads on mobile data {#nothing-uploads-on-mobile-data}

**Upload on Wi-Fi only** is on. Uploads and backups wait for Wi-Fi, and carry on by themselves once you are connected. To use mobile data as well, turn off <BgStyledText>Settings</BgStyledText> → <BgStyledText>Upload on Wi-Fi only</BgStyledText>.

This is also why you may see **Camera Backup needs Wi-Fi**, **Uploads need Wi-Fi**, **Wi-Fi required to resume** or **Wi-Fi required to retry**.

### Only some of my photos are backed up {#only-some-photos}

Check each of these:

<Unordered>
  <li><strong>Videos.</strong> Videos are only backed up with <strong>Include videos</strong> turned on.</li>
  <li><strong>Still going.</strong> A first backup of a big library takes hours. Open <strong>Your Uploads</strong> to see how many are left.</li>
</Unordered>

#### On Android {#only-some-photos-android}

<Unordered>
  <li><strong>Photo access.</strong> If you chose <strong>Select photos and videos</strong> when Android asked, Hippius only sees those photos. The <strong>Upload from</strong> row reads <strong>Selected photos</strong>. Switch to <strong>Allow all</strong>. See <a href="/use/mobile/camera-uploads#photo-access">Photo access</a>.</li>
  <li><strong>Upload from.</strong> If you picked folders rather than <strong>All Photos</strong>, only those folders are backed up. Photos in other folders, such as Screenshots or WhatsApp Images, are left out.</li>
</Unordered>

#### On iPhone {#only-some-photos-iphone}

<Unordered>
  <li><strong>Photo access.</strong> If you chose <strong>Limit Access</strong> when iOS asked, Hippius only sees the photos you picked. The <strong>Upload from</strong> row reads <strong>Selected photos</strong>, and smart albums can't be picked. Switch to <strong>Full Access</strong> under <strong>Settings → Hippius Drive → Photos</strong>. See <a href="/use/mobile/camera-uploads#photo-access-on-iphone">Photo access on iPhone</a>.</li>
  <li><strong>Upload from.</strong> If you picked smart albums rather than <strong>Camera Roll</strong>, only what is in those albums is backed up. Albums you made yourself can't be picked, so choose <strong>Camera Roll</strong> to include everything.</li>
</Unordered>

### I can't turn on Camera Uploads {#cant-turn-on}

The Camera Uploads screen shows the reason under its options:

<Unordered>
  <li><strong>Photo access is off, so Camera Uploads can't back up your photos.</strong> Allow photo access in your phone's settings.</li>
  <li><strong>Select at least one photo or video to turn on Camera Uploads.</strong> You gave access to selected photos only, and none are selected. Give Hippius access to all your photos instead.</li>
  <li><strong>Camera Uploads needs your account protected first.</strong> You closed the unlock password step. Turn Camera Uploads on again and create or enter your unlock password. See <a href="/use/mobile/camera-uploads#turning-it-on">Setting it up for the first time</a>.</li>
</Unordered>

If **Upload on Wi-Fi only** is on and you are on mobile data, the app says **Camera Backup needs Wi-Fi** instead.

**On Android**, photo access is under **Settings → Apps → Hippius Drive → Permissions → Photos and videos**. Choose **Allow all**.

**On iPhone**, photo access is under **Settings → Hippius Drive → Photos**. Choose **Full Access**.

### Some items failed {#failed-items}

The header says how many, for example **3 backup items failed**. Open **Your Uploads** and tap a failed item to see why. Then:

<Unordered>
  <li>Tap <BgStyledText>Retry</BgStyledText> to try it again.</li>
  <li>Tap <BgStyledText>Skip</BgStyledText> to leave that item out, so the rest of the backup can finish. You can upload it by hand later.</li>
</Unordered>

With several failed, <BgStyledText>Retry all</BgStyledText> tries them all at once. Items that read **Retrying shortly** haven't failed yet: the app tries them again by itself. A photo marked **Backup is waiting** needs your encryption set up first. Tap <BgStyledText>Set up</BgStyledText>, as in <a href="/use/mobile/camera-uploads#waiting-for-encryption">If it waits for encryption</a>.

The app has already retried each failed item a few times by itself. If many items fail at once, check your connection, and check whether your storage is full.

If the reason says your phone needs more free space, free some up and retry. Files are encrypted on your phone before they are uploaded, and a large video needs room for its encrypted copy.

### I never got the "backup finished" notification {#no-finished-notification}

<Unordered>
  <li>Check that <BgStyledText>Settings</BgStyledText> → <BgStyledText>Backup notifications</BgStyledText> is on.</li>
  <li>Check that your phone allows notifications from Hippius. On Android, that is under <strong>Settings → Apps → Hippius Drive → Notifications</strong>.</li>
  <li>Open <strong>Your Uploads</strong>. A backup with failed items that are waiting for you doesn't count as finished. Retry or skip them, and the notification follows.</li>
</Unordered>

**On iPhone**, notifications for Hippius are under **Settings → Notifications → Hippius Drive**.

### I see the same photos twice {#duplicates}

Camera Uploads backs every photo up again, as new copies next to the old ones in the same folder, when it starts from scratch:

<Unordered>
  <li>on a new phone, or one that was erased or reset to factory settings;</li>
  <li>on iPhone, after you tap <BgStyledText>Set up as a new iPhone</BgStyledText>;</li>
  <li>after you reinstall the app, for photos that an app version older than 1.5.0 backed up.</li>
</Unordered>

The new copies' names end in a different code. Delete the copies you don't need. Reinstalling version 1.5.0 or later on the same phone continues its backup instead; see [Reinstalling the app](/use/mobile/camera-uploads#reinstalling-the-app).

### I edited a photo but Hippius still has the old one {#edited-photo}

Camera Uploads backs each photo up once, and doesn't upload it again when you edit it. Upload the edited version by hand from **Upload Photos**, or save your edit as a copy in your editing app so it is backed up as a new photo.

### My storage is full {#storage-full}

When your Drive is full, uploads and backups stop. Delete files you no longer need and empty Trash, since items in Trash still use your storage, or [get more storage](#get-more-storage). Then retry what failed. See [When your storage is full](/use/mobile/plans#when-your-storage-is-full).

## Plans and storage {#plans-and-storage}

### How do I subscribe or get more storage? {#get-more-storage}

You can't subscribe or buy storage in the app, on iPhone or Android, and the app won't show you a way to. You do it on **Storage & Plan** in Hippius Drive on the web, in any web browser. The browser on your phone works too.

<Ordered>
  <li>Open <a href="https://drive.hippius.com/billing">drive.hippius.com/billing</a> and sign in <strong>the same way you sign in to the app</strong>: the same Apple, Google or GitHub account, or the same access key.</li>
  <li>Click <BgStyledText>Choose</BgStyledText> on the plan you want.</li>
  <li>Pay with <strong>Card</strong> or <strong>Account Balance</strong>, then click <BgStyledText>Make payment</BgStyledText>.</li>
  <li>Go back to the app. Your new storage shows within a few seconds.</li>
</Ordered>

[Subscribing to a plan](/use/mobile/plans#subscribing-to-a-plan) has every step and the plans and prices, and [Changing or cancelling your plan](/use/mobile/plans#changing-or-cancelling-your-plan) covers moving between plans.

### The app says No Storage or Storage Full {#no-storage-message}

The app tells you what is wrong with your storage, but not how to get more. Here is what each message means:

| What you see | What it means | What to do |
| --- | --- | --- |
| **No Storage**, or **0 GB left** on the Storage card | The account has no storage. This only happens on an access key account without a plan. | [Subscribe on the web](#get-more-storage). |
| **Storage Full**, or **over limit** on the Storage card | The account has used all of its storage. New files can't be uploaded, and your files stay available. | Delete files you no longer need and empty Trash, or [get more storage](#get-more-storage). |
| **There's no storage left on this account, so this file wasn't uploaded.** | A file was refused because the account is out of storage. | The same as **Storage Full**, then retry it from **Your Uploads**. |

### I subscribed but the app still shows my old storage {#old-plan-showing}

<Unordered>
  <li>Switch away from the app and back again. It checks your plan whenever it comes back to the screen.</li>
  <li>Check the total on the <strong>Storage</strong> card, because the app doesn't show a plan name.</li>
  <li>Make sure you subscribed on the <strong>same account</strong> you use in the app: the same Apple, Google or GitHub account, or the same access key. A different one is a different Hippius account.</li>
  <li>After a card payment the plan can take up to a minute to activate. Check that it shows as your current plan on <strong>Storage &amp; Plan</strong> at drive.hippius.com.</li>
</Unordered>

### Uploads fail on an access key account {#access-key-no-plan}

Accounts that sign in with an access key don't include the free 10 GB, so their uploads and backups are refused until the account has a plan, and the app shows **No Storage**. Subscribe to one on the web. See [Subscribing to a plan](/use/mobile/plans#subscribing-to-a-plan). Without a plan, files the account already uploaded are permanently deleted after 30 days.

## Signing in and unlocking {#signing-in-and-unlocking}

### Sign-in messages {#sign-in-messages}

| What you see | What it means | What to do |
|---|---|---|
| **Invalid access key. Please ensure you've entered a valid recovery phrase.** | The words you typed aren't a valid 12-word access key. | Check each word and its order, then try again. |
| **Couldn't reach Hippius. Check your connection and try again.** | The phone couldn't reach us. | Connect to Wi-Fi or mobile data and try again. |
| **Couldn't sign in right now. Please try again.** | Something went wrong on our side. | Wait a moment and try again. If it keeps happening, [contact support](#still-stuck). |
| **Apple sign-in failed**, **Google sign-in failed** or **GitHub sign-in failed** | The sign-in in the browser sheet didn't finish. The message under it says why. | Try again. If you closed the browser sheet, nothing happened, so tap the button again. |
| **Your session expired. Sign in again.** | Your sign-in ran out and the app couldn't renew it. | Sign in the same way as before. Your files are safe. |
| **This phone was removed** | This phone was unlinked from your account on another device. You were signed out, and the files kept offline here were deleted. | Sign in again to use the app on this phone. Your files are still in your Drive. |

### I forgot my unlock password {#forgot-unlock-password}

Your recovery seed can set a new one. See [Restore Access](/use/mobile/settings#restore-access). Hippius can't reset the password for you, because we never see it.

### My files are gone after signing in {#files-gone}

You are probably signed in to a different account. Signing in with a different Apple, Google or GitHub account, or with a different access key, opens a different Hippius account. Log out and sign in exactly the way you did before.

If you deleted the files, see [I deleted something by mistake](#deleted-by-mistake).

## Still stuck? {#still-stuck}

Open <BgStyledText>Settings</BgStyledText> → <BgStyledText>Contact support</BgStyledText> to reach our team. It helps to tell us your phone model, its software version, and the **App version** shown in Settings.
