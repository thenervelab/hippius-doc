---
id: account
title: Your account and password
sidebar_label: Your account and password
slug: /use/browser-extension/account
description: Why the Hippius extension needs an account, the difference between signing in and your unlock password, why you connect again after restarting your browser, what happens to captures taken while you're not connected, how to switch accounts and how to disconnect.
---

import Ordered from '@site/src/components/Ordered';
import BgStyledText from '@site/src/components/BgStyledText';

We keep your captures private by giving you the keys, not us. That's why there's an account, a password and a connection step. Once you know what each one does, the prompts make sense, and you'll know what to expect after a browser restart.

## Why you need a Hippius account {#why-you-need-a-hippius-account}

Every screenshot and recording is saved to your own Hippius Drive, in your Captures drive, and its share link is made from there. The extension uploads only to the account you connect, never to a server of its own.

That's what lets your captures outlive the extension. Remove it, switch computers or change browsers, and your captures are still in your Drive, where you can open them at drive.hippius.com or in the Hippius apps. It's also what keeps them private: they're encrypted with your account's keys, and those keys are locked with a password only you know.

## Signing in and your unlock password {#signing-in-and-your-unlock-password}

You'll meet two things that both feel like a password, and they do different jobs.

Your **sign-in** is Apple, Google or GitHub (or a 12-word access key). It proves to Hippius who you are.

Your **unlock password** is one you create in Hippius. It opens the keys that encrypt your files, and it never leaves your browser tab. Because we never see it, we can't reset it. If you forget it, the 12 words you saved when you set it, your **recovery seed**, get you back in. If you sign in with an access key, your access key does that job.

It's the same unlock password the Hippius desktop and mobile apps ask for. A brand-new account doesn't have one yet; the connect page offers to set it ([Set your unlock password](/use/browser-extension/get-started#set-your-unlock-password)).

## Why Hippius Drive asks for your password {#why-the-console-asks-for-your-password}

To hand the extension the key to your Captures drive, Hippius Drive first has to open your keys, and they're locked with your unlock password. So when you press **Connect** in a tab that's locked, the **Unlock Drive** dialog asks for it: "Enter your unlock password to connect the Hippius extension to your account." The password stays in that tab. The extension never sees it.

If you've already unlocked Hippius Drive in this tab, it doesn't ask again. If you've forgotten the password, click <BgStyledText>Forgot your password?</BgStyledText> in the dialog and use your recovery seed or access key. If you forget it{/* link-todo: /use/drive/web/unlock-password#forgot */} in the Hippius Drive guide walks you through it.

## Staying connected {#staying-connected}

We keep the connection only while your browser is open, and never save it to your computer's disk. That's on purpose: nothing that can save to your account is left behind. The connection ends when:

- you close your browser,
- you disconnect in the extension ([Disconnect](#disconnect)), or
- the Hippius Drive sign-in you connected with runs out, 30 days after you signed in.

Signing out of drive.hippius.com doesn't disconnect the extension.

After a restart, the popup greets you with **Connect your Hippius account** again, just as it did the first time. Click <BgStyledText>Connect account</BgStyledText>, and on the page that opens press <BgStyledText>Connect</BgStyledText>. Hippius Drive may ask for your unlock password again, because a new tab doesn't remember it.

If the sign-in runs out while the browser is still open, the popup says **Your session ended** and offers to connect again. Connecting again works the same way.

## Captures you take while you're not connected {#captures-you-take-while-youre-not-connected}

You can capture before you've connected, or after a restart before you connect again. <BgStyledText>Capture without saving</BgStyledText> in the popup gives you Record and Screenshot, and the keyboard shortcuts work too.

There's no key to encrypt those captures with yet, so they wait on your computer unencrypted. The popup and the capture card both tell you so. As soon as you connect, we encrypt them on your computer and save them to your Drive like any other capture, without a click on each one. If something on your screen is sensitive, connect before you capture it.

Captures that were already encrypted before the connection ended, for example one that couldn't upload because you were offline, stay encrypted. They wait for the account that took them, and save once that account is connected again. They never end up in someone else's Drive.

## Switching to another account {#switching-to-another-account}

The extension never switches accounts on its own. To use a different Hippius account:

<Ordered>
  <li>Disconnect the current one ([Disconnect](#disconnect)). When your session has ended, <BgStyledText>Use a different account</BgStyledText> in the popup does the same.</li>
  <li>At drive.hippius.com, sign out and sign in with the other account.</li>
  <li>Click <BgStyledText>Connect account</BgStyledText> in the popup and press <BgStyledText>Connect</BgStyledText> on the page that opens.</li>
</Ordered>

If you skip step 1, the connect page says "The extension is connected to a different Hippius account." and nothing changes.

## Disconnect {#disconnect}

Disconnecting makes the extension forget your account in this browser. Use it on a shared computer, or before you connect another account.

<Ordered>
  <li>Click the Hippius button. At the bottom of the popup, next to your account, click the <strong>Disconnect</strong> button (the arrow leaving a door). In Settings (the gear at the top), the <strong>Account</strong> section has the same <BgStyledText>Disconnect</BgStyledText> button.</li>
  <li>The button changes to <BgStyledText>Disconnect?</BgStyledText>. Click it within a few seconds to confirm.</li>
</Ordered>

You're done when the popup shows **Connect your Hippius account**.

What stays: every capture already saved to your Drive, and its links. A capture that was still being saved stops and waits in this browser; its card asks you to connect again to finish. Your extension settings stay in this browser too.

## Where to next

Your account is set. [Take a screenshot](/use/browser-extension/screenshots) or [Record your screen](/use/browser-extension/recording) to put it to work, or read [Privacy and permissions](/use/browser-extension/privacy) for exactly what the extension receives when you connect.
