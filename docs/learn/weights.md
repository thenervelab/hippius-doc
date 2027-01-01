---
description: How Hippius decides what a storage miner earns. The score formula, a worked example, payout timing, and why a payout can be zero.
---

# How Weights & Rewards Work

If you run a storage miner, this page tells you what your payout depends on and how to raise it. In short: store more data, stay online, and pass every storage check.

You don't claim anything. Payouts arrive in the free balance of your **family** account, the coldkey that registered your miners.

## What decides your share

Your family gets a score, and each payout is split between families in proportion to their scores:

```text
your payout = payout amount × your score / sum of all scores
```

The score is built from the totals of all your active miners together:

1. **Storage, 80%.** The data your miners hold, on a straight line from 0 to 200 TiB.
2. **Bandwidth, 20%.** The data your miners served in the reporting window, on the same scale.
3. **Uptime.** The result is multiplied by your uptime, weighted by how much data each miner holds.
4. **Penalties.** Each strike costs 50 points and each failed integrity check 100 points, averaged over your miners.

Storage and bandwidth each count as **zero below 100 GiB**, and stop growing at 200 TiB. The highest possible score is 60,000.

### Example

A family runs 4 miners. Together they hold 40 TiB, served 2 TiB, have 99% uptime and 2 strikes.

| Step | Calculation | Points |
|---|---|---|
| Storage | 40 / 200 × 60,000 × 80% | 9,600 |
| Bandwidth | 2 / 200 × 60,000 × 20% | 120 |
| Uptime | 9,720 × 99% | 9,622 |
| Penalties | 2 strikes × 50 / 4 miners | -25 |
| **Score** | | **9,597** |

If all families together score 1,000,000, this family gets 0.96% of each payout.

### Splitting data does not help

The score uses the family's total, so 40 TiB on one miner scores the same as 40 TiB on ten. Adding empty miners adds nothing, and each one after the first needs a [deposit](/earn/arion/running-miner).

## When you are paid

The scores come from the network's validator, which reports every miner's data about every 30 minutes. A payout uses the latest report, with no smoothing, so changes in your storage or uptime show up in the next payout.

In December 2026, payouts arrived about every 2 hours and added up to about 2,900 hALPHA per day for all storage miners. The chain caps payouts at 3,500 hALPHA per 24 hours, shared by storage and compute miners. The amounts are not guaranteed: they depend on the funds in the network's [bank](/pallets/hippocampus).

Check your own payouts on [Hipstats](https://hipstats.com/hippocampus) or in the [provider dashboard](/operators/getting-started).

## Why a payout can be zero

| What you see | Cause | What to do |
|---|---|---|
| A new miner earns nothing | It holds less than 100 GiB so far | Keep it online while the network moves data to it |
| Payouts stopped | The miner had no fresh report for more than 4 reporting windows, about 2 hours | Check that it is running and [registered](/earn/arion/running-miner) |
| Payouts dropped after you removed a miner | Deregistered miners stop counting at once | Expected |
| The score is lower than your storage suggests | Low uptime, strikes or failed integrity checks | Look at the miner's log and its page on [Hipstats](https://hipstats.com/nodes) |

## How to earn more

- **Hold more data.** Storage is 80% of the score, and every extra TiB counts the same up to 200 TiB.
- **Stay online.** At 95% uptime you lose 5% of your score.
- **Avoid failed checks.** Reliable disks matter more than fast ones.
- **Keep bandwidth available.** It is 20% of the score, and slow transfers can also cost you strikes.

## Two weights on chain

The [Arion pallet](/pallets/arion-pallet) also stores a smoothed version of the score, `FamilyWeight`. It moves 30% of the way to the new score in each reporting window, by at most 2,000 points, and new families get a floor of 10 points for their first 24 windows. **Payouts do not use it.** They use the unsmoothed score described above.

## Key numbers

Read from the live chain in December 2026. You can check each one under `arion` constants in [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate/constants).

| Setting | Value | Constant |
|---|---|---|
| Storage share | 80% | `nodeStorageWeightPermille` |
| Bandwidth share | 20% | `nodeBandwidthWeightPermille` |
| Lowest counted amount | 100 GiB | `familyScoreFloorBytes` |
| Highest counted amount | 200 TiB | `familyScoreCeilBytes` |
| Highest score | 60,000 | `maxFamilyScore` |
| Strike | 50 points | `strikePenalty` |
| Failed integrity check | 100 points | `integrityFailPenalty` |
| Miner stops counting after | 4 windows without a report | `staleChildBuckets` |

## Next steps

- [Set up a storage miner](/earn/storage-miner)
- [Run a compute node](/operators/getting-started): compute rewards follow separate rules
