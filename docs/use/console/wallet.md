---
id: wallet
title: Wallet
sidebar_label: Wallet
slug: /use/console/wallet
description: Manage your hAlpha balance in the Hippius Console. Connect a wallet extension, send and receive tokens, review your transaction history, and save addresses.
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';
import BgStyledText from '@site/src/components/BgStyledText';
import BgStyledIconWithText from '@site/src/components/BgStyledIconWithText';
import Screenshot from '@site/src/components/Screenshot';

## Introduction

The **Wallet** page is where you manage your **hAlpha**, the native token of the Hippius network. From here you can check your balance, send and receive tokens, and keep a record of everything that has moved in or out of your account.

We want to be clear about one thing up front: every action on this page is signed on chain by your own wallet extension. **We never hold or move your funds.** We cannot reverse a transaction for you, and we cannot recover tokens sent to the wrong address.

Reach Wallet from the sidebar at <BgStyledIconWithText text="Wallet" icon="WalletMinimal" />. The page header reads **Your Balance**, with your active account on the right.

<Screenshot src="/img/console/wallet/overview.png" alt="The Wallet page with the balance, bridge and staking panels and recent bridge transactions" dark raw />

Staking and bridging live on this same page, but we have given them their own guides because there is more to explain than fits here:

<Unordered>
  <li><a href="/use/console/staking">Staking</a>: stake hAlpha, unstake it, and redeem once it unlocks.</li>
  <li><a href="/use/console/bridge">Bridge</a>: move tokens between Hippius and Bittensor.</li>
</Unordered>

## Connecting Your Wallet

You need a browser extension wallet before you can send, stake, bridge, or sign anything. We support four:

| Extension | Notes |
|---|---|
| **Taostats Wallet** | Built for Bittensor. This is the one we recommend, and we list it first. |
| **Polkadot.js** | The official Polkadot extension, minimal and reliable. |
| **Talisman** | Feature rich, supports both Polkadot and Ethereum. |
| **SubWallet** | Multi chain, with a mobile companion app. |

:::tip We read every extension you have installed
You are not limited to one. We aggregate accounts from every extension we detect and remove duplicates, so an account held in two extensions appears once. The recommended extension only decides the ordering and which one signs by default.
:::

### Installing a Wallet Extension

If we cannot detect an extension, the button in the top right shows <BgStyledText>Install Extension</BgStyledText>. Click it to open a panel with install links.

<Ordered>
  <li>Click the install link for the extension you want. The provider's website opens in a new tab.</li>
  <li>Install it, then create or import an account.</li>
  <li>Come back to the console and click <BgStyledText>I've Installed an Extension</BgStyledText>. If it still isn't found, reload the page.</li>
  <li>Approve the connection request when the extension asks.</li>
  <li>Your accounts now appear in the wallet dropdown.</li>
</Ordered>

<Screenshot src="/img/console/wallet/install-extension.png" alt="The Install Extension panel with the four wallets we support" dark raw />

### Adding the Hippius Network to Your Wallet

You do not need to add Hippius as a network to use the console. When you connect your extension here, we talk to the chain for you and your wallet only has to sign. That is true of staking and bridging too.

What adding the network does give you is Hippius showing up inside the extension itself, so you can see your hAlpha balance without opening the console.

Talisman is the one that usually needs this, because it does not ship Hippius in its built-in network list. Open its settings, find the section for managing networks, and add one using our RPC endpoint. Most extensions read everything else straight off the chain once they have the endpoint, so the URL is often the only thing you have to type.

| | |
|---|---|
| **RPC endpoint** | `wss://rpc.hippius.network` |
| **Network name** | Hippius Mainnet |
| **Token symbol** | hALPHA |
| **Token decimals** | 18 |
| **Address prefix** | 42 |

:::warning Leave the metadata hash option switched off
Talisman offers a setting called **This network supports CheckMetadataHash sign extension**. Leave it unticked.

With it on, Talisman will happily let you sign a transaction and the transaction then fails afterwards, which looks like the transaction was rejected when it was really the signature. We do not support that extension yet. With it off, signing works normally.

Hardware wallets like Ledger are not supported yet.
:::

:::tip Your address is the same either way
Hippius uses address prefix 42, the generic Substrate format, so the address you already see in the console is the one the extension will show. You do not get a separate Hippius address by adding the network.
:::

If the extension asks for a genesis hash, ours is:

```
0x28a6b54823f786c5dd8520ef7bdb0ee2639173815bfbb7719bcf58ef9eb5e1f9
```

### Selecting Your Active Wallet

The selector in the top right shows your connected account. Click it to open the list of every account we found.

<Ordered>
  <li>Find the account you want to use.</li>
  <li>Click <BgStyledText>Switch wallet</BgStyledText> next to it. The account in use is marked <strong>Active wallet</strong>.</li>
</Ordered>

