---
id: settings
title: Settings
sidebar_label: Settings
slug: /use/console/settings
description: Create, limit and revoke API tokens, regenerate your account token, manage sign-in methods, the devices linked to your account, email notifications and emails about your share links, theme, Normal or Pro mode, table text size, your unlock password, your Drive plan and account deletion in the Hippius Console.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

The **Settings** page is where you personalise the console and manage your account preferences. You can create and revoke API tokens, add or remove ways to sign in, see and unlink the phones and computers linked to your account, control which emails Hippius sends you (including emails about your share links), pick a theme, change your dashboard layout, set or change your unlock password, adjust table text size, and see your Drive plan.

To reach Settings, click your identity card in the top right corner to open the account menu, then click **Settings**.

Toggles and choices save as soon as you click them.

<Screenshot src="/img/console/settings/overview.png" alt="Settings page, with the API token at the top" dark raw />

## API Token

Your **API Token** is your console session. It lets you call the Hippius API as yourself, and it has **full access** to your account. This section is shown when you signed in with Google, GitHub or Apple. If you sign in with a 12-word access key, get a token through the [access key sign-in API](/use/wallet-login).

The token is hidden by default. Click the **eye** icon to reveal it, then the **copy** icon to copy it to your clipboard. Click the eye again to hide it. **Usage Example** below it has the finished header, with its own copy icon:

```http
Authorization: Token <your-token>
```

To check that it works, ask for your balance. Put the token in `HIPPIUS_TOKEN` first, so it stays out of your shell history:

```bash
read -rs HIPPIUS_TOKEN && export HIPPIUS_TOKEN   # paste the token, then press Enter
curl -s https://api.hippius.com/api/billing/credits/balance/ \
  -H "Authorization: Token $HIPPIUS_TOKEN"
```

A wrong or replaced token answers `401`. See [Hippius API](/use/api) for the available endpoints.

:::warning Don't use this token on other machines
Anyone with it has full access to your account. Don't put it on dev machines, in CI, in apps or in AI agents, and never paste it into documents, repositories, screenshots or chats. Use something you can limit and revoke instead: an [API token](#api-tokens) with only the permissions the job needs, a [Hub key](/use/console/hub#hub-keys) for the Hub, or a [master token](/use/console/s3#master-tokens) for Object Storage.
:::

### Replace a leaked token

Click <BgStyledText>Regenerate</BgStyledText>, then <BgStyledText>Regenerate token</BgStyledText>. The old token stops working at once, everywhere it was pasted. This browser stays signed in with the new one. You don't need to contact support.

## API tokens {#api-tokens}

**API tokens** are separate tokens for your machines and scripts: one each, with its own permissions and expiry. Revoking one does not sign the others out.

<Screenshot src="/img/console/settings/create-token.png" alt="The form that creates an API token, with a name, permissions and expiry" dark raw />

### Create a token

<Ordered>
  <li>Click <BgStyledText>Create a token</BgStyledText>.</li>
  <li>Type a <strong>Name</strong> that says where it will live, such as <code>ci-deploy</code>. Up to 64 characters.</li>
  <li>Check the <strong>Permissions</strong>, listed below. All except <strong>Account</strong> are ticked at first: untick the ones the token does not need.</li>
  <li>Choose when it <strong>Expires</strong>: after <strong>7 days</strong>, <strong>30 days</strong> (the default), <strong>90 days</strong>, <strong>1 year</strong>, or <strong>Until revoked</strong>.</li>
  <li>Click <BgStyledText>Create token</BgStyledText> and copy the token now. It starts with <code>hipc_pat_</code> and <strong>is shown only once</strong>. If you lose it, revoke it and create another.</li>
</Ordered>

