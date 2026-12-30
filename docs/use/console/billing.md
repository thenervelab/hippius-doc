---
id: billing
title: Plans & Billing
sidebar_label: Plans & Billing
slug: /use/console/billing
description: How paying for Hippius works. Add money to your balance by card, Bitcoin, USDC, TAO, Hippius tokens (hAlpha) or gamma, choose a plan for Drive, Object Storage and Hub, and keep track of what you are charged.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## How paying for Hippius works

One account and one dollar balance pay for every product on Hippius — whether you pay from a wallet (`x402` USDC on Base, Bittensor SN75 gamma, TAO, hAlpha, or Bitcoin) or by card.

There are three ways usage is covered:

<Unordered>
  <li><strong>Monthly Free Starter Allowance:</strong> your first <strong>$1</strong> on any rail unlocks monthly free allowances across Object Storage (10 GiB private), Hub (10 GiB private + 100 GiB public after exposure gate), Confidential Sandboxes (10 h/month <code>nano</code>), Authoritative DNS (3 zones), and Global CDN (1 custom domain + 50 GB/month Europe egress). Signing in with Google, GitHub, or Apple at $0 includes 10 GiB Drive, 2 GiB private S3, 10 GiB private Hub, and 3 DNS zones right away.</li>
  <li><strong>Hippius Pro ($10 / month all-inclusive) or per-product plans:</strong> bundle 100 GiB S3, 100 GiB Drive, Hub Builder, 1 DNS Pro zone, 50 GB/mo EU CDN, and a $5/mo compute &amp; sandboxes envelope for $10/month, or pick dedicated multi-terabyte plans on Drive, Object Storage, or Hub.</li>
  <li><strong>Pay-as-you-go balance:</strong> usage past your free allowance or plan draws from your dollar balance by the hour (Object Storage at $6/TiB-mo, CDN, DNS Pro, and <a href="/use/compute/billing">Confidential Compute</a>).</li>
</Unordered>

You'll find all of this under <BgStyledIconWithText text="Plans & Billing" icon="Billing" /> in the sidebar, at `console.hippius.com/dashboard/billing` (or from the terminal with `hippius billing`).

<Screenshot src="/img/console/billing/overview.png" alt="The Plans and Billing page with the balance, the billing account, Top up and auto-reload" dark raw />

From top to bottom, the page has:

<Unordered>
  <li><strong>My balance</strong>: what you have now, and how it changed over time. <BgStyledText>Compute usage</BgStyledText> opens the hourly costs of your VMs, databases and other compute.</li>
  <li><strong>Billing account</strong>: which balance you're looking at. Yours is called <strong>Main</strong>. Click it to switch, or to make another one. See <a href="/use/console/projects">Projects and billing accounts</a>.</li>
  <li><BgStyledText>+ Top up</BgStyledText> and <strong>Auto-reload</strong>.</li>
  <li><strong>You are on …</strong>: your allowance, with <a href="#starter-and-pro">Starter and Hippius Pro</a>.</li>
  <li><strong>Need more of one product?</strong>: a card each for Drive, Object Storage, Hub and Confidential Compute, with its <a href="#choose-a-plan">own plans</a>.</li>
  <li><strong>History</strong>, <strong>Invoices</strong> and <strong>Costs</strong>: <a href="#keep-track-of-what-you-pay">what you've paid</a>.</li>
</Unordered>

## Turn on Starter or Hippius Pro {#starter-and-pro}