Hover a truncated address to see it in full. Click the copy icon to copy it, or the link icon to open it on [hipstats.com](https://hipstats.com). We remember your choice across sessions.

<Screenshot src="/img/console/wallet/active-wallet.png" alt="The wallet menu with the active wallet and one to switch to" dark raw />

### Disconnecting

Open the wallet dropdown and click the **logout** icon at the top of the list. We clear the active wallet from the console. Your funds stay in your extension, untouched.

### Hiding Your Balances

If you are sharing your screen or working somewhere public, click the eye icon next to a panel heading to hide sensitive wallet information. Your balances are masked until you toggle it back. This only changes what is displayed, nothing else.

## Your Balance

The **My Balance** panel on the left shows your spendable hAlpha with a chart of your balance over time.

Use the range selector (**THIS WEEK / LAST 30 DAYS / LAST 60 DAYS / 1 YEAR / MAX**) to change the window. Hover any point on the chart to see the exact balance at that moment.

:::note What spendable leaves out
Your spendable balance excludes anything staking is holding: staked, unstaking, and redeemable amounts. See [Staking](/use/console/staking) for what each of those states means.
:::

### Receiving hAlpha

<Ordered>
  <li>Click <BgStyledText>Receive</BgStyledText> below the balance chart.</li>
  <li>We show your Hippius address, labelled <strong>Hippius address</strong>, as a QR code and as plain text.</li>
  <li>Share the QR code with the sender, or click the copy icon to grab the address.</li>
  <li>The new balance appears within a block or two of the transfer confirming.</li>
</Ordered>

<Screenshot src="/img/console/wallet/receive.png" alt="The Receive dialog with the Hippius address as a QR code and as text" dark raw />

:::warning Send hAlpha to this address, on the Hippius network only
The same address also works on Bittensor. Alpha or TAO sent to it there stays on Bittensor and never reaches your balance. To move Alpha over, use the [bridge](/use/console/bridge). To pay with TAO, use the TAO deposit address in [Plans & Billing](/use/console/billing#with-tao).
:::

### Sending hAlpha

<Ordered>
  <li>Click <BgStyledText>Send</BgStyledText> below the balance chart.</li>
  <li>Enter the recipient address, or pick a saved contact from your address book.</li>
  <li>Enter the amount. We validate it against your available balance as you type.</li>
  <li>Click <BgStyledText>Send</BgStyledText> and check the amount and the recipient. A transfer can't be undone.</li>
  <li>Click <BgStyledText>Confirm Transfer</BgStyledText>. Your extension opens for approval.</li>
  <li>Approve it. We confirm with a toast once the transaction finalizes, including a link to the explorer.</li>
</Ordered>

<Screenshot src="/img/console/wallet/send.png" alt="The Send dialog with a recipient and an amount" dark raw />

We block a few things before they reach the chain, so you may see one of these:

<Unordered>
  <li><em>"Invalid address format"</em>: the address is not a valid Substrate address.</li>
  <li><em>"Cannot send to your own address"</em>: pick a different recipient.</li>
  <li><em>"Amount exceeds your available balance"</em>: remember that staked and unstaking hAlpha is not spendable.</li>
  <li><em>"Leave at least … hALPHA for transaction fees"</em>: send a little less. The network fee is paid from the same balance.</li>
  <li><em>"No wallet available to sign transactions"</em>: connect a wallet extension first, as described <a href="#connecting-your-wallet">above</a>.</li>
</Unordered>

## Transaction History

The **Transaction History** tab shows every incoming and outgoing hAlpha transfer for your active wallet.

Each row gives you the block, amount, sender and recipient, type and date. **Sent** or **Received** is relative to whichever wallet is active, and the block number opens that block on hipstats.

Search by address to narrow it down, sort by any column, and page through with the controls at the bottom.

<Screenshot src="/img/console/wallet/tx-history.png" alt="The Transaction History tab with sent and received transfers" dark raw />

Bridge operations are not listed here. We keep those in their own **Bridge Transactions** tab, covered in the [Bridge guide](/use/console/bridge).

:::tip Everything here is public
Your balance and every transfer are recorded on chain, so you can check them independently. Search your address on [hipstats.com](https://hipstats.com/accounts) to see your transfers, staking and bridge activity in one place, without connecting a wallet.
:::

## Address Book

The **Address Book** tab lets you save addresses under friendly names, so you can pick one from a list when sending instead of pasting a long address every time.

The table lists **NAME**, **WALLET ADDRESS** and **DATE ADDED**.

### Adding an Address

<Ordered>
  <li>Click <BgStyledText>+ New Address</BgStyledText>.</li>
  <li>Enter a name (for example <em>"Alice's wallet"</em>) and the wallet address.</li>
  <li>Click <BgStyledText>Save Address</BgStyledText>. We validate the address format before saving it.</li>
</Ordered>

<Screenshot src="/img/console/wallet/add-address.png" alt="The Add New Address dialog" dark raw />

### Editing or Removing

Click the action menu on any row to **Edit** the entry or **Delete** it. We ask you to confirm before deleting.

:::warning We store this in your browser, not on our servers
Your address book lives in local browser storage. We do not sync it across devices, and clearing your browser data removes it. Keep your own copy of any address you cannot afford to lose.
:::

### Using a Saved Address When Sending

In the Send dialog, open the address book from the recipient field to see your saved contacts. Click one and we fill the address in for you.

## Where to next

<Unordered>
  <li><a href="/use/console/staking">Staking</a>: put your hAlpha to work and earn rewards.</li>
  <li><a href="/use/console/bridge">Bridge</a>: move tokens between Hippius and Bittensor.</li>
  <li><a href="/use/console/billing">Plans & Billing</a>: top up your balance and pay for plans.</li>
</Unordered>
