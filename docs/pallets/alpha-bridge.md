---
description: "Moves value between Bittensor and Hippius: Alpha on Bittensor, hALPHA on Hippius."
---

# AlphaBridge Pallet

Moves value between Bittensor and Hippius: Alpha on Bittensor, hALPHA on Hippius.

To move tokens, use the [Token Bridge](/use/bridge).

- **Any account** can call `withdraw`. It burns hALPHA on Hippius, and guardians release Alpha on Bittensor. The minimum is 15 hALPHA (December 2026; stored in `MinWithdrawalAmount`).
- In the other direction you deposit on Bittensor. Guardians confirm the deposit with `attest_deposit`, and hALPHA is minted once 3 of them agree (`ApproveThreshold`).
- All other calls are for guardians, whitelisted accounts or root.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `withdraw` | `amount` | User burns hAlpha to initiate a withdrawal to Bittensor hAlpha is burned immediately - no escrow. |
| `attest_deposit` | `request_id`, `recipient`, `amount`, `nonce` | Guardian attests a deposit (first attestation creates the record) When guardians observe a deposit_request on Bittensor, they call this to vote for crediting hAlpha. |
| `cleanup_deposit` | `deposit_id` | Guardian can cleanup a finalized deposit after TTL |
| `cleanup_withdrawal_request` | `request_id` | Guardian can cleanup a withdrawal request after TTL (no status check for source records) |
| `propose_staking_reward_transfer` | `amount` | A whitelisted account proposes a staking reward transfer to be distributed to stakers. |
| `attest_staking_reward_transfer` | `staking_reward_transfer_id` | Guardian votes to approve a pending staking reward transfer Once threshold is reached, rewards are automatically minted to the staking pot Caller must be in `RewardBridgeWhitelist` to attest staking reward transfers Note: If finalization fails (e.g., global cap exceeded), the entire extrinsic rolls back including the vote. |
| `admin_cancel_staking_reward_transfer` | `staking_reward_transfer_id` | Admin cancels a staking reward transfer that is stuck (Pending but not reaching threshold) |
| `cleanup_staking_reward_transfer` | `staking_reward_transfer_id` | Guardian can cleanup a finalized staking reward transfer after TTL |
| `set_guardians_and_threshold` | `guardians`, `approve_threshold` | Atomically set the guardian set and threshold (sudo/root only) |
| `pause` | none | Pause the bridge (sudo/root only) |
| `unpause` | none | Unpause the bridge (sudo/root only) |
| `set_global_mint_cap` | `cap` | Set the global mint cap (sudo/root only) |
| `set_cleanup_ttl` | `ttl_blocks` | Admin sets the cleanup TTL (in blocks) |
| `set_min_withdrawal_amount` | `amount` | Admin sets the minimum withdrawal amount |
| `add_reward_bridge_whitelist` | `account` | Admin adds an address to reward bridge whitelist |
| `remove_reward_bridge_whitelist` | `account` | Admin removes an address from reward bridge whitelist |
| `set_max_mint_per_era` | `max_amount` | Set the maximum hAlpha that can be minted per era This is a security limit to prevent sudden large mints that could destabilize staking rewards. |
| `admin_cancel_deposit` | `request_id`, `reason` | Admin cancels a deposit that is stuck (Pending but not reaching threshold) |
| `admin_fail_withdrawal_request` | `request_id` | Admin marks a withdrawal request as failed and manually mints hAlpha back This restores the hAlpha that was burned during withdraw(). |
| `admin_manual_mint` | `recipient`, `amount`, `deposit_id` | Admin manually mints hAlpha to a recipient (for emergency recovery) WARNING: This mints new hAlpha that wasn't part of a deposit flow. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`Guardians`, `ApproveThreshold`, `GlobalMintCap`, `TotalMintedByBridge`, `Paused`, `Deposits`, `StakingRewardTransfers`, `NextStakingRewardTransferNonce`, `MaxMintPerEra`, `EraMintedAmount`, `LastTransferEra`, `RewardBridgeWhitelist`, `WithdrawalRequests`, `NextWithdrawalRequestNonce`, `CleanupTTLBlocks`, `MinWithdrawalAmount`.

## Errors

| Error | Meaning |
|---|---|
| `NotGuardian` | Caller is not a guardian |
| `AlreadyVoted` | Guardian has already voted on this deposit |
| `InsufficientBalance` | User has insufficient hAlpha balance |
| `CapExceeded` | Minting would exceed the global mint cap |
| `BridgePaused` | Bridge is currently paused |
| `DepositNotFound` | Deposit not found |
| `WithdrawalRequestNotFound` | Withdrawal request not found |
| `InvalidStatus` | Invalid status for this operation |
| `ThresholdTooLow` | Threshold cannot be zero |
| `ThresholdTooHigh` | Threshold exceeds guardian count |
| `TooManyGuardians` | Too many guardians provided |
| `AmountConversionFailed` | Failed to convert between numeric balance types |
| `MintFailed` | Failed to mint tokens |
| `ArithmeticOverflow` | Arithmetic overflow |
| `DepositAlreadyCompleted` | Deposit already completed |
| `WithdrawalRequestAlreadyFinalized` | Withdrawal request already completed or failed |
| `AmountTooSmall` | Amount must be greater than zero |
| `AccountingUnderflow` | Accounting underflow - indicates a bug |
| `RecordNotFinalized` | Record is not finalized (not Completed or Cancelled) |
| `TTLNotExpired` | TTL has not expired yet |
| `InvalidTTL` | TTL must be greater than zero |
| `InvalidRequestId` | Recomputed request ID does not match the provided one |
| `AmountNotBridgeable` | Withdrawal amount must be divisible by the conversion factor (no dust) |
| `StakingRewardTransferNotFound` | Staking reward transfer request not found |
| `StakingRewardTransferAlreadyVoted` | Guardian has already voted on this staking reward transfer |
| `StakingRewardTransferAlreadyCompleted` | Staking reward transfer already completed |
| `NotWhitelisted` | Caller is not whitelisted to bridge rewards |
| `EraLimitExceeded` | Minting would exceed the per-era limit |

## Events

`DepositAttested`, `DepositCompleted`, `DepositCancelled`, `WithdrawalRequestCreated`, `WithdrawalRequestFailed`, `AdminManualMint`, `Paused`, `Unpaused`, `GlobalMintCapUpdated`, `GuardiansUpdated`, `MinWithdrawalAmountUpdated`, `DepositCleanedUp`, `WithdrawalRequestCleanedUp`, `CleanupTTLUpdated`, `StakingRewardTransferAttested`, `StakingRewardTransferCompleted`, `StakingRewardTransferCancelled`, `StakingRewardTransferCleanedUp`, `RewardBridgeWhitelistAdded`, `RewardBridgeWhitelistRemoved`, `MaxMintPerEraUpdated`.
