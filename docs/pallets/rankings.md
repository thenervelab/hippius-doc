---
description: "Rank nodes and hold the era rewards reserved for them. The runtime has three copies with identical calls: RankingStorage, RankingCompute and RankingValidators."
---

# Rankings Pallets

Rank nodes and hold the era rewards reserved for them. The runtime has three copies with identical calls: `RankingStorage`, `RankingCompute` and `RankingValidators`.

- **Any account with reserved rewards** can call `claim_rewards` once they have matured.
- `update_rankings` is called by validator nodes, and `update_rank_distribution_limit` by root.

Storage miners are now paid by the [Hippocampus pallet](/pallets/hippocampus), directly to the family account, with nothing to claim.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `update_rank_distribution_limit` | `new_limit` | Set how many ranked nodes share rewards. |
| `update_rankings` | `weights`, `all_nodes_ss58`, `node_ids`, `node_types` | Submit new weights and rankings. |
| `claim_rewards` | none | Claim all matured reserved rewards. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`RankDistributionLimit`, `PendingRewardLocks`, `RankedList`, `LastGlobalUpdate`, `RewardsRecord`.

## Errors

| Error | Meaning |
|---|---|
| `NoneValue` | Value is None. |
| `StorageOverflow` | Storage overflow occurred. |
| `InvalidInput` | Input provided is invalid. |
| `ConversionError` | Error during conversion. |
| `NoSignerAvailable` | No signer was available to submit the transaction |
| `CannotAcquireLock` | Could not acquire the lock for updating rankings |
| `NotAllowedValidator` | Caller is a Validator node but not in the trusted ranking-writer allowlist. |
| `NoRewardsToClaim` | Nothing is reserved for you, or it has not matured yet. |
| `RewardLockCapacityExhausted` | `PendingRewardLocks` is full and no matured lock could be evicted. |

Also: `NodeNotRegistered`, `InvalidNodeType`.

## Events

`SomethingStored`, `RankingsUpdated`, `RewardDistributed`, `RewardLocked`, `RewardClaimed`, `RankDistributionLimitUpdated`.
