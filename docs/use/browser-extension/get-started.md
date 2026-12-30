---
id: get-started
title: Install and connect the extension
sidebar_label: Install and connect
slug: /use/browser-extension/get-started
description: Install the Hippius extension from the Chrome Web Store, pin it, connect it to your Hippius account on drive.hippius.com (with a free account and unlock password if you're new), take your first capture, and remove the extension when you no longer need it.
---

import Ordered from '@site/src/components/Ordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

In about five minutes you'll have your first link on your clipboard. You install the extension, pin it where you can reach it, and connect it to your Hippius account, which is where we keep your captures. If you don't have an account yet, you make a free one along the way.

## Before you start

- Google Chrome or Microsoft Edge, version 130 or later, on a computer. To check, open the browser's menu, then **Help**, then **About Google Chrome** (or **About Microsoft Edge**).
- A way to sign in to Hippius: an Apple, Google or GitHub account, or a 12-word access key.
- About five minutes, and somewhere safe to write down 12 words if your account is new.

## Install the extension {#install-the-extension}

Chrome and Edge both install it from the Chrome Web Store.

<Screenshot src="/img/extension/store-add.png" alt="The Hippius listing on the Chrome Web Store, with the Hippius icon and name and the Add to Chrome button" raw />

<Ordered>
  <li>Open <a href="https://chromewebstore.google.com/detail/hippius/ndpfdlfaechmhnffnmkbfgddhneehgld">Hippius on the Chrome Web Store</a> and click <BgStyledText>Add to Chrome</BgStyledText>. In Edge, the store first asks whether to allow extensions from other stores. Allow it, then click the button again.</li>
  <li>Your browser lists what the extension may do. Confirm with <BgStyledText>Add extension</BgStyledText>. Wondering why it asks for each one? <a href="/use/browser-extension/privacy#why-it-asks-for-each-permission">Privacy and permissions</a> explains.</li>
  <li>A <strong>Welcome to Hippius</strong> tab opens.</li>
</Ordered>

<Screenshot src="/img/extension/install-permissions.png" alt="Chrome's Add Hippius? dialog, which says it can read and change all your data on all websites, capture content of your screen and manage your downloads, with Cancel and Add extension buttons" dark raw />

The welcome tab has four short steps: **Pin Hippius to your toolbar**, **Connect your Hippius account**, **Allow your camera and microphone** and **Take your first capture**. Each one ticks itself off when it's done, and you can skip any of them. The sections below follow the same order. To see the welcome tab again later, click the help button at the top of the popup and choose <BgStyledText>Getting started</BgStyledText>.

<Screenshot src="/img/extension/welcome.png" alt="The Welcome to Hippius tab with its four setup steps: pin Hippius, connect your account, allow your camera and microphone, and take your first capture" dark raw />

## Pin it to your toolbar {#pin-it-to-your-toolbar}

Pin Hippius so its button sits in your toolbar on every page. That button is where you start most captures, stop a recording and find your captures. Chrome often pins a new extension for you: if the Hippius button is already next to the puzzle piece at the top right, the welcome tab ticks this step and you can skip it. Otherwise:

<Ordered>
  <li>Click the puzzle piece (<strong>Extensions</strong>) at the top right of your browser.</li>
  <li>Click the pin next to <strong>Hippius</strong>.</li>
</Ordered>

<Screenshot src="/img/extension/pin-toolbar.png" alt="Chrome's Extensions menu open under the puzzle piece, with Hippius listed and the pin button next to it" dark raw />

Once it's pinned, the button also tells you what's happening: it shows <strong>REC</strong> while you record, <strong>II</strong> while you're paused, and <strong>!</strong> when something couldn't run.

## Create a free account {#create-a-free-account}

Every capture is saved to your own Hippius Drive, so the extension needs an account to save to. If you already use Hippius Drive, the desktop app or the mobile app, you already have one: go straight to [Connect the extension](#connect-the-extension).

You don't need a separate sign-up step. When you connect, Hippius Drive asks you to sign in, and signing in with Apple, Google or GitHub for the first time creates your account. It starts on the Free plan, with no card needed: 10 GB of encrypted storage, unlimited screenshots and share links, and 25 recordings of up to 5 minutes, with a small Hippius watermark. [Plans and limits](/use/browser-extension/plans) explains what paid plans add.

:::note Signing in with an access key
Hippius Drive also offers **Continue with access key**, a 12-word key instead of Apple, Google or GitHub. An account made that way has no free storage, so it needs a paid plan before the extension can save anything. The popup says **No storage plan yet** until you choose one.
:::

## Set your unlock password {#set-your-unlock-password}

Signing in with Google proves who you are. Your files are protected by something else: an unlock password that only you know, which we never see. Connecting needs it, because the keys the extension receives are opened with it.

A new account doesn't have one yet. You don't need to set it beforehand: the connect page notices and offers **Set unlock password** (see step 4 below). If you'd rather do it first, sign in at [drive.hippius.com](https://drive.hippius.com) and follow the **Set an unlock password** card. Either way:

- The password needs at least 10 characters, and the strength meter must read **Strong**.
- If you signed in with Apple, Google or GitHub, you then see your 12-word **recovery seed** once. Write the words down in order and keep them somewhere safe and offline.

:::warning Keep your 12 words safe
Your recovery seed is the only way back into your files if you forget your unlock password. We don't keep a copy, and nobody can reset the password for you. Hippius Drive on the web shows the words only this once.
:::

[Unlock password and recovery seed](/use/drive/web/unlock-password) in the Hippius Drive guide has more on both.

## Connect the extension {#connect-the-extension}

Connecting lets the extension save to your Captures drive and make links for what you capture. It never gets your password or your recovery seed, and it can't open the rest of your Drive. [Privacy and permissions](/use/browser-extension/privacy#what-the-extension-gets-when-you-connect) lists exactly what it receives.

<Screenshot src="/img/extension/popup-signed-out.png" alt="The Hippius popup before connecting: Connect your Hippius account, a Connect account button, and Capture without saving below it" dark raw />

<Ordered>
  <li>Click the Hippius button in your toolbar, then <BgStyledText>Connect account</BgStyledText>. A new tab opens on drive.hippius.com.</li>
  <li>If you're signed out, the <strong>Sign in to Hippius Drive</strong> card appears. Choose <strong>Continue with Apple</strong>, <strong>Continue with Google</strong>, <strong>Continue with GitHub</strong> or <strong>Continue with access key</strong>, and finish signing in. You come back to the connect page by yourself.</li>
  <li>The page says <strong>Connect the Hippius extension</strong> and explains what the extension gets.</li>
  <li>If your account has no unlock password yet, the page says <strong>Set an unlock password to connect</strong>. Press <BgStyledText>Set unlock password</BgStyledText>, choose your password, save your recovery seed, tick <strong>I saved my recovery seed safely</strong> and press <BgStyledText>Continue to connect</BgStyledText>. Connecting carries on by itself: skip to step 6.</li>
  <li>Otherwise press <BgStyledText>Connect</BgStyledText>. If this tab is locked, the <strong>Unlock Drive</strong> dialog asks for your unlock password, the one you set in Hippius, not your Apple, Google or GitHub password. Type it and press <BgStyledText>Connect</BgStyledText>.</li>
  <li>The page says <strong>The extension is connected</strong>. You can close the tab.</li>
</Ordered>

You're done when the popup shows your account at the bottom with a green **Connected**, followed by your plan, for example **Connected · Free plan**.

The connection lasts until you close your browser, so you'll connect again after a restart. It takes a few seconds, and if you're still signed in to Hippius Drive you only press **Connect**. [Staying connected](/use/browser-extension/account#staying-connected) explains why. Connecting through the Drive connect page from a Hippius Drive tab is also covered in the Hippius Drive guide, under [Connect the browser extension](/use/drive/web#connect-the-extension).

If a step shows an error instead, [Connecting and your password](/use/browser-extension/troubleshooting#connecting-and-your-password) has each message and what to do.

## Allow your camera and microphone {#allow-your-camera-and-microphone}

The welcome tab's third step asks your browser to let Hippius use your camera and microphone. You allow them once, on a Hippius page, and the websites you record never get access to them. You still choose for every recording whether to turn them on. If you only want screenshots, skip this step and allow them when you first record.

## Take your first capture {#take-your-first-capture}

Go to any website and press <BgStyledText>Alt Shift S</BgStyledText> (<BgStyledText>Option Shift S</BgStyledText> on a Mac). A small card appears in the corner while we encrypt and save the screenshot, a moment later its link is on your clipboard, and the link opens in a new tab: that's exactly what the people you share with will see.

Prefer clicking? Click the Hippius button, then <BgStyledText>Screenshot</BgStyledText> or <BgStyledText>Record</BgStyledText>. If a shortcut does nothing, see [A shortcut does nothing](/use/browser-extension/troubleshooting#a-shortcut-does-nothing).

## Remove the extension {#remove-the-extension}

Removing the extension doesn't touch your Hippius account. Your saved captures stay in your Drive, and their links keep working until you turn them off.

<Ordered>
  <li>Open the Hippius popup first and check there's nothing under <strong>Not saved yet</strong>. Those captures live only in this browser, and removing the extension deletes them. Save or download them first (<a href="/use/browser-extension/captures#if-a-capture-isnt-saved-yet">how</a>).</li>
  <li>Right-click the Hippius button in your toolbar and choose <strong>Remove from Chrome</strong> (<strong>Remove from Microsoft Edge</strong> in Edge). Or open <code>chrome://extensions</code> (<code>edge://extensions</code> in Edge), find <strong>Hippius</strong> and click <strong>Remove</strong>.</li>
  <li>Confirm with <strong>Remove</strong>.</li>
</Ordered>

<Screenshot src="/img/extension/remove-extension.png" alt="The menu Chrome shows when you right-click the pinned Hippius button, with Remove from Chrome, Unpin, Manage extension and View web permissions" dark raw />

The extension's settings and its connection to your account go with it. To stop people opening links you shared, turn them off at drive.hippius.com ([Turn a link off](/use/browser-extension/sharing#turn-a-link-off)). To close your Hippius account itself, see [Delete your account](/use/drive/web/settings#delete-your-account) in the Hippius Drive guide.

## What's next

[Take a screenshot](/use/browser-extension/screenshots) shows the other ways to capture, and [Record your screen](/use/browser-extension/recording) walks you through your first video. Curious how your password and the connection work? Read [Your account and password](/use/browser-extension/account).