| Permission | What the token can do |
| --- | --- |
| **Read** | View your resources, usage and billing. No changes, and no secrets or keys. |
| **Compute** | Create, change and delete your VMs, apps and other compute resources. |
| **Storage** | Read and write your storage: S3 buckets, access keys and files. |
| **Registry** | Push, pull and manage the images and keys of your container registry. |
| **DNS** | Create, change and delete DNS zones, records and DNSSEC settings. |
| **Billing** | Manage your balance, top-ups, plans and spending limits. |
| **Account** | Manage the account itself: API tokens, other sign-ins, SSH keys and sign-in methods. Off by default. Leave it off unless you need it. |

Send it the same way as the account token: `Authorization: Token hipc_pat_...`. A request outside its permissions is refused.

### Sign in the command line

You don't need to copy a token to use [`hippius`](/cli), the command line. `hippius auth login` opens your browser, asks you to approve the permissions, and stores a token of its own, which then shows up in this list. To store a token you already have, run `hippius auth login --paste` and paste it at the hidden prompt.

### Revoke a token

Each row shows the token's permissions, when it was made, when it was last used and from which country, and when it expires. Click <BgStyledText>Revoke</BgStyledText> and confirm. The machine or script that uses it is signed out at once. Your other tokens and your own session are not affected.

## Sign-in methods

**Sign-in methods** lists every way into this account: your **Wallet (access key)**, if it has one, the email addresses linked to it, and your social logins.

<Unordered>
  <li><BgStyledText>Add email</BgStyledText> links an email address. We send a 6-digit code to it, valid for 15 minutes.</li>
  <li><BgStyledText>Connect Google</BgStyledText>, <BgStyledText>Connect GitHub</BgStyledText> or <BgStyledText>Connect Apple</BgStyledText> links a social login. You sign in with the provider and come back to this page.</li>
  <li><BgStyledText>Remove</BgStyledText> unlinks one.</li>
</Unordered>

Every change first asks you to **Confirm it's you**: sign with your wallet, or enter a code we email to an address already on the account. Linking an email address or a social login also lifts the Drive suspension of an account that only had an access key.

## Devices {#devices}

**Devices**, beside Sign-in methods, lists the phones and computers linked to your account: every phone with the [mobile app](/use/mobile/getting-started) and every computer with the [desktop app](/use/desktop/getting-started) that has signed in. Each row shows the device's name, what it is (such as **Android**, **iPhone**, **Mac** or **Windows**) and when it was last active. The console in your browser is not a device, so it isn't listed.

<Screenshot src="/img/console/settings/devices.png" alt="The Devices list with a phone and a computer" dark raw />

To remove a device you no longer use, such as a phone you sold or a computer you replaced:

<Ordered>
  <li>Click <BgStyledText>Unlink</BgStyledText> on its row.</li>
  <li>Read what will happen, then click <BgStyledText>Unlink</BgStyledText> to confirm.</li>
</Ordered>

<Unordered>
  <li><strong>A phone</strong> is signed out the next time it opens the app with a connection. The files it kept offline are deleted from it, and Camera Uploads stops on it.</li>
  <li><strong>A computer</strong> is signed out the next time the desktop app is open and online, and stops syncing.</li>
</Unordered>

Everything the device uploaded stays in your Drive. Unlinking is not a ban: sign in on that device again and it is linked once more, and a phone's Camera Uploads backup carries on where it left off.

The <strong>Uploaded From</strong> row in a file's [details](/use/console/drive#file-details) uses these same names.

## Email Notifications

Control which emails Hippius sends you. There's a master on/off switch at the top, and four individual toggles below it.

When the master switch is **off**, no emails are sent regardless of the individual settings. When it's **on**, each toggle controls its specific notification type:

| Notification                       | What it sends                                                            |
| ---------------------------------- | ------------------------------------------------------------------------ |
| **File processing status updates** | Emails when your uploads finish processing through the Hippius pipeline. |
| **Low balance alerts**             | An email when your balance drops below a set threshold.                  |
| **Zero balance alerts**            | An email when your balance runs out and plans can no longer renew.       |
| **Marketing emails & newsletter**  | Product updates, announcements, and occasional offers.                   |

Click any toggle to flip it. The change saves immediately.

## Share link emails

