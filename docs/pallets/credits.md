---
description: "Keeps every account's credit balance, the alpha price used to buy credits, and referral codes."
---

# Credits Pallet

Keeps every account's credit balance, the alpha price used to buy credits, and referral codes.

- **Any account** can call `create_referral_code` and `change_referral_code`.
- All other calls are for root or credit authorities. To read a balance, use the RPC method [`get_free_credits`](/blockchain/api).
- Credits are bought with `buy_credits` on the [Marketplace pallet](/pallets/marketplace).

## Calls

| Call | Arguments | Description |
|---|---|---|
| `add_authority` | `authority` | Add a new authority account (only callable by sudo) |
| `remove_authority` | `authority` | Remove an authority account (only callable by sudo) |
| `burn` | `who`, `amount` | Burn credits (only callable by authority accounts) |
| `create_referral_code` | none | Create a referral code for your account. |
| `change_referral_code` | none | Replace your referral code with a new one. |
| `fulfill_locked_credits` | `locked_credit_id`, `account_id`, `tx_hash` | Mark a locked credit as fulfilled by providing a transaction hash |
| `set_lock_period` | `start_block`, `end_block` | Set the block range in which credits can be locked. |
| `set_min_lock_amount` | `amount` | Set the minimum lock amount (only callable by authorized accounts) |
| `set_alpha_price` | `price` | Set the alpha price (only callable by authorized accounts) |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`Authorities`, `TotalReferralCodes`, `TotalSucessfullCreditsTransfers`, `LastReferralCreationBlock`, `ReferralCodeNonce`, `ReferralCodes`, `ReferredUsers`, `TotalCreditsPurchased`, `AlphaBalances`, `FreeCredits`, `CurrentLockPeriod`, `AlphaPrice`, `MinLockAmount`, `LockedCredits`, `AlphaPriceUpdatedAt`.

## Errors

| Error | Meaning |
|---|---|
| `ReferralCodeCooldown` | You created a code too recently. |

Also: `NoneValue`, `StorageOverflow`, `InsufficientFreeCredits`, `UserNotFound`, `InsufficientLockedCredits`, `NotAuthorized`, `AuthorityAlreadyExists`, `AuthorityNotFound`, `InvalidConversionAmount`, `InsufficientBalance`, `ConversionFailed`, `InvalidReferralCode`, `NoReferralCodeUsed`, `InvalidRefferalOwner`, `CreditAlreadyFulfilled`, `LockedCreditNotFound`, `OutsideLockPeriod`, `NoActiveLockPeriod`, `InvalidLockPeriod`, `MinLockAmountNotSet`, `InsufficientLockAmount`, `InsufficientAlphaBalance`.

## Events

`MintedAccountCredits`, `BurnedAccountCredits`, `AuthorityAdded`, `AuthorityRemoved`, `ConvertedToCredits`, `CreditLocked`, `CreditFulfilled`, `AlphaPriceSet`, `MinLockAmountSet`, `ConvertedToAlpha`, `IncreasedUserBalance`.
