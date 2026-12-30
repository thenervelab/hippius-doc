---
id: drive
title: Your Files
sidebar_label: Your Files
slug: /use/mobile/drive
description: Browse, search, upload, preview, download, star, rename and move your encrypted Hippius files on your phone, move them to Trash and get them back.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

**Drive** is everything you store with us, on your phone: the same files you see in the desktop app and in Hippius Drive on the web (drive.hippius.com).

We encrypt each file on your phone before it uploads, and decrypt it on your phone when you open it. Nobody but you can read what travels over the network or what we store, and that includes us.

## Before you start {#before-you-start}

<Unordered>
  <li>Install the app and sign in. See <a href="/use/mobile/getting-started">Getting Started</a>.</li>
  <li>Your first upload asks you to set an <a href="/use/mobile/settings#setting-your-unlock-password">unlock password</a> if your account doesn't have one yet.</li>
  <li>An account that signed in with an access key has no free storage, so it needs a plan before its first upload. See <a href="/use/mobile/plans">Plans and Storage</a>.</li>
</Unordered>

## The Drive screen {#the-drive-screen}

Tap **Drive** in the bar at the bottom. Four tabs at the top split it up:

<Unordered>
  <li><strong>My drives</strong>: your own files. Each top-level folder is a drive of its own, which you can share with people as a whole.</li>
  <li><strong>Shared</strong>: the drives other people share with you, and the drives you share. See <a href="/use/mobile/shared-drives">Shared Drives</a>.</li>
  <li><strong>Captures</strong>: the screenshots and recordings you made with Hippius on the desktop app or in your browser. See <a href="#captures">Captures</a>.</li>
  <li><strong>Trash</strong>: what you deleted from your own drives in the last 30 days. See <a href="#trash">Trash</a>.</li>
</Unordered>

On **My drives** you'll find **Search Files**, which searches all your drives (see [Finding a file](#finding-a-file)), and **All**, the list of your drives. The **Links** button above the list opens your [Shared Links](/use/mobile/shared-links#seeing-and-revoking-your-links), and the **···** button has options to select, create a folder, switch view and sort. Pull down to refresh.

<Screenshot src="/img/mobile/drive.png" alt="The Drive screen on the My drives tab, with the My drives, Shared, Captures and Trash tabs, Search Files and the list of drives" dark raw phone />

If you have nothing stored yet, it says **Your drive is empty**. Tap <BgStyledText>+ Add content</BgStyledText> to upload something.

