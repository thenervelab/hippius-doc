---
description: "Stores public details for an account: username, public keys and small public or private entries."
---

# AccountProfile Pallet

Stores public details for an account: username, public keys and small public or private entries.

Everything written here is visible to anyone who reads the chain. Encrypt private data before you store it.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `set_public_item` | `item` | Set a hex-encoded string in the public storage |
| `set_private_item` | `item` | Set a hex-encoded string in the private storage |
| `set_username` | `account`, `username` | Set a unique username for the user |
| `set_data_public_key` | `account`, `key` | Set the Data Public Key for an account |
| `set_message_public_key` | `account`, `key` | Set the public key others use to send you messages. |
| `force_update_account_profile` | `account`, `node_id`, `encryption_key` | Update the account profile for the user. |
| `set_account_profile` | `node_id`, `encryption_key`, `challenge_bytes`, `signature`, `public_key`, `node_id_hex` | Link a node ID and encryption key to your account, with a signature from the node. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`UserPublicStorage`, `AccountProfiles`, `UsedChallenges`, `DataPublicKeys`, `MessagePublicKeys`, `UserPrivateStorage`, `Usernames`, `AccountUsernames`.

## Errors

| Error | Meaning |
|---|---|
| `InvalidHexString` | The hex string provided is invalid. |
| `UsernameAlreadySet` | The account already has a username set. |
| `InvalidSignature` | Invalid signature |
| `InvalidChallenge` | Invalid challenge |
| `ChallengeExpired` | Challenge expired |
| `ChallengeReused` | Challenge reused |
| `PublicKeyMismatch` | Public key mismatch |
| `NodeIdMismatch` | Node ID mismatch |

Also: `UsernameAlreadyTaken`, `NodeNotRegistered`, `InvalidNodeType`.

## Events

`PublicItemSet`, `PrivateItemSet`, `UsernameSet`, `AccountProfileUpdated`, `DataPublicKeySet`, `AccountProfileSet`, `MessagePublicKeySet`.
