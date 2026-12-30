---
id: unlock-password
title: Unlock password and recovery seed
sidebar_label: Unlock password
slug: /use/drive/web/unlock-password
description: Protect your files in the Hippius Drive web app. Set your unlock password, save your recovery seed, unlock each new tab, and get back in if you forget it.
---

import Screenshot from '@site/src/components/Screenshot';

We encrypt your files in your browser before they upload, so nobody else can read them, us included. In the Hippius Drive web app at drive.hippius.com, your **unlock password** is how you open them. The key behind it is your 12-word recovery seed (or, if you sign in with an access key, your access key). We store a copy of that key sealed with your unlock password, and the password opens the sealed copy whenever the web app needs it. Our desktop and mobile apps ask for the same unlock password.

Two things follow from this:

- We can't reset your unlock password, because we can't open the sealed copy.
- Your recovery seed is the only way back in if you forget the password. Keep it somewhere safe and offline.

## Set it up {#set-up}

Set it up once and your files are ready to use. A new account shows a card on **My Drive** that says **Set an unlock password**. The same setup opens the first time you try to upload, open, share or create something, and from **Settings**, **Security**, **Unlock password**, **Set password**.

Before you start: you're signed in at drive.hippius.com, and you have somewhere to write down 12 words (paper, or a password manager).

1. Press **Set password**. The dialog **Set an unlock password** opens. When setup has a second step, it's marked "Step 1 of 2".
2. Type a password in **Password** and again in **Confirm password**. It needs at least 10 characters, and the meter under it must read **Strong**. A few unrelated words work well.
3. Press **Continue**.
4. If you signed in with Apple, Google or GitHub, the next step is **Save your recovery seed** ("Step 2 of 2"). Press **Reveal** to show the 12 words and write them down in order. **Copy** puts them on your clipboard and clears it again after 30 seconds.
5. Tick **I saved my recovery seed safely**, then press **Continue to Drive**.

You're done when the message "Your Drive is encrypted and ready" appears. You can upload straight away.

You see the 12 words only this once. The web app can't show them again later.

If you signed in with an access key, there is no seed to save: your access key already is the key. If this tab doesn't hold your access key any more, step 2 is **Confirm your access key**. Paste the 12 words of your access key and press **Continue**. They stay in the browser.

<Screenshot src="/img/drive-web/unlock/unlock-step-1.png" alt="Step 1 of 2, the Set an unlock password dialog, with a password typed in Password and Confirm password, the strength meter reading Strong, and a Continue button" dark raw />

<Screenshot src="/img/drive-web/unlock/recovery-seed-hidden.png" alt="Step 2 of 2, the Save your recovery seed dialog, with the 12 words hidden until you press Reveal, a Copy button, the I saved my recovery seed safely tick box and a Continue to Drive button" dark raw />

### If your account already has files {#existing-files}

An account that already holds encrypted files or shared drives (for example from the desktop app) already has a seed. Making a new one would lock you out of everything encrypted with the old one, so setup never does that.

Instead, step 2 is **Recover existing files**. Enter your original 12-word seed in **Recovery seed** and press **Verify and continue**. We check the seed by opening one of your files in your browser before anything is saved.

If the account has a seed but no file to check it against, you see **Finish setup on desktop** and "Nothing was changed". Set the unlock password in the [desktop app](/use/desktop/getting-started) instead, which still holds your seed. Your files and shared drives stay as they are.

## When it asks again {#when-it-asks-again}

To keep your files safe, the unlocked key lives only in the memory of the tab you unlocked. We never save it in the browser. So the web app asks for your unlock password again:

- in every new tab or window,
- after you reload the page, or when an update reloads it,
- when you leave drive.hippius.com and come back,
- after the tab has been in the background for 5 minutes,
- after you sign out.

There is no Lock button: closing the tab or signing out locks it.

When the tab is locked, **My Drive** shows a bar that says why, for example "Your Drive is locked again after 5 minutes in the background. Enter your unlock password." Press **Unlock**, type your password in **Unlock Password** and press **Unlock**. The dialog is called **Unlock Drive**, and it also opens by itself when you try to open, upload or share something while locked.

:::note For agents and scripts driving a browser
Expect the **Unlock Drive** dialog after every page load and in every new tab, even within the same 30-day sign-in. Opening a link in a new tab, or a full reload, means unlocking again before any file action.
:::

<Screenshot src="/img/drive-web/unlock/unlock-dialog.png" alt="The Unlock Drive dialog over My Drive, with an Unlock Password field, a Forgot your password link, and Cancel and Unlock buttons" dark raw />

## If you forget it {#forgot}

You need your recovery seed or your access key to set a new password.

