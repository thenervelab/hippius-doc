---
description: "The bank of the network. It holds funds by source, and pays storage and compute miners."
---

# Hippocampus Pallet

The bank of the network. It holds funds by source, and pays storage and compute miners.

There is nothing to claim: payouts arrive in the free balance of the family account. See every payout on [Hipstats](https://hipstats.com/hippocampus), and how shares are calculated in [How Weights & Rewards Work](/learn/weights).

- Only whitelisted accounts can call `pay_storage_miners` and `pay_compute_miners`.
- Storage and compute payouts together are capped at 3,500 hALPHA per 14,400 blocks, about 24 hours.
- All payouts stop while `DistributionEnabled` is off. It is on in December 2026.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `deposit` | `amount`, `deposit_type` | Deposit funds into the bank, tagged with their source type. |
| `add_requester` | `who` | Add an account to the requester whitelist. |
| `remove_requester` | `who` | Remove an account from the requester whitelist. |
| `set_requester_cap` | `who`, `cap` | Limit how much a requester may withdraw. |
| `remove_requester_cap` | `who` | Remove that limit. |
| `set_distribution_enabled` | `enabled` | Globally enable or disable bank payouts. |
| `add_miner_payment_caller` | `who` | Add an account to the miner payment whitelist (callers of `pay_storage_miners`). |
| `remove_miner_payment_caller` | `who` | Remove an account from the miner payment whitelist. |
| `pay_storage_miners` | `amount` | Distribute `amount` from the bank's emission compartment to storage miners, pro-rata to their weight. |
| `pay_compute_miners` | `amount` | Distribute `amount` from the bank's compute emission compartment to compute miners, pro-rata to their epoch reward weight. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`DistributionEnabled`, `WhitelistedRequesters`, `MinerPaymentWhitelist`, `TotalDeposited`, `TotalPaidOut`, `EmissionPaidOut`, `MinerPayoutPeriodAmount`, `MinerPayoutPeriodStart`, `ComputeEmissionPaidOut`, `LastPaidComputeEpoch`, `TotalPaidByRequester`, `RequesterWithdrawalCap`.

## Errors

| Error | Meaning |
|---|---|
| `RequesterNotWhitelisted` | The caller of `request_payment` is not whitelisted. |
| `ZeroAmount` | Amount must be non-zero. |
| `AlreadyWhitelisted` | Account is already whitelisted. |
| `NotWhitelisted` | Account is not in the whitelist. |
| `DistributionDisabled` | Distributions are currently disabled. |
| `InsufficientEmissionFunds` | `pay_storage_miners` asked for more than the emission compartment holds. |
| `InsufficientBankBalance` | `pay_storage_miners` asked for more than the bank can physically pay. |
| `TooManyMiners` | The ranked-miner list exceeds `MaxMinersPerPayout`. |
| `NoEligibleMiners` | No ranked storage miner carries a non-zero weight. |
| `PaymentCallerNotWhitelisted` | Caller is not whitelisted to call `pay_storage_miners`. |
| `ExceedsDaily24HourMinerPayoutLimit` | The shared 24-hour miner payout limit would be exceeded. |
| `InsufficientComputeEmissionFunds` | `pay_compute_miners` asked for more than the compute emission compartment holds. |
| `TooManyComputeMiners` | The weighted compute-miner list exceeds `MaxComputeMinersPerPayout`. |
| `NoEligibleComputeMiners` | No compute miner carries a non-zero weight this window. |
| `ComputeEpochAlreadyPaid` | This compute epoch has already been settled. |
| `WeightSumOverflow` | The weight source returned a set whose weights sum past `u128`. |

## Events

`Deposited`, `RequesterAdded`, `RequesterRemoved`, `PaymentReleased`, `RequesterCapSet`, `RequesterCapRemoved`, `DistributionEnabledChanged`, `StorageMinersPaid`, `MinerPaymentPaid`, `MinerPaymentCallerAdded`, `MinerPaymentCallerRemoved`, `ComputeMinersPaid`, `ComputeMinerPaymentPaid`.
