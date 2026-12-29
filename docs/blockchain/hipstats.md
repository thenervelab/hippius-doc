---
sidebar_label: Hipstats Explorer
description: Use hipstats.com to look up blocks, accounts, miners, payouts, bridge transfers and files on the Hippius network.
---

# Hipstats Explorer

[Hipstats](https://hipstats.com) is the public explorer of the Hippius network. Use it to check that a transaction went through, see what a miner was paid, follow a bridge transfer, or find where a file is stored. It is free and needs no account.

## Look something up

Paste one of these into the search bar at the top of any page:

- A block number or block hash
- An account address
- An extrinsic hash or an event ID
- A node ID
- The Arion hash of a file

You can also link straight to a page:

| To open | URL |
|---|---|
| A block | `https://hipstats.com/blocks/<number>` |
| An account | `https://hipstats.com/accounts/<address>` |
| A storage node | `https://hipstats.com/nodes/<node-id>` |
| A file | `https://hipstats.com/file-tracker/<arion-hash>` |

## Find the right page

| Question | Page |
|---|---|
| Did my transaction go through? | [Extrinsics](https://hipstats.com/extrinsics) or [Transactions](https://hipstats.com/transactions) |
| What is an account's balance? | [Accounts](https://hipstats.com/accounts) |
| What happened in a block? | [Blocks](https://hipstats.com/blocks) and [Events](https://hipstats.com/events) |
| How is my miner family ranked? | [Miners](https://hipstats.com/miners) |
| Is my storage node healthy? | [Nodes](https://hipstats.com/nodes) |
| What was a miner paid? | [Hippocampus](https://hipstats.com/hippocampus) |
| Where is my bridge transfer? | [Bridge](https://hipstats.com/bridge) |
| How much hALPHA is staked, and what do stakers earn? | [Staking](https://hipstats.com/staking) |
| What did a referrer earn? | [Referrals](https://hipstats.com/referrals) |
| What does the network earn? | [Revenue](https://hipstats.com/revenue) |
| Which accounts added balance or were charged? | [Account Balance](https://hipstats.com/account-balance) |
| How is the network growing? | [Analytics](https://hipstats.com/analytics) |

## Check a storage node

Open [Nodes](https://hipstats.com/nodes) and search for your node ID, or open it from its family on the [Miners](https://hipstats.com/miners) page.

| Column | Meaning |
|---|---|
| **Family** | The coldkey account that registered the node and receives its payouts |
| **Status** | Whether the node is online |
| **Uptime** | Lowers your reward score when it is below 100% |
| **Storage** | Data the node holds. This is the largest part of your reward score |
| **Strikes**, **Failed checks** | Storage checks the node did not pass. They cost score points |
| **Version** | The miner version the node runs |

A node that is missing from the list is usually not registered: see [Arion Miner Setup](/earn/arion/running-miner). How these values turn into a payout is explained in [How Weights & Rewards Work](/learn/weights).

## Follow a bridge transfer

The [Bridge](https://hipstats.com/bridge) page lists every transfer between Bittensor and Hippius, with its direction, status, amount and recipient, and the block and extrinsic on each chain. A transfer into Hippius completes after enough guardians have voted for it, which you can see under **Votes**.

## Find a file

Open `https://hipstats.com/file-tracker/<arion-hash>`. You can copy the Arion hash from a file's details in the [Console](/use/console/drive). The page shows how the file is spread over the network. It cannot show the content.

## Everything here is public

Balances, transfers, payouts and Account Balance top-ups are recorded on a public chain, so anyone can look them up by address. Avoid posting your address next to your real name if you want to keep them private.

## Get the data from code

Hipstats has no public API: requests to its internal `/api` routes from scripts are refused, and the indexer behind it is not open to the public.

Read the chain directly instead, without a key, through [Blockchain RPC](/blockchain/api). It gives current values and individual blocks. Your own payouts can be exported as CSV from the [provider dashboard](/operators/getting-started).

## Troubleshooting

| What you see | What to do |
|---|---|
| A new transaction is missing | Wait a minute and reload. A block takes 6 seconds, and the explorer indexes it after that |
| Search finds nothing | Check that you copied the whole value. Hashes start with `0x`, node IDs and Arion hashes may not |
| A balance differs from your wallet | Check that you compare the same number: Hipstats shows free, reserved and total balance separately |
| A page does not load | Check [status.hippius.com](https://status.hippius.com), then ask in the [Hippius Discord](https://discord.hippius.com) |