Hippius can also email you about your [share links](/use/console/shared-links), including the links to your [screenshots and recordings](/use/captures):

| Email | When it comes |
| --- | --- |
| **Email me when a link gets its first views** | When one of your links is opened for the first time. |
| **Email me about new comments** | When people comment on your links, at most one email an hour per link. Comments are end-to-end encrypted, so the email says how many there are, not what they say. |
| **Return visits** | When someone opens a link again a day or more later. At most one an hour per link. |
| **NDA accepted** | When someone accepts a link's NDA. At most one an hour per link. |
| **Refused viewers** | When a link's email list turns an address away. The email has a link to let that address in. |
| **Summary email** | A round-up of views and comments across your links: **Off**, **Daily** or **Weekly**. |

Each email has a link to stop that kind of email. See [Insights, comments and reactions](/use/captures/insights).

## Node provider emails

**New advice for your nodes (providers dashboard)** emails you when the providers dashboard has new advice for a node you run, at most once a day. It only matters if you run nodes on Hippius.

## Theme

Pick **Light**, **Dark** or **System**, which follows your device. The change applies instantly and is saved in this browser. You can also change it from the account menu.

## Home View

Choose between two dashboard layouts:

**Normal** gives you a focused overview: your recent uploads, balance, and storage usage. Best if you're mainly using Hippius for personal file storage.

**Pro** expands the dashboard with your Drive and Object Storage sections side by side, detailed storage and balance charts, and recent uploads. Best if you actively manage multiple services.

