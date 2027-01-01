---
description: The custom pallets in the live Hippius runtime, what each one does, and which ones were removed.
---

# Pallets

A pallet is a module of the Hippius blockchain. Look here when you want to submit a transaction, read chain state, or understand an error from the chain.

These are the custom pallets in the live runtime, spec version 92030 (December 2026). The runtime also includes standard Substrate pallets such as `Balances`, `Staking` and `Proxy`, and an EVM.

| Pallet | What it does |
|---|---|
| [Registration](/pallets/registration) | Links a node's identity to the account that owns it. A storage family needs a registration here before it can add miners on the Arion pallet. |
| [ExecutionUnit](/pallets/executionUnit) | Holds hardware details, uptime and challenge results of registered nodes. |
| [Metagraph](/pallets/metagraph) | Keeps a copy of Bittensor subnet 75: which accounts are registered there, and their dividends. The Registration pallet uses it to decide who may register a node. |
| [Marketplace](/pallets/marketplace) | Handles credits purchases, plans, usage billing and referral commissions on chain. |
| [Bittensor](/pallets/bittensor) | Calculates and submits miner weights to Bittensor from an off-chain worker. |
| [AccountProfile](/pallets/accountProfile) | Stores public details for an account: username, public keys and small public or private entries. |
| [Utils](/pallets/utils) | Switches that turn background jobs of the runtime on or off. |
| [Rankings](/pallets/rankings) | Rank nodes and hold the era rewards reserved for them. The runtime has three copies with identical calls: `RankingStorage`, `RankingCompute` and `RankingValidators`. |
| [Credits](/pallets/credits) | Keeps every account's credit balance, the alpha price used to buy credits, and referral codes. |
| [AlphaBridge](/pallets/alpha-bridge) | Moves value between Bittensor and Hippius: Alpha on Bittensor, hALPHA on Hippius. |
| [PalletIp](/pallets/palletIp) | Keeps pools of IP addresses for VMs, hypervisors, clients and storage miners. |
| [Arion](/pallets/arion-pallet) | The storage network on chain: which miners belong to which family, where data is placed, how each miner performs, and the family weights that decide storage rewards. |
| [ComputeScoring](/pallets/compute-scoring) | The compute network on chain: compute nodes and their families, prices, stake, audits and the weights for compute rewards. |
| [Hippocampus](/pallets/hippocampus) | The bank of the network. It holds funds by source, and pays storage and compute miners. |

The runtime also contains `PalletCalendar`, which has no calls or storage.

## Try it

- **Read state**: [Polkadot.js Apps → Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate)
- **Submit a transaction**: [Polkadot.js Apps → Extrinsics](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics)
- **From code**: see [Blockchain RPC](/blockchain/api)

Polkadot.js Apps shows names in camelCase, so `register_child` is `registerChild` there.

## Removed pallets

These are no longer in the runtime. Each page says what to use instead.

| Pallet | Page |
|---|---|
| `Backup` | [What to use instead](/pallets/backup) |
| `ContainerRegistry` | [What to use instead](/pallets/containerRegistry) |
| `IpfsPin` | [What to use instead](/pallets/ipfsPin) |
| `StorageS3` | [What to use instead](/pallets/storageS3) |
| `Compute` | [What to use instead](/pallets/computePallet) |
| `SubAccount` | [What to use instead](/pallets/subAccount) |
| `Notifications` | [What to use instead](/pallets/notifications) |
