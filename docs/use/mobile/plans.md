---
id: plans
title: Plans and Storage
sidebar_label: Plans and Storage
slug: /use/mobile/plans
description: What your Drive plan gives you, what the mobile app shows about your storage, and how to subscribe to, change or cancel a plan on Storage & Plan at drive.hippius.com.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

Your Drive plan sets how much encrypted storage your account has. One plan covers your whole account, on every device. Files you upload by hand, photos backed up by Camera Uploads, and anything you add from the desktop app or from Hippius Drive on the web all count toward it.

The app talks about storage, not plans, on iPhone and Android alike. It shows how much storage your account has and how much you've used, but no plan name, and it doesn't sell plans: there are no in-app purchases. Your account still has a plan. To subscribe to one, change it or cancel it, use **Storage & Plan** in Hippius Drive on the web, at [drive.hippius.com/billing](https://drive.hippius.com/billing) {/* link-todo: /use/drive/web/storage-and-plan */}. The app picks up the change by itself.

## Before you start {#before-you-start}

<Unordered>
  <li><strong>A web browser</strong>, on your phone or a computer, to open <a href="https://drive.hippius.com/billing">drive.hippius.com/billing</a>.</li>
  <li><strong>The same sign-in as on your phone</strong>: the same Apple, Google or GitHub account, or the same access key. A different one opens a different Hippius account, and the plan would not reach the app.</li>
  <li><strong>A way to pay</strong>: a card, through Stripe, or money already in your account balance.</li>
</Unordered>

## Which plan you start with

That depends on how you sign in:

| How you sign in | What you get |
| --- | --- |
| Apple, Google or GitHub | The **Free** plan: 10 GB of encrypted storage, with no payment details needed. You can upload, back up your photos and share links straight away. |
| Access key (your 12-word recovery seed) | No free storage. Subscribe to a plan on the web before your first upload. |

Screenshots and screen recordings you take on a computer are stored in your Drive too, and count toward the same plan. On the Free plan, recordings stop at 5 minutes, 25 recordings can be kept in total, and captures carry a small "Recorded with Hippius" mark. See [Free and paid plans](/use/captures/plans).

## Plans and prices {#plans-and-prices}

All plans are billed monthly.

| Plan | Storage | Price | Shared drives |
|---|---|---|---|
| **Free** | 10 GB | $0 | No |
| **Starter** | 500 GB | $4 a month | No |
| **Plus** | 2 TB | $7 a month | Up to 3 people in each drive |
| **Max** | 10 TB | $22 a month | Up to 8 people in each drive |
| **Scale** | 25 TB | $50 a month | Up to 20 people in each drive |

People counts don't include you, the drive's owner. Every paid plan adds link rules, Insights, comments and reactions to your share links (see [Sharing Files](/use/mobile/shared-links#link-rules)). Max and Scale can also go past their storage, billed for what you use: $2.20 per TB a month on Max, up to 20 TB by default, and $2.00 per TB a month on Scale, up to 50 TB by default.

:::note For developers
Sizes are binary: 1 GB here is 1 GiB (1,073,741,824 bytes).
:::

## What the app shows {#what-the-app-shows}

### Your storage {#your-storage-in-the-app}

The **Storage** card is on Overview, at the top of Settings, and on your Account screen. It shows:

<Unordered>
  <li>How full your Drive is, as a percentage.</li>
  <li>How much you have used out of your plan's total, for example <strong>38.33MB / 2TB</strong>.</li>
  <li>A bar that turns <strong>amber</strong> when you have used 80% of your storage and <strong>red</strong> at 95%.</li>
</Unordered>

While the numbers load, the card reads **Calculating storage..**. If they can't be read, for example while you are offline, it reads **Usage unavailable** rather than guessing. An account with no storage reads **0 GB left** or **No storage available**, and one past its limit shows how far over it is, for example **2.5GB over limit**.

Tap the card to open the **Storage** screen, which shows what is using your space:

<Unordered>
  <li>A ring chart with how much you have used out of your plan's total.</li>
  <li>How much space goes to <strong>Videos</strong>, <strong>Images</strong>, <strong>Files</strong> and <strong>Others</strong>, as a share and a size. Tap a row to highlight it in the chart.</li>
  <li><strong>Upload sources</strong>: how many of your files were added from the <strong>Desktop</strong> app, the <strong>Web</strong> and <strong>Mobile</strong>. <strong>Other</strong> covers files uploaded before Hippius started tracking where uploads come from.</li>
  <li>A <strong>Notice</strong> once you pass 80% of your storage, and a stronger one at 95% that says exactly how much space is left. It reminds you that items in Trash still use space: <strong>Delete files you no longer need and empty Trash to free up space.</strong></li>
</Unordered>

It is the quickest way to see whether photos or videos are filling your Drive.

<Screenshot src="/img/mobile/plans/storage.png" alt="The Storage screen with a ring chart of space used, the Videos, Images, Others and Files rows, and Upload sources: Desktop, Web, Mobile and Other" dark raw phone />

## Subscribing to a plan {#subscribing-to-a-plan}

You can't subscribe in the app, on iPhone or Android, and the app doesn't point you anywhere to do it. You subscribe on **Storage & Plan** in Hippius Drive on the web, in your phone's browser or on a computer. It is the same account either way.

<Ordered>
  <li>Open <a href="https://drive.hippius.com/billing">drive.hippius.com/billing</a> in a web browser.</li>
  <li>Sign in <strong>the same way you sign in to the app</strong>: the same Apple, Google or GitHub account, or the same access key. If you are asked for your unlock password, enter it.</li>
  <li>On <strong>Storage &amp; Plan</strong>, click <BgStyledText>Choose</BgStyledText> on the plan you want.</li>
  <li>Under <strong>Select payment method</strong>, choose <strong>Card</strong> (you pay on Stripe, and it renews monthly) or <strong>Account Balance</strong> (paid from money you have topped up). If your balance is too low, the button reads <BgStyledText>Add funds</BgStyledText> so you can top up first.</li>
  <li>Click <BgStyledText>Make payment</BgStyledText> and finish paying. The page says <strong>Payment successful</strong> once the plan is active.</li>
  <li>Go back to the Hippius app. It checks your plan again whenever it comes back to the screen, so the <strong>Storage</strong> card updates within a few seconds.</li>
</Ordered>

<Screenshot src="/img/drive-web/storage/storage-and-plan.png" alt="Storage & Plan on drive.hippius.com: a storage card showing 92.8 GB of 500 GB used with an Upgrade button, an Account Balance card with a Top up button, plan cards for Free, Starter (the current plan), Plus, Max and Scale with their prices, storage and a Choose button, and History, Invoices and Billing details tabs below" dark raw />

You're done when the **Storage** card in the app shows your new total. Your files stay where they are, and nothing is uploaded again. The new plan only changes how much you can store.

## Changing or cancelling your plan {#changing-or-cancelling-your-plan}

Both happen on **Storage & Plan** at [drive.hippius.com/billing](https://drive.hippius.com/billing), signed in the same way as on your phone.

<Unordered>
  <li><strong>Moving to a bigger plan.</strong> Click <BgStyledText>Choose</BgStyledText> on the plan you want, check what changes, and click <BgStyledText>Confirm</BgStyledText>. The dialog shows the way you already pay under <strong>Pay with</strong>. On a plan paid by card, if your account balance doesn't cover the change, the button reads <strong>Pay $N by card</strong> instead, with the amount that is missing.</li>
  <li><strong>Moving to a smaller plan.</strong> Click <BgStyledText>Choose</BgStyledText> on it, then <BgStyledText>Switch to</BgStyledText> and the plan's name. The move happens at the end of the period you have paid for, and until then your plan shows <strong>Scheduled</strong>.</li>
  <li><strong>Cancelling.</strong> Open the menu on your current plan and choose <strong>Cancel plan</strong>. The dialog, for example <strong>Cancel Starter?</strong>, shows when the plan ends and what you move to afterwards. Click <BgStyledText>Cancel plan</BgStyledText> to confirm, or <BgStyledText>Keep Starter</BgStyledText> to change nothing. Until the plan ends, <BgStyledText>Resume Starter</BgStyledText> on its card undoes the cancel.</li>
</Unordered>

The app picks up either change the next time you open it.

:::warning What happens when a plan ends
<Unordered>
  <li><strong>Apple, Google and GitHub accounts</strong> go back to the Free plan, with 10 GB. If you store more than that, your Drive moves to the smallest plan that fits, paid from your account balance. If that can't be paid, your Drive becomes read-only and your files are deleted after a grace period, unless you choose a plan or free up space.</li>
  <li><strong>Access key accounts</strong> have no free storage, so they are left with no plan. Files you have already uploaded are permanently deleted after 30 days without a plan. Subscribe again before then to keep them.</li>
</Unordered>
:::

## When your storage is full {#when-your-storage-is-full}

We warn you before you run out. The **Storage** bar turns amber at 80% and red at 95%, and the Storage screen shows how much space is left.

When your Drive is full, new uploads and Camera Uploads stop, and the app shows **Storage Full**. Your files stay available. The app only suggests deleting files, because you can't get more storage in it. To carry on, either:

<Unordered>
  <li><strong>Free up space.</strong> Delete files you no longer need, then empty Trash: items in Trash still use your storage until they are deleted forever. See <a href="/use/mobile/drive#deleting">Move to Trash</a>.</li>
  <li><strong>Get more space.</strong> Subscribe, or move to a bigger plan, on Storage &amp; Plan at drive.hippius.com. See <a href="#subscribing-to-a-plan">Subscribing to a plan</a> or <a href="#changing-or-cancelling-your-plan">Changing or cancelling your plan</a>.</li>
</Unordered>

Then retry anything that failed from **Your Uploads**. See [Following the backup](/use/mobile/camera-uploads#following-the-backup).

## Where to next

<Unordered>
  <li>Storage &amp; Plan on the web {/* link-todo: /use/drive/web/storage-and-plan */}: plans, topping up your account balance, and your payment history.</li>
  <li><a href="/use/mobile/camera-uploads">Camera Uploads</a>: back up your photos automatically.</li>
  <li><a href="/use/mobile/settings">Settings</a>: your account, storage breakdown and preferences.</li>
</Unordered>
