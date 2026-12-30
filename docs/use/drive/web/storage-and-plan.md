---
id: storage-and-plan
title: Storage & Plan
sidebar_label: Storage & Plan
slug: /use/drive/web/storage-and-plan
description: Choose, change or cancel your Hippius Drive plan in the Drive web app (drive.hippius.com), pay by Card or from your Account Balance, top up, turn auto top up on or off, get invoices, and see what happens without a plan or over your storage. Mobile app users subscribe here too.
---

import Screenshot from '@site/src/components/Screenshot';

Choose your plan, pay for it and keep track of your space in one place. In the Hippius Drive web app at drive.hippius.com, open **Storage & Plan** from the sidebar, under **Account**, or from the storage card in the sidebar.

If you use the mobile app, subscribe here with the same sign-in. We don't sell plans inside the mobile app; it picks up your plan once you've paid. The desktop app has its own Storage & Plan page where you can do all of this too (see [Storage & Plan in the desktop app](/use/desktop/billing)). It's the same account and the same plan.

## Before you start {#before-you-start}

- You're signed in at [drive.hippius.com](https://drive.hippius.com).
- If you signed up with Apple, Google or GitHub, we give you the Free plan with 10 GB. An account that signs in with an access key has no free storage and needs a paid plan before its first upload.
- To pay by card, we send you to Stripe, our payment provider, and bring you back here when you're done. To pay from your Account Balance, you need enough balance for the plan (see [Top up your account balance](#top-up)).

<Screenshot src="/img/drive-web/storage/storage-and-plan.png" alt="Storage & Plan on drive.hippius.com: a storage card showing 92.8 GB of 500 GB used with an Upgrade button, an Account Balance card with a Top up button, plan cards for Free, Starter (the current plan), Plus, Max and Scale with their prices, storage and a Choose button, and History, Invoices and Billing details tabs below" dark raw />

## Plans {#plans}

We bill every paid plan monthly. Pick the size that fits your files.

| Plan | Storage | Price | People per shared drive | Extra storage |
|---|---|---|---|---|
| Free | 10 GB | $0 | None | None |
| Starter | 500 GB | $4 a month | None | None |
| Plus | 2 TB | $7 a month | 3 | None |
| Max | 10 TB | $22 a month | 8 | $2.20 per TB a month, up to a cap (20 TB by default) |
| Scale | 25 TB | $50 a month | 20 | $2.00 per TB a month, up to a cap (50 TB by default) |

- Free includes encrypted storage and share links, and 25 screen recordings of up to 5 minutes each, with a small "Recorded with Hippius" mark.
- Every paid plan adds link insights and comments; NDA, email check and watermarks on links; and recordings with no time limit.
- Plus and up let you share drives with other people and set their roles. The people count doesn't include you, the owner. See Shared drives {/* link-todo: /use/drive/web/shared-drives */}.

:::note Sizes
Plan sizes are binary: 1 GB here is 1 GiB (1,073,741,824 bytes), and 1 TB is 1 TiB.
:::

## Choose or change your plan {#subscribe}

