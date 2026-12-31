---
id: plans
title: Plans and limits
sidebar_label: Plans and limits
slug: /use/browser-extension/plans
description: What the Hippius extension includes on the Free plan (unlimited screenshots, 25 recordings of up to 5 minutes, a small watermark), what paid plans add, where to choose a plan, and why an account with no plan can't save captures.
---

import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

The extension itself is free. What you can capture depends on your Hippius Drive plan, because that's where we store your captures. The same rules apply in the extension, in Hippius Drive on the web and in the desktop app. The popup's account line shows your plan, for example **Connected · Free plan** or **Connected · Starter plan**, and so does the Account part of Settings.

## Free plan {#free-plan}

Every account that signs in with Apple, Google or GitHub starts on the Free plan, with 10 GB of storage and no card needed. For captures, it includes:

<Unordered>
  <li>Unlimited screenshots and unlimited share links.</li>
  <li>25 recordings in total. The popup shows how many you've used, for example <strong>3 of 25 recordings used</strong>, adds <strong>1 left</strong> at 24, and puts a lock on Record once all 25 are used.</li>
  <li>Recordings of up to 5 minutes. The timer counts down the last minute, then saves and shares the recording for you. Paused time doesn't count.</li>
  <li>A small watermark in the corner of each screenshot and recording: a dark label with the Hippius logo and "Recorded with Hippius". It's drawn into the picture before the capture is encrypted, so it stays when you share or download it.</li>
  <li>Share links without insights, comments or reactions. Those are part of the paid plans, and links you make after upgrading have them switched on.</li>
</Unordered>

<Screenshot src="/img/extension/popup-free-plan.png" alt="The popup on the Free plan: 3 of 25 recordings used, with See plans" dark raw />

### When you've used all 25 recordings {#when-youve-used-all-25-recordings}

Your Hippius account counts your recordings, the same count the desktop app and Hippius Drive on the web use, so recordings made in any Hippius app count. Screenshots never count. Renaming a recording or moving it out of your Captures drive doesn't free its slot.

Once you've used all 25, the popup says "All 25 free recordings are saved. Delete one or upgrade to record again.", and Record tells you before anything is recorded, so you never lose a take. To record again:

<Unordered>
  <li>Delete an older recording: move it to Trash from the popup with <BgStyledText>Move to Trash</BgStyledText> (<a href="/use/browser-extension/captures#delete-a-capture">how</a>), then delete it forever in <a href="/use/drive/web/trash#delete-forever">Trash</a>. Its slot is free only once it has left Trash (<a href="/use/captures/plans">how each app counts</a>).</li>
  <li>Or upgrade with <BgStyledText>Upgrade</BgStyledText>, which opens Storage &amp; Plan at drive.hippius.com.</li>
</Unordered>

<Screenshot src="/img/extension/free-plan-limit.png" alt="The capture bar's message when all 25 free recordings are used, with Not now and Upgrade" dark raw />

## Paid plans {#paid-plans}

A paid Drive plan lifts the recording limits: record as many videos as you like, as long as you like, with no watermark. Links you make get insights, comments and reactions, switched on from the start (see [See who watched](/use/browser-extension/sharing#see-who-watched)). The only limit is your plan's storage.

You choose or change a plan in **Storage &amp; Plan** at [drive.hippius.com/billing](https://drive.hippius.com/billing), which is where **See plans**, **Upgrade** and **Choose a plan** in the extension take you. [Storage &amp; Plan](/use/drive/web/storage-and-plan) in the Hippius Drive guide explains how, and [hippius.com/pricing](https://hippius.com/pricing) lists the prices. If you use the desktop app, its own Storage &amp; Plan page works too.

## No plan {#no-plan}

Accounts that sign in with Apple, Google or GitHub get the Free plan. An account with no free storage, such as one that signs in with a 12-word access key, has nowhere to save captures until it picks a plan.

The popup says **No storage plan yet**: "Your account doesn't include free storage, so captures have nowhere to be saved. Choose a plan to start capturing." Record, Screenshot and Upload show a lock, and the account line says **No plan**. Click <BgStyledText>Choose a plan</BgStyledText> to open Storage &amp; Plan at drive.hippius.com. We tell you before a capture is taken rather than after, so you never record something that can't be saved.

<Screenshot src="/img/extension/popup-no-plan.png" alt="The popup for an account with no plan: No storage plan yet, the reason, and Choose a plan" dark raw />

## Storage {#storage}

A capture is a file, so it counts toward your storage like any other: 10 GB on the Free plan, or your paid plan's size. Its share link keeps its own encrypted copy, which counts too until you turn the link off. If your Drive fills up, new captures wait in your browser under **Not saved yet** until you make room or upgrade ([what to do](/use/browser-extension/captures#if-a-capture-isnt-saved-yet)). [Free and paid plans](/use/captures/plans) has the full rules, shared by every Hippius app that captures.

## Next

Wondering what happens to your captures once they're saved? [Privacy and permissions](/use/browser-extension/privacy) explains what's encrypted and what isn't.
