---
description: "The compute network on chain: compute nodes and their families, prices, stake, audits and the weights for compute rewards."
---

# ComputeScoring Pallet

The compute network on chain: compute nodes and their families, prices, stake, audits and the weights for compute rewards.

Compute registration is in private beta. Use the [provider dashboard](/operators/getting-started), which builds these transactions for you.

- **Family accounts** can call `register_child`, `deregister_child` and `claim_unbonded`. **Node operators** can call `announce_price_change`, and anyone can call `apply_price_change` when it is due.
- `top_up_stake`, `request_unstake` and `claim_unstaked` exist, but the stake layer is off, so no stake is needed.
- All other calls are for admins, validators or the audit system.

Live settings in December 2026: no registration deposit (`LockupEnabled` is off), prices between 5,000 and 15,000 µUSD per unit-hour, a change of at most 1.5 times, 14,400 blocks (24 hours) of notice, and 7,200 blocks (12 hours) between changes.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `register_child` | `family`, `child`, `node_id`, `node_sig` | Register a child node under a family. |
| `deregister_child` | `child` | Deregister a child node. |
| `force_deregister_child` | `child` | Force deregister a child node: callable directly by a registered validator. |
| `claim_unbonded` | `child` | Claim (unbond) the deposit for a deregistered child after the unbonding period. |
| `submit_audit_stats` | `view`, `signed` | Submit an audit-VM-signed compute-served aggregate. |
| `set_audit_vm_pubkey` | `node_id`, `pubkey` | Admin placeholder: bind an Ed25519 audit-VM public key to a `node_id`. |
| `set_kbs_attestation_pubkey` | `pubkey` | Add an Ed25519 KBS L0 verifying key to the `KbsAttestationPubkeys` allowlist. |
| `remove_kbs_attestation_pubkey` | `pubkey` | Remove an Ed25519 KBS L0 verifying key from the allowlist: e.g. for key rotation or a compromised L0 key. |
| `submit_live_attestation` | `view`, `signed` | Accept one KBS-signed live attestation for a running tenant CVM. |
| `vali_submit_epoch_close` | `epoch`, `status_updates` | Close the current epoch. |
| `set_vali_submitter` | `who` | Root only. Set the account allowed to close epochs. |
| `set_lockup_enabled` | `enabled` | Admin only. Turn registration deposits on or off. |
| `set_base_child_deposit` | `deposit` | Admin only. Set the base deposit price (floor for the global fee curve). |
| `set_free_child_slots_per_family` | `slots` | Admin only. Set the number of fee-free registrations per family. |
| `set_stake_enabled` | `enabled` | Admin only. Enable/disable the stake-eligibility layer. |
| `set_alpha_per_usd` | `spot` | Admin/oracle: post the native-coin USD price (fixed-point `alpha_per_usd × 1e6`) and advance the asymmetric EMA. |
| `set_stake_usd_per_child` | `usd` | Admin only. Set the USD value-at-risk per active child that `register_child` demands collateral for while the stake layer is enabled. |
| `set_oracle_guards` | `max_deviation_permille`, `max_age_blocks` | Admin only. Tune the oracle guard rails: the max spot deviation from the EMA (per-mille) and the max age of the last post before the stake gate fails closed. |
| `set_stake_floor` | `floor` | Admin only. Set the minimum stake floor (cold-start entry ticket). |
| `set_ema_permille` | `down`, `up` | Admin only. Set the asymmetric-EMA smoothing factors (per-mille, `1..=1000`). |
| `top_up_stake` | `amount` | Staker: reserve additional native collateral. |
| `request_unstake` | `amount` | Staker: begin unbonding `amount` of active stake. |
| `claim_unstaked` | none | Staker: release fully-unbonded stake. |
| `set_slashing_enabled` | `enabled` | Admin only. Enable/disable slashing (global kill-switch). |
| `set_slash_beneficiary` | `beneficiary` | Admin only. Set the slash beneficiary (`None` ⇒ burn slashed funds). |
| `slash_stake` | `owner`, `amount`, `reason` | Authority: slash `owner`'s stake for a proven breach. |
| `announce_price_change` | `node_id`, `new_price` | Node operator: announce a price change. |
| `apply_price_change` | `node_id` | Permissionless: materialise a node's due price change on-chain (consumers already see it via `effective_price`; this makes the canonical storage + event). |
| `set_price_bounds` | `floor`, `ceiling` | Admin only. Set the price floor/ceiling. |
| `set_price_change_policy` | `min_interval`, `notice`, `max_numer`, `max_denom` | Admin only. Set the price-change policy: minimum interval, notice window, and the max per-step ratio (`numer/denom`, `≥ 1`). |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`CurrentEpoch`, `MinerStatuses`, `EpochWeights`, `MaxEpochWeightPerNode`, `EpochCloseBlock`, `EpochHistoryRetention`, `EpochPruneWatermark`, `ValiSubmitter`, `AuditVmPubkeyByNode`, `LastAggregateHashByNode`, `KbsAttestationPubkeys`, `LastLiveAttestation`, `LiveAttestationCount`, `LockupEnabled`, `BaseChildDepositValue`, `FamilyCount`, `FamilyUsedFreeSlot`, `FamilyFreeSlotsUsed`, `FreeChildSlotsPerFamily`, `TotalActiveChildren`, `GlobalNextDeposit`, `GlobalLastPaidRegistrationBlock`, `ChildRegistrations`, `NodeIdToChild`, `NodeIdNonce`, `ChildCooldownUntil`, `PriceMagnitudeAnchor`, `NodeIdCooldownUntil`, `FamilyChildren`, `MaxOracleDeviationPermille`, `AlphaPerUsdLastPostBlock`, `MaxOracleAgeBlocks`, `StakeUsdPerChild`, `StakeEnabled`, `AlphaPerUsdSpot`, `AlphaPerUsdEma`, `EmaDownPermille`, `EmaUpPermille`, `StakeFloor`, `StakedAmount`, `StakeUnbonding`, `SlashingEnabled`, `SlashBeneficiary`, `SlashRecord`, `MinerPrice`, `PendingPriceChange`, `LastPriceChangeBlock`, `PriceFloor`, `PriceCeiling`, `PriceChangeNoticeBlocks`, `MinPriceChangeIntervalBlocks`, `MaxPriceChangeNumer`, `MaxPriceChangeDenom`.

