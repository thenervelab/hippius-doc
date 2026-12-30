---
id: settings
title: Settings
sidebar_label: Settings
slug: /use/mobile/settings
description: Change any setting in the Hippius Drive mobile app, back up your recovery seed, set your unlock password, unlink a device, choose your link emails, log out, and delete your account.
---

import Unordered from '@site/src/components/Unordered';
import Ordered from '@site/src/components/Ordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

Settings is where you choose how the app behaves on this phone. Open it with the **gear** button at the top right of Overview or Drive.

<Screenshot src="/img/mobile/settings.png" alt="The Settings screen with the Account and Storage cards, then Camera Uploads, Offline files, Biometric lock, Security, Devices, Upload on Wi-Fi only, Skip Trash when deleting, Backup notifications, Link activity and Link emails" dark raw phone />

## What's on the Settings screen {#settings-at-a-glance}

The screen opens with two cards, followed by your preferences, then help and app information, and finally two buttons at the bottom.

| Setting                     | What it does                                                            | Default |
| --------------------------- | ----------------------------------------------------------------------- | ------- |
| **Account** card            | Opens your [Account](#your-account) screen.                             |         |
| **Storage** card            | Opens the [Storage](#storage) breakdown.                                |         |
| **Camera Uploads**          | Opens the Camera Uploads settings. The row shows **On** or **Off**.     | Off     |
| **Offline files**           | The files kept on this phone, with their settings. See [Offline files](#offline-files). |   |
| **Biometric lock**          | Asks for your fingerprint or face before the app opens.                 | Off     |
| **Security**                | Back up your recovery seed, and set or change your unlock password.     |         |
| **Devices**                 | The phones and computers linked to your account. See [Devices](#devices). |       |
| **Upload on Wi-Fi only**    | Pauses all uploads, including Camera Uploads, on mobile data.           | Off     |
| **Skip Trash when deleting** | Deletes for good instead of moving to Trash, after asking. See [Skip Trash when deleting](#confirm-before-deleting). | Off |
| **Backup notifications**    | Tells you when a Camera Uploads backup finishes.                        | On      |
| **Link activity**           | Tells you when your share links get new views. Paid plans only.        | On      |
| **Link emails**             | Choose which emails we send about your share links.                     |         |
| **Appearance**              | Light, dark, or following your phone. The row shows your choice.        | System  |
| **Contact support**         | Opens an email to support@hippius.com.                                  |         |
| **App version**             | The version installed on this phone.                                    |         |
| **Check for Updates**       | Checks whether a newer version of the app is available.                 |         |
| **Terms of Service**        | Opens our terms in your browser.                                        |         |
| **Privacy Policy**          | Opens our privacy policy in your browser.                               |         |
| **Clear cache data**        | Frees the space used by files you have opened.                          |         |
| **Logout**                  | Signs you out of this phone.                                            |         |

Settings apply to this phone only. Your files, your plan and your unlock password belong to your account and are the same everywhere you sign in.

## Camera Uploads {#camera-uploads}

The **Camera Uploads** row opens the screen where you choose which photos are backed up, the Drive folder they go to, whether videos are included, and where you turn backup on or off. The row reads **On** or **Off**, so you can tell whether backup is running.

Everything on that screen is covered in [Camera Uploads](/use/mobile/camera-uploads#changing-settings-later).

## Offline files {#offline-files}

**Offline files** opens the files and folders you keep on this phone, with two settings above them:

<Unordered>
  <li><strong>Use cellular data</strong>: also updates offline files on mobile data. Off by default, so changed files update on Wi-Fi only. Files you switch on yourself download straight away either way.</li>
  <li><strong>Remove all offline files</strong>: deletes every offline copy from this phone and tells you how much space that frees. Your files stay in your Drive, but you need a connection to open them. Shown only when something is kept.</li>
</Unordered>

<Screenshot src="/img/mobile/settings/offline-files.png" alt="Offline files with Use cellular data and Remove all offline files above the kept files" dark raw phone />

To choose what is kept, see [Offline files](/use/mobile/drive#offline-files).

## Biometric lock

**Biometric lock** asks for your fingerprint or face before the app opens. It protects the app on this phone, which is worth having if other people handle it.

<Ordered>
  <li>Turn on <strong>Biometric lock</strong>.</li>
  <li>Your phone asks you to confirm it is you. The lock only turns on once that check passes, so you can't lock yourself out with a sensor that isn't working.</li>
</Ordered>

From then on, the app asks for your fingerprint or face every time it starts. It also locks whenever you leave it: when you come back, it shows **Hippius is locked**. Tap <BgStyledText>Unlock</BgStyledText> and confirm to carry on. Turning the lock off never asks for anything.

Backups and uploads keep going while the app is locked. The lock only covers what is on screen.

The lock is separate from your [unlock password](#unlock-password). It only decides who can open the app on this phone, and it has nothing to do with how your files are encrypted.

### On Android {#biometric-lock-android}

The line under the switch names what your phone uses, usually **Use fingerprint to open Hippius app**. The lock works with the fingerprint or face unlock you have set up in your phone's security settings.

If turning it on doesn't work, the app tells you why:

<Unordered>
  <li><strong>Nothing is set up yet.</strong> Add a fingerprint in your phone's settings first. The message offers <BgStyledText>Open Settings</BgStyledText>.</li>
  <li><strong>Too many failed attempts.</strong> Your phone has locked the sensor for a while. Choose <BgStyledText>Use passcode</BgStyledText> and confirm your phone's PIN, pattern or password to unlock it.</li>
</Unordered>

### On iPhone {#biometric-lock-iphone}

The line under the switch reads **Use Face ID to open Hippius app**, or **Use Touch ID to open Hippius app** on an iPhone with Touch ID.

With Face ID, the first time you turn it on, iOS asks whether Hippius may use it. Tap **OK**. If you chose **Don't Allow**, the app says **Face ID unavailable** and offers <BgStyledText>Open Settings</BgStyledText>. Turn on **Face ID** under **Settings → Hippius Drive**, then try again.

After too many failed attempts, iOS locks Face ID for a while. Choose <BgStyledText>Use passcode</BgStyledText> and enter your iPhone passcode to unlock it.

## Security

Open <BgStyledText>Settings</BgStyledText> → <BgStyledText>Security</BgStyledText> to manage the two things that keep your files yours:

<Unordered>
  <li>Your <strong>recovery seed</strong>, the 12-word key that encrypts your files.</li>
  <li>Your <strong>unlock password</strong>, which lets you open your files on a new phone without typing the seed.</li>
</Unordered>

<Screenshot src="/img/mobile/settings/security.png" alt="The Security screen with the Recovery Seed card and Back Up Recovery Seed, a reminder to keep the seed safe, and the Unlock Password card with Change Unlock Password" dark raw phone />

### Recovery Seed {#mnemonic-seed}

We encrypt every file you upload on your phone before it leaves it. The key that does the encrypting is a 12-word **recovery seed** that belongs to your account. We never have this seed in a readable form. That's why nobody but you can open your files, and also why we can't get them back for you if the seed is lost.

**If you signed in with Apple, Google or GitHub**, the seed was created for you and lives in your phone's secure storage. You should back it up once, so that you can still reach your files if you lose this phone. The <strong>Recovery Seed</strong> card on the Security screen is where you do that.

**If you signed in with an access key**, that key is your recovery seed. You already have it, so the Security screen does not show the backup card. Keep your access key with the same care described below.

#### Backing up your recovery seed {#backing-up-your-mnemonic-seed}

<Ordered>
  <li>Tap <BgStyledText>Back Up Recovery Seed</BgStyledText>.</li>
  <li>Read the handling tips under <strong>Secure Your Recovery Seed</strong>. Make sure nobody can see your screen, then tap <BgStyledText>I Understand, Show My Recovery Seed</BgStyledText>.</li>
  <li>The 12 words are blurred. Tap <BgStyledText>Show</BgStyledText> to reveal them and write them down in order, on paper.</li>
  <li>When you are done, tap <BgStyledText>I Have Written It Down</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/mobile/settings/mnemonic-backup-tips.png" alt="Secure Your Recovery Seed, with handling tips and the I Understand, Show My Recovery Seed button" dark raw phone />

Two more options on the same screen:

<Unordered>
  <li><BgStyledText>Copy</BgStyledText> puts the words on the clipboard for 30 seconds, then clears it. Paste them only into something you trust, such as a password manager.</li>
  <li><BgStyledText>Download Encrypted Backup</BgStyledText> saves the seed as a password-protected zip file named <code>hippius-recovery-backup-YYYY-MM-DD.zip</code>. Choose a password of at least 8 characters, confirm it, and tap <BgStyledText>Encrypt &amp; Save</BgStyledText>. The phone then asks where to save the file or which app to send it to. The zip uses standard AES-256 encryption and opens in most archive apps with the password you chose. That password is not stored anywhere, so keep it as safely as the seed.</li>
</Unordered>

:::danger Anyone with these words has your files
Never share your seed with anyone, including support staff. Never store it in email, chat, cloud notes, or screenshots. If you lose the seed and forget your unlock password, your encrypted files cannot be opened again.
:::

### Unlock Password {#unlock-password}

Your files are encrypted with your recovery seed, not with a password. The **unlock password** doesn't replace the seed. It protects an encrypted copy of your seed that we keep for your account, so you can open your files on another phone by typing a password instead of the 12 words.

When you enter your unlock password, the app downloads that encrypted copy, unlocks it on your phone, and keeps the seed in the phone's secure storage. Files are encrypted and decrypted on the phone. The seed and the password are never sent to us.

The same unlock password works everywhere you use Hippius. If you also use the Hippius desktop app or Hippius Drive on the web, you are asked for it there too, and a password set or changed in one place applies to all of them.

:::danger Your unlock password cannot be recovered
We never see your unlock password, so we can't reset it for you. If you forget it, the only way back in is your recovery seed. Keep both somewhere safe. See [Forgot Your Password? Restore Access](#restore-access).
:::

When you are asked for it:

| Situation | What happens |
|---|---|
| First upload on a new account | The app asks you to create an unlock password before the file is encrypted. |
| Signing in on a new phone | The app asks for your unlock password once, right after sign-in, and then remembers you until you sign out. |
| Hippius Drive on the web | Asked in every new tab, after a reload, and after 5 minutes with the tab in the background. |
| Desktop app | Asked when you sign in on a new computer. |

Turning on [Camera Uploads](/use/mobile/camera-uploads#turning-it-on) on a new account asks for it too, because your photos are encrypted before they upload.

#### Setting Your Unlock Password {#setting-your-unlock-password}

If your account has no unlock password yet, the app asks you to create one the first time you upload a file or turn on Camera Uploads. You can also do it any time from Security, where the row reads <BgStyledText>Set Unlock Password</BgStyledText>.

<Ordered>
  <li>Tap <BgStyledText>Set Unlock Password</BgStyledText>. The <strong>Protect Your Account</strong> sheet opens.</li>
  <li>Under <strong>Create Unlock Password</strong>, enter a password of at least 10 characters. The strength meter must read <strong>Strong</strong>. Four or more unrelated words are easier to remember, and stronger, than a short complicated password.</li>
  <li>Repeat it under <strong>Confirm Password</strong>.</li>
  <li>Tap <BgStyledText>Set Unlock Password</BgStyledText>.</li>
</Ordered>

The desktop app and Hippius Drive on the web have the same rule. A password you set before this rule still works.

Before saving, the app checks whether your account already has an unlock password, for example one you set in the desktop app or on the web. If it does, nothing is replaced and the row switches to <BgStyledText>Change Unlock Password</BgStyledText>.

#### Unlocking on a New Phone {#unlocking}

After you sign in on a phone that has not seen your account before, the app shows <strong>Unlock Your Account</strong>. Enter your unlock password and tap <BgStyledText>Unlock</BgStyledText>. The app fetches your encrypted seed copy, opens it, and you land on your files. You are not asked again on this phone until you sign out.

<Screenshot src="/img/mobile/unlock-your-account.png" alt="The Unlock Your Account sheet with the Unlock Password field, Unlock and Forgot your password?" dark raw phone />

#### Changing Your Unlock Password {#changing-your-unlock-password}

<Ordered>
  <li>Open <BgStyledText>Settings</BgStyledText> → <BgStyledText>Security</BgStyledText> and tap <BgStyledText>Change Unlock Password</BgStyledText>.</li>
  <li>Enter your <strong>Current Password</strong>.</li>
  <li>Enter a <strong>New Password</strong> of at least 10 characters that reads <strong>Strong</strong> and differs from the current one, then repeat it under <strong>Confirm New Password</strong>.</li>
  <li>Tap <BgStyledText>Change Password</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/mobile/settings/change-unlock-password.png" alt="The Change Unlock Password sheet with Current Password, New Password, Confirm New Password, Forgot current password? and Change Password" dark raw phone />

The app opens your encrypted seed copy with the current password, re-encrypts the same seed with the new password, and replaces the copy. Your seed does not change and your files are not re-encrypted, so nothing is re-uploaded. Use the new password from now on, on every device.

If the current password is wrong, the sheet shows **Wrong password. Try again.** If you no longer know it, tap **Forgot current password?**. The same sheet then asks for your recovery seed instead, or only for the new password if this phone already holds your seed, as in [Restore Access](#restore-access).

#### Forgot Your Password? Restore Access {#restore-access}

If you forget your unlock password, you can set a new one with your recovery seed. On the **Unlock Your Account** sheet, tap **Forgot your password?**, then **Use your recovery seed** (or **Use your access key** if you sign in with one). From the Change Unlock Password sheet, see above.

The <strong>Restore Access</strong> sheet asks for your seed and a new password:

<Ordered>
  <li>Under <strong>Recovery Seed</strong>, enter or paste your 12 words.</li>
  <li>Enter a <strong>New Unlock Password</strong> and repeat it under <strong>Confirm Password</strong>. The same 10 character, Strong rule applies.</li>
  <li>Tap <BgStyledText>Restore and Set Password</BgStyledText>.</li>
</Ordered>

<Screenshot src="/img/mobile/restore-access.png" alt="The Restore Access sheet with Recovery Seed, New Unlock Password, Confirm Password, Restore and Set Password, and Back to unlock password" dark raw phone />

The app checks that the seed belongs to the account you are signed in to before anything is replaced. A seed for a different account is rejected and your existing backup is not touched. If it matches, the app creates a new encrypted copy of the same seed, protected by your new password. Your files are not re-encrypted, and the seed never leaves your phone.

**If this phone already holds your seed**, for example because you signed in with an access key, the action reads **Set a new password**, and the sheet skips the seed field and only asks for the new password, with <BgStyledText>Set New Password</BgStyledText>.

<Screenshot src="/img/mobile/unlock-forgot-password.png" alt="Unlock Your Account after Forgot your password? on a phone that already holds the seed, with Set a new password" dark raw phone />

:::warning Lost both?
We never see the password or the seed, so we can't recover either of them for you. If you lose both, your encrypted files cannot be decrypted. Back up your seed while you still have it.
:::

## Devices {#devices}

**Devices** lists the phones and computers that upload to your account: phones with the Hippius app and computers with the [desktop app](/use/desktop/getting-started). A device appears once it has uploaded something. Each one shows its name, what it is, and when it was last active. This phone comes first, marked **This device**.

<Screenshot src="/img/mobile/settings/devices.png" alt="The Devices screen with this phone marked This device, and other phones and computers each with Unlink" dark raw phone />

To remove a phone or computer you no longer use, such as a phone you sold:

<Ordered>
  <li>Tap <strong>Unlink</strong> on its row.</li>
  <li>Read what will happen, then tap <BgStyledText>Unlink</BgStyledText> to confirm.</li>
</Ordered>

<Unordered>
  <li><strong>A phone</strong> is signed out within moments if the app is open, or the next time it opens. The files it kept offline are deleted from it, and Camera Uploads stops on it. It then shows <strong>This phone was removed</strong>, explaining what happened.</li>
  <li><strong>A computer</strong> is signed out the next time the desktop app is open and online, and stops syncing.</li>
</Unordered>

Everything the device uploaded stays in your Drive. Sign in on it again anytime to link it back, and a phone's Camera Uploads backup carries on where it left off.

This phone has no **Unlink**, and [logging out](#logging-out) doesn't remove it: it stays in the list, and signing in again is the same phone. To remove it, unlink it from **Devices** on another phone, in the [desktop app](/use/desktop/settings) or in Hippius Drive on the web {/* link-todo: /use/drive/web/settings */}. If it is still signed in, it is then signed out as described above.

After you reinstall the app on an iPhone, Devices may ask **Is this your iPhone?** with the model's name. Answering tells Camera Uploads whether to carry on this phone's old backup. See [Reinstalling the app](/use/mobile/camera-uploads#reinstalling-the-app-iphone).

## Uploads

Three switches control how uploads, deletes and backup notices behave on this phone.

### Upload on Wi-Fi only {#wi-fi-only}

Off by default, so uploads use Wi-Fi or mobile data, whichever you are on.

Turn it on and everything that uploads waits for Wi-Fi: files you upload yourself and Camera Uploads. On mobile data they pause, and they carry on by themselves once you are back on Wi-Fi.

If you try to upload, turn on Camera Uploads, resume or retry while you are on mobile data, the app stops and tells you why, for example **Uploads need Wi-Fi** or **Camera Backup needs Wi-Fi**. Connect to Wi-Fi, or tap <BgStyledText>Open Settings</BgStyledText> and turn the switch off.

### Skip Trash when deleting {#confirm-before-deleting}

Off by default, so deleting moves things to Trash {/* link-todo: /use/mobile/drive#trash */} with no question, and you can get them back for 30 days. The row reads **Skip Trash when deleting**, with **Delete for good, after asking** under it.

Turn it on if you would rather deletes were permanent. Then the menu reads **Delete File** or **Delete Folder**, and the app always asks first, for example **Delete "Holiday.jpg" forever?** with **This can't be undone.** Tap <BgStyledText>Delete forever</BgStyledText> to go ahead or <BgStyledText>Cancel</BgStyledText> to keep it. Nothing deleted this way can be restored.

:::note
Versions of the app before Trash had **Confirm before deleting** ("Ask every time you delete a file") in this place. If you still see it, update the app.
:::

### Backup notifications {#backup-notifications}

On by default. When a Camera Uploads backup finishes, the app tells you, both in the app's notifications and on your phone. Turn it off if you would rather check on backups yourself.

This switch doesn't affect the quiet notification Android shows while a backup is running in the background. That one is required by Android and goes away when the backup is done.

Your phone also has to allow Hippius to send notifications. On Android, the app asks after you first sign in, and again when you turn on Camera Uploads if you haven't allowed it yet. On iPhone, it asks when you turn on Camera Uploads or **Backup notifications**. See [Permissions](/use/mobile/permissions#notifications).

### Link activity {#link-activity}

On a paid Drive plan, the app tells you when your share links get new views, for example *Deck.pdf, 3 new views*. It checks while the app is running, and tells you about views from while it was closed the next time you open it. Turn it off if you'd rather check [Insights](/use/mobile/shared-links#insights) yourself. Your phone has to allow Hippius to send notifications too. The row only appears on a paid plan.

### Link emails {#link-emails}

Choose the emails we send about your share links:

| Email | When it comes |
|---|---|
| **First views** | When someone first opens a link. |
| **New comments** | At most one an hour per link. |
| **Return visits** | When someone comes back a day or more later. |
| **NDA accepted** | When someone accepts a link's NDA. |
| **Refused viewers** | When a link's email list turns someone away. |
| **Summary email** | A round-up of views and comments across all your links: **Daily**, **Weekly** or **Off**. |

<Screenshot src="/img/mobile/settings/link-emails.png" alt="The Link emails screen with First views, New comments, Return visits, NDA accepted, Refused viewers and Summary email set to Weekly" dark raw phone />

Each link can also have its own setting, under **Emails about this link** in its details: **Every visit**, **First visit** or **None**. These need **First views** on, and say **Turn on First views in Link emails to get these.** until it is.

These are the same settings as in the desktop app and on the web, so a change here applies there too. An account that signs in with an access key has no email address, so instead of the screen the row says **To get an email when your links are opened, sign in with Google or Apple.**

## Appearance

Open <BgStyledText>Settings</BgStyledText> → <BgStyledText>Appearance</BgStyledText> and choose a **Theme**:

<Unordered>
  <li><strong>System</strong> follows your phone's light or dark setting. This is the default.</li>
  <li><strong>Light</strong> keeps the app light.</li>
  <li><strong>Dark</strong> keeps the app dark.</li>
</Unordered>

The change applies straight away, and the Appearance row shows which one you picked.

## Help and app information {#help-and-app-information}

<Unordered>
  <li><strong>Contact support</strong> opens a new email to <strong>support@hippius.com</strong> in your mail app. If you have no mail app set up, the app shows the address instead.</li>
  <li><strong>App version</strong> shows the version installed on this phone. Support may ask you for it.</li>
  <li><strong>Check for Updates</strong> checks for a newer version straight away. If there is one, you can install it from there. Otherwise it says <strong>You're up to date</strong>. The app also checks by itself when it opens, but only this button tells you when you are already on the latest version. See <a href="/use/mobile/getting-started#updates">Keeping the app up to date</a>.</li>
  <li><strong>Terms of Service</strong> and <strong>Privacy Policy</strong> open in your browser.</li>
</Unordered>

## Clearing the cache {#clear-cache}

When you open a photo, video or PDF, the app keeps a decrypted copy on your phone so it opens instantly next time. The <BgStyledText>Clear cache data</BgStyledText> button at the bottom of Settings shows how much space those copies use.

Tap it, then <BgStyledText>Clear</BgStyledText> to confirm. This frees the space on your phone. Your files in Drive are not touched, and anything you open again is downloaded again. Uploads in progress and [offline files](#offline-files) are not affected.

## Storage

From Overview, tap the **Storage** card, or the same card at the top of Settings, to see what is using your space. The **Storage** screen shows:

<Unordered>
  <li>How much you have used out of your plan's total.</li>
  <li>How much of it goes to <strong>Videos</strong>, <strong>Images</strong>, <strong>Files</strong> and <strong>Others</strong>. Tap a row to highlight it in the chart.</li>
  <li><strong>Upload sources</strong>: how many of your files were added from the <strong>Desktop</strong> app, the <strong>Web</strong> and <strong>Mobile</strong>, with <strong>Other</strong> for older files.</li>
  <li>A <strong>Notice</strong> once you pass 80% of your storage, with how much space is left.</li>
</Unordered>

## Your account

Open **Account** from the **Account** card at the top of Settings. It shows:

<Unordered>
  <li><strong>Who you are signed in as.</strong> If you signed in with Apple, Google or GitHub, you see your name and email. Your <strong>wallet address</strong> is shown too, with a button to copy it.</li>
  <li>The <strong>Storage</strong> card: how much of your storage you have used. The app doesn't show your plan.</li>
</Unordered>

Your recovery seed is not shown here. It lives in your phone's secure storage, and the only place the app reveals it is the deliberate backup flow under [Security](#mnemonic-seed).

:::info
You can't subscribe or change a plan in the Hippius mobile app. See [How do I subscribe or get more storage?](/use/mobile/troubleshooting#get-more-storage)
:::

### Logging out {#logging-out}

Tap <BgStyledText>Logout</BgStyledText> on the Account screen or at the bottom of Settings, then <BgStyledText>Logout</BgStyledText> again to confirm. Logging out removes your session and your seed from this phone. Your files are untouched, and signing back in brings everything back. [Offline files](/use/mobile/drive#offline-files) stay on this phone but are locked until you sign back in with the same account.

This phone stays in [Devices](#devices) after you log out. Signing back in is the same phone, so Camera Uploads carries on where it left off.

Before you log out, make sure you can sign back in: with the same Apple, Google or GitHub account, or with your access key. If this phone was the only place your seed lived, [back it up](#backing-up-your-mnemonic-seed) first.

## Delete account

At the bottom of the **Account** screen, below **Logout**, is **Delete my account**. It deletes your whole Hippius account, not just the app on this phone, and everything in it.

Deleting is not instant. Your account is **locked the moment you confirm**, and permanently deleted after a waiting period. The sheet tells you how many days you have, and its last step gives the exact date. Until the deletion runs you can still stop it and get everything back.

:::danger This deletes everything
Your files, buckets, container images, subscriptions and remaining balance all go, on every device, on the web and in the console too. After the deletion date there is nothing left to restore, and no copy on our side to restore it from.
:::

### What gets deleted

The first step is not a warning, it is an **inventory**. The app reads your account live and lists what is actually there, in up to five groups: **Storage**, **Compute**, **Registry and network**, **Storage allowance** and **Access and account**.

Only groups that hold something get a checkbox to tick, so you are only asked to confirm what you actually have. **Compute** and **Registry and network** only appear if you run virtual machines, databases or images from the console, and **Storage allowance** only if your account has a plan. The **Access and account** checkbox covers any remaining balance.

If you do have a **running** VM or managed database, that blocks the request until it is decommissioned from the console.

### The steps

Tap <BgStyledText>Delete my account</BgStyledText> to open the sheet. Everyone finishes by typing the confirmation phrase; the only thing that differs is whether there is an email step before it:

| How you sign in                                   | Steps                                   |
| ------------------------------------------------- | --------------------------------------- |
| **Social login** (Apple, Google, GitHub) | **3**: inventory, emailed code, phrase |
| **Recovery seed or access key**                   | **2**: inventory, phrase               |

A wallet-only account is deleted in the same way, on the same schedule. It has no mailbox to send a code to, so that one step does not exist and the counter reads "OF 2" instead of "OF 3".

<Ordered>
  <li><strong>What will be deleted.</strong> Read the inventory and tick each group's checkbox. <strong>Continue</strong> stays disabled until every group that holds something is ticked.</li>
  <li><strong>Prove it's you.</strong> Social logins only. A <strong>6-digit code</strong> is sent the moment this step opens, so you never have to ask for it. It expires in 15 minutes, and <strong>Resend</strong> becomes available again 60 seconds after each send.</li>
  <li><strong>Type to confirm.</strong> Type <BgStyledText>delete my account</BgStyledText> exactly, then tap the red <strong>Delete my account</strong> button.</li>
</Ordered>

### After you confirm

The app does not throw you out. The sheet turns into a final step headed **Your account is locked**, which gives the exact date your account will be deleted and says how to keep it before then.

That step has no close button. The only way out is <BgStyledText>Sign out</BgStyledText>, and that is deliberate: confirming revokes every session token, including this phone's, so the session behind the screen is already dead. Read the date, then sign out.

Files you kept [offline](/use/mobile/drive#offline-files) on this phone stay locked until the deletion date, and are then deleted from it. If you cancel the deletion, they open again.

### Changing your mind

You have the whole grace period to stop the deletion. How you do it depends on how you sign in.

**If your account has an email address**, use the **cancel link in the email** sent when the deletion is scheduled. It works without signing in, which matters, because your sessions were revoked when you confirmed.

**If you sign in with a recovery seed or an access key** there is no email, so the cancel link doesn't apply. Instead:

<Ordered>
  <li>Sign in again on this phone. A locked account can still sign in.</li>
  <li>Open the <strong>Account</strong> screen.</li>
  <li>Where <strong>Delete my account</strong> used to be, it now reads <strong>Scheduled for deletion on …</strong>. Tap <BgStyledText>Cancel deletion</BgStyledText>.</li>
</Ordered>

Either way the result is the same: your account is active again, the lock is lifted, and nothing was deleted.

:::warning Signing back in does not cancel anything by itself
While a deletion is scheduled the app still opens, but the account stays locked and most screens will be empty or show an error. That is expected. Until you actually tap **Cancel deletion**, the countdown is still running.
:::

Some deletions are final from the moment they are confirmed. When that is the case the sheet says so in amber before you commit, and the Account screen afterwards reads **This deletion cannot be cancelled** with no button beside it.

:::info One account, two places
The app, Hippius Drive on the web and the [console](https://console.hippius.com) act on the same account. A deletion started in one of them shows up in the others.
:::

## Where to next

<Unordered>
  <li><a href="/use/mobile/camera-uploads">Camera Uploads</a>: back up your photos automatically.</li>
  <li><a href="/use/mobile/permissions">Permissions and Background Backups</a>: what the app asks your phone for, and why.</li>
  <li><a href="/use/mobile/troubleshooting">Troubleshooting</a>: fixes for the most common problems.</li>
</Unordered>
