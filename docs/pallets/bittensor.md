---
description: "Calculates and submits miner weights to Bittensor from an off-chain worker."
---

# Bittensor Pallet

Calculates and submits miner weights to Bittensor from an off-chain worker.

It has no calls, events or storage of its own. Its switch is `WeightSubmissionEnabled` in the [Utils pallet](/pallets/utils), which is off at the moment. How weights work is explained in [How Weights & Rewards Work](/learn/weights).

## Errors

`NoneValue`, `StorageOverflow`, `SubmissionDisabled`.
