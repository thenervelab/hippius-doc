---
description: "Handles credits purchases, plans, usage billing and referral commissions on chain."
---

# Marketplace Pallet

Handles credits purchases, plans, usage billing and referral commissions on chain.

- **Any account** can call `buy_credits` to turn hALPHA into credits at the current `Credits.AlphaPrice`, while the switch `BuyCreditsEnabled` is on.
- All other calls are for root, the billing backend or whitelisted accounts. To buy a plan, use the [Console](https://console.hippius.com).

## Calls

| Call | Arguments | Description |
|---|---|---|
| `set_package_suspension` | `plan_id`, `is_suspended` | Set the `is_suspended` field for a specific package. |
| `add_new_plan` | `plan_name`, `plan_description`, `plan_technical_description`, `price`, `is_storage_plan`, `is_s3_plan`, `storage_limit` | Add a new plan. |
| `set_plan_price` | `plan_id`, `new_price` | Set the price of an existing plan. |
| `update_plan` | `plan_id`, `plan_name`, `plan_description`, `plan_technical_description`, `storage_limit` | Update the descriptive fields of an existing plan. |
| `remove_plan` | `plan_id` | Remove a plan from the catalogue. |
| `purchase_plan` | `owner`, `plan_ids`, `location_ids`, `selected_image_names`, `cloud_init_cids`, `pay_upfront` | Purchase one or more plans using points |
| `set_price_per_gb` | `price` | Set the price per GB-hour of Drive storage. |
| `set_s3_price_per_gb` | `price` | Price S3 storage per GB-hour separately from Drive. |
| `clear_s3_price_per_gb` | none | Drop the separate S3 rate, putting S3 back on the Drive price and keeping it there as that price moves. |
| `set_bandwidth_price` | `price` | Set the price per GB for storage |
| `retry_pending_sudo_refunds` | none | Retry any pending sudo refunds stuck in the bank. |
| `set_os_disk_image_url` | `os_name`, `url`, `name`, `description` | Set the image URL of an operating system for VMs. |
| `set_specific_miner_request_fee` | `fee` | Set the specific miner request fee |
| `deposit` | `account`, `credit_amount`, `alpha_amount`, `freeze_for_chargeback`, `code` | Credit an account after a payment. |
| `chargeback` | `batch_id` | Reverse a credit batch after a chargeback. |
| `set_sudo_key` | `new_sudo_key` | Replace the pallet admin key. |
| `sudo_set_storage_operations` | `enabled` | Enable or disable storage operations. |
| `sudo_set_purchase_plan_enabled` | `enabled` | Enable or disable purchase plan functionality. |
| `sudo_set_whitelist_canceller` | `account` | Root sets the dedicated subscription canceller address. |
| `sudo_remove_whitelist_canceller` | `account` | Root removes an account from the subscription canceller list. |
| `sudo_set_subscription_canceller` | `account` | Root sets the dedicated subscription canceller address. |
| `cancel_user_subscription` | `user`, `subscription_id` | Cancel a user's subscription (restricted to whitelisted callers). |
| `change_storage_plan` | `user`, `new_plan_id`, `selected_image_name`, `location_id`, `cloud_init_cid` | Move a user's active storage subscription onto a different storage plan: upgrade or downgrade - in one dispatch (restricted to whitelisted callers, same ACL as `purchase_plan` / `cancel_user_subscription`). |
| `change_s3_plan` | `user`, `new_plan_id`, `selected_image_name`, `location_id`, `cloud_init_cid` | Move a user's active S3 subscription onto a different S3 plan. |
| `update_user_file_usage` | `account_id`, `drive_file_size`, `drive_file_count`, `s3_file_size`, `s3_file_count` | Update the total Drive + S3 file size/count for a user. |
| `update_users_file_usage` | `updates` | Batch variant of `update_user_file_usage`. |
| `set_storage_price_per_miner` | `price` | Set the storage price used per miner. |
| `sudo_set_referral_commission_rate` | `rate_bps` | Root sets the referral commission rate in basis points (≤ 10_000). |
| `sudo_set_referral_bank_floor` | `floor` | Root sets the bank balance referral commissions must leave untouched (on top of backing/refund reserves). |
| `create_referral_codes_for` | `users` | Create referral codes on behalf of users. |
| `submit_compute_usage` | `period`, `rows` | Charge one closed hour of compute usage, for up to `MaxComputeUsageRowsPerCall` accounts. |
| `set_compute_billing_authorities` | `authorities` | Root replaces the list of accounts allowed to call `submit_compute_usage` and `settle_compute_arrears`. |
| `settle_compute_arrears` | `accounts` | Debit the full compute arrears of each listed account that can now cover them. |
| `set_compute_charge_caps` | `per_account_per_period`, `per_call` | Root sets the compute charge caps, in credits: the most one account may be charged for one period, and the most one `submit_compute_usage` call may accept across all its rows. |
| `buy_credits` | `alpha_amount`, `min_credits`, `code` | Buy credits with native tokens at `Credits.AlphaPrice`. |
| `sudo_set_buy_credits_enabled` | `enabled` | Root opens or closes `buy_credits`. |
| `submit_usage_v2` | `period`, `rows` | `submit_compute_usage` with an itemised breakdown per row: each row's `total` is split into `(UsageKind, amount)` lines, kinds strictly ascending, summing exactly to `total`. |
| `set_fee_kind_caps` | `kind`, `cap` | Root sets (`Some`) or removes (`None`) the caps on one fee kind. |
| `set_account_charge_cap` | `who`, `cap` | Root or a charge cap admin sets (`Some`) or removes (`None`) `who`'s own per-period cap on non-fee compute usage, in place of `MaxComputeChargePerAccountPerPeriod`. |
| `set_charge_cap_admins` | `admins` | Root replaces the list of accounts allowed to call `set_account_charge_cap` without root, at most `MAX_CHARGE_CAP_ADMINS`. |
| `set_max_account_charge_cap_override` | `max` | Root sets the highest override a charge cap admin may set with `set_account_charge_cap`. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`Plans`, `PricePerGbs`, `S3PricePerGbs`, `PricePerBandwidth`, `StorageLastChargedAt`, `UserAllSubscriptionPlans`, `OSDiskImageUrls`, `Batches`, `UserBatches`, `IsStorageOperationsEnabled`, `IsPurchasePlanEnabled`, `ReferralCommissionRateBps`, `ReferralBankFloor`, `AccruedReferralCommission`, `ReferralPayoutCursor`, `RepricingQueue`, `RepricingCursor`, `RepricedSoFar`, `LastSubscriptionCancelledAt`, `NextBatchId`, `CdnLocations`, `NextSubscriptionId`, `PointTransactions`, `NextTransactionId`, `BackupEnabledUsers`, `BackupDeleteRequests`, `SpecificMinerRequestFee`, `StoragePricePerMiner`, `UserTotalDriveFilesSize`, `UserTotalDriveFilesCount`, `UserTotalS3FilesSize`, `UserTotalS3FilesCount`, `SubscriptionCanceller`, `WhitelistedCallers`, `UserRequestsCount`, `SudoKey`, `TotalUndistributedBacking`, `UnbackedBatchAlpha`, `PendingSudoRefunds`, `LastMonthlySubscriptionChargeDay`, `DueAccounts`, `DueDayCursor`, `SubscriptionAnchorDay`, `BackfillCursor`, `BackfillDone`, `AlphaReleaseCursor`, `SpentBatchPruneCursor`, `SpentBatchPruneDone`, `HourlyChargeCursor`, `FullScanCursor`, `ComputeBillingAuthorities`, `ComputeUsageCharged`, `ComputeArrears`, `LastComputeBillingPeriod`, `ComputeUsagePruneFrom`, `MaxComputeChargePerAccountPerPeriod`, `MaxComputeChargePerCall`, `AccountChargeCapOverride`, `ChargeCapAdmins`, `MaxAccountChargeCapOverride`, `FeeCapConfig`, `FeeSpend`, `BuyCreditsEnabled`, `LastPurchaseBatch`.

## Errors

| Error | Meaning |
|---|---|
| `AlreadyHasActiveSubscription` | The account already holds an active subscription of the storage flavour being purchased: one Drive plan and one S3 plan at a time. |
| `NodeTypeDisabled` | New registrations of this node type are switched off. |
| `InvalidPlanForSubscription` | The plan does not match the user's active subscription |
| `NoSubscriptionFound` | No subscription found for the given user |
| `NotComputeBillingAuthority` | The caller is not in `ComputeBillingAuthorities`. |
| `TooManyComputeBillingAuthorities` | More than `MAX_COMPUTE_BILLING_AUTHORITIES` authorities. |
| `ComputeBillingPeriodNotClosed` | The period has not ended yet. |
| `ComputeBillingPeriodTooOld` | The period is more than `MaxComputeBillingLag` behind the current one. |
| `BuyCreditsDisabled` | `buy_credits` is switched off. |
| `BuyAmountTooLow` | `alpha_amount` is below `MinBuyAlpha`. |
| `AlphaPriceNotSet` | `Credits.AlphaPrice` has never been set. |
| `AlphaPriceStale` | `Credits.AlphaPrice` is older than `MaxAlphaPriceAge`, or predates `Credits.AlphaPriceUpdatedAt` and was never refreshed. |
| `ZeroCreditAmount` | `alpha_amount` is worth less than one credit unit at the current price. |
| `CreditAmountOverflow` | The credit amount, or the buyer's balance after it, does not fit in a `u128`. |
| `SlippageExceeded` | The current price would credit less than `min_credits`. |
| `ReferralCodeTooLong` | The referral code is longer than any code the chain issues. |
| `TooManyBatches` | The caller already holds `MaxBatchesPerBuyer` batches and none of them is a purchase batch that could be topped up. |
| `InvalidFeeCap` | A `FeeCap` with a zero `window_periods`. |
| `TooManyFeeKinds` | `MAX_FEE_KINDS` kinds already hold a `FeeCapConfig` entry. |
| `NotChargeCapAdmin` | The caller is neither root nor in `ChargeCapAdmins`. |
| `TooManyChargeCapAdmins` | More than `MAX_CHARGE_CAP_ADMINS` charge cap admins. |
| `CapOverrideAboveLimit` | A charge cap admin tried to set an override above `MaxAccountChargeCapOverride`. |
| `AdminIsBillingAuthority` | The same account would be both a charge cap admin and a compute billing authority, letting one stolen key raise the caps it bills against. |

Also: `NoneValue`, `NotSubscriptionOwner`, `SubscriptionNotFound`, `TooManySharedUsers`, `TooManyActiveSubscriptions`, `PlanAlreadyExists`, `InsufficientPermissions`, `CannotTransferToSelf`, `RecipientTooManySubscriptions`, `CannotModifyOwnerPermissions`, `CannotTransferInactiveSubscription`, `AlreadyHasAccess`, `NoExistingAccess`, `NotAuthorized`, `InsufficientBalance`, `PackageNotFound`, `SubscriptionNotActive`, `InvalidSubscriptionType`, `StorageLimitExceeded`, `StorageRequestNotFound`, `PlanNotFound`, `InvalidPlanType`, `PlanSuspended`, `InsufficientFreeCredits`, `LocationNotFound`, `InvalidPlanLimits`, `InvalidStorageReduction`, `InvalidSubscriptionUsage`, `ComputeResourceExceeded`, `NoActiveSubscription`, `BackupAlreadyEnabled`, `InvalidImageSelection`, `NodeNotRegistered`, `InvalidNodeType`, `InvalidPlanConfiguration`, `InvalidOSDiskImageUrl`, `StorageOperationsDisabled`, `PlanOperationDisabled`, `TooManyRequests`, `OperationNotAllowed`, `InvalidInput`, `UserNotFound`, `ResubscribeCooldownActive`, `SubscriptionCancellationNotAuthorized`, `WhitelistedCallerNotAuthorized`, `TooManyUpdates`.

## Events

`CdnLocationAdded`, `AutoRenewalUpdated`, `SubscriptionTransferred`, `TokensBurned`, `PackageSuspensionSet`, `PointTransactionRecorded`, `PlanPurchased`, `PricePerGbUpdated`, `S3PricePerGbUpdated`, `S3PricePerGbCleared`, `PricePerBandwidthUpdated`, `StorageSubscriptionCancelled`, `ComputeSubscriptionCancelled`, `BackupEnabled`, `BackupDisabled`, `OSDiskImageUrlSet`, `PlanPriceUpdated`, `PlanUpdated`, `PlanRemoved`, `SpecificMinerRequestFeeUpdated`, `BatchDeposited`, `CreditsConsumed`, `SubscriptionChargeFailed`, `StorageOperationsStatusChanged`, `PurchasePlanStatusChanged`, `StoragePricePerMinerUpdated`, `PerGbChargeFailed`, `ReferralCommissionPaid`, `ReferralCommissionSkipped`, `ReferralCommissionRateUpdated`, `ReferralBankFloorUpdated`, `ReferralCommissionAccrued`, `UserBackendFilesUpdated`, `ReferralCodeCreatedFor`, `ReferralCodesCreatedFor`, `WhitelistedCallerAdded`, `WhitelistedCallerRemoved`, `StoragePlanChanged`, `S3PlanChanged`, `PlanRepricingCompleted`, `ComputeBillingAuthoritiesSet`, `ComputeChargeCapsUpdated`, `ComputeUsageCharged`, `ComputeUsageChargeFailed`, `ComputeUsageDuplicate`, `ComputeUsageConflict`, `ComputeUsageRefused`, `ComputeUsageSubmitted`, `ComputeArrearsSettled`, `ComputeArrearsSettleFailed`, `CreditsBought`, `BuyCreditsStatusChanged`, `UsageCharged`, `UsageChargeFailed`, `FeeKindCapsUpdated`, `SubscriptionRenewed`, `SubscriptionRenewalFailed`, `AccountChargeCapUpdated`, `ChargeCapAdminsUpdated`, `MaxAccountChargeCapOverrideUpdated`.
