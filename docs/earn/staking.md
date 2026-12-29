---
id: staking
title: Staking on Hippius
sidebar_label: Staking
slug: /earn/staking
draft: true
---

import BgStyledText from '@site/src/components/BgStyledText';
import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';

# Staking on Hippius

Staking lets you lock hAlpha tokens to help secure the Hippius network and earn rewards in return.

## How it works

Hippius uses **Nominated Proof of Stake (NPoS)**. You stake hAlpha tokens by nominating validators. Validators run the blockchain nodes that produce blocks. When a validator you've nominated earns rewards, you get a proportional share.

<Unordered>
  <li>No minimum stake required</li>
  <li>Rewards are distributed per era (every 6 hours)</li>
  <li>After you unstake, funds stay locked for 48 hours</li>
</Unordered>

## Stake from the Console

<Ordered>
  <li>Go to <a href="https://console.hippius.com">console.hippius.com</a> and sign in</li>
  <li>Open <strong>Wallet</strong></li>
  <li>Click <BgStyledText>Stake hAlpha</BgStyledText> and enter the amount. The Console handles the nomination for you</li>
  <li>Sign the transaction in your wallet extension</li>
</Ordered>

See [Console → Staking](/use/console/staking) for details.

## Stake from the Desktop App

<Ordered>
  <li>Open the Hippius Desktop App</li>
  <li>Go to <BgStyledText>Staking</BgStyledText> in the sidebar</li>
  <li>Select a validator and enter the amount</li>
  <li>Confirm</li>
</Ordered>

See [Desktop App → Staking](/use/desktop/staking) for details.

## Unstaking

<Ordered>
  <li>Open <strong>Wallet</strong> in the console</li>
  <li>Click <BgStyledText>Unstake</BgStyledText></li>
  <li>Confirm — your tokens enter the <strong>unbonding period</strong></li>
</Ordered>

During the unbonding period, tokens are locked and earn no rewards. After the period ends, they appear in your wallet as available to withdraw.

:::info Unbonding period
The unbonding period is 8 eras of 6 hours, 48 hours in total. It is the constant `staking.bondingDuration` in [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate/constants).
:::

## hAlpha vs Alpha

| Token | Where | Use |
|---|---|---|
| **Alpha** | Bittensor, subnet 75 | Held and staked on Bittensor |
| **hAlpha** | Hippius chain, its native token | Staking, transaction fees, miner rewards |

Use the [Token Bridge](/use/bridge) to move between the two.

## Getting hAlpha

<Unordered>
  <li>Buy on a supported exchange</li>
  <li>Bridge Alpha → hAlpha via the <a href="/use/bridge">Token Bridge</a></li>
  <li>Earn as a storage miner or validator</li>
</Unordered>

## FAQ

**Can I stake and store files with the same account?**
Yes. Your staking wallet and your S3 access keys are separate — staking uses your on-chain account, Object Storage uses `hip_*` keys.

**What happens if my nominated validator goes offline?**
It earns nothing while it is offline. Your stake can be slashed if the validator breaks the consensus rules, for example by signing two blocks for the same slot.

**Is there a minimum staking amount?**
No minimum. But very small amounts may earn negligible rewards due to transaction fees.
