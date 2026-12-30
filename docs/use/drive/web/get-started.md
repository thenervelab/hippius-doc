---
id: get-started
title: Use the Hippius Drive web app
sidebar_label: Get started
slug: /use/drive/web
description: Get started with the Hippius Drive web app at drive.hippius.com. Sign in or create a free account, find your way around, connect the browser extension and sign out.
---

import Screenshot from '@site/src/components/Screenshot';

The Hippius Drive web app at [drive.hippius.com](https://drive.hippius.com) gives you your files in any up-to-date browser, with nothing to install. It opens the same account and files as our [desktop app](/use/desktop/getting-started) and [mobile app](/use/mobile/getting-started). We encrypt your files in your browser before they upload.

## Before you start

- An up-to-date browser on a computer or phone.
- A way to sign in: an Apple, Google or GitHub account, or a 12-word access key.
- Apple, Google and GitHub sign-ins come with the Free plan: 10 GB of storage at no cost.
- An access-key account has no free storage. It can sign in and look around, but it needs a paid plan before its first upload.

## Create an account or sign in {#sign-in}

New or returning, you start on the same sign-in page. The first time you sign in with Apple, Google or GitHub, we create your account, so there is no separate sign-up step.

1. Go to [drive.hippius.com](https://drive.hippius.com). If you're signed out, it opens the **Sign in to Hippius Drive** card.
2. Press **Continue with Apple**, **Continue with Google** or **Continue with GitHub**, and finish signing in on that provider's page.
3. To use an access key instead, press **Continue with access key**, paste your 12 words into **Access key**, then press **Sign in**.

You're done when **My Drive** opens.

The **Create an account** link at the bottom of the card, or [drive.hippius.com/login?mode=signup](https://drive.hippius.com/login?mode=signup), opens the **Create your free account** card. It has **Sign up with Apple**, **Sign up with Google** and **Sign up with GitHub**, and they do the same as the Continue buttons. It has no access key option: access-key accounts sign in from the **Sign in to Hippius Drive** card.

If you came from a plan on the pricing page, the card reads **Sign in to continue** and shows the plan you picked. Only **Continue with Apple** and **Continue with Google** show at first; press **Other ways to sign in** for GitHub or an access key. After you sign in, you choose how to pay. Nothing is charged before that.

<Screenshot src="/img/drive-web/get-started/sign-in.png" alt="The Sign in to Hippius Drive card on drive.hippius.com, with Continue with Apple, Continue with Google, Continue with GitHub and Continue with access key, and a Create an account link below" dark raw />

<Screenshot src="/img/drive-web/get-started/create-account.png" alt="The Create your free account card, with Sign up with Apple, Sign up with Google and Sign up with GitHub, and a Log in link for people who already have an account" dark raw />

## Set up encryption the first time

Your files are locked with a key only you hold, so the first step in a new account is to protect it. The card says **Set an unlock password**. Before you can upload, open or share anything, you choose an unlock password and, for an Apple, Google or GitHub account, save a 12-word recovery seed. It takes about a minute. [Unlock password and recovery seed](/use/drive/web/unlock-password#set-up) walks you through it.

## Find your way around {#find-your-way}

You get to everything from the sidebar on the left. On a phone, open it with the menu button in the top bar.

| Where | What it's for |
|---|---|
| **+ New** | **New folder**, **Upload files** and **Upload folder**. On a computer it also has **Record screen** and **Take screenshot**. |
| **My Drive** | Your drives and everything in them. The page also shows how much storage you use. See Your files{/* link-todo: /use/drive/web/files */}. |
| **Shared** | Shared drives (folders you share with other people) and the share links you have made, on two tabs. See Share links{/* link-todo: /use/drive/web/share-links */} and Shared drives{/* link-todo: /use/drive/web/shared-drives */}. |
| **Captures** | Screenshots and screen recordings. See [Screenshots and recording](/use/captures). |
| **Starred** | Files and folders you starred, from every drive. |
| **Trash** | Things you deleted. We keep them for 30 days, so you can restore them. See Trash{/* link-todo: /use/drive/web/trash */}. |
| **Storage & Plan** | Your plan, your account balance, top ups and invoices. This is where you subscribe or change plan. See Storage & Plan{/* link-todo: /use/drive/web/storage-and-plan */}. |
| **Referrals** | Your referral links. See [Referrals](/use/console/referrals). |
| **Settings** | Sign-in methods, emails, your unlock password, your team and your devices. See [Settings and your account](/use/drive/web/settings). |

The top bar holds help, notifications and your account:

- **?** opens **Support** (your support tickets) and **Docs** (these pages).
- The bell shows notifications: new views and comments on your links, your plan, and uploads in this tab.
- Your name or picture opens the account menu, with the theme, **Settings**, **Desktop app** (downloads) and **Log Out**.

The app switcher at the top of the sidebar moves between **Hippius Drive** and **Hippius Console**. The console is for Cloud products such as virtual machines and Object Storage. Your files live in Hippius Drive.

## How long you stay signed in {#sessions}

We keep you signed in for 30 days in that browser. After that, the next page you open sends you back to the sign-in card.

- Finish a sign-in in the same tab you started it in. If the provider's page comes back in another tab, sign-in stops with "No sign-in was started in this tab. Please sign in again."
- Signing out in one tab signs you out in every tab of drive.hippius.com in that browser.
- Staying signed in is not the same as staying unlocked. Every new tab and every reload asks for your unlock password again. [When it asks again](/use/drive/web/unlock-password#when-it-asks-again) lists every case.

If you started signing in from the desktop or mobile app, the browser finishes the sign-in and shows **Opening Hippius Desktop** or **Returning to the Hippius app**. If the app doesn't open, check it's installed and let your browser open it.

## Connect the browser extension {#connect-the-extension}

Our [browser extension](/use/browser-extension) saves screenshots and recordings to your Captures drive. You connect it to your account on drive.hippius.com.

Before you start: install the extension, and have an unlock password (the page offers to set one if you don't).

1. In the Hippius extension, press **Connect**. A tab opens on [drive.hippius.com/connect-extension](https://drive.hippius.com/connect-extension) with **Connect the Hippius extension**. Sign in if it asks.
2. If the page shows a code, check the extension shows the same code, then tick **The Hippius extension shows the same code**.
3. Press **Connect**. If this tab is locked, enter your unlock password and press **Connect** again.

You're done when the page says **The extension is connected**. You can close the tab.

The extension gets your session, the key to your Captures drive and the key to your share links. Your unlock password stays in the browser tab. It stays connected until you close the browser, disconnect it in the extension, or the session ends. After a browser restart, press **Connect** in the extension again. Signing out of drive.hippius.com doesn't disconnect it. The extension's own guide covers [connecting from the extension's side](/use/browser-extension/get-started#connect-the-extension).

<Screenshot src="/img/drive-web/get-started/connect-extension.png" alt="The Connect the Hippius extension page on drive.hippius.com: it explains what the extension gets, shows a six-digit code to compare with the one in the extension, a tick box for The Hippius extension shows the same code, and a Connect button" dark raw />

## Sign out {#sign-out}

Open the account menu (your name or picture, top right) and press **Log Out**. You're back on the sign-in card, and every drive.hippius.com tab in that browser is signed out and locked.

Signing out of the browser doesn't sign out the desktop or mobile app, and it doesn't disconnect the browser extension (closing the browser does). To sign out a computer or phone you no longer have, unlink it in [Settings, Devices](/use/drive/web/settings#devices). To close your account for good, see [Delete your account](/use/drive/web/settings#delete-your-account).

## If something goes wrong {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "No sign-in was started in this tab. Please sign in again." | The provider sent you back to a different tab, or the tab was reloaded during sign-in. | Press **Back to sign in** and sign in again, all in one tab. |
| "This sign-in response does not belong to the sign-in started in this tab. Please sign in again." | Two sign-ins were started at once, in different tabs. | Close the other tabs, press **Back to sign in** and try once more. |
| **Couldn't sign you in**, with a reason under it | The provider or our sign-in service refused the sign-in. The reason says why. | Press **Back to sign in** and try again. If it keeps failing, try another sign-in method you have linked. |
| "That access key is not valid. Check for typos and extra words." | The words are not a valid access key. | Check the 12 words for typos, and paste them with nothing extra before or after. |
| "Could not sign you in. Try again." | The access key sign-in failed without a reason. | Wait a moment and try again. |
| "Session expired. Sign in again." or "Your session is missing its identity. Please sign in again." | Your 30 days ran out, or you signed out in another tab. | Sign in again, unlock, and try once more. |
| "You need a plan to store files" | You signed in with an access key, which has no free storage. | Subscribe in **Storage & Plan**{/* link-todo: /use/drive/web/storage-and-plan */}, then upload. |
| "This isn't the Hippius extension" | The connect page was opened by something other than the Hippius extension. Nothing was shared. | Press **Connect** in the Hippius extension to start again. |
| "Your session has ended. Sign in again, then press Connect." | You were signed out while connecting the extension. | Sign in on drive.hippius.com, then press **Connect** in the extension again. |
| "This browser can't work out the code, so the extension can't be connected here. Try another browser." | The browser can't show the matching code. | Connect from another browser, such as an up-to-date Chrome or Edge. |
| "The Hippius extension didn't answer. Check it's installed and turned on in this browser, then try again." (some browsers add "and allowed on this site") | The connect page couldn't reach the extension. | Check the extension is installed and turned on, and allowed on drive.hippius.com, then press **Connect** in the extension again. |
| "The extension is connected to a different Hippius account. ..." | The extension is already connected to another account. | Open the extension, disconnect, then press **Connect** there again. |
| "This Connect request has expired or was already used. Press Connect in the Hippius extension to start again." | The connect tab is old, or it was already used. | Press **Connect** in the extension again, and use the new tab it opens. |
| "This page was opened by an older version of the Hippius extension. ..." | Your extension is out of date. | Update the extension, then press **Connect** in it again. |
| "The extension couldn't save the connection. ..." or "Something went wrong while connecting. Try again." | Connecting failed partway. | Press **Connect** in the extension again. |

## Where to next

- Your files{/* link-todo: /use/drive/web/files */}: make a drive and upload your first file.
- [Unlock password and recovery seed](/use/drive/web/unlock-password): set it up, and what to do if you forget it.
- [Settings and your account](/use/drive/web/settings): sign-in methods, emails, devices and deleting your account.
- [Choose your app](/use/drive/apps): what our desktop and mobile apps add.