How full your storage is, and the files you added most recently, are on [Overview](/use/mobile/getting-started#overview).

### Inside a folder {#inside-a-folder}

Tap a drive or folder to open it. The header shows its name, when it was created and how big it is. While files are uploading into it, that line shows progress instead, for example **Uploading • 3 remaining...**.

On the right of the header, the upload button opens **Your Uploads**, and the **…** button has the folder's options:

<Unordered>
  <li><strong>Rename</strong>, for folders inside a drive.</li>
  <li><strong>Select</strong>, to select several items at once.</li>
  <li><strong>New Folder</strong>, to create a folder inside this one.</li>
  <li><strong>Star</strong> or <strong>Unstar</strong>. See <a href="#starred">Starred</a>.</li>
  <li><strong>People</strong> at the top of a drive, or <strong>Share with people</strong> in a folder inside it, to choose who else can open it. See <a href="/use/mobile/shared-drives">Shared Drives</a>.</li>
  <li><strong>Shared Links</strong>, to see the links you have shared.</li>
  <li><strong>Trash</strong>, to see what was deleted from this drive. See <a href="#trash">Trash</a>.</li>
  <li><strong>Grid view</strong> or <strong>List view</strong>.</li>
  <li>Sorting and filtering. See <a href="#sorting-and-views">Sorting and views</a>.</li>
</Unordered>

In a drive someone else shares with you, you see fewer options, depending on your role there.

An empty folder says **This folder is empty**. <BgStyledText>+ Add content</BgStyledText> uploads straight into it.

<Screenshot src="/img/mobile/drive/folder.png" alt="Inside a folder in grid view, with its name, date and size in the header" dark raw phone />

## Finding a file

Tap **Search Files** and type.

<Unordered>
  <li>On <strong>My drives</strong>, the search covers all your drives, so you don't have to remember where you put something.</li>
  <li>Inside a folder, the search covers the whole drive you are in, including every folder inside it.</li>
</Unordered>

Search finds files by name, and needs at least 3 characters. If nothing matches, it says **We couldn't find anything**.

### Sorting and views {#sorting-and-views}

Open the **···** menu to change how a list looks. The app remembers your choice.

<Unordered>
  <li><strong>Grid view</strong> shows thumbnails. It is the default. <strong>List view</strong> shows one item per row, with its date and size.</li>
  <li><strong>Alphabetical</strong>, <strong>Size</strong> or <strong>Date</strong> sort the list. Tap the one you are using again to reverse it, for example from <strong>Newest to Oldest</strong> to <strong>Oldest to Newest</strong>. The default is by date, newest first.</li>
</Unordered>

Folders always come before files.

### Filtering by kind {#filtering-by-kind}

Inside a folder, and in search results, the menu also has **Kind**. Tap it to show only certain types of file, such as JPG and PNG, or PDF. Types are grouped under **Video**, **Image**, **Document**, **Spreadsheet**, **Presentation**, **Code** and **Database**, and you can tick as many as you like. Choosing **Alphabetical**, **Size** or **Date** again clears the filter.

## Adding files

Tap <BgStyledText>+</BgStyledText> in the bottom bar and choose what to add:

<Unordered>
  <li><strong>Upload Photos</strong> opens your phone's photo picker. Pick photos and videos, as many as you like.</li>
  <li><strong>Upload files</strong> opens your phone's file browser for anything else, such as documents.</li>
  <li><strong>Create Folder</strong> makes a new folder. See <a href="#creating-a-folder">Creating a folder</a>.</li>
  <li><strong>Take photo or video</strong> opens the camera and uploads what you capture.</li>
</Unordered>

**On Android**, **Take photo or video** first asks whether you want to **Take Photo** or **Record Video**, then opens the camera for that.

**On iPhone**, the camera opens straight away. Switch between photo and video in the camera itself.

<Screenshot src="/img/mobile/drive/add-menu.png" alt="The + menu with Upload Photos, Upload files, Create Folder and Take photo or video" dark raw phone />

### From other apps {#from-other-apps}

You can also send files to Hippius from another app, such as Photos, Files or your email. Tap the app's **Share** button and choose **Hippius Drive**. The app opens on the **Choose a folder** sheet, and from there it is a normal upload.

<Unordered>
  <li>You can send up to 50 files at a time.</li>
  <li>Besides your own drives, the sheet lists the drives under <strong>Shared with me</strong> where your role lets you add files.</li>
  <li>Files can't go into Captures.</li>
</Unordered>

### Choosing where files go {#choosing-a-folder}

After you pick something, the **Choose a folder** sheet asks where it should go:

<Ordered>
  <li>Check what you are uploading at the top: the file's name, or how many files you picked.</li>
  <li>Pick a folder. <strong>Recent Folder</strong> is where your latest file went. Under <strong>All folders</strong> you can search with <strong>Search Folders</strong>, open a folder to reach the ones inside it, or tap <strong>New folder</strong> to make one. If you started from inside a folder, that folder is already selected.</li>
  <li>Tap <BgStyledText>Upload</BgStyledText>.</li>
</Ordered>

Files always go into a folder, so the button stays greyed out while **Drive** itself is selected. If you don't have any folders yet, the sheet offers **Mobile Uploads**, which is created for you when you upload.

The app then opens the folder, and the new files appear with their progress.

<Screenshot src="/img/mobile/drive/choose-folder.png" alt="The Choose a folder sheet with the files being uploaded, Recent Folder, All folders and the Upload button" dark raw phone />

**Renaming before you upload.** When you upload a single file, tap **Rename** at the top of the sheet to change its name first. The extension stays as it is.

### File names {#file-names}

<Unordered>
  <li>Photos and videos from <strong>Upload Photos</strong> or the camera are named after when they were taken, such as <strong>Photo 14-07-2026, 10 28 38.jpg</strong>.</li>
  <li>If the folder already has a file with that name, the new one gets a number, such as <strong>Photo (1).jpg</strong>. Nothing is overwritten.</li>
</Unordered>

### HEIC photos {#heic-photos}

Some phones save photos in a space-saving format called **HEIC**. If any photo you pick is HEIC, the sheet shows **Image preferences**. Tap **Save as JPG** to choose:

<Unordered>
  <li><strong>JPG (Recommended)</strong>, the default. The photo is converted to JPG before it is uploaded, because many apps and services can't display HEIC.</li>
  <li><strong>HEIC</strong> keeps the original file.</li>
</Unordered>

### Live Photos on iPhone {#live-photos}

When you pick a Live Photo, **Image preferences** also has a **Live on** chip. Keep **Live Photo** to upload the image and its motion together, or choose **Still image** to upload just the photo. Live Photos take up more storage. Keeping the motion needs full photo access. See [Permissions and Background Backups](/use/mobile/permissions#iphone-photos).

### Your first upload {#your-first-upload}

The first time you upload on a new account, the app asks you to create an **unlock password** before the file is encrypted. It lets you open your files on your other devices and on the web. If you close the sheet instead, the upload is cancelled. See [Setting Your Unlock Password](/use/mobile/settings#setting-your-unlock-password).

### While files upload {#while-files-upload}

<Unordered>
  <li>Follow progress in the folder, where each new file shows its percentage and time left, or in <strong>Your Uploads</strong>, which you open from the header. There you can pause, resume or cancel. See <a href="/use/mobile/camera-uploads#following-the-backup">Following the backup</a>, which works the same way for uploads.</li>
  <li>A file that fails to upload stays in <strong>Your Uploads</strong>. Tap it to see why, then <BgStyledText>Retry</BgStyledText> or <BgStyledText>Skip</BgStyledText>.</li>
  <li>Keep the app open until your uploads finish. Uploads you start yourself may pause when you leave the app, and they stop if it is closed. When you come back, check <strong>Your Uploads</strong> and upload again anything that didn't finish.</li>
</Unordered>

:::tip Wi-Fi only
With **Upload on Wi-Fi only** turned on in Settings, the app won't start an upload over mobile data. It says **Uploads need Wi-Fi**. Uploads that were already running pause on mobile data and continue on Wi-Fi. See [Settings](/use/mobile/settings#wi-fi-only).
:::

:::info Space on your phone
Files are encrypted on your phone before they are sent, so a large file needs some free space on your phone for its encrypted copy while it uploads. If there isn't enough, the app tells you how much to free up.
:::

### Creating a folder {#creating-a-folder}

<Ordered>
  <li>Tap <BgStyledText>+</BgStyledText> → <strong>Create Folder</strong>, or <strong>New Folder</strong> in a <strong>···</strong> menu.</li>
  <li>Type a <strong>Folder Name</strong>.</li>
  <li>Pick where it goes. Select <strong>Drive</strong> for a new top-level folder, or pick a folder to create it inside. If you started from inside a folder, that one is selected.</li>
  <li>Tap <BgStyledText>Create folder</BgStyledText>. The app opens your new folder.</li>
</Ordered>

The button stays greyed out while the name breaks one of the [naming rules](#renaming).

## Opening a file

Tap any file to open it full screen. The app downloads and decrypts it on your phone first, which is why a large file can take a moment. You'll see **Downloading…** with a percentage, then **Decrypting…**.

<Unordered>
  <li><strong>Swipe</strong> left or right to move between the files in the list you opened it from. A counter shows where you are, such as <strong>3 of 10</strong>.</li>
  <li><strong>Pinch</strong> to zoom into a photo. Tap once to hide or show the buttons.</li>
  <li>Presentations have buttons for the previous and next slide.</li>
  <li>The <strong>…</strong> menu at the top has <strong>Get info</strong>, <strong>Rename</strong>, <strong>Download</strong>, <strong>Star</strong>, <strong>Available offline</strong>, <strong>Share via Link</strong> and <strong>Move to Trash</strong>, plus <strong>Copy link</strong> when the file already has a link, and <strong>View insights</strong> on a paid plan. The three buttons at the bottom move the file to Trash, download it and share it.</li>
</Unordered>

These file types open in the app:

| Kind           | File types                                         |
| -------------- | -------------------------------------------------- |
| Photos         | JPG, PNG, GIF, WebP, BMP, ICO, AVIF, HEIC and SVG |
| Videos         | MP4, MOV, WebM, MKV, AVI, FLV and WMV              |
| Documents      | PDF and Word (DOCX)                                |
| Spreadsheets   | XLSX, XLSM, CSV and TSV                            |
| Presentations  | PowerPoint (PPTX)                                  |
| Text           | Plain text, logs, Markdown, HTML and JSON          |

Older Office files (XLS and PPT), audio and code files don't preview. Tapping one says **This file type can't be previewed. Download it to open it.** Download it to open it in another app.

**On iPhone**, older Word files (DOC) preview as well, and a Live Photo shows a **LIVE** button. Tap it to play the motion. On Android, a DOC file says **Old .doc files can't preview on Android. Download it to open it.**

### Largest file you can preview {#preview-limits}

The app checks a file's size before it downloads anything. Above these sizes, it says the file is too large to preview or play, and asks you to download it instead:

| Kind | Largest preview |
|---|---|
| Photos | 32 MB |
| SVG images | 4 MB |
| PDF | 100 MB |
| Word (DOCX, and DOC on iPhone) | 25 MB |
| Spreadsheets | 20 MB |
| Presentations | 20 MB |
| HTML | 25 MB |
| Plain text, logs and JSON | 2 MB |
| Markdown | 1 MB |
| Videos | 250 MB. The whole video downloads before it plays. Above that, the app says **This video is too large to play in the app. Download it to watch it.** |

<Screenshot src="/img/mobile/drive/preview.png" alt="A photo open full screen with its … menu: Get info, Rename, Download, Unstar, Available offline, Share via Link, View insights and Move to Trash" dark raw phone />

## Saving a file to your phone

Open a file and tap the **download** button at the bottom, or press and hold it in a list and choose **Download**. The app downloads the file, decrypts it on your phone and saves it. A progress window shows **Downloading…**, **Decrypting…** and **Saving…**, and you can cancel at any time. When it is done, the app says **Saved**.

To save several files, [select them](#selecting-several-items) and choose **Download** under **⋯** in the bar at the bottom. They download one after another.

<Unordered>
  <li><strong>Folders can't be downloaded in the app.</strong> Download a folder from the desktop app or from <a href="/use/drive/web/files#download">Hippius Drive on the web</a>.</li>
  <li><strong>Your phone needs free space</strong> for the encrypted download and the decrypted file side by side, while the file is being saved. If there isn't enough, the app says <strong>There isn't enough free space on this device to download this file.</strong> and how much to free. Free that much and try again.</li>
</Unordered>

Where the file goes depends on your phone and the kind of file.

### On Android {#saving-on-android}

<Unordered>
  <li><strong>Photos and videos</strong> go straight into your phone's gallery.</li>
  <li><strong>Everything else</strong>: Android asks which folder to save it in, for example <strong>Documents</strong>. Choose a folder, tap <strong>Use this folder</strong>, then <strong>Allow</strong>.</li>
  <li><strong>A file over 250 MB</strong> that isn't a photo or video skips the folder question and opens the share sheet instead. Pick a files app there, or another app, to save it.</li>
</Unordered>

### On iPhone {#saving-on-iphone}

<Unordered>
  <li><strong>Photos and videos</strong> are saved to the <strong>Photos</strong> app. The first time, iOS asks whether Hippius may add to your photos. A Live Photo is saved as a Live Photo.</li>
  <li><strong>Everything else</strong> opens the share sheet. Tap <strong>Save to Files</strong> to keep it on your iPhone, or send it to another app.</li>
</Unordered>

## File details {#file-details}

Press and hold a file or folder and choose **Get info**. The **Info** sheet shows:

<Unordered>
  <li><strong>File type</strong> and <strong>Size</strong>.</li>
  <li><strong>Date Uploaded</strong> for a file, or <strong>Date Created</strong> for a folder.</li>
  <li><strong>Date Taken</strong> for photos and videos, and <strong>Modified</strong> when the file was last changed, when the device that uploaded it recorded them.</li>
  <li><strong>Camera</strong>: the camera or phone that took a photo, when the photo recorded it.</li>
  <li><strong>Saved in</strong>: the folder it is in, such as <strong>Drive / Camera Uploads</strong>.</li>
  <li><strong>On this phone</strong>: where the original is on this phone, such as <strong>DCIM / Camera / IMG_0001.jpg</strong>, for photos and videos uploaded from here that are still in your gallery. Tap it to open the original in your gallery.</li>
</Unordered>

<Screenshot src="/img/mobile/drive/info.png" alt="The Info sheet for a photo, with its file type, size, the date it was uploaded, the date it was taken, the camera that took it and the folder it is saved in" dark raw phone />

## Starred {#starred}

Star the files, folders and drives you come back to, and find them all in one place.

<Unordered>
  <li>Press and hold a file or folder and choose <strong>Star</strong>.</li>
  <li>For the folder you are in, choose <strong>Star</strong> in the <strong>…</strong> menu.</li>
  <li>For a whole drive, choose <strong>Star</strong> in its menu on the Drive screen. A drive someone shared with you is starred from inside it, with the <strong>…</strong> menu.</li>
  <li>In the preview, it is in the same menu as Download.</li>
</Unordered>

A starred item shows a small star beside its name. Choose **Unstar** to take it off again. Your stars belong to your account, so they are the same in the mobile app, the [desktop app](/use/desktop/drive#starred) and [Hippius Drive on the web](/use/drive/web/files#starred). In a drive someone shared with you, your stars are your own: the other members don't see them.

**Starred** on [Overview](/use/mobile/getting-started#overview) shows the items you starred. Tap its arrow to open the **Starred** screen, which lists them all:

<Unordered>
  <li><strong>Search</strong> finds items by name.</li>
  <li>The <strong>…</strong> menu switches between grid and list view and changes the sort, the same way as in Drive.</li>
  <li>Pull down to refresh.</li>
  <li>Tap a folder or drive to open it, or a file to preview it. Press and hold for the same options as in Drive, or choose <strong>Select</strong> in the <strong>…</strong> menu to act on several at once.</li>
  <li>An item in a drive someone shared with you offers <strong>Open</strong>, <strong>Get info</strong> and <strong>Unstar</strong>.</li>
</Unordered>

<Screenshot src="/img/mobile/drive/starred.png" alt="The Starred screen with starred folders and files" dark raw phone />

You can star up to 1,000 files and folders. At the limit the app says **You can star up to 1,000 files and folders. Unstar some to add more.** Deleting a starred item forever takes it off the list.

## Offline files {#offline-files}

Keep files and folders on this phone so they open without a connection, such as on a plane or wherever the signal drops.

<Ordered>
  <li>Press and hold a file or folder.</li>
  <li>Switch on <strong>Available offline</strong>.</li>
</Ordered>

<Screenshot src="/img/mobile/drive/offline-menu.png" alt="The press-and-hold menu on a photo with Available offline switched on, while the photo behind it shows its download progress" dark raw phone />

The switch is also in the preview's menu. For several items at once, choose **Select** in the **…** menu, tap the items, then choose **Available offline** under **⋯** in the bar at the bottom.

The download starts straight away, on Wi-Fi or mobile data. While it downloads, the item shows its progress. Once it is on this phone, it shows a small green arrow.

<Unordered>
  <li><strong>A folder</strong> brings everything in it, and files added to it later are downloaded too. An item inside a kept folder shows its switch on but greyed out, with <strong>Kept with</strong> and the folder's name. Switch the folder off to remove it.</li>
  <li><strong>Only your own drives</strong> can be kept offline. Items in a drive someone shared with you don't offer the switch.</li>
  <li><strong>Copies stay encrypted</strong> on this phone, as they are in your Drive, and are only unlocked when you open them in the app. They aren't included in your phone's backups.</li>
</Unordered>

### Keeping them up to date {#offline-updates}

When a kept file changes in your Drive, the copy on this phone is updated by itself, on Wi-Fi. To update on mobile data too, turn on [Use cellular data](/use/mobile/settings#offline-files).

A yellow **!** on an item means a newer version is in your Drive, and a red **!** means its download didn't finish. Tap the **!**, or choose **Update offline copy** in the item's menu.

If a kept file is renamed or deleted somewhere else, it is taken off this phone. To keep a renamed file, switch it on again under its new name.

### The Offline screen {#the-offline-screen}

**Offline** is the last section on [Overview](/use/mobile/getting-started#overview). Tap its arrow to see everything kept on this phone, with the space it takes and whether it is **Up to date**:

<Unordered>
  <li>Tap a folder to browse it, or a file to open it.</li>
  <li>The <strong>…</strong> menu switches between grid and list view and changes the sort.</li>
  <li>Press and hold an item for its options, such as switching <strong>Available offline</strong> off.</li>
</Unordered>

<Screenshot src="/img/mobile/drive/offline.png" alt="The Offline screen with the space used and the files kept on this phone" dark raw phone />

Before you keep anything, the section offers **Show me how**, a short animation of the steps.

### With no connection {#no-connection}

A **No internet connection** banner shows under the header. **View offline files** takes you to the files you kept, and the **X** hides the banner until the connection drops again. Drive and search show the files you kept, and they open as usual.

A file that isn't kept on this phone, and that you haven't opened recently, can't open until you are back online. Next time, make it available offline before you go.

### Removing offline files {#removing-offline-files}

Switch **Available offline** off on an item to remove its copy from this phone. To remove them all at once, use [Remove all offline files](/use/mobile/settings#offline-files) in Settings. Either way, your files stay in your Drive.

When you log out, your offline files stay on this phone but are locked. They open again when you sign back in with the same account. If this phone is [unlinked](/use/mobile/settings#devices), they are deleted from it.

## Organising

Press and hold any file or folder for its options:

<Unordered>
  <li><strong>Open</strong> for a file, or <strong>Browse Files</strong> for a folder.</li>
  <li><strong>Get info</strong>. See <a href="#file-details">File details</a>.</li>
  <li><strong>Rename</strong>. See <a href="#renaming">Renaming</a>.</li>
  <li><strong>Move to…</strong>. See <a href="#moving">Moving files and folders</a>.</li>
  <li><strong>Download</strong>, for files. See <a href="#saving-a-file-to-your-phone">Saving a file to your phone</a>.</li>
  <li><strong>Star</strong> or <strong>Unstar</strong>. See <a href="#starred">Starred</a>.</li>
  <li><strong>Available offline</strong>, and <strong>Update offline copy</strong> when a kept copy is out of date. See <a href="#offline-files">Offline files</a>.</li>
  <li><strong>Share via Link</strong>. See <a href="/use/mobile/shared-links">Sharing Files</a>.</li>
  <li><strong>Move to Trash</strong>. See <a href="#deleting">Move to Trash</a>.</li>
</Unordered>

On a drive itself there is no Rename, Move or Download, its delete row reads **Delete Folder** because a drive never goes to Trash, and **Share drive** lets people into the whole drive. A folder inside a drive offers **Share with people** for just that folder. See [Shared Drives](/use/mobile/shared-drives). Once an item has a link, the menu also has **Copy link**. On a paid plan, files also have **View insights**. In a drive someone else shares with you, you see fewer options, depending on your role there.

Files that are still uploading have no options until they finish. Items with a share link show a small **link** badge, wherever you made the link. In list view, tap it to see or revoke that link.

<Screenshot src="/img/mobile/drive/item-menu.png" alt="The press-and-hold menu on a photo: Open, Get info, Rename, Move to…, Download, Unstar, Available offline, Share via Link, View insights and Move to Trash" dark raw phone />

### Renaming {#renaming}

<Ordered>
  <li>Press and hold the item and choose <strong>Rename</strong>. For the folder you are in, use <strong>Rename</strong> in the <strong>…</strong> menu.</li>
  <li>Type the new name. The part before the extension is already selected.</li>
  <li>Tap <BgStyledText>Rename</BgStyledText>.</li>
</Ordered>

If you change a file's extension, the app warns that it may open in a different app.

A name can't:

<Unordered>
  <li>be empty, or be just <code>.</code> or <code>..</code></li>
  <li>start with a dot</li>
  <li>contain <code>/</code>, <code>{'\\'}</code> or <code>:</code>, or end with a dot</li>
  <li>be a name your computer reserves for itself, such as CON, PRN, AUX, NUL, COM1 to COM9 or LPT1 to LPT9</li>
  <li>be longer than 255 bytes</li>
</Unordered>

**Top-level folders can't be renamed** on mobile. Folders inside them, and files, can. If the app says **Renaming isn't available for this login**, unlock your account with your [unlock password](/use/mobile/settings#unlocking) first.

### Moving files and folders {#moving}

Tidying up, or putting finished work into another of your drives? Move files and folders to another folder, or to another drive you own.

<Ordered>
  <li>Press and hold the item and choose <strong>Move to…</strong>, or select several items and tap <strong>Move</strong> in the bar at the bottom.</li>
  <li>The picker opens at the folder the items are in. Tap a folder to go into it, or use <strong>Back</strong> and the path at the top to go back up. <strong>New folder</strong> makes one right there.</li>
  <li>To move to another drive, tap it in the row of drives at the top.</li>
  <li>Tap the button that names where they're going, such as <BgStyledText>Move to Reports</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/mobile/drive/move.png" alt="The Move picker with a row of drives at the top, the folders inside the current one, New folder and the Move to button" dark raw phone />

If something with the same name is already there, the app asks whether to <strong>Keep both</strong> (the moved item gets a name such as <em>Report (1).pdf</em>), <strong>Replace</strong> (a file over a file) or <strong>Skip</strong>, and <strong>Do this for all</strong> answers every clash at once. Within a drive, <strong>Undo move</strong> appears for a few seconds in case you picked the wrong folder.

Moving isn't offered in a drive someone else owns, or in your captures drive.

#### Moving to another drive

Every drive has its own encryption key, so a move to another drive isn't just a rename. Your phone opens each file, encrypts it again for the new drive and uploads it. Only when every file has arrived are they all switched over in one step.

<Unordered>
  <li><strong>It takes as long as an upload</strong>, and the app shows how far it has got. Keep the app open until it's done.</li>
  <li><strong>It's all or nothing.</strong> Tap <BgStyledText>Cancel</BgStyledText> at any point, and both drives stay as they were. The same is true if anything fails, or if the app closes first. A move left open that way holds some room in the destination until the app next starts, when it's let go.</li>
  <li><strong>There's no Undo.</strong> To put things back, move them again.</li>
  <li><strong>Replace isn't offered</strong>, so nothing is deleted before the move is safely done. Keep both and Skip work as usual.</li>
  <li><strong>The other drives listed are your own.</strong> To move into or out of a shared drive someone else owns, use Move to… in <a href="/use/drive/web/files#moving-files-and-folders">Hippius Drive on the web</a>.</li>
</Unordered>

Links to files keep working wherever the file goes, because each one is its own encrypted copy. A folder keeps its links when it moves within its drive. Moved to another drive, a folder can't take its links or the people it's shared with along, because they belong to the old drive. Before you move a shared folder, the app asks <strong>Move shared folder?</strong> and says what will be turned off, for example <em>Moving turns off 2 share links and access for 1 person.</em>

| Limit for one move between drives | Value |
|---|---|
| Files | 2,000 |
| Folders | 100 |
| Largest file | 500 MB |
| Empty files | Can't be moved to another drive from your phone |

Empty folders move like any other folder.

### Selecting several items {#selecting-several-items}

<Ordered>
  <li>Open the <strong>···</strong> menu and choose <strong>Select</strong>.</li>
  <li>Tap the items you want. The bar at the bottom counts them, such as <strong>3 Items</strong>. <strong>Select all</strong> picks everything in the list that has loaded so far, and <strong>Deselect all</strong> clears it again.</li>
  <li>Use the bar at the bottom: <strong>Move</strong>, <strong>Share</strong>, or the red <strong>trash</strong> button to move them to Trash. Under <strong>⋯</strong> are <strong>Download</strong>, <strong>Star</strong> and <strong>Available offline</strong>.</li>
  <li>Tap the <strong>X</strong> to stop selecting.</li>
</Ordered>

### Move to Trash {#deleting}

Deleting a file or folder moves it to Trash, where it stays for 30 days in case you need it back.

<Ordered>
  <li>Press and hold the item and choose <strong>Move to Trash</strong>. You can also select several and tap the trash button in the bar at the bottom, or tap the trash button in the preview.</li>
  <li>The app doesn't ask. The items leave the list and a bar at the bottom says <strong>Moved to Trash.</strong> (or <strong>3 items moved to Trash.</strong>) and <strong>Items in Trash are deleted forever after 30 days.</strong></li>
  <li>Changed your mind? Tap <strong>Undo</strong> in that bar within a few seconds. Later, restore the items from <a href="#trash">Trash</a>.</li>
</Ordered>

<Screenshot src="/img/mobile/drive/trash-undo.png" alt="The bar after Move to Trash: Moved to Trash. Items in Trash are deleted forever after 30 days, with Undo" dark raw phone />

A large delete shows its progress, such as **Moving 3 of 12 to Trash…**.

<Unordered>
  <li><strong>Share links keep working</strong> while a file is in Trash, because each file link is its own copy. A link to a folder pauses while the folder is in Trash, and works again once you restore the folder where it was. The bar says which, for example <strong>Its link still works.</strong> To turn links off, use <a href="/use/mobile/shared-links#seeing-and-revoking-your-links">Shared Links</a>, or tick <strong>Also turn off its links</strong> when you delete forever.</li>
  <li><strong>Items in Trash still use your storage</strong> until they are deleted forever. To free space, empty Trash.</li>
  <li><strong>The folder Camera Uploads saves into can't be deleted</strong> while backup is on. The app says <strong>Camera Uploads saves here</strong>, <strong>Turn off Camera Uploads or choose another folder first.</strong> Tap <strong>Camera Uploads</strong> to change it. See <a href="/use/mobile/camera-uploads#back-up-to">Choosing where backups go</a>.</li>
  <li><strong>In a shared drive</strong>, what Editors delete goes to that drive's Trash. See <a href="/use/mobile/shared-drives#trash-in-a-shared-drive">Trash in a shared drive</a>.</li>
</Unordered>

#### Deleting a whole drive {#deleting-a-drive}

A drive never goes to Trash. Press and hold the drive on **My drives** and choose **Delete Folder**. The app asks **Are you sure you want to delete "Holiday"?** and says the folder and its contents will be deleted immediately. Tap <BgStyledText>Delete</BgStyledText> only if you are sure: this can't be undone, and nothing from that drive can be restored from Trash.

#### Deleting for good, without Trash {#skip-trash}

If you'd rather deletes were permanent, turn on [Skip Trash when deleting](/use/mobile/settings#confirm-before-deleting) in Settings. Then the menu reads **Delete File** or **Delete Folder**, and the app always asks first, for example **Delete "Holiday.jpg" forever?** with **This can't be undone.** Tap <BgStyledText>Delete forever</BgStyledText> to go ahead.

## Trash {#trash}

We keep what you delete in Trash for 30 days. Restore it any time before then, or delete it forever to free the space now.

There are two ways in:

<Unordered>
  <li>The <strong>Trash</strong> tab on the <strong>Drive</strong> screen lists what you deleted from all your own drives. When more than one drive has items in Trash, chips at the top filter by drive, starting with <strong>All drives</strong>.</li>
  <li><strong>Trash</strong> in a drive's <strong>…</strong> menu lists that drive only. This is also how you reach the Trash of a drive someone shares with you.</li>
</Unordered>

The line at the top counts what is there, such as **128 items · 1.4 GB**. Each row says where the item was and how long it has left, such as **Legal · Deleted in 12 days**, **Deleted today** or **Deleting soon**. With nothing in it, Trash says **Trash is empty**.

<Screenshot src="/img/mobile/drive/trash.png" alt="The Trash tab with drive chips, the item count, Select and Empty trash, and rows such as Documents · Deleted in 29 days" dark raw phone />

### Restore an item {#restore-from-trash}

<Ordered>
  <li>Tap the item in Trash. To restore several, tap <strong>Select</strong> (or press and hold one), then tap the ones you want.</li>
  <li>Tap <BgStyledText>Restore</BgStyledText>.</li>
</Ordered>

The item goes back to the folder it was deleted from, and the app says where, such as **Restored to Reports**. If that folder already has something with the same name, the **Name already used** sheet asks what to do: **Keep both**, when it's offered (the restored item gets a name such as *Report (1).pdf*), **Replace** (a file over a file only) or **Skip**. With several clashes, tick **Do this for all** to answer them all at once.

### Delete forever {#delete-forever}

<Ordered>
  <li>Tap the item in Trash, or select several.</li>
  <li>Tap <BgStyledText>Delete forever</BgStyledText>.</li>
  <li>The app asks first, for example <strong>Delete "Report.pdf" forever?</strong> If the file has share links, <strong>Also turn off its links</strong> is ticked. Untick it to keep the links working.</li>
  <li>Tap <BgStyledText>Delete forever</BgStyledText>. The app says <strong>Deleted forever</strong>.</li>
</Ordered>

This can't be undone. The storage the item used is freed.

### Empty Trash {#empty-trash}

<Ordered>
  <li>Open Trash and tap <BgStyledText>Empty trash</BgStyledText>.</li>
  <li>The app asks <strong>Empty trash?</strong> and says <strong>All 12 items in Trash will be deleted forever. This can't be undone.</strong></li>
  <li>Tap <BgStyledText>Empty trash</BgStyledText>.</li>
</Ordered>

In a drive's own Trash (**Trash** in its **…** menu), **Empty trash** empties that drive's Trash only. On the Trash tab, it empties what is listed, so pick a drive in the chips first if you only want to empty one.

### How long items stay {#how-long-items-stay}

Items in Trash are deleted forever after 30 days, counted from when they were moved there. Items you delete from the desktop app or from Hippius Drive on the web go to the same Trash, so you can restore them on your phone too.

Who can do what in Trash depends on the drive:

| Your role in the drive | What you can do in its Trash |
|---|---|
| Owner (every drive of your own, shared or not) | Restore, delete forever, empty Trash |
| Manager of a shared drive | Restore, delete forever, empty Trash |
| Editor of a shared drive or folder | See and restore. A shared folder's Editor sees only what was deleted from that folder. |
| Viewer | No Trash |

## Captures {#captures}

Screenshots and recordings you make with Hippius on the desktop app or in your browser are kept in a drive of their own. The **Captures** tab on the Drive screen lists them by day, newest first. **Show older captures** loads more, and **Open folder** opens the whole drive.

Tap a capture to preview it. Press and hold it to share it, copy its link, see its insights, download it or move it to Trash. Captures keep the name and place they were made with, so they can't be renamed or moved, and you can't upload into Captures from your phone.

To make captures, see [Screenshots and Recording](/use/captures).

## Where to next

<Unordered>
  <li><a href="/use/mobile/shared-drives">Shared Drives</a>: share a drive or a folder with people, and open drives shared with you.</li>
  <li><a href="/use/mobile/shared-links">Sharing Files</a>: send a file or folder to someone without a Hippius account.</li>
  <li><a href="/use/mobile/camera-uploads">Camera Uploads</a>: back up your photos automatically.</li>
  <li><a href="/use/mobile/plans">Plans and Storage</a>: how much space you have, and how to get more.</li>
</Unordered>
