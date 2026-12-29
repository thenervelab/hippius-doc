---
description: "The storage network on chain: which miners belong to which family, where data is placed, how each miner performs, and the family weights that decide storage rewards."
---

# Arion Pallet

The storage network on chain: which miners belong to which family, where data is placed, how each miner performs, and the family weights that decide [storage rewards](/learn/weights).

## Who can call what

| Who | Calls |
|---|---|
| Family account | `register_child`, `deregister_child`, `claim_unbonded` |
| Validator backend | `submit_crush_map`, `submit_miner_stats`, `submit_node_quality`, `submit_attestations`, `submit_attestation_commitment`, file size updates |
| Admin accounts | Deposit and lockup settings, wardens, pruning |
| Root | `set_admin_accounts` |

To run a miner, follow [Arion Miner Setup](/earn/arion/running-miner).

## Families and children

A **family** is an account with a node on the [Registration pallet](/pallets/registration). A **child** is one miner. To register a child:

1. The family adds the child account as a proxy (`proxy.add_proxy`, type `NonTransfer`).
2. The miner signs `("ARION_NODE_REG_V1", family, child, node_id, nonce)`, SCALE-encoded, with its Ed25519 node key. `nonce` comes from `NodeIdNonce`.
3. The family submits `register_child`.

## Limits and deposits

Read from the live chain in December 2026:

| Setting | Value | Where to check |
|---|---|---|
| Families | 600 of 600 in use | `FamilyCount`, constant `MaxFamilies` |
| Active children | 680 of 1,000 in use | `TotalActiveChildren`, constant `MaxChildrenTotal` |
| Children per family | 35 | constant `MaxChildrenPerFamily` |
| Children without a deposit | 1 per family, once | `FreeChildSlotsPerFamily` |
| Base deposit | 50,000 hALPHA | `BaseChildDepositValue` |
| Next deposit | 50,000 hALPHA | `GlobalNextDeposit` |
| Deposit change | Doubles with each paid registration, halves every 14,400 blocks (24 hours) | constant `GlobalDepositHalvingPeriodBlocks` |
| Cooldown after deregistering | 7,200 blocks (12 hours) | constant `UnregisterCooldownBlocks` |
| Unbonding of the deposit | 100,800 blocks (7 days) | constant `UnbondingPeriodBlocks` |
| Attestations kept | 168 buckets | constant `AttestationRetentionBuckets` |

## Calls

| Call | Arguments | Description |
|---|---|---|
| `submit_crush_map` | `epoch`, `params`, `miners` | Publish a new CRUSH map for a specific epoch. |
| `submit_miner_stats` | `bucket`, `updates`, `network_totals` | Submit aggregated miner stats updates for the current reporting bucket. |
| `set_miner_price` | `price_usd_per_gb_block` | Set the price paid to miners, in USD per GiB of raw shard data per block (fixed-point, 18 decimals). |
| `register_child` | `family`, `child`, `node_id`, `node_sig` | Register a child node under a family. |
| `deregister_child` | `child` | Deregister a child node. |
| `force_deregister_child` | `child` | Force deregister a child node. |
| `claim_unbonded` | `child` | Claim (unbond) the deposit for a deregistered child after the unbonding period. |
| `submit_node_quality` | `bucket`, `updates` | Submit validator-observed per-node quality metrics and let the pallet compute the final node + family weights. |
| `submit_attestations` | `bucket`, `attestations` | Submit warden proof-of-storage attestations. |
| `submit_attestation_commitment` | `epoch`, `arion_content_hash`, `attestation_merkle_root`, `warden_pubkey_merkle_root`, `attestation_count` | Submit an attestation commitment for third-party verification. |
| `set_lockup_enabled` | `enabled` | Admin only. Enable/disable registration lockup (reserve/unbond). |
| `set_base_child_deposit` | `deposit` | Admin only. Set the base deposit price (floor for the global fee curve). |
| `set_free_child_slots_per_family` | `slots` | Admin only. Set how many fee-free child registrations each family gets before the global paid curve. |
| `register_warden` | `warden_pubkey` | Admin only. Register a warden authorized to submit attestations. |
| `deregister_warden` | `warden_pubkey` | Admin only. Deregister a warden, preventing future attestation submissions. |
| `prune_attestation_buckets` | `before_bucket`, `max_buckets` | Prune old attestation buckets to prevent unbounded storage growth. |
| `update_user_file_size` | `account_id`, `file_size`, `file_count` | Update the total file size for a user.. |
| `update_multiple_user_file_sizes` | `updates` | Update multiple user file sizes in a single call.. |
| `prune_historical_crush_epochs` | `start_epoch`, `count` | Remove stale CRUSH map + attestation commitment entries for epochs `start_epoch`.. in batches. |
| `prune_stale_node_weights` | `min_stale_buckets`, `max_children`, `max_scan` | Remove stale per-child node weight/quality entries left behind by children that are no longer `Active` (legacy deregistrations that predate automatic cleanup, expired unbondings, forced removals). |
| `set_admin_accounts` | `admins` | Replace the Arion admin account set (key rotation without an upgrade). |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`CurrentEpoch`, `EpochParams`, `EpochMiners`, `EpochRoot`, `CurrentStatsBucket`, `CurrentNetworkTotals`, `MinerStatsByUid`, `ChildMinerUid`, `MinerUidToChild`, `MinerStatsPruneCursor`, `NodeWeightPruneCursor`, `FamilyWeightPruneCursor`, `FamilyRecomputeCursor`, `MinerPriceUsdPerGbBlock`, `MinerAccruals`, `FamilyArrears`, `LastSettlementBlock`, `CurrentAttestationBucket`, `AttestationsByBucket`, `EpochAttestationCommitments`, `RegisteredWardens`, `ActiveWardenCount`, `LockupEnabled`, `BaseChildDepositValue`, `FamilyCount`, `FamilyUsedFreeSlot`, `FamilyFreeSlotsUsed`, `FreeChildSlotsPerFamily`, `FamilyActiveChildren`, `TotalActiveChildren`, `GlobalNextDeposit`, `GlobalLastPaidRegistrationBlock`, `ChildRegistrations`, `NodeIdToChild`, `NodeIdNonce`, `ChildCooldownUntil`, `NodeIdCooldownUntil`, `FamilyChildren`, `AdminAccounts`, `CurrentWeightBucket`, `NodeWeightByChild`, `NodeWeightLastBucket`, `NodeQualityByChild`, `FamilyWeightRaw`, `FamilyWeight`, `FamilyFirstSeenBucket`, `UserTotalFilesSize`, `UserTotalFilesCount`.

