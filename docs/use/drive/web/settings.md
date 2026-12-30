---
id: settings
title: Settings and your account
sidebar_label: Settings
slug: /use/drive/web/settings
description: Manage your account in the Hippius Drive web app. Add or remove sign-in methods, choose your emails, change your unlock password, unlink a device and delete your account.
---

import Screenshot from '@site/src/components/Screenshot';

Settings in the Hippius Drive web app at drive.hippius.com is where you manage your account: how you sign in, which emails we send you, your unlock password, your team and the computers and phones linked to your account.

Open it from **Settings** in the sidebar, or from the account menu (your name or picture, top right). The address is [drive.hippius.com/settings](https://drive.hippius.com/settings). It has five tabs: **Account**, **Notifications**, **Security**, **Team** and **Devices**. Switches and choices save as soon as you change them.

## Account {#account}

### Sign-in methods {#sign-in-methods}

**Sign-in methods** lists every way into this account: your access key (shown as **Wallet (access key)**, if the account has one), your email addresses, and your Apple, Google or GitHub logins. You can sign in with any of them and reach the same files.

- **Add email** links an email address. We send a code to it, which expires in 15 minutes.
- **Connect Google**, **Connect GitHub** or **Connect Apple** links a login you haven't linked yet. You sign in with that provider and come back here.
- **Remove** unlinks one. The dialog asks **Remove this sign-in method?** before it does.

Every change first asks you to **Confirm it's you**: **Sign with your wallet** (enter your access key), or **Email me a code** to an address already on the account. An account must keep at least one way to sign in, so the last one can't be removed.

An account that only has an access key and no plan gets the banner **Your Drive is suspended**, which says when its files will be deleted. The banner links the ways out: **Link an email or a social login** (or **Ask support to link an email or a social login**, while linking from Settings is switched off), **Buy a Drive plan**, and **Add credits** (top up your account balance). Plans and top ups are both in Storage & Plan{/* link-todo: /use/drive/web/storage-and-plan */}. Once deletion has started, the banner reads **Your Drive files are being deleted**.

### Account address {#account-address}

**Account address** is your account's address on the Hippius chain. **Copy** copies it, and **View on Hipstats** opens it on the Hipstats explorer. Some tools, such as the Drive command line for [scripts and AI agents](/use/drive/agents), ask for it.

### Theme {#theme}

**Theme** sets **Light**, **Dark** or **System** (follow your computer). The account menu has the same choice.

### Skip Trash when deleting {#skip-trash}

**Skip Trash when deleting** makes Delete remove files for good instead of moving them to Trash. Each delete still asks you to confirm first. Leave it off unless you're sure: with it on, a deleted file can't be restored. It's saved in this browser only; other browsers and the desktop and mobile apps keep using Trash. The Trash guide{/* link-todo: /use/drive/web/trash#skip-trash */} explains both ways.

### API tokens {#api-tokens}

Hippius Drive has no API tokens of its own. **Developer settings**, **API tokens** says "Managed in Cloud console.", and **Open** takes you to the console's Settings, where you create and revoke tokens. See [Console settings](/use/console/settings).

<Screenshot src="/img/drive-web/settings/settings-account.png" alt="Settings on drive.hippius.com, Account tab: Sign-in methods with the linked email and Google login and buttons to add an email, connect GitHub and connect Apple, the Account address with Copy and View on Hipstats, Theme, the Skip Trash when deleting switch, and API tokens with an Open button" dark raw />

## Notifications {#notifications}

### Account emails {#account-emails}

We email you about your account when **Email me when** is on. Choose which emails you get:

- My files finish processing or fail
- My balance is running low
- My balance reaches zero
- There is product news

### Share link emails {#share-link-emails}

We can tell you what happens with the links you share. **Share link emails** covers these:

| Email | When it's sent | Plan |
|---|---|---|
| **First view** | Once per link, when someone other than you opens it. | Any |
| **New comments** | At most one email an hour per link, saying how many there are. | Paid |
| **Return visits** | When someone opens a link again a day or more later. At most one an hour per link. | Any |
| **NDA accepted** | When someone accepts a link's NDA. At most one an hour per link. | Paid |
| **Refused viewers** | When a link's email list turns an address away, with a link to allow it. | Paid |
| **Summary email** | **Off**, **Daily** or **Weekly**: views and comments across all your links. | Any |

On the Free plan the paid rows show a **Paid** label and can't be turned on. We never put a comment's text in an email: comments are encrypted, so we can't read them.

We send share link emails to the address your sign-in provider gave us. An account that signs in only with an access key has no address, so it sees "To get an email when your links are opened, sign in with Google or Apple." instead. To get them, link Google, Apple or GitHub in [Sign-in methods](#sign-in-methods), then sign in with it.

You can also choose emails for one link from that link's Insights page{/* link-todo: /use/drive/web/insights */}.

## Security {#security}

**Unlock password** shows whether you've set one. **Set password** sets it, **Change** changes it, and **Unlock** unlocks this tab when it's locked. [Unlock password and recovery seed](/use/drive/web/unlock-password) covers all three.

**Invite key** shows your account and an invite key fingerprint after you unlock. When you ask to join someone's shared drive, the owner may ask you to read it out before they approve you. They should see the same account and fingerprint. If the tab is locked, it says "Unlock Hippius Drive to see your invite key fingerprint."

## Team {#team}

**Team** lets you invite people into your account for Cloud products. As the tab says: "Members work in your Cloud products, such as VMs and Object Storage. To share files, use a shared drive." To work on files with someone, share a drive with them instead, from **Shared** in the sidebar{/* link-todo: /use/drive/web/shared-drives */}. The [team guide](/use/console/team) covers members and roles. If someone has added you to their team, switch between your account and theirs under **Accounts** in the account menu.

## Devices {#devices}

**Devices** has download buttons for the [desktop app](/use/desktop/getting-started) and the [mobile app](/use/mobile/getting-started), then **Your devices**: every computer and phone that has signed in to this account, with when each was last active. A browser is not a device, so drive.hippius.com itself isn't listed. With no apps signed in yet, it says "No apps yet. The desktop and phone apps show here once you sign in to them."

### Unlink a device {#unlink-a-device}

Unlink a computer or phone you no longer use, have sold or have lost.

1. Go to **Settings**, then the **Devices** tab ([drive.hippius.com/settings?tab=devices](https://drive.hippius.com/settings?tab=devices)).
2. Press **Unlink** on the device's row.
3. Read what happens and press **Unlink** in the dialog.

What happens:

- **A computer** is signed out the next time it's open and online, and stops syncing.
- **A phone** deletes the files it kept offline, and Camera Uploads stops on it.
- Everything the device uploaded stays in your drive. You can sign in on it again later.

You're done when the device is gone from **Your devices**.

<Screenshot src="/img/drive-web/settings/settings-devices.png" alt="Settings on drive.hippius.com, Devices tab: download buttons for the desktop app and the mobile app, then Your devices, listing a Mac, an iPhone and a Windows computer, each with when it was last active and an Unlink button" dark raw />

## Delete your account {#delete-your-account}

When you delete your account, we erase your files, settings and any remaining balance. You can't undo it once the waiting period ends.

Before you start:

- Stop every virtual machine and managed database in the console first. A running one blocks the deletion.
- Download anything you want to keep.
- Any money left in your account balance is lost.

1. Go to **Settings**, **Account**, and at the bottom press **Delete Account** next to **Delete your account**.
2. The dialog **Delete your account?** lists **What will be deleted**. Tick the box for each group.
3. If your account has an email address, press **Send code** and enter the 6-digit code from the email. You can ask for at most 3 codes an hour.
4. Type `DELETE` in **Type DELETE to confirm**.
5. Press **Delete Account**.

You're signed out and see **Your account is locked**. The dialog and that page give the date the account will be deleted, and you can change your mind until then.

### Change your mind {#cancel-deletion}

Until that date, you can keep your account:

- **With an email address:** open the link in the email we sent you. It opens a page that asks **Keep your account?**. Press **Cancel deletion**. You're done when it says **Deletion cancelled**; then sign in as usual.
- **With an access key only:** sign in again with your access key and press **Cancel deletion** in **Settings**, **Account**.

If the dialog said "This cannot be cancelled once confirmed.", the deletion can't be undone.

## Support and referrals {#support-and-referrals}

**?**, **Support** in the top bar opens your support tickets. Opening a ticket needs a Google, Apple or GitHub sign-in on the account; an access-key account sees **Add a sign-in method** instead. Attachments can be up to 1 MB each, and large photos are made smaller for you. See [Support](/use/console/support).

**Referrals** in the sidebar gives you links to invite people. You earn 5% of what they spend, paid in hAlpha. See [Referrals](/use/console/referrals).

## Clean up {#clean-up}

| To | Go to |
|---|---|
| Sign out of this browser | Account menu, **Log Out** ([Sign out](/use/drive/web#sign-out)) |
| Sign out a computer or phone | **Settings**, **Devices**, **Unlink** ([Unlink a device](#unlink-a-device)) |
| Stop a login from opening your account | **Settings**, **Account**, **Sign-in methods**, **Remove** |
| Close your account | **Settings**, **Account**, **Delete Account** ([Delete your account](#delete-your-account)) |

## If something goes wrong {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Too many attempts. Try again in an hour." | Too many sign-in method changes or codes in a short time. | Wait an hour, then try once. |
| "That code is wrong or expired. Ask for a new one." | The email code doesn't match, or its 15 minutes are up. | Ask for a new code and enter it straight away. |
| "This is your only way to sign in. Connect another login first." | You tried to remove the last sign-in method. | Link another email or login first, then remove this one. |
| "This address can't be linked. If it belongs to another Hippius account, sign in with that account instead." | The email belongs to another Hippius account. | Use another address, or sign in to the other account. |
| "Couldn't load your devices." | The list didn't load. | Press **Try again**. |
| "Devices aren't available on this account yet." | This account doesn't have the Devices list yet. | There is nothing to retry. To sign out a computer or phone, do it on the device itself. |
| "Decommission every VM and managed database before deleting the account." | A virtual machine or database is still running. | Stop them in the console, then delete the account. |
| "Too many codes requested. Try again in an hour." | You asked for more than 3 deletion codes in an hour. | Wait an hour, then ask for one code. |
| "That code is wrong or has expired. Request a new one." | The deletion code doesn't match or has expired. | Press **Send a new code**. |
| "This link has expired or the deletion already ran." | The cancel link is no longer valid. | If the date hasn't passed, sign in and check **Settings**, **Account**. Otherwise the account is gone. |

## Where to next

- [Use the Hippius Drive web app](/use/drive/web): sign in, find your way around and sign out.
- [Unlock password and recovery seed](/use/drive/web/unlock-password): set, change or restore your password.
