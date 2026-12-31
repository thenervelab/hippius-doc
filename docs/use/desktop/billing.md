---
id: billing
title: Storage & Plan
sidebar_label: Storage & Plan
slug: /use/desktop/billing
description: Choose, change or cancel your Drive plan in the Hippius Drive desktop app, top up your account balance, set up auto top up, download invoices, and learn what happens without a plan.
---

import Screenshot from '@site/src/components/Screenshot';

**Storage & Plan** is where you choose how much Drive storage you have and how you pay for it. You can pick a plan, top up your account balance, turn on auto top up, cancel, and download your invoices without leaving the desktop app.

Open it with **Storage & Plan** in the sidebar, under **ACCOUNT**. Two other places show your plan and take you to the same page:

- The plan name in the top bar, which reads "No plan" when you have none (shown in capitals, "NO PLAN"). When you need more space, an **Upgrade** button appears beside it. When your account balance won't cover the next renewal, a **Top up** button appears instead.
- The storage card at the bottom of the sidebar, with **Upgrade plan**, **Top up** or **Manage plan**. If it says "Couldn't load storage", the app couldn't reach us. Check your connection and try again.

<Screenshot src="/img/desktop/billing-settings.png" alt="The Storage & Plan page in the desktop app: a storage card showing 212 GB of 2 TB used with an Upgrade button, an Account Balance card with $12.48 and a Top up button, and plan cards for Free, Starter, Plus (marked Current plan), Max and Scale, each with its price, storage and a Choose button" dark raw />

Your plan gives you storage. Your account balance is money you can pay with. A top up adds money, not space, so to get more space, choose a bigger plan.

## Before you start {#before-you-start}