## Errors

| Error | Meaning |
|---|---|
| `TooManyAdminAccounts` | More admin accounts than `MAX_ADMIN_ACCOUNTS`. |
| `EmptyAdminAccounts` | The admin account set must not be empty (that would lock out every admin call). |
| `EpochRegression` | Epoch is not strictly increasing. |
| `EpochAlreadyExists` | Epoch already exists. |
| `MinerListNotSortedOrNotUnique` | Miner list must be sorted by uid and unique. |
| `TooManyMiners` | Too many miners. |
| `TooManyStatsUpdates` | Too many stats updates in one call. |
| `StatsBucketRegression` | Stats bucket regression. |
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
| `MinerNotRegistered` | CRUSH map includes a miner that is not registered (when enforcement is enabled). |
| `WeightBucketRegression` | Weight bucket regression. |
| `TooManyNodeWeightUpdates` | Too many node weight updates. |
| `AttestationBucketRegression` | Attestation bucket regression. |
| `TooManyAttestations` | Too many attestations in one call. |
| `AttestationBucketFull` | Attestation list is full for this bucket. |
| `InvalidAttestationSignature` | Invalid attestation signature. |
| `AttestationCommitmentAlreadyExists` | Attestation commitment already exists for this epoch. |
| `InvalidContentHashLength` | Invalid content hash length (expected 32 bytes for BLAKE3). |
| `WardenAlreadyRegistered` | Warden is already registered. |
| `WardenNotRegistered` | Warden is not registered. |
| `UnregisteredWarden` | Attestation submitted by unregistered warden. |
| `PruningWithinRetentionPeriod` | Cannot prune buckets within retention period. |
| `DuplicateAttestation` | Same attestation (identical Ed25519 signature) already in this bucket or repeated in the batch. |
| `PartialUnreserve` | Reserved balance was lower than expected; full deposit could not be unreserved. |
| `CrushEpochPruningDisabled` | `EpochCrushMapRetention` is zero; historical CRUSH epoch pruning is disabled. |
| `InvalidCrushEpochPruneBatch` | Batch size for `prune_historical_crush_epochs` is zero or exceeds the configured cap. |
| `CrushEpochPruneStartBeyondCutoff` | `start_epoch` is already past the stale cutover; no stale epochs to remove from this start. |
| `InvalidAttestationPruneBatch` | `max_buckets` for `prune_attestation_buckets` is zero or exceeds `Config::MaxAttestationBucketsPrunePerCall`. |
| `FreeChildSlotsPerFamilyTooLarge` | `free_child_slots_per_family` exceeds `Config::MaxChildrenPerFamily`. |
| `InvalidNodeWeightPruneBatch` | Batch/staleness parameters for `prune_stale_node_weights` are out of bounds. |
| `NotTrustedValidator` | Only the Hippius-operated validators (`pallet_utils::TRUSTED_VALIDATORS`) may change another account's rows. |

Also: `NodeNotRegistered`, `InvalidNodeType`, `FamilyNotFound`, `EmptyAttestations`.

## Events

`CrushMapPublished`, `MinerStatsUpdated`, `AttestationsSubmitted`, `AttestationCommitmentSubmitted`, `ChildRegistered`, `ChildDeregistered`, `ChildUnbonded`, `NodeWeightsUpdated`, `FamilyWeightsComputed`, `LockupEnabledSet`, `BaseChildDepositSet`, `FreeChildSlotsPerFamilySet`, `WardenRegistered`, `WardenDeregistered`, `AttestationBucketsPruned`, `CrushEpochsPruned`, `StaleNodeWeightsPruned`, `UserStatsUpdated`, `UserFilesUpdated`, `UserStorageUsageUpdated`, `MinerPriceSet`, `MinerPaymentSettled`, `FamilyPaid`, `MinerPaymentSkipped`, `MinerAccrualForfeited`, `MinerUidBound`, `MinerUidReassigned`, `AdminAccountsSet`.