1. In the **Unlock Drive** dialog, press **Forgot your password?**. The dialog says **We can't reset this password**.
2. Press the button it offers:
   - **Restore with recovery seed** if you sign in with Apple, Google or GitHub.
   - **Restore with access key** if you sign in with an access key.
   - **Set a new password** if you signed in with your access key in this tab. Choose a new password and press **Save**; you don't need to type the key.
3. In **Restore access**, enter your 12 words in **Recovery seed** (or **Access key**), then a new password in **New unlock password** and **Confirm password**.
4. Press **Restore**.

You're done when the message "Access restored. New password set." appears. We check the words against your files before anything is saved, so a wrong seed changes nothing.

If the account has no files or shared drives yet, we have nothing to check the words against. The web app asks you to tick **I understand, use this seed for my account** and press **Continue**. Only do that if you're sure the words are right.

<Screenshot src="/img/drive-web/unlock/restore-access.png" alt="The Restore access dialog with 12 boxes for the recovery seed, fields for New unlock password and Confirm password, and Back and Restore buttons" dark raw />

## Change it {#change}

You can pick a new password at any time with your current one.

1. Go to **Settings**, then the **Security** tab ([drive.hippius.com/settings?tab=security](https://drive.hippius.com/settings?tab=security)).
2. Next to **Unlock password**, press **Change**.
3. In **Change Unlock Password**, fill in **Current password**, **New password** and **Confirm new password**. The new password follows the same rule: at least 10 characters, and **Strong**.
4. Press **Change password**.

You're done when the message "Password updated." appears. Your files and your recovery seed stay the same; only the password changes. If you don't remember the current password, press **Forgot current password?** in the same dialog and follow [If you forget it](#forgot).

## Find your recovery seed {#recovery-seed}

- **Apple, Google or GitHub account:** the seed is the 12 words you saved at setup. The web app shows them only once. If the desktop app is signed in to the same account, it can show them again (**Settings**, **Security**, **Encryption**, **Recovery seed**, **Back up**). On the mobile app, it's **Settings**, **Security**, **Recovery Seed**.
- **Access-key account:** your 12-word access key is your recovery seed.

We can't reset or recover a seed for you, and nobody else can.

## If you've lost both {#lost-both}

If you've forgotten your unlock password and lost your recovery seed, your encrypted files can't be recovered, by you or by us. There is no reset, because we never hold the key. Before that happens, write the seed down somewhere you'll still have it in a year.

## If something goes wrong {#errors}

| What you see | What it means | What to do |
|---|---|---|
| "Wrong password. Try again." | The unlock password doesn't match. | Check Caps Lock (the dialog says "Caps Lock is on.") and try again. If you can't remember it, press **Forgot your password?**. |
| The meter reads **Too short**, **Weak** or **Almost there**, and **Continue** stays off | The password isn't strong enough yet. | Make it at least 10 characters and add another unrelated word until the meter reads **Strong**. |
| "Passwords do not match." | The two password fields differ. | Type the same password in both. |
| "New password must differ from current." | The new password is the same as the old one. | Choose a different new password. |
| "That doesn't look like a valid recovery seed. Check for typos and extra words." | The words aren't a valid seed. | Check each of the 12 words and their order. |
| "This seed does not decrypt this account's files or shared drives. Your existing backup was not changed." (when restoring), or "This seed does not decrypt this account's existing files or shared drives. No unlock password was created." (during setup) | The seed is valid but belongs to another account, or it's the wrong seed. | Find the seed you saved for this account. Nothing was changed. |
| "This access key doesn't match the account you're signed in to." | The key belongs to another account. | Use the access key you sign in with. |
| "We couldn't verify your seed right now. Check your connection and try again." | A network problem stopped the check. This doesn't mean the seed is wrong. | Try again on a steady connection. |
| "You've hit the rate limit for recovery operations. Please wait a few minutes and try again." | Too many setups, changes or restores on this account in a short time. | Wait a few minutes, then try once. |
| **Unlock failed**, with "Session integrity check failed, please contact support." | The sealed copy of your key couldn't be read. | Press **Try again**. If it keeps happening, contact support from **?**, **Support**. |
| **Finish setup on desktop** | Your account has a seed but no file the browser can check it against. | Set the unlock password in the desktop app. Nothing was changed. |

## Where to next

- Your files{/* link-todo: /use/drive/web/files */}: make a drive and upload your first file.
- [Use the Hippius Drive web app](/use/drive/web): sign in and find your way around.
- [Settings and your account](/use/drive/web/settings): your sign-in methods, devices and account.
- [How Drive encryption works](/hcfs/integration-guide): what the password protects, for developers.
