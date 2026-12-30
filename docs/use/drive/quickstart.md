---
id: quickstart
title: Hippius Drive quickstart
sidebar_label: Quickstart
slug: /use/drive
description: Store your first file in Hippius Drive in about five minutes with the Drive web app at drive.hippius.com. Sign in, set your unlock password, make a drive, upload, open and share a file, then add your computer and phone.
---

import Screenshot from '@site/src/components/Screenshot';

Hippius Drive is your private file storage. We encrypt your files on your device before they leave it, so only you and the people you share with can open them. In about five minutes, you'll have your first file in it and your computer and phone ready to show the same files.

The steps use the Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com), so there is nothing to install to begin. Everything the web app can do is in Drive web app{/* link-todo: /use/drive/web */}.

:::tip Looking for Object Storage?
Drive is for your own files. To connect apps, scripts or backup tools over the S3 API, follow the [Object Storage Quickstart](/use/quickstart) instead.
:::

:::tip Using Drive from code or an AI agent?
Our command line, with its Drive extension (`hippius drive install`), uploads, downloads and lists Drive files from a script or an agent, with the same encryption as the apps. The `hippius-drive` Python SDK also creates share links. See [AI Agents and Scripts](/use/drive/agents).
:::

## Before you start

- An up-to-date browser. A computer is easiest; on a phone, the mobile app in step 8 works better.
- A way to sign in: an Apple, Google or GitHub account, or a 12-word access key.
- With an Apple, Google or GitHub sign-in, we give you the Free plan: 10 GB of storage, with no payment details needed.
- An access-key account has no free storage. Subscribe on **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */} before step 4, or the upload stops with **You need a plan to store files**.

## 1. Sign in {#sign-in}