1. In **Storage & Plan**, find the plan you want under the plans and press **Choose**. Your plan's card says **Current plan**. Choosing the Free card while you're on a paid plan cancels the paid plan (see [Cancel your plan](#cancel)).
2. For a new plan, choose how to pay under **Select payment method**: **Card** ("Pay on Stripe. Renews monthly.") or **Account Balance**.
3. Press **Make payment**. With **Card**, finish the payment on Stripe.

You're done when you see "Payment successful" and "You're on the \{plan\} plan." Press **Go to my drive** to start uploading.

If your account balance is short, the button reads **Add funds** (it opens Top up) or **Pay $N by card** (it pays the difference by card), so we never charge a balance that doesn't cover the plan.

When you change a plan you already have, you don't choose how to pay again. The dialog shows **Pay with** and how your plan is paid now (your card or **Account Balance**). We always take a change from your Account Balance, even when renewals are on your card: the dialog says "This change is taken from your balance. Renewals stay on your card." If the balance is short, you see "You need $N more on your balance." with **Top up**, or, when you pay by card, **Pay $N by card** pays the difference first.

**Moving to a bigger plan** starts right away. The dialog shows what you pay today, usually the difference for the rest of the period, and when the plan renews.

**Moving to a smaller plan** waits until the end of the period you've paid for. Press **Schedule change**. We charge nothing today, and the plan's card shows "Scheduled". Until then you can press **Keep \{plan\}** to stay where you are. If you store more than the smaller plan holds, we pause uploads until you're under its size. Your files stay in your drive.

## Top up your account balance {#top-up}

Your Account Balance pays for plans, and for Cloud products if you use them. Press **Top up** on the **Account Balance** card, choose a **Method** and an amount, and pay.

| Method | Amount | How it works |
|---|---|---|
| Card | $10 to $10,000 per payment | **One time** or **Monthly**. Press **Pay $N** and finish on Stripe. |
| BTC | $20 to $100,000 per payment | On-chain or Lightning. Lightning arrives in seconds; on-chain after one confirmation, usually 10 to 60 minutes. |
| USDC | $5 to $10,000 | Paid from a wallet in your browser. |
| TAO | From $20 | Under **Pay from**, choose **Wallet extension** to pay from the Talisman or Polkadot.js browser extension, or **Deposit address** to send TAO to an address. |
| hAlpha | From the minimum the dialog shows | Shown only while this method is available. |

You're done when you see "Payment received. Your balance will update in a moment." If you cancel on Stripe you see "Card payment cancelled. Nothing was charged."

<Screenshot src="/img/drive-web/storage/top-up-card.png" alt="The Top up dialog on drive.hippius.com with Card chosen as the method, One time as the frequency and $25 as the amount, Balance after top up $37.48, and Cancel and Pay $25 buttons" dark raw />

## Turn auto top up on or off {#auto-top-up}

Keep your balance topped up: we add a fixed amount by card every month.

- Turn it on: on the **Account Balance** card, turn on the **Auto top up** switch. Choose how much to add every month, press **Turn on**, and add your card on Stripe.
- Change or turn it off: press the switch again. Pick a new amount under **Raise it to** and press **Save**, or press **Manage on Stripe** to change the card or turn it off.

The card shows "Auto top up:" with **Off**, the monthly amount, "Ends \{date\}" when it's set to stop, or **Card failed**. If the last charge failed, press **Update card**.

## Switch how a plan is paid {#switch-payment}

Open the menu on your plan's card and choose **Switch payment**. The dialog is **Pay by card** or **Pay from Account Balance**, depending on how you pay now. Press **Pay by card** (or **Pay from Account Balance**) to confirm, or **Keep Account Balance** (or **Keep card**) to leave it as it is.

We charge nothing when you switch, and you keep your plan the whole time. It renews the new way from its next renewal. Moving to card needs a saved card: if there isn't one, you see "No card is saved for your plan yet. Add one at Stripe, then switch again." with **Add card**.

## Cancel your plan {#cancel}

1. Open the menu on your plan's card and choose **Cancel plan**.
2. "Cancel \{plan\}?" shows when the plan ends and what you're on after that. Read what happens to your files there, then press **Cancel plan**. Press **Keep \{plan\}** to change your mind.

You keep your plan until the end of the period you've paid for. Until then the plan's card offers **Resume \{plan\}**, and resuming changes nothing.

After it ends:

- If you signed in with Apple, Google or GitHub, you move to Free (10 GB). From the day the plan ends, we pause uploads until you're under 10 GB. If you stay over, we move your Drive to the smallest plan that fits, paid from your Account Balance. If that can't be paid, your Drive becomes read-only, and we delete your files after a grace period unless you choose a plan or free up space.
- If your account signs in with an access key, it has no free storage. We delete its files 30 days after the plan ends unless you subscribe again.

## What happens without a plan or over your storage {#without-a-plan}

If your plan lapses or your files outgrow it, the files page and Storage & Plan tell you. Find the message below.

| What you see | What it means | What to do |
|---|---|---|
| "You don't have a subscription plan" with "Files you have already uploaded are permanently deleted after 30 days without a plan, and nothing new can be uploaded until you subscribe." | Your account has no storage. | Choose a plan before the 30 days are up. |
| "You need a plan to store files" | An access-key account has no free storage. | Choose a plan, then upload. |
| "You're over the 10 GB free tier" | You store more than the Free plan holds. On the date shown, your Drive moves to the smallest plan that fits, paid from your Account Balance. | Press **Choose a plan yourself**, **Add credits** (it opens Top up) so the move can be paid, or **Free up space** to get back under 10 GB. |
| "Your Drive is read-only" | The automatic move couldn't be paid. Your files will be deleted on the date shown unless you act. | Press **Buy \{plan\}** or **See plans**, press **Add credits** to top up, or bring your Drive under 10 GB. |
| "Your Drive is suspended" with "This wallet-only account has no Drive plan, so its Drive is suspended. Its files will be deleted on \{date\} ..." | An account that signs in with an access key has no plan any more. | Before that date, press one of the buttons the banner lists: **Buy a Drive plan**, **Add credits**, or **Link an email or a social login** (it can read **Ask support to link an email or a social login**). |
| "Your Drive files are being deleted" | That account had no plan past the date, and deleting its files has started. | Files already deleted can't come back. To store files again, choose a plan. |
| "You're over your free storage" or "You're over your plan's storage" with "Uploads are paused, your files stay available." | You store more than your plan holds. | Upgrade, or free up space. |
| "You're out of storage" | An upload didn't fit in your plan. | Press **View plans**, or free up space. |
| "This drive's owner is out of storage. Ask them to free up space or move to a larger plan." | You're uploading to someone else's shared drive and their plan is full. | Ask the owner. |
| "Account Balance too low for your renewal" | Your plan renews from your balance and it won't cover it. | Press **Top up $N**, or **Turn on auto top-up**. |
| "Your \{plan\} renewal failed" | The card or balance didn't cover the renewal. | Press **Update card** or **Top up**. |
| "No card for your next renewal" | Your plan renews by card and no card is saved. | Press **Update card** and add a card on Stripe before the renewal date. |
| "You've used 80% of your storage cap" | On Max or Scale, you're close to your [storage cap](#storage-cap). | Raise the cap, or free up space. |
| "Uploads are paused" with "Your Drive has reached its storage cap." | On Max or Scale, you reached your [storage cap](#storage-cap). | Raise the cap, upgrade, or free up space. |

Items in Trash still use storage until they're deleted forever. Delete files you no longer need and empty Trash {/* link-todo: /use/drive/web/trash */} to free up space.

## Set a storage cap on Max and Scale {#storage-cap}

On Max and Scale, you can keep storing past your plan. We bill the extra by the hour as you use it, up to a cap you set. Under **Storage cap**, type a new cap and press **Save cap**. It must be at least your plan's included storage. At the cap, new uploads pause and your files stay readable.

## Payments, invoices and billing details {#invoices}

We keep your records in three tabs under the plans:

- **History**: every top up and plan payment, and how your plan is paid.
- **Invoices**: an invoice for every payment, which we also email to you. Download any one as a PDF.
- **Billing details**: your **Payment method** and **Billing information**. Press **Edit** to add a company name, address, tax ID or billing email. They appear on invoices issued after you save; issued invoices never change.

To replace your card, press **Replace card** under **Payment method**. Stripe stores your card, not us, so you remove a card on Stripe's page too.

## Where to next {#where-to-next}

- [Limits and errors](/use/drive/web/limits): every limit in the web app, with its message.
- [Storage & Plan in the desktop app](/use/desktop/billing).
- [Plans in the mobile app](/use/mobile/plans).
