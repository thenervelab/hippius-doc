---
description: "Keeps a copy of Bittensor subnet 75: which accounts are registered there, and their dividends. The Registration pallet uses it to decide who may register a node."
---

# Metagraph Pallet

Keeps a copy of Bittensor subnet 75: which accounts are registered there, and their dividends. The Registration pallet uses it to decide who may register a node.

Validators submit the data, and root manages the validator whitelist. There is nothing for end users to call.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `submit_hot_keys_info` | `hot_keys`, `dividends` | Submit the list of subnet accounts and dividends. |
| `set_stored_dividends` | `dividends` | Set the stored dividends. |
| `sudo_add_whitelisted_validator` | `validator` | Add a whitelisted validator |
| `sudo_remove_whitelisted_validator` | `validator` | Remove a whitelisted validator |
| `sudo_set_whitelisted_validators` | `validators` | Set the entire whitelisted validators list |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`UIDs`, `ValidatorSubmissions`, `WhitelistedValidators`, `ValidatorTrustPoints`, `StoredDividends`.

## Errors

| Error | Meaning |
|---|---|
| `NoneValue` | Value not found |
| `StorageOverflow` | Storage overflow |
| `SigningError` | Error during signing |
| `InvalidSignature` | Invalid signature |
| `InvalidUIDFormat` | Invalid UID format |
| `DecodingError` | Error decoding hex |

Also: `ValidatorAlreadyWhitelisted`, `ValidatorNotWhitelisted`, `NotWhitelistedValidator`, `NodeNotRegistered`, `InvalidNodeType`.

## Events

`HotKeysUpdated`, `SignedPayloadProcessed`, `StorageUpdated`, `ValidatorTrustUpdated`, `WhitelistedValidatorAdded`, `WhitelistedValidatorRemoved`, `WhitelistedValidatorsSet`.
