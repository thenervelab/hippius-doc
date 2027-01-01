---
description: "Links a node's identity to the account that owns it. A storage family needs a registration here before it can add miners on the Arion pallet."
---

# Registration Pallet

Links a node's identity to the account that owns it. A storage family needs a registration here before it can add miners on the [Arion pallet](/pallets/arion-pallet).

To register a node, follow [Registering in the Hippius Blockchain](/earn/register-in-blockchain). The tool in that guide builds the signed challenge for you.

- **Anyone with a node** can call `register_node_with_coldkey`. The node's **owner** can call `unregister_main_node` and `swap_node_owner`.
- `submit_deregistration_report` is for registered validators, and is switched off at the moment. All other calls are for root or authorities.

## How registration is checked

`register_node_with_coldkey` proves that the caller controls both the account and the node:

1. The signer must be `owner`.
2. `challenge_bytes` is a SCALE-encoded challenge with the domain `HIPPIUS::REGISTER::v1`, the owner, the chain's genesis hash, an expiry block and the hash of `node_id_hex`. Each challenge works once.
3. `main_sig` is an Ed25519 signature of the challenge by the node key, and `main_public_key` must match the peer ID.
4. `node_id` is the peer ID as text (`12D3KooW...`). `node_id_hex` is the same peer ID as its 38 raw bytes.
5. The owner must be on Bittensor subnet 75 with a matching role, must not be banned, and must not already have a node.
6. The node type must be enabled. `pay_in_credits` must be `false`.

:::note Storage nodes are not removed
`unregister_main_node` removes validator and compute nodes. For a `StorageMiner` it sets the status to `Degraded`, and the registration stays.
:::

## Calls

| Call | Arguments | Description |
|---|---|---|
| `force_register_coldkey_node` | `owner`, `node_type`, `node_id` | Root only. Register a node without proof. |
| `register_node_with_coldkey` | `node_type`, `node_id`, `pay_in_credits`, `owner`, `main_key_type`, `main_public_key`, `main_sig`, `challenge_bytes`, `node_id_hex` | Register your node. See [the checks](#how-registration-is-checked). |
| `set_node_status_to_degraded` | `node_id` | Root only. Mark a storage node as degraded. |
| `set_fee_charging` | `enabled` | Enable or disable fee charging |
| `set_node_type_fee_floor` | `node_type`, `fee` | Update the fee for a specific node type |
| `set_node_type_disabled` | `node_type`, `disabled` | Root only. Allow or block new registrations of a node type. |
| `force_unregister_coldkey_node` | `node_id` | Root only. Same effect as `unregister_main_node`, for any node. |
| `unregister_main_node` | `node_id` | Owner only. Remove a node, or mark a storage node as `Degraded`. |
| `swap_node_owner` | `node_id`, `new_owner` | Owner only. Move the node to an account that has no node yet. |
| `submit_deregistration_report` | `node_ids` | Validators only. Vote to remove nodes. |
| `set_account_ban_status` | `account`, `banned` | Ban or unban an account from registering nodes |
| `set_whitelisted_validators` | `validators` | Set the list of whitelisted validators. |
| `set_deregistration_enabled` | `enabled` | Toggle the de-registration switch (root only) |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`DisabledNodeTypes`, `ColdkeyNodeRegistration`, `ColdkeyNodeRegistrationV2`, `BannedAccounts`, `ValidatorWhitelistEnabled`, `NodeLastDeregisteredAt`, `WhitelistedValidators`, `NodeRegistration`, `ReportSubmissionCount`, `TemporaryDeregistrationReports`, `FeeChargingEnabled`, `CurrentNodeTypeFee`, `LastRegistrationBlock`, `UsedChallenges`, `Libp2pMainIdentity`, `Libp2pIpfsIdentity`, `DeregistrationEnabled`, `OwnerToNode`.

## Errors

| Error | Meaning |
|---|---|
| `NodeAlreadyRegistered` | The peer ID is already registered. |
| `NodeTypeDisabled` | New registrations of this node type are switched off. |
| `NodeTypeMismatch` | The node type does not match the account's role on the subnet. |
| `DeregistrationDisabled` | Deregistration reports are switched off. |
| `NotNodeOwner` | The signer does not own the node. |
| `NodeNotInUids` | The account is not on Bittensor subnet 75. |
| `NodeCooldownPeriodNotExpired` | The node was removed less than 500 blocks ago. |
| `OwnerAlreadyRegistered` | The account already has a node. |
| `AccountBanned` | The account may not register nodes. |
| `InvalidSignature` | The signature does not match the challenge and key. |
| `InvalidChallengeDomain` | The challenge was made for another purpose or chain version. |
| `PayInCreditsDisabled` | Paying registration fees via credits is temporarily disabled. |

Also: `NoneValue`, `StorageOverflow`, `IpfsNodeIdRequired`, `NodeNotFound`, `NotAminer`, `IpfsNodeIdAlreadyRegistered`, `AddressUidNotFoundOnBittensor`, `InvalidAccountId`, `InsufficientStake`, `InsufficientBalanceForFee`, `InsufficientCreditsForFee`, `FeeTooHigh`, `NodeNotRegistered`, `NotAProxyAccount`, `InvalidProxyType`, `AccountNotRegistered`, `InvalidNodeType`, `NodeNotDegradedStorageMiner`, `TooManyRequests`, `ExceededMaxWhitelistedValidators`, `NodeNotWhitelisted`, `InvalidKeyType`, `InvalidChallenge`, `ChallengeExpired`, `ChallengeReused`, `GenesisMismatch`, `PublicKeyMismatch`, `ChallengeMismatch`, `NodeIdMismatch`, `TooManyUnverifiedNodes`, `NodeAlreadyVerified`, `Unauthorized`.

## Events

`NodeRegistered`, `MainNodeRegistered`, `NodeUnregistered`, `NodeUnregisteredBatch`, `NodeStatusUpdated`, `FeeChargingStatusChanged`, `FeePercentageChanged`, `NodeTypeFeeUpdated`, `NodeTypeDisabledChanged`, `NodeOwnerSwapped`, `DeregistrationConsensusReached`, `DeregistrationConsensusFailed`, `AccountBanStatusChanged`, `WhitelistUpdated`, `NodeVerified`, `ColdkeyNodeVerified`, `DeregistrationStatusChanged`.