The change takes effect the next time you load the Overview page (or immediately if you're already on it).

## Discover Card

Turn the **Discover** card at the bottom of the sidebar on or off.

## Unlock Password

The **Unlock Password** row shows <BgStyledText>Set Password</BgStyledText> if you have not set one yet, and <BgStyledText>Change Password</BgStyledText> once you have. Changing asks for the current password, then a new one of at least 10 characters that the meter rates Strong. If you have forgotten the current one, <BgStyledText>Forgot current password?</BgStyledText> opens Restore Access, where your 12-word recovery seed sets a new password. See [Unlock Password](/use/console/unlock-password).

## Table Text Size

Choose the text size of every table in the console: **8px**, **10px**, **12px** (the default), **14px** or **16px**. Drive, Object Storage, and Billing tabs all follow this setting. It is saved in this browser.

A preview row at the top of this section updates live as you switch options, so you can see the difference before committing.

## Drive Plan

The **Drive Plan** card shows your Drive plan's name, its price (or **Included** for the free plan), and when it renews.

Click <BgStyledText>Change Plan</BgStyledText>, or <BgStyledText>Subscribe to a Plan</BgStyledText> if you don't have one, to open [Plans & Billing](/use/console/billing), where every product's plan is managed. For how Drive plans work, see [Billing → Drive plans](/use/console/billing#drive-plans).

## Delete Account

The last row on the page deletes your account and everything in it. You do the whole thing yourself, in the console. There is no support ticket to raise and no form to fill in, whichever way you sign in.

Deleting is not instant. Your account is **locked the moment you confirm**, and permanently deleted **7 days later**. Those 7 days are a grace period: until the deletion runs you can still stop it and get everything back.

:::danger This deletes everything
Your files, buckets, container images, subscriptions and remaining balance all go. After the 7 days there is nothing left to restore, and no copy on our side to restore it from.
:::

### What gets deleted

The first screen of the dialog is not a warning, it is an **inventory**. It reads your account live and lists what is actually there, in six groups:

| Group                    | What it covers                                                  |
| ------------------------ | --------------------------------------------------------------- |
| **Storage**              | Everything in Drive and in your S3 buckets.                     |
| **Compute**              | Virtual machines and managed databases.                         |
| **Hub and network**      | Hub projects and images, and your network peers.                 |
| **Subscriptions**        | Any active Drive, Object Storage or Hub plan, which is cancelled. Unused time goes back to your balance, which is then forfeited. |
| **Account balance**      | Your remaining balance, which is forfeited, and any saved card. |
| **Access and account**   | API tokens, S3 keys, SSH keys and every way of signing in.      |

Only groups that hold something get a checkbox to tick. A group that is empty collapses to a single grey line, so you are only asked to confirm what you actually have.

If you have a **running** VM or managed database, that blocks the request until it is decommissioned. The dialog says so and links straight to the pages where you can shut them down.

### Deleting your account

Click <BgStyledText>Delete my account</BgStyledText> to open the dialog.

Everyone finishes by typing the confirmation phrase. The only thing that differs is whether there is an email step before it:

| How you sign in                                   | Steps                                   |
| ------------------------------------------------- | --------------------------------------- |
| **Social login** (Google, GitHub, Apple) | **3**: inventory, emailed code, phrase |
| **Recovery seed or access key**                   | **2**: inventory, phrase               |

A wallet-only account is deleted in exactly the same way, on exactly the same 7 day schedule. It simply has no mailbox to send a code to, so that one screen does not exist and the counter reads "of 2" instead of "of 3". Nothing else changes, and you do not need to contact anyone.

**Step 1: What will be deleted.** Read the inventory and tick each group's checkbox. **Continue** stays disabled until every group that holds something is ticked.

**Step 2: Prove it's you.** _Social logins only._ Hippius emails you a **6-digit code** as soon as this screen opens; you don't have to ask for it. The code expires in 15 minutes. If it doesn't arrive, use **Resend** at the bottom, which becomes available again 60 seconds after each send.

**Last step: Type to confirm.** Type <BgStyledText>delete my account</BgStyledText> exactly, then click **Delete my account and everything in it**. This screen is shown to everyone: it is step 3 of 3 with an email address on the account, and step 2 of 2 without one.

### What happens right after

You are not dropped back at a login form. The console takes you to a page headed **Your account is locked**, which gives the exact date the account will be deleted, says how to keep it, and offers a **Back to Hippius** button. That page is public, so you can leave it open, bookmark it, or come back to it. It does not need a session.

Behind that, three things have happened at once:

<Ordered>
  <li>Your account is <strong>locked</strong>. Drive and Object Storage are suspended, and every API token and session is revoked, including the one you were just using, which is why you are signed out. Scripts and integrations stop working straight away.</li>
  <li>The deletion is scheduled for 7 days later.</li>
  <li>If the account has an email address, the cancel link is sent to it.</li>
</Ordered>

Nothing is erased yet. Everything you own still exists, untouched, until that date.

### Changing your mind

You have the whole grace period to stop the deletion. How you do it depends on how you sign in.

**If your account has an email address**, use the **cancel link in the email** we send you when the deletion is scheduled. It works without signing in, which matters, because your sessions were revoked when you confirmed.

**If you sign in with a recovery seed or an access key** there is no email, so the cancel link doesn't apply. Instead:

<Ordered>
  <li>Sign in again with your wallet. A locked account can still sign in.</li>
  <li>Open Settings.</li>
  <li>The Delete account row now reads <strong>Scheduled for deletion on …</strong>. Click <BgStyledText>Cancel deletion</BgStyledText>.</li>
</Ordered>

Either way the result is the same: your account is active again, the lock is lifted, and nothing was deleted.

:::warning Signing back in does not cancel anything by itself
While a deletion is scheduled the console still opens, but the account stays locked and most pages will be empty or show an error. That is expected. Until you actually press **Cancel deletion**, the countdown is still running.
:::

Some deletions are final from the moment they are confirmed. When that is the case the dialog says so in amber, **"This cannot be cancelled once confirmed"**, before you commit, and the page afterwards repeats it. If you see that line, treat the button as the last decision.

## Where to next

<Unordered>
  <li><a href="/use/console/billing">Plans & Billing</a>: your balance and the plan for each product.</li>
  <li><a href="/use/console/support">Help & Support</a>: open a ticket if something isn't working as expected.</li>
  <li><a href="/use/console/getting-started">Getting Started</a>: a refresher on signing in and navigating the console.</li>
</Unordered>