Under **You are on**, the page says what you have now and offers the next step. The table [below](#free-starter-allowance) lists exactly what each one includes.

<Screenshot src="/img/console/billing/your-plan.png" alt="An account on Free, with the Starter and Hippius Pro cards" dark raw />

**Starter** costs one payment a year: **$1** in crypto, or **$5** by card. The money isn't a fee. It stays on your balance and pays for what you use beyond the allowance.

<Ordered>
  <li>Click <BgStyledText>Turn on Starter for $1</BgStyledText>. The Top up dialog opens on USDC with $1 filled in; the other ways to pay are one tab away. To use a card, click <BgStyledText>Pay $5 by card instead</BgStyledText>.</li>
  <li>Pay. The page then says <strong>You are on Starter</strong>, and it stays on as long as you pay at least $1 once a year or keep $1 on your balance.</li>
</Ordered>

**Hippius Pro** is **$10** for 30 days. Click <BgStyledText>Pay $10 from balance for 30 days</BgStyledText> or <BgStyledText>Pay $10 by card for 30 days</BgStyledText>. It doesn't renew by itself: the card shows **Current period ends** with the date, and you buy the next 30 days from then. <BgStyledText>Mark as cancelled</BgStyledText> records that you're not continuing. You keep Pro until that date, and nothing more is charged.

If something stops you:

| What you see | What it means | What to do |
| --- | --- | --- |
| `active_account_required` (`403`) | This account has no allowance yet, usually because it signs in with a wallet and hasn't paid. | Pay $1 on any rail. |
| `public_exposure_locked` (`403`) | Public buckets, public Hub storage and custom CDN domains aren't open yet. | See the public exposure gate [below](#free-starter-allowance). |
| **This account is paid, but the card or wallet used already gives the Starter allowance to another account** | One card or wallet gives one allowance. | Pay from a different card or wallet, or use pay as you go. |
| **Only the account owner or a billing admin can …** | You're in an account [shared with you](/use/console/team). | Ask the owner. |

## Free Starter Allowance, Welcome Match & Hippius Pro {#free-starter-allowance}

| Account state | Object Storage (S3) | Hub (models & images) | Confidential Sandboxes | Authoritative DNS | Global CDN | Drive |
|---|---|---|---|---|---|---|
| **After `$1` on any rail** *(real payment `>= $1` in last 365d or real balance `>= $1`; 1 allowance per payer)* | **10 GiB** private *(public once exposure gate passes; then $6/TiB-mo)* | **10 GiB** private + **100 GiB** public *(public once exposure gate passes)* | **10 h / month** `nano` *(1 vCPU / 2 GiB / 4 GiB; then $0.020/hr per sec)* | **3 zones** *(50 zones at `>= $5` settled)* | **1 custom domain + 50 GB/mo Europe egress** *(then $0.010/GB FR)* | 10 GiB if OAuth, else paid plan |
| **OAuth sign-in at `$0`** *(Google, GitHub, Apple)* | **2 GiB** private | **10 GiB** private (`0` public) | — | **3 zones** | — | **10 GiB** |
| **Wallet or hotkey at `$0`** | `0` until first `$1` (`403 active_account_required`) | `0` until `$1` | `0` until `$1` | `0` until `$1` | `0` until `$1` | — |
| **Hippius Pro (`$10 / month` all-inclusive)** | **100 GiB** | **Builder** (75 GiB private / 200 GiB public) | **$5 / month compute & sandboxes envelope** | **1 DNS Pro zone** (+ free zones) | **1 custom domain + 50 GB/mo Europe egress** | **100 GiB** |

- **One allowance per payer:** the monthly Free Starter Allowance and welcome match are keyed to your funding source (card fingerprint, sending wallet `from` address for USDC / TAO / hAlpha, or Bittensor hotkey for gamma). A second account funded from the same payer receives paid service without a second free allowance. Check your live allowance status anytime on Plans & Billing, with `hippius billing free-tier`, or via `GET /api/billing/free-tier/`.
- **`$5 -> $10` 30-day welcome match (every rail):** on your first real deposit of **`$5` or more on any rail** (USDC, gamma, TAO, hAlpha, card, or Bitcoin), Hippius adds an extra **`$5` promotional match** (`$10` total spendable for 30 days, once per account and per payer). Promotional match credits are spent after real credits and clawed back if the underlying payment is disputed.
- **Public exposure gate (`public_exposure_locked`):** public S3 buckets, public Hub repositories (`100 GiB`), and custom CDN domains unlock once your account reaches **`$5` in total real payments** OR **any real payment once your account is at least `7 days` old** (the account's age, not the payment's).
- **Hippius Pro (`$10 / month` all-inclusive):** paid for 30 days at a time, from your balance or by card, and it does not renew by itself: Billing shows **Current period ends** with the date, and you buy the next 30 days from then. Subscribe on Billing, with `hippius billing pro subscribe --yes`, or via `POST /api/billing/pro/` to get `100 GiB` S3, `100 GiB` Drive, Hub **Builder** (`75/200 GiB`), `1` **DNS Pro** zone, `50 GB/mo` Europe CDN + custom domain, and a **`$5 / month` compute & Confidential Sandboxes usage envelope** in one subscription.
- **Lapse policy:** if your 365-day qualifying payment window expires with less than `$1` in real balance (or a `$0` OAuth account is idle for 12 months): on **Day 0** we send a notice and allowance data turns read-only (downloads still work); on **Day 30** we send a second notice; and on **Day 60** data above your then-current allowance is deleted. Paying `$1` at any point restores full access immediately.

## Add money to your balance {#top-up}

You can top up with USDC on Base (`$1` min), gamma from Bittensor subnet 75 (`$1` min), TAO (`$1` min from wallet), Hippius tokens hAlpha (the dialog shows the minimum), by card (`$5` min), or with Bitcoin (`$20` min). Whichever you pick, the money lands in the same dollar balance, and your first `$5+` deposit on any rail earns the **`$5 -> $10` 30-day welcome match**.

### By card {#by-card}

Open Plans & Billing and click <BgStyledText>+ Top up</BgStyledText>. On the **Card** tab, enter an amount from **$5 to $10,000** and click <BgStyledText>Pay with card</BgStyledText>. Payment goes through Stripe, so we never see your card details. If you close the Stripe page without paying, nothing is charged.

<Screenshot src="/img/console/billing/card.png" alt="The Top up dialog on the Card tab" dark raw />

To add money automatically, use [auto-reload](#auto-reload).

### Auto-reload {#auto-reload}

Auto-reload keeps your balance from running out. We check it every few minutes. When it falls below the amount you set, we charge your saved card and fill it back up. For example, **when my balance drops below $10, add $40** brings you back to $50: with $8.40 left, we charge $41.60. The money shows up a few minutes later. Every reload gets an invoice and an email.

To set it up, open Plans & Billing and click <BgStyledText>Set up</BgStyledText> in the **Auto-reload** card:

<Ordered>
  <li>Under <strong>When</strong>, fill in <strong>When my balance drops below</strong> (at least $1) and the amount to <strong>add</strong> (at least $5). Together they can be at most $10,000.</li>
  <li>Under <strong>Card</strong>, click <BgStyledText>Add card</BgStyledText>, or <BgStyledText>Change</BgStyledText> if one is saved. This is the same card your plans paid by card are charged to, so a card you change here is used for those too.</li>
  <li>If you like, set a <strong>Monthly limit</strong>: the most auto-reload may charge in a calendar month (UTC). Once it is reached, auto-reload pauses until the 1st of the next month and we email you.</li>
  <li>Click <BgStyledText>Turn on</BgStyledText>. If your balance is already below the amount, the first reload happens right away.</li>
</Ordered>

<Screenshot src="/img/console/billing/auto-reload.png" alt="The Auto-reload panel: when the balance drops below $10, add $40" dark raw />

To change it, click <BgStyledText>Edit</BgStyledText> in the card. To stop it, use the switch. The card always shows its state:

| State | What it means | What to do |
| --- | --- | --- |
| **On** | It's watching your balance. | Nothing. |
| **Card failed, next try …** | Your card was declined, or your bank wants you to confirm the payment (3-D Secure). We wait 24 hours before trying again. | Click <BgStyledText>Edit</BgStyledText>, then <BgStyledText>Change</BgStyledText>, and save the card again. |
| **Daily limit reached** | It has reloaded 3 times in 24 hours, the most it does. | Wait, or top up yourself. |
| **Monthly limit reached** | It has charged your monthly limit. | Raise the limit, or wait for the 1st. |
| **Turned off after 3 card failures** | Three tries in a row failed. | Fix your card and turn it back on. |

If a reload is disputed with your bank, auto-reload turns off.

On a [billing account](/use/console/projects), auto-reload is set per billing account, by its billing admins. Team members who can only view billing see the settings but can't change them. Every reload attempt is listed under **Recent reloads**.

While auto-reload is on and working, we don't send the 3-day and 1-day low balance warnings. You still get an email if your balance reaches zero.

### With Bitcoin

In the same Top up dialog, choose <BgStyledText>Bitcoin</BgStyledText>. You can pay on-chain or over Lightning, from $20 to $100,000. The invoice is priced in dollars and opens on pay.hippius.com. Lightning is credited in seconds. An on-chain payment is credited after one confirmation, usually 10 to 60 minutes.

<Screenshot src="/img/console/billing/bitcoin.png" alt="Top up with Bitcoin" dark raw />

### With USDC

Choose <BgStyledText>USDC</BgStyledText> to pay with USDC on Base from a browser wallet, from **$1 to $10,000** — or pay headlessly from an AI agent or terminal via **x402** (`hippius billing top-up --method x402 --amount 1` or `POST https://api.hippius.com/api/billing/x402/topup/?amount=1`). One USDC adds one dollar to your balance. You sign one EIP-3009 authorization for that amount, and the Base network gas fee is paid for you. MetaMask, Rabby, Coinbase Wallet, and other browser wallets work. The balance updates once the payment lands on Base, usually within seconds.

<Screenshot src="/img/console/billing/usdc.png" alt="Top up with USDC on Base" dark raw />

### With TAO

If you hold TAO, you can pay with it in two ways:

<Unordered>
  <li><strong>From a browser wallet.</strong> If your TAO is in Talisman or Polkadot.js, pick the wallet in the Top up dialog, enter an amount in dollars and approve the transfer. The dialog shows how much TAO that is at today's price.</li>
  <li><strong>By sending it yourself.</strong> If your TAO is on an exchange or in another wallet, copy your deposit address from the <strong>Manually</strong> tab and send TAO to it. We add it to your balance in dollars at the market rate once the transfer confirms.</li>
</Unordered>

Either way, your balance usually updates within a few minutes.

<Screenshot src="/img/console/billing/tao-wallet.png" alt="Top up with TAO from a Bittensor wallet" dark raw />

:::warning Send TAO only to your TAO deposit address
Copy the address from the **Manually** tab. It is not your Hippius account address, the one shown under **Convert balance** and in your Wallet: TAO sent there is not added to your balance, and you would have to [contact support](/use/console/support) to recover it. From a connected browser wallet you can top up from **$1** up; for manual transfers to your deposit address, send at least **$20** of TAO in a single transaction.

TAO transfers are final. TAO sent to anyone else's address can't be recovered.
:::

### With Hippius tokens (hAlpha)

If you hold hAlpha, the Hippius network's token, choose the <BgStyledText>hAlpha</BgStyledText> tab to convert it into balance. The conversion happens on the Hippius chain, at the chain's hAlpha price: you get the amount of hAlpha times that price, in dollars.

The tab shows the live price (**Price**, in dollars per hAlpha), how long ago that price was set on chain (**Price set on chain**), what you receive (**You receive**), and the smallest amount you can convert (**Min**). The price is read again every few seconds while the tab is open. You can get hAlpha from Alpha on Bittensor with the [bridge](/use/console/bridge).

<Screenshot src="/img/console/billing/halpha.png" alt="The hAlpha tab, converting tokens into balance" dark raw />

:::danger Send hAlpha on the Hippius network only
Your Hippius account address also works on Bittensor, because both networks use the same address format. Alpha or TAO sent to it on Bittensor stays on Bittensor and never reaches your balance. Bridge Alpha to hAlpha first. [Fund Your Account with Alpha](/use/console/fund-with-alpha) covers the whole route.
:::

How you convert depends on how you sign in.

**With Google, GitHub or Apple.** Your account has a Hippius address that Hippius manages for you. Converting takes two steps:

<Ordered>
  <li><strong>Send from my wallet.</strong> Pick an account from a Polkadot wallet extension (Talisman, polkadot.js, SubWallet or the Taostats Wallet), enter an amount and click <BgStyledText>Send to my Hippius account</BgStyledText>. This only moves hAlpha to your Hippius address: nothing is bought yet. You can also send hAlpha from anywhere else to the address shown under <strong>Convert balance</strong>, with <strong>Copy Hippius address</strong> or the QR code.</li>
  <li><strong>Convert balance.</strong> Enter the amount, or click <strong>Max</strong>, and click <BgStyledText>Convert to balance</BgStyledText>. We sign the purchase from your Hippius address, and the network fee is paid in hAlpha. About 0.01 hAlpha stays on the address for fees.</li>
</Ordered>

**With an access key or a wallet.** You hold your own key, so you sign the purchase yourself. Under **Sign with**, pick this session (your 12-word access key) or the wallet extension account that is your Hippius account, enter the amount and click <BgStyledText>Sign and buy</BgStyledText>. With a wallet extension, your wallet asks you to confirm one transaction.

Once you enter an amount, **Transaction details** (collapsed) lists the exact amounts sent for the conversion, in the chain's base units, for anyone who wants to check or script it.

Either way, the conversion is protected against price moves. **Slippage tolerance** is 1% by default; you can choose 0.5%, 1% or 3%. **At least** is the smallest amount you accept. If the price moves past it before the purchase lands, the conversion is refused and your hAlpha isn't converted. If the chain refused it, the network fee is still charged.

Your balance updates once the purchase is final on chain, usually within a minute or two. The conversion shows in **History**. No invoice is issued for it.

:::warning Conversions are final
A conversion is an on-chain transaction. Once it is final it can't be reversed, and the hAlpha can't be refunded.
:::

If the Top up dialog has no **hAlpha** tab, buying with hAlpha is paused for now. The other ways to pay still work.

### With gamma {#with-gamma}

Gamma is a subnet's prepaid credit on Bittensor, minted by burning that subnet's alpha. One gamma is worth one US dollar, and Hippius accepts the gamma of subnet 75.

You don't pay with gamma in the Top up dialog. A Bittensor hotkey spends it at the Hippius service hotkey, for example with `btcli`, and Hippius adds one dollar per gamma to that hotkey's Hippius account, usually within about two minutes. It is the same account you reach by signing in with that hotkey's 12 words as your access key. The payment appears on the account's invoices.

[Pay with Gamma](/use/pay-with-gamma) covers minting, spending, reading the balance and calling the API with requests signed by the hotkey.

:::warning Gamma can't be refunded
Once spent at Hippius, gamma becomes balance on the hotkey's account and can't be refunded or turned back into alpha.
:::

### From the command line

[`hippius`](/cli) starts a card or Bitcoin top-up and prints its checkout URL. Nothing is paid until a person pays at that URL; `hippius billing balance` then shows the new balance:

```bash
hippius billing balance
hippius billing top-up --amount 50 --method card --yes       # $5 to $10,000
hippius billing top-up --amount 50 --method bitcoin --yes    # $20 to $100,000, on-chain or Lightning
hippius billing auto-reload get
```

It can also convert hAlpha into balance, when the API signs the account's buys (`custodial` is true in `hippius billing native-quote`):

```bash
hippius billing native-quote                                 # price, min_alpha, native_balance, custodial
hippius billing top-up --method halpha --alpha 1.5 --yes      # at least 0.01 hAlpha
```

The question names the balance the quote gives (as credits, one credit is one dollar) and the minimum it accepts, 1% less; a price that falls further makes the chain refuse the buy. 0.01 hAlpha is kept for the fee. A conversion is final and can't be undone. An account that signs its own buys (`custodial` false, such as an access-key account) still converts in the console, as above. USDC and TAO top-ups have no `hippius` command. USDC also works over HTTP without a browser: see `x402` in the [agent reference](https://docs.hippius.com/llms-full.txt).

## Choose a plan

Starter and Hippius Pro cover a bit of everything. If you need more of one product, it has plans of its own. Open them from the product's card under **Need more of one product?**, or from the Upgrade and Subscribe buttons around the console.

<Screenshot src="/img/console/billing/services.png" alt="The cards for Drive, Object Storage, Hub and Confidential Compute, each with its plan, price and renewal date" dark raw />

When you subscribe, you choose how to pay:

<Unordered>
  <li><strong>Card.</strong> You pay through Stripe, and each renewal is charged to your card too, up to 3 days before it is due, so your balance is left for usage such as Compute. Stripe keeps your card on file. If the card can't be charged, the renewal is paid from your balance when it covers it, and we email you to update the card.</li>
  <li><strong>Account balance.</strong> The plan is paid straight from what you already have. If it is not enough, the console tells you and offers a top up.</li>
</Unordered>

All plans are monthly. Hub plans are paid from your balance; paying them by card is marked coming soon. Drive offers the card only to an account subscribing for the first time; see [Drive plans](#drive-plans).

### Drive plans

A Drive plan sets how much encrypted storage your Drive has. These are the plans at the time of writing. The console always shows the current ones.

| Plan                | Storage | Price       |
| ------------------- | ------- | ----------- |
| **Free Drive Plan** | 10 GB   | Free        |
| **Starter**         | 500 GB  | $4 / month  |
| **Plus**            | 2 TB    | $7 / month  |
| **Max**             | 10 TB   | $22 / month |
| **Scale**           | 25 TB   | $50 / month |

<Screenshot src="/img/console/billing/drive-plans.png" alt="Drive storage plans" dark raw />

**Who gets the free plan.** If you sign in with Google, GitHub, or Apple, your account comes with the Free Drive Plan, and you fall back to it if you ever cancel a paid plan. An **access key** creates a wallet-only account. It has no real email address, so it gets no lifecycle mail, and it does not include free storage, so you'll need to pick a Drive plan before your first upload. Object Storage and Hub work the same as on any other account.

**Subscribing** takes a minute. Pick a plan and confirm. On an account with no plan at all, such as an access key account, you choose how to pay: **Card** (Stripe checkout, and the card is kept for renewals) or **Account balance**. After a card payment the console shows the plan activating. That usually finishes in under a minute, and you can leave the page while it does. In the rare case a card payment goes through but the plan does not activate, the money stays on your balance and you can subscribe from there.

Plans are sold monthly. Moving from the Free Drive Plan to a paid plan, and every later change, is paid from your balance, so [top up](#top-up) first if you need to.

**Moving to a bigger plan** (<BgStyledText>Upgrade</BgStyledText>) charges the difference for the rest of the current period now, prorated, and the bigger plan applies straight away. It then renews at its own price. You can't upgrade in the last 25 hours of a period: wait for the renewal, then upgrade.

**Moving to a smaller plan** (<BgStyledText>Downgrade</BgStyledText>) charges nothing and refunds nothing. You keep your current plan until the end of the period, then it switches. Until then, <BgStyledText>Keep this plan</BgStyledText> undoes it. You can't move to a plan smaller than what you already store, so free up some space first.

**Shared drives.** Plus, Max and Scale can share a drive with other people. Anyone on any plan, including Free, can be invited.

**Screenshots and screen recording.** Screenshots and sharing are unlimited on every plan. On the Free Drive Plan, a recording stops at 5 minutes, you can keep 25 recordings in total (deleting one frees a slot), and screenshots and recordings carry a small Hippius watermark. Captures count toward your 10 GB like any other file. Paid plans have no capture limits beyond their storage, and no watermark. See [Free and paid plans](/use/captures/plans).

**Cancelling** stops the renewal. The plan stays active until the end of the period you paid for, nothing is refunded, and <BgStyledText>Resume plan</BgStyledText> keeps it until then. After that you're back on the Free Drive Plan, or, for access key accounts, left with no storage at all.

**Renewals.** Each month is charged from your balance, or your card for a plan paid by card, when the previous one ends. If it can't be charged, the plan ends and your Drive goes back to the Free Drive Plan.

#### Storage cap on Max and Scale {#drive-storage-cap}

Max and Scale don't stop at their storage. What you store above it is billed by the hour from your balance, at **$2.20 per TB per month** on Max and **$2.00** on Scale, up to a **storage cap**.

The cap starts at twice your plan's storage: 20 TB on Max, 50 TB on Scale. Change it on the Drive plans page, under **Storage cap**, with <BgStyledText>Save cap</BgStyledText>, or go back with <BgStyledText>Reset to default</BgStyledText>. It can't go below your plan's storage. Changing plan resets it to the new plan's default.

At 80% of the cap the console warns you. At the cap, new uploads pause and your files stay readable. Raise the cap, upgrade, or free up space to upload again.

:::warning Over the Free Drive Plan, uploads stop
If you store more than the Free Drive Plan's 10 GB and have no paid plan, you get a notice, a reminder after 7 days, and after 14 days Drive becomes **read only**: you can still open, download and delete, but nothing new can be uploaded. Subscribing to a plan, or getting back under 10 GB, lifts it at the next daily check.

Starter and Plus stop uploads as soon as they are full. An account with no plan at all can't upload anything. When a plan ends, files already uploaded are kept for a grace period and may then be removed; [contact support](/use/console/support) if you need more time.
:::

When your Drive is full, uploads stop and the console offers a bigger plan. You can also delete something and try again.

### Object Storage plans {#s3-plans-and-pay-as-you-go}

Object Storage can be paid for in two ways.

**Pay as you go** is where everyone starts. You pay **$6 per TB per month** for what you actually store, charged by the hour from your balance, with no cap and no commitment. There is nothing to sign up for.

**A plan** gives you a block of storage for a flat monthly price, and works out cheaper once you store a few terabytes:

| Plan              | Storage | Price        | Per TB | Saving vs pay as you go |
| ----------------- | ------- | ------------ | ------ | ----------------------- |
| **Pro**           | 10 TB   | $53 / month  | $5.30  | 12%                     |
| **Business**      | 50 TB   | $245 / month | $4.90  | 18%                     |
| **Enterprise**    | 100 TB  | $465 / month | $4.65  | 22%                     |

<Screenshot src="/img/console/billing/s3-plans.png" alt="Object Storage plans and pay as you go" dark raw />

The plans page works out what you'd save based on what you store today.

Switching to a plan doesn't touch your buckets or access keys, so there's nothing to reconfigure.

- **Buying a plan.** The first month is charged with the next hourly billing, usually within the hour, and the plan's storage applies from then. Until it does, your storage is billed pay as you go.
- **Upgrading.** You pay the price difference for what is left of the current month right away. For example, moving from Pro ($53) to Business ($245) with a third of the month left costs $64. The bigger plan's storage applies as soon as that charge clears, usually within the hour, and your renewal date stays the same.
- **Downgrading.** The smaller plan starts at your next renewal. You keep your current plan until then, and nothing is refunded.
- **Cancelling.** You can cancel at any time. The plan stays active until the end of the month you paid for, nothing is refunded, and you go back to pay as you go after that. Until then you can keep the plan from its card on the plans page. Choosing your current plan again also cancels a pending downgrade.
- **Renewals.** Each month is charged from your balance (or your card, for a card-funded plan) when the previous one ends. If it can't be charged, the plan ends and your storage goes back to pay as you go. You are never left owing the plan's fee.

Changing plan resets your [storage limit](#s3-storage-limit) to the new plan's default.

**Filling your plan.** The plan's storage is included, not a hard stop. Storage above it is billed by the hour at your plan's own rate, the plan price divided by its storage: $5.30 per TB per month on Pro, $4.90 on Business and $4.65 on Enterprise. You only pay for what you store above the plan, for the hours you store it, up to your storage limit.

#### Storage limit {#s3-storage-limit}

A **storage limit** protects you from a runaway bill. It caps the total you can store, and it starts at **twice your plan's storage** (20 TB on Pro). You can change it on the Object Storage plans page, under **Storage limit**:

- The lowest limit is your plan's storage. At that setting there is no overage at all, and uploads pause at your plan's size.
- A limit below what you already store deletes nothing: uploads pause right away, and what is above your plan is still billed until you free up space.
- There is no fixed maximum. The page shows the most a month of overage could cost at the limit you pick: (limit − plan storage) × your plan's rate, for example (30 TB − 10 TB) × $5.30 = $106 a month on Pro. It is a ceiling, not a forecast. You are billed by the hour for what you actually store.
- **At the limit, writes pause and reads keep working.** You can still list and download everything, but nothing new can be uploaded. Writes resume on their own as soon as you free up space or raise the limit.
- We email you at 80% of the limit, when you reach it, and when writes resume.
- Only the account owner can change the limit. Team members with Object Storage access can see it.

### Hub plans

Hub plans set how much you can store in your Hub namespace. Everyone starts on the **Free** plan (**10 GiB private**, plus **100 GiB public** once the public exposure gate passes at `$5` paid or `$1` + 7 days account age, with no `$10` balance gate), and paid plans start at **$5 a month** for **Builder** (`75 GiB` private / `200 GiB` public — also included in **Hippius Pro `$10/mo`**). Hub works a little differently from Drive and Object Storage when you switch or cancel, so the full details are on the [Hub page](/use/console/hub#hub-plans).

## Keep track of what you pay

The product cards show the plan you're on, what it costs and when it renews. Anything past due or about to end is flagged there. The tabs at the bottom of the page have the detail:

<Unordered>
  <li><strong>History</strong> lists every top-up, reload, plan charge and renewal, how each one was paid, and whether it went through. Hourly compute charges aren't listed here: see <strong>Compute usage</strong>.</li>
  <li><strong>Invoices</strong> lists your invoices, to download as PDF. <BgStyledText>Invoice details</BgStyledText> sets the company name, address, tax ID and billing email printed on them. A change applies to invoices issued after you save it.</li>
  <li><strong>Costs</strong> shows what each <a href="/use/console/projects">project</a> spent.</li>
</Unordered>

<Screenshot src="/img/console/billing/tx-history.png" alt="The History tab with top-ups and plan payments" dark raw />

### Invoices

An invoice is issued for each payment, a few minutes after the money comes in: card top-ups, Monthly reload and auto-reload, plans paid or renewed by card, Bitcoin, USDC, TAO and gamma. We email you when it is ready, and you download the PDF from the **Invoices** tab. A **Credit note** corrects an earlier invoice, for example after a refund. There is no monthly invoice.

<Screenshot src="/img/console/billing/invoices.png" alt="The Invoices tab with a PDF button on each row" dark raw />

Conversions from hAlpha aren't invoiced. Plans paid from your balance aren't either: the payment that added the money was.

## If your balance runs out

Your balance pays for renewals and for Object Storage pay as you go, so running dry affects both:

<Unordered>
  <li>A Hub plan that can't renew is marked <strong>past due</strong>, and the console asks you to top up. A Drive plan ends instead, and your Drive goes back to the Free Drive Plan. An Object Storage plan ends too, and your storage goes back to pay as you go.</li>
  <li>Object Storage on pay as you go becomes <strong>read only</strong> after 7 days. You can still download, but nothing new can be written. 7 days later Object Storage is <strong>suspended</strong> and your buckets can't be reached. After 37 days of unpaid storage the data may be <strong>deleted</strong>, with a final notice a week before. Any top up that covers your usage puts everything back.</li>
</Unordered>

Topping up puts everything back. To avoid it altogether, turn on **Low balance alerts** in [Settings](/use/console/settings), or turn on [auto-reload](#auto-reload).

## Older subscriptions

Before plans existed, the monthly top-up now called **Monthly reload** was sold as subscriptions named Personal, Professional, Business and Enterprise. If you still have one, it keeps adding to your balance every month and shows on Plans & Billing as **Your top-up subscription**. You can change or cancel it through Stripe, and doing so doesn't affect any of your plans. New accounts use [auto-reload](#auto-reload) instead.

## Where to next

<Unordered>
  <li><a href="/use/console/drive">Drive</a>: start uploading once you have a plan.</li>
  <li><a href="/use/console/s3">Object Storage</a>: create buckets and access keys.</li>
  <li><a href="/use/console/hub">Hub</a>: your container images and AI models.</li>
  <li><a href="/use/console/settings">Settings</a>: low balance alerts.</li>
  <li><a href="/use/compute/billing">Compute billing</a>: what VMs, databases and clusters cost by the hour.</li>
</Unordered>