1. Go to [drive.hippius.com](https://drive.hippius.com). It opens the **Sign in to Hippius Drive** card.
2. Press **Continue with Apple**, **Continue with Google** or **Continue with GitHub**, and finish signing in on that provider's page. To use an access key instead, press **Continue with access key**, paste your 12 words into **Access key** and press **Sign in**.

You're done when **My Drive** opens. We create your account the first time you sign in, so there is no separate sign-up step. More on signing in, sessions and signing out: Drive web app{/* link-todo: /use/drive/web#sign-in */}.

<Screenshot src="/img/drive-web/get-started/sign-in.png" alt="The Sign in to Hippius Drive card on drive.hippius.com, with Continue with Apple, Continue with Google, Continue with GitHub and Continue with access key, and a Create an account link below" dark raw />

## 2. Set your unlock password and save your recovery seed {#unlock-password}

A new account shows a card that says **Set an unlock password**. Your unlock password opens the key that encrypts your files. It is not your Apple, Google or GitHub password, and the same one works in the desktop and mobile apps.

1. Press **Set password**. Type a password in **Password** and again in **Confirm password**. It needs at least 10 characters, and the meter must read **Strong**. Press **Continue**.
2. On **Save your recovery seed**, press **Reveal** and write the 12 words down on paper, in order. Tick **I saved my recovery seed safely** and press **Continue to Drive**.

You're done when "Your Drive is encrypted and ready" appears.

If you signed in with an access key, there is no seed to save: your access key already is your recovery seed. Already set an unlock password in the desktop or mobile app? Then the web app asks for that password instead of setting a new one.

If your account already has files from the desktop app but no unlock password yet, step 2 is **Recover existing files** instead: enter your existing 12-word recovery seed and press **Verify and continue**. If the page shows **Finish setup on desktop**, nothing was changed: set the unlock password in the desktop app instead. See If your account already has files{/* link-todo: /use/drive/web/unlock-password#existing-files */}.

:::danger The recovery seed is shown once
Those 12 words are the only way back into your files if you forget your unlock password. We don't keep a copy, and we can't reset either one for you. The web app can't show the words again later.
:::

The full flow, and what to do if you forget the password: Unlock password and recovery seed{/* link-todo: /use/drive/web/unlock-password#set-up */}.

<Screenshot src="/img/drive-web/unlock/unlock-step-1.png" alt="Step 1 of 2, the Set an unlock password dialog, with a password typed in Password and Confirm password, the strength meter reading Strong, and a Continue button" dark raw />

## 3. Make your first drive {#new-folder}

Your files live in drives, which are the top-level folders of **My Drive**.

1. On **My Drive**, press **+ New**, then **New folder**.
2. Type a name such as *Documents* and press **Create**.

You're done when the new drive shows on **My Drive**. Inside a drive, **New folder** makes an ordinary folder. If you skip this step, your first upload makes a drive called **My Files** for you.

<Screenshot src="/img/drive-web/files/new-menu.png" alt="The + New menu open, with New folder under Create, Upload files and Upload folder under Upload, and Record screen and Take screenshot under Capture" dark raw />

## 4. Upload a file {#upload}

1. Open your new drive.
2. Press **+ New**, then **Upload files**, and pick one or more files. You can also drag files onto the page.
3. The dialog shows where they go ("Upload to" and the drive's name). Press **Upload file** (or **Upload files** for several).

You're done when the file shows in the drive. We encrypt each file in your browser before it is sent, and progress shows in the transfers panel at the bottom right. Keep the tab open until uploads finish.

The web app takes files of up to 100 MB each. For bigger files, use the [desktop app](/use/desktop/getting-started), which has no browser size limit. An upload never replaces a file: a name already in the folder fails with `"<name>" already exists in this folder.`, so rename your copy and upload it again. Every upload rule and message is in Your files{/* link-todo: /use/drive/web/files#upload */}.

<Screenshot src="/img/drive-web/files/my-drive.png" alt="My Drive on drive.hippius.com: storage used with an Upgrade button, Recent files, and a list of three drives with their size and upload date, with + New at the top right" dark raw />

## 5. Open your file {#preview}

Read your file without downloading it first. Click the file's name and it opens in a preview, decrypted in your browser. Press **Download** at the top of the preview to save a copy.

Photos, videos, PDFs, Word, Excel and PowerPoint files, text and Markdown all open this way. The size limits for each kind are in Preview files{/* link-todo: /use/drive/web/files#previews */}.

<Screenshot src="/img/drive-web/files/preview-pdf.png" alt="A PDF open in the preview: page thumbnails on the left, the first page in the middle, and Share, Download and Details buttons at the top" dark raw />

## 6. Share it {#share}

Send anyone a link to your file. They don't need a Hippius account.

1. Open the menu on the file's row (the three dots, or right-click) and choose **Share**.
2. Under **Expires**, choose **Never**, **1 day**, **7 days** or **30 days**. It starts on **1 day**, so pick a longer time if the link should last. To lock it, turn on **Require a password**.
3. Press **Create share link**.

You're done when the dialog shows the link. It's already on your clipboard and works straight away.

You can see your links and turn them off later under **Shared**, on the **Shared links** tab. See Share links{/* link-todo: /use/drive/web/share-links */}.

<Screenshot src="/img/drive-web/sharing/share-new-link.png" alt="The Share link dialog: Expires with Never, 1 day, 7 days and 30 days, the Require a password and Email me when any link is first opened switches, and Cancel and Create share link buttons" dark raw />

## 7. Add your computer {#desktop}

Keep a folder on your computer in sync with Drive using our desktop app for macOS, Windows and Linux.

1. [Install the desktop app](/use/desktop/getting-started#installing-the-desktop-app) and sign in with the **same** Apple, Google or GitHub account, or the same access key.
2. Enter your unlock password when it asks.
3. Press **New** at the top of the sidebar and choose **Sync a folder**. Press **Choose a folder, or drop one here**, pick a folder on your computer, then press **Sync a folder**.

You're done when **My Drive** in the app shows the folder with **On this computer** under its name. The drive you made in the web app is listed too, as **Not synced here**: choose **Sync to this computer** from its menu to keep a copy of it on this computer as well. See [Sync your first folder](/use/desktop/using-the-app#set-up-your-first-sync-folder).

## 8. Add your phone {#phone}

See the same files on your iPhone or Android phone.

1. Install **Hippius Drive** from the [App Store](/use/mobile/getting-started#install-iphone) (iPhone, iOS 16.4 or later) or [Google Play](/use/mobile/getting-started#install-android) (Android 7.0 or later).
2. Sign in with the same account, and enter your unlock password when it asks.

You're done when your drive and its files show in the app. To back up your photos and videos, turn on [Camera Uploads](/use/mobile/camera-uploads).

## Where to next

- [Choose your app](/use/drive/apps): what the Drive web app, desktop app and mobile app are each best at, with links to their guides.
- Drive web app{/* link-todo: /use/drive/web */}: everything you can do at drive.hippius.com.
- Storage & Plan{/* link-todo: /use/drive/web/storage-and-plan */}: plans, prices, and how to subscribe when you need more than 10 GB.
- [AI Agents and Scripts](/use/drive/agents): use Drive from Python, the command line or an AI agent.
