---
id: uploads
title: Uploads
sidebar_label: Uploads
slug: /use/console/uploads
description: How uploads to Object Storage work in the console. The 100 MB limit, the shared queue, the progress widget, and what to do when a file fails. Drive uploads now happen in the Drive web app at drive.hippius.com.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

Uploads to an **S3 bucket** in the Hippius Console go through one system: a shared queue, a floating progress widget that stays visible no matter which page you're on, and a live progress toast that updates as your files upload.

This page explains the full upload flow from start to finish.

:::info Uploading to Drive?
Drive is now its own app: the Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com), documented in the Drive Web App section{/* link-todo: /use/drive/web */}. The console's **My Drive** page still opens, with **Open the new Drive**. How to upload there, the 100 MB limit per file in the browser, and every upload message are in Upload files and folders{/* link-todo: /use/drive/web/files#upload */}.
:::

## File Size Limit

:::warning 100 MB per file
The **maximum file size for a single upload via the console is 100 MB**.

For larger files, use any S3 client that supports multipart uploads (the AWS CLI and every official SDK do). See [Object Storage Quickstart](/use/quickstart).

For Drive files over 100 MB, use the [desktop app](/use/desktop/getting-started), which has no browser size limit.
:::

## Starting an Upload

Inside an S3 bucket, click <BgStyledText>+ Upload Object</BgStyledText> in the bucket toolbar.

You can also drag files from your file manager (Finder, Explorer) directly inside an open S3 bucket. A full page drop zone appears and the dialog opens with your files already loaded.

### The Drive upload dialog {#the-drive-upload-dialog}

Upload Drive files in the Drive web app at drive.hippius.com. See Upload files and folders{/* link-todo: /use/drive/web/files#upload */}.

### The Object Storage Upload Dialog {#the-s3-upload-dialog}

<Ordered>
  <li><strong>Save Location</strong>: pre filled with the folder you navigated to inside the bucket. Click to pick a different sub folder.</li>
  <li><strong>Drop zone</strong>: drag or click to pick files.</li>
  <li><strong>File list</strong>: every picked file appears with its name and size, with a 100 MB warning for oversized files.</li>
  <li>Click <BgStyledText>Continue With 1 File</BgStyledText> (the count follows your selection) to start.</li>
</Ordered>

<Screenshot src="/img/console/uploads/s3-dialog.png" alt="Object Storage upload dialog" dark />

## Upload Security

### Drive {#drive}

We encrypt your Drive files on your device before they upload, in the web, desktop and mobile apps. See Unlock password and recovery seed{/* link-todo: /use/drive/web/unlock-password */} for how the key is kept.

### Object Storage {#s3}

Your S3 buckets are **private by default**. Files are only accessible using your master or sub tokens, so nobody else can read, list, or download your objects. Use sub tokens to grant scoped, time limited access to specific buckets without sharing your master credentials. See [Object Storage → Sub Tokens](/use/console/s3#sub-tokens).

S3 objects are encrypted at rest on the server, with keys that Hippius holds. Only Drive is encrypted on your device before upload.

## Watching Your Upload Progress

As soon as you confirm the upload, the dialog closes and a **floating progress widget** appears in the bottom right corner of the screen. It stays there regardless of which page you navigate to, so you can browse the console while uploads run in the background.

The widget shows:

<Unordered>
  <li>An overall summary like <em>"1/3 files - 23% complete"</em> showing how many files have finished and the total percentage across the batch.</li>
  <li>The name and percentage of the file currently uploading.</li>
</Unordered>

Files upload **one at a time** to avoid saturating your connection or the in-browser encryption pipeline. Each file starts automatically as the previous one finishes.

Progress is based on **actual bytes uploaded** via `XMLHttpRequest` progress events, not an estimate or a timer.

<Screenshot src="/img/console/uploads/upload-widget.png" alt="Upload progress widget, expanded" dark/>

Once every file in the batch finishes, the widget collapses to a small pill you can dismiss. While any file is still in flight, you can collapse the widget but not close it.

:::tip Closing the browser tab cancels any uploads still in progress.
:::

## When a File Fails

If a file fails to upload:

<Unordered>
  <li>Its row in the widget turns red with the error reason.</li>
  <li>The rest of the files in the batch keep going. One failure doesn't stop the others.</li>
</Unordered>

To retry a failed file, open the upload dialog again and add the file. There is no in place retry button in the widget.

Common failure reasons:

| Reason                    | What to do                                                                |
| ------------------------- | ------------------------------------------------------------------------- |
| **Network error**         | Check your connection and add the file again.                             |
| **Auth error** (Object Storage) | Your master or sub token has expired or been revoked. Generate a new one. |
| **Out of storage**        | Your plan is full. The console catches this before the upload starts (see below). |

## Out of Storage

Uploads are limited by your plan, not by your balance.

<Unordered>
  <li><strong>Drive</strong>: uploads happen at drive.hippius.com, where a full plan shows <strong>You're out of storage</strong> with <BgStyledText>View plans</BgStyledText>. See Storage & Plan{/* link-todo: /use/drive/web/storage-and-plan */}.</li>
  <li><strong>Object Storage on a plan</strong>: an upload that would go past your plan's cap is stopped before it starts, with an <BgStyledText>Upgrade</BgStyledText> button. On pay as you go there is no cap.</li>
</Unordered>

After upgrading, start the upload again. See [Billing](/use/console/billing) for the plans.

## Limits

| Limit                         | Object Storage               |
| ----------------------------- | ---------------------------- |
| **Max file size via console** | 100 MB                       |
| **Max files per batch**       | 1000                         |
| **Concurrent uploads**        | 1 (queue runs one at a time) |
| **Folder depth**              | Unlimited                    |

For Drive limits in the browser, see Limits and errors{/* link-todo: /use/drive/web/limits */}.

## Where to next

<Unordered>
  <li><a href="/use/console/s3">Object Storage</a>: S3 compatible bucket storage.</li>
  <li><a href="/use/drive">Hippius Drive quickstart</a>: your personal encrypted file storage, at drive.hippius.com.</li>
  <li><a href="/use/console/billing">Billing</a>: move to a bigger plan when you need more space.</li>
</Unordered>