## Errors

| Error | Meaning |
|---|---|
| `FamilyNotRegistered` | Family is not registered (per `FamilyRegistry` hook). |
| `ProxyVerificationFailed` | Proxy verification failed (per `ProxyVerifier` hook). |
| `TooManyFamilies` | Too many families. |
| `TooManyChildrenTotal` | Too many active children total. |
| `TooManyChildrenInFamily` | Too many active children in this family. |
| `ChildAlreadyRegistered` | Child is already registered. |
| `ChildNotRegistered` | Child is not registered. |
| `ChildInCooldown` | Child is in cooldown. |
| `NodeIdAlreadyRegistered` | Node id is already registered. |
| `NodeIdInCooldown` | Node id is in cooldown. |
| `InvalidNodeSignature` | Invalid node signature. |
| `ChildNotActive` | Child is not currently active (cannot be deregistered). |
| `NotUnbonding` | Child is not in unbonding state. |
| `UnbondingNotReady` | Unbonding not finished yet. |
| `InsufficientDeposit` | Failed to reserve required deposit. |
| `PartialUnreserve` | Reserved balance was lower than expected; full deposit could not be unreserved. |
| `FreeChildSlotsPerFamilyTooLarge` | `free_child_slots_per_family` exceeds `Config::MaxChildrenPerFamily`. |
| `NodeNotRegistered` | Raised by `submit_audit_stats` when the aggregate's `node_id` isn't registered in the `T::Registration` provider, AND by `force_deregister_child` when the caller's account has no registration record at all (vs the distinct `NotAValidator` variant for accounts that ARE registered but as a non-Validator node type). |
| `NotAValidator` | `force_deregister_child`: the caller IS a registered owner but their primary node is NOT a `pallet_registration::NodeType::Validator`. |
| `AggregateChainGenesisMismatch` | `AggregateView.chain_genesis` doesn't match `T::ComputeChainGenesis::get()`. |
| `AggregatePalletInstanceMismatch` | `AggregateView.pallet_instance` doesn't match `T::ComputePalletInstance::get()`. |
| `AggregateEpochMismatch` | `AggregateView.epoch` doesn't match `CurrentEpoch::get()`. |
| `AggregatePrevHashMismatch` | `AggregateView.prev_aggregate_hash` doesn't match the stored last-aggregate-hash for this node. |
| `AggregateExpired` | `AggregateView.expiry` is in the past relative to the chain's Unix-time source. |
| `AggregateIntervalInverted` | `AggregateView.interval_end < interval_start`. |
| `AuditVmPubkeyNotRegistered` | `AggregateView.node_id` has no registered audit-VM pubkey in `AuditVmPubkeyByNode`. |
| `InvalidAggregateSignature` | Ed25519 verification of `signed.sig` over `signed.body` failed. |
| `EmptyAggregateBody` | `signed.body` is empty. |
| `AggregateBodyViewMismatch` | `signed.body` is not the canonical-CBOR encoding of the submitted `view`: the signature therefore covers different facts than the ones this call would act on. |
| `EpochRegression` | `epoch` is not strictly increasing relative to the stored `CurrentEpoch`. |
| `EpochWeightTooLarge` | A submitted epoch weight exceeds `MaxEpochWeightPerNode`. |
| `DuplicateNodeInBatch` | Duplicate `node_id` inside a single `vali_submit_epoch_close` batch: the validator MUST dedupe before submission so a single transaction can't double-write `EpochWeights[epoch][node]`. |
| `EmptyLiveAttestationBody` | `signed.body` is empty. |
| `LiveAttestationChainGenesisMismatch` | `view.chain_genesis` doesn't match `T::ComputeChainGenesis::get()`. |
| `LiveAttestationPalletInstanceMismatch` | `view.pallet_instance` doesn't match `T::ComputePalletInstance::get()`. |
| `LiveAttestationEpochMismatch` | `view.epoch` doesn't match `CurrentEpoch::get()`. |
| `LiveAttestationExpired` | `view.expiry_unix` is at-or-before the chain's Unix timestamp. |
| `LiveAttestationWindowInverted` | `view.verified_at_unix < view.observed_at_unix`. |
| `LiveAttestationSeqMismatch` | `view.attestation_seq` is not exactly `LastLiveAttestation.attestation_seq + 1` (or `1` for the very first attestation of a VM). |
| `LiveAttestationPrevHashMismatch` | `view.prev_attestation_hash` doesn't match the stored `LastLiveAttestation.body_hash` (or the all-zero sentinel for the genesis attestation). |
| `LiveAttestationKbsNotAllowed` | `view.signer_pubkey` is not in the `KbsAttestationPubkeys` allowlist. |
| `InvalidLiveAttestationSignature` | Ed25519 verification of `signed.sig` over `signed.body` (against `view.signer_pubkey`) failed. |
| `MalformedLiveAttestationBody` | `signed.body` did not decode as a canonical-CBOR `LiveAttestation` (hippius-types schema). |
| `LiveAttestationBodyViewMismatch` | The decoded `signed.body` disagrees with the submitted `view` on at least one field this call acts on. |
| `KbsAttestationPubkeyAlreadyAllowed` | The KBS L0 pubkey is already in the allowlist (admin `set_kbs_attestation_pubkey`). |
| `KbsAttestationPubkeyNotAllowed` | The KBS L0 pubkey is not in the allowlist (admin `remove_kbs_attestation_pubkey`). |
| `KbsAttestationPubkeysFull` | The allowlist is full at the configured `T::MaxKbsAttestationPubkeys` bound. |
| `InvalidPrice` | `set_alpha_per_usd` was called with a zero price. |
| `OracleDeviationTooLarge` | The posted spot deviates from the current EMA by more than `MaxOracleDeviationPermille`. |
| `InsufficientStakeForRegistration` | Registration requires more staked collateral than the family holds (`StakeEnabled` + `StakeUsdPerChild`, R2). |
| `InvalidEmaFactor` | An EMA per-mille factor was 0 or > 1000. |
| `ZeroStake` | A stake amount was zero. |
| `InsufficientBalanceForStake` | The caller's free balance can't cover the requested stake. |
| `InsufficientStake` | The caller's active stake is less than the requested unstake. |
| `NoStakeUnbonding` | No pending stake unbond exists for the caller. |
| `NotNodeOperator` | The caller is not the registered operator of the node. |
| `PriceOutOfBounds` | The proposed price is outside `[PriceFloor, PriceCeiling]`. |
| `PriceChangeTooLarge` | The price change exceeds the allowed per-step magnitude. |
| `PriceBoundsNotConfigured` | R12: no `PriceCeiling` is configured. |
| `PriceChangeTooSoon` | A price change was announced too soon after the previous one. |
| `InvalidPricePolicy` | An invalid price-change policy (bad ratio / zero denom). |
| `NoPriceChangeDue` | No pending price change is due for application. |

## Events

`ChildRegistered`, `ChildDeregistered`, `ChildUnbonded`, `LockupEnabledSet`, `ValiSubmitterSet`, `BaseChildDepositSet`, `FreeChildSlotsPerFamilySet`, `AuditStatsSubmitted`, `AuditVmPubkeySet`, `MinerStatusChanged`, `TerminalStatusChangeRejected`, `EpochClosed`, `EpochHistoryPruneBacklog`, `KbsAttestationPubkeyAdded`, `KbsAttestationPubkeyRemoved`, `LiveAttestationSubmitted`, `StakeEnabledSet`, `StakeUsdPerChildSet`, `OracleGuardsSet`, `AlphaPerUsdUpdated`, `StakeFloorSet`, `EmaPermilleSet`, `StakeToppedUp`, `StakeUnbondRequested`, `OwnerQuarantinedOnUnstake`, `StakeReleased`, `SlashingEnabledSet`, `SlashBeneficiarySet`, `Slashed`, `SlashSkippedDisabled`, `PriceChangeAnnounced`, `PendingPriceDiscarded`, `PriceChangeApplied`, `PriceBoundsSet`, `PriceChangePolicySet`.