- You're signed in to the desktop app. If you haven't installed it yet, see [Install Hippius Drive on your computer](/use/desktop/getting-started).
- If you signed in with Apple, Google or GitHub, you start on the **Free** plan with 10 GB.
- If you signed in with an access key, your account has no free storage. You need a paid plan before your first upload, and the Free plan is not shown to you.
- Paying by card opens Stripe Checkout in your web browser. To pay from your account balance, it needs enough money on it first (see [Top up your account balance](#top-up)).

## Plans {#plans}

The app loads our plans each time you open the page, so you always see the current ones. Today they are:

| Plan | Storage | Price | Shared drives | What it adds |
| --- | --- | --- | --- | --- |
| **Free** | 10 GB | $0 | No | Encrypted storage and share links. 25 screen recordings, up to 5 minutes each. Apple, Google and GitHub sign-ins only. |
| **Starter** | 500 GB | $4 a month | No | Link insights and comments; NDA, email check and watermarks on links; recordings with no time limit. |
| **Plus** | 2 TB | $7 a month | Up to 3 people per drive | Invite people and set roles. |
| **Max** | 10 TB | $22 a month | Up to 8 people per drive | Extra storage billed as you use it: $2.20 per TB each month, up to 20 TB by default. |
| **Scale** | 25 TB | $50 a month | Up to 20 people per drive | Extra storage billed as you use it: $2.00 per TB each month, up to 50 TB by default. |

Each paid plan includes everything in the plan before it. The people count for a shared drive does not include you, the owner. See [Shared drives](/use/desktop/shared-drives) and [Free and paid plans for captures](/use/captures/plans).

The desktop app bills monthly. One Drive plan covers your whole account, so files you upload from the desktop app, the mobile app and Hippius Drive on the web (drive.hippius.com) all count toward the same storage.

:::note Sizes
Sizes are binary: 1 GB here is 1 GiB (1,073,741,824 bytes), and 1 TB is 1 TiB.
:::

Each plan card has one button:

- **Choose** on a plan you can move to.
- **Current plan** on the plan you're on.
- **Resume &lt;plan&gt;** on a plan you cancelled that has not ended yet.
- **Scheduled** on a plan you're moving down to at the end of your paid period.

The card of the paid plan you're on also has a menu (the ⋮ button beside its name) with **Switch payment**, **Update card** (for plans paid by card) and **Cancel plan**.

## Subscribe or change your plan {#subscribe}

1. On **Storage & Plan**, find the plan you want and press **Choose**.
2. If you don't have a paid plan yet, choose how to pay under **Pay with**:
   - **Card**: the dialog says "Checkout opens in your browser. Your card is kept for renewals." Stripe keeps your card and charges it at each renewal.
   - **Account Balance**: we take the payment from your account balance, now and at each renewal. If your balance is too low, the dialog says "Not enough in your account balance for this plan. Top up, or pay by card." and offers **Top up**, which opens the top up on drive.hippius.com in your browser. To top up by card inside the app, close the dialog and use **Top up** on the **Account Balance** card.
3. Press **Pay** (new plan) or **Confirm** (moving up or down from a paid plan).

<Screenshot src="/img/desktop/billing-subscribe.png" alt="The dialog for subscribing to Starter Plan at $4 a month, with two Pay with choices, Card and Account Balance ($12.48 available), a note that checkout opens in your browser, and Cancel and Pay buttons" dark raw />

What happens next:

- **Card**: the app shows "Finish your payment in the browser". Finish paying on Stripe. You can close the dialog: your plan shows up in the app once Stripe confirms the payment.
- **Account Balance**: the app shows "Processing your plan" while we set it up. This usually takes a few seconds. If it takes longer than a minute, a dialog titled "Something went wrong" says "Still confirming. Check again in a minute." Your payment is not lost, and **Try again** only checks again, it doesn't pay a second time. Press **Try again** in a minute, or **Back** to close the dialog.

You're done when the app says "You're subscribed to" with your plan name, and **Current plan** shows on that plan's card. The dialog lists the plan's storage, such as "2 TB of encrypted storage", and "Synced across your devices". Press **Continue** to go back to the page.

<Screenshot src="/img/desktop/billing-subscribed.png" alt="The confirmation that says You're subscribed to Starter Plan, with a Continue button" dark raw />

A move to a bigger plan starts as soon as it's paid. A move to a smaller plan waits for the end of your paid period. The app says "Your plan changes to &lt;plan&gt; on &lt;date&gt;", and the smaller plan's card shows **Scheduled** until then. To stay on your current plan, press **Choose** on it again. We can't move you down while you store more than the smaller plan holds, so delete files and empty Trash first.

## Top up your account balance {#top-up}

The **Account Balance** card shows how much money is on your account, cut down to the cent and never rounded up: $9.999 shows as $9.99. When your plan renews from it, the card says how long the money lasts, for example "Covers about 6 months of Starter." A top up adds money to your balance. It doesn't change your plan.

1. On the **Account Balance** card, press **Top up**.
2. Under **Method**, choose **Card**, **BTC**, **USDC**, **TAO** or **hAlpha**.
3. For **Card**, choose **One time** under **Frequency**, then an amount ($10, $25, $50, $100, or **Custom**; $25 is chosen to start). A card payment can be from $10 to $10,000. Press **Pay**, which shows the amount, for example **Pay $25.00**.
4. Finish the payment on Stripe in your browser.

For **BTC**, **USDC**, **TAO** and **hAlpha**, your wallet connects in a browser, so the dialog offers **Continue in browser**. It opens Storage & Plan on drive.hippius.com with the top up ready. Sign in there with the same account and finish the payment.

You're done when the new amount shows on the **Account Balance** card. The app reads your balance again each time you come back to its window.

<Screenshot src="/img/desktop/billing/top-up.png" alt="The Top up dialog with Card chosen as the method, One time as the frequency and $25 as the amount, a Balance after line of $37.48, and a Pay $25.00 button" dark raw />

| What you see | What it means | What to do |
| --- | --- | --- |
| "Paying by card starts at $10." | The amount is below the card minimum. | Enter $10 or more. |
| "The most you can add in one payment is $10,000." | The amount is above the card maximum. | Enter a smaller amount, or pay in more than one go. |
| "Could not open Stripe for the payment. Try again." | The app couldn't start the Stripe payment. | Check your connection and press **Pay** again. |
| "Balance unavailable" | The app couldn't read your balance. | Check your connection, then open the page again. |

## Turn auto top up on or off {#auto-top-up}

Auto top up charges your card the same amount every month and adds it to your account balance. Turn it on when your plan renews from your balance and you don't want the balance to run out.

To turn it on:

1. On the **Account Balance** card, turn on the **Auto top up** switch. (You can also choose **Card**, then **Monthly**, in the **Top up** dialog.)
2. Choose an amount under "Add this much every month".
3. Press **Turn on**. Stripe opens in your browser, where you add the card.

You're done when the card reads "Auto top up: On, $N a month".

To raise the amount, open the **Auto top up** dialog again, choose a new amount under "Raise it to", and press **Save**. The dialog only offers higher amounts; to lower the amount, press **Manage on Stripe** and change it there.

To change the card or turn auto top up off, open the **Auto top up** dialog and press **Manage on Stripe**. You do both on Stripe's billing page in your browser. After you turn it off, the card reads "Ends &lt;date&gt;" until the last paid month is over, then "Off".

If a monthly charge fails, the card reads "Card failed" with **Update card**. Press it and fix the card on Stripe.

## Switch between Card and Account Balance {#switch-payment}

To change how you pay for your plan, you cancel the current way of paying, then subscribe again the other way. The app takes you through both steps.

1. Open the menu (⋮) on your current plan's card and choose **Switch payment**.
2. Read the dialog. It shows how you pay now, your account balance, and when your plan ends if you cancel. Press **Cancel card subscription (Stripe)** or **Cancel Account Balance subscription** to do step 1. Press **Keep card** or **Keep Account Balance** to back out.
3. When your plan ends, a banner on Storage & Plan, "Step 2 of 2", offers **Subscribe with Card** or **Subscribe with Account Balance**. If your plan ends straight away, the banner appears right after step 1. Until then, the button reads "Available" with the date.

If you're switching to Account Balance, top up first so your balance covers the plan. The dialog tells you how much you're short. Until your plan ends, you can undo step 1 with **Undo, keep paying by card** (or **Undo, keep paying from balance**) on the banner, or **Resume &lt;plan&gt;** on the plan card.

You're done when the banner says "You now pay by card" or "You now pay from Account Balance".

## Cancel your plan {#cancel}

1. Open the menu (⋮) on your current plan's card and choose **Cancel plan**.
2. Read the dialog "Cancel &lt;plan&gt;?". It says when the plan ends and what you're on afterwards.
3. Press **Cancel plan** to go ahead, or **Keep &lt;plan&gt;** to back out. When the plan is cancelled, the app says "Subscription cancelled." (with "You are back on the Free plan." if your account has the Free plan).

<Screenshot src="/img/desktop/billing-cancel.png" alt="The Cancel Plus dialog: it shows the date the plan ends and the Free plan you move to, warns what happens if you store more than Free holds, and has Keep Plus and Cancel plan buttons" dark raw />

Depending on how you pay, the plan either stays active until the end of the period you paid for ("&lt;plan&gt; stays active until &lt;date&gt; and is not renewed.") or ends as soon as you confirm. The dialog tells you which. While a cancelled plan is still active, press **Resume &lt;plan&gt;** on its card to keep it. Nothing else changes.

What happens after the plan ends:

- **Apple, Google or GitHub accounts** go back to the Free plan with 10 GB. If you store more than 10 GB, uploads pause until you're under it. If you stay over 10 GB, we move your Drive to the smallest plan that fits and take the payment from your account balance. If your balance can't pay for it, your Drive becomes read-only and we delete your files after a grace period, unless you choose a plan or free up space.
- **Access key accounts** have no free storage, so they're left with no plan. We delete the files 30 days after the plan ends unless you subscribe again.
- **Shared drives you own** keep everyone in them, but you can't invite anyone new.

Your account balance stays on your account either way, and you can subscribe again at any time.

## What happens without a plan or over your storage {#without-a-plan}

Without a plan, files you have already uploaded are permanently deleted after 30 days, and you can't upload anything new until you subscribe.

If you're over your storage, uploads pause and your files stay available. Free up space or choose a bigger plan. Items in Trash still use storage until they're deleted forever, so [empty Trash](/use/desktop/trash#empty-trash) when you free up space.

The app tells you in a banner on Overview and My Drive, and in a dialog when an upload, a sync or a drop is refused:

| What you see | What it means | What to do |
| --- | --- | --- |
| "You don't have a subscription plan" | Your account has no storage. Files already uploaded are permanently deleted after 30 days without a plan. | Press **Subscribe** or **See storage plans**, then choose a plan. |
| "You're over your free storage" | You store more than the Free plan's 10 GB. Uploads are paused; your files stay available. | Press **Upgrade** and choose a plan, or delete files and empty Trash. |
| "You're over your plan's storage" | You store more than your plan holds. Uploads are paused; your files stay available. | Press **Upgrade** and choose a bigger plan, or delete files and empty Trash. |
| "Not enough storage" | An upload was refused for lack of space. | Press **Upgrade** (or **Subscribe**), or **Not now** to close it and free up space. |
| "Storage full. Upgrade or subscribe to sync a folder." | A folder can't be added for sync because your storage is full. | Choose a bigger plan or free up space, then add the folder again. |
| "Setting up your Drive plan" | Your payment went through and the plan is being set up. This usually takes two to three minutes. | Wait. Nothing else is needed. |
| "Your Drive plan could not be renewed" | The last payment did not go through. | Press **Fix payment** to open Storage & Plan. Top up your account balance, or, if you pay by card, choose **Update card** in your plan's menu. |
| "Account balance too low" | Files are waiting to upload, and your account balance doesn't cover them. The banner says how many files, what they need and what you have. | Press **Top up**. It opens **Storage & Plan**, where you top up on the **Account Balance** card. |
| "Your Drive plan has been cancelled" | Your plan ended. Apple, Google and GitHub accounts are back on Free. An account that signs in with an access key has no storage, and its files are deleted 30 days after the plan ends. | Press **See storage plans** and choose a plan. |
| "Couldn't load the plans right now." or "Couldn't load your plan right now." | The app couldn't reach us. | Press **Try again**. |
| A plan button is greyed out with "Managed in your Stripe billing portal" (or Hippius Console, the App Store, Google Play or another store) | Your plan was bought somewhere else, so the desktop app can't change it. | Change or cancel the plan where you bought it. The app picks up the change. |
| A plan button is greyed out with "A plan payment is still being charged" | A payment for your plan is still going through. | Wait a few minutes and open the page again. |

<Screenshot src="/img/desktop/billing-no-plan-banner.png" alt="The Overview page of an account with no plan: a red banner says You don't have a subscription plan, that files are deleted after 30 days without a plan and nothing new can be uploaded, with a See storage plans button" dark raw />

## Payments, invoices and billing details {#invoices}

Under your plans, the **Payments** card has three tabs:

- **History**: your plan charges, renewals and plan changes, with the plan, amount, how it was paid, status and date.
- **Invoices**: an invoice for every payment. We also email each invoice to you. Press the download button on a row to save the invoice as a PDF.
- **Billing details**: what your invoices carry. Press **Edit** to add a company name, address, tax ID or VAT number, and a billing email, then **Save**. Invoices from then on carry them. If you pay by card, **Payment method** shows the card with **Replace card**, which opens Stripe's billing page. Stripe keeps your card details, not us.

## Change your plan somewhere else {#other-apps}

Your plan belongs to your account, not to the desktop app. You can also choose, change or cancel it on Storage & Plan in Hippius Drive on the web, [drive.hippius.com/billing](https://drive.hippius.com/billing), signed in with the same account. The mobile app shows your plan but does not sell plans.

We bill Cloud products such as virtual machines and Object Storage in the console. See [Console Billing](/use/console/billing).

## Where to next {#where-to-next}

- [My Drive](/use/desktop/drive): upload and sync files once you have a plan.
- [Shared drives](/use/desktop/shared-drives): share a drive with people on Plus, Max or Scale.
- [Shared links](/use/desktop/shared-links): share files with a link.
- [Settings](/use/desktop/settings): the rest of the app's settings.
