---
description: Query the Hippius blockchain over JSON-RPC. Endpoint, chain details, every Hippius RPC method with a working example, and what each error means.
---

# API - Blockchain RPC

Use this page to read data straight from the Hippius chain: node metrics, credit balances, credit batches and referral codes, plus everything a standard Substrate or Ethereum client can ask. No account or API key is needed.

For your account, billing, S3 or compute, use the [Management API](/use/api) instead.

## Connect

| | |
|---|---|
| **HTTPS** | `https://rpc.hippius.network` |
| **WebSocket** | `wss://rpc.hippius.network` |
| **Chain** | Hippius Mainnet, a Substrate chain |
| **Token** | hALPHA, 18 decimals |
| **Address format** | SS58 prefix 42 |
| **Block time** | 6 seconds |
| **Browser UI** | [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network) |

Check that you can reach it:

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"system_chain","params":[]}'
```

```json
{"jsonrpc":"2.0","result":"Hippius Mainnet","id":1}
```

`rpc_methods` returns the full list of methods the endpoint serves.

## Parameter types

Most failed calls come from a parameter in the wrong form.

| Type | How to send it | Example |
|---|---|---|
| Account | SS58 address string | `"5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"` |
| Node type | One of `"StorageMiner"`, `"StorageS3"`, `"Validator"`, `"ComputeMiner"`, `"GpuMiner"` | `"StorageMiner"` |
| Bytes | JSON array of byte values, **not** a string | `[49, 50, 68]` |

To turn a string such as a node ID into a byte array:

```bash
python3 -c 'import json,sys; print(json.dumps(list(sys.argv[1].encode())))' 12D3KooWLKzxyKq6fmBw15NBAETXunNf74KfCcBsVSiWW9gpNDsZ
```

Amounts are integers in the smallest unit. Divide by 10^18 for credits or hALPHA.

:::warning Large integers
Amounts can exceed what a JavaScript `number` holds exactly. Parse responses with a BigInt-aware JSON parser.
:::

## Credits

### `get_free_credits`

The on-chain credit balance of an account.

- **Params**: `account`, optional. Leave it out to get every account with credits, which is a large response.
- **Returns**: a list of `[account, amount]` pairs.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_free_credits","params":["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]}'
```

### `get_batches_for_user`

The credit batches of an account that can still pay or still release alpha. Fully spent batches (no remaining credits, no remaining alpha and no pending alpha) are left out; look one of those up with [`get_batch_by_id`](#get_batch_by_id).

- **Params**: `account`
- **Returns**: a list of batches, in the form shown below.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_batches_for_user","params":["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]}'
```

### `get_batch_by_id`

One credit batch, spent or not.

- **Params**: `batch_id`, an integer
- **Returns**: the batch, or `null` if the ID does not exist.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_batch_by_id","params":[1]}'
```

| Field | Meaning |
|---|---|
| `owner` | Account that owns the batch |
| `credit_amount`, `remaining_credits` | Credits bought, and credits not yet spent |
| `alpha_amount`, `remaining_alpha`, `pending_alpha` | Alpha behind the batch, not yet released, and waiting for release |
| `is_frozen` | Whether the batch is frozen |
| `release_time` | Block number at which the batch is released |

## Referrals

### `get_referral_codes`

- **Params**: `account`
- **Returns**: the account's referral codes, each as a byte array.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_referral_codes","params":["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]}'
```

### `get_referred_users`

- **Params**: `account`
- **Returns**: the accounts it referred.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_referred_users","params":["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]}'
```

### `total_referral_codes`

- **Params**: none
- **Returns**: the number of referral codes on the network.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"total_referral_codes","params":[]}'
```

## Nodes and miners

### `get_miner_info`

The type and status of the node an account registered.

- **Params**: `account`
- **Returns**: `[node_type, status]`, for example `["StorageMiner", "Online"]`, or `null` if the account has no node. Status is `Online`, `Degraded` or `Offline`.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_miner_info","params":["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]}'
```

### `get_node_metrics`

Metrics for one node.

- **Params**: `node_id`, the peer ID (`12D3KooW...`) as [bytes](#parameter-types)
- **Returns**: a metrics object, or `null` if the node has none.

```bash
NODE_ID=12D3KooWLKzxyKq6fmBw15NBAETXunNf74KfCcBsVSiWW9gpNDsZ
BYTES=$(python3 -c 'import json,sys; print(json.dumps(list(sys.argv[1].encode())))' "$NODE_ID")

curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"get_node_metrics\",\"params\":[$BYTES]}"
```

The object includes `miner_id`, `bandwidth_bytes`, `current_storage_bytes`, `total_storage_bytes`, `geolocation`, `latency_ms`, `peer_count`, `uptime_minutes`, `total_minutes` and challenge counts.

### `get_active_nodes_metrics_by_type`

Metrics for every active node of a type.

- **Params**: `node_type`
- **Returns**: a list of metrics objects. Entries can be `null`, so skip those. `StorageMiner` returns about 300 KB.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_active_nodes_metrics_by_type","params":["Validator"]}'
```

:::tip Arion storage nodes
Weights, storage and uptime of Arion miners are in the chain state of the [Arion pallet](/pallets/arion-pallet), not in these metrics. To browse them, use [Hipstats](https://hipstats.com/nodes).
:::

## Methods that return empty results

These methods answer, but read storage that current features no longer fill. Do not build on them.

| Method | Params | Returns today | Use instead |
|---|---|---|---|
| `get_total_node_rewards` | account | `0` | [Hipstats payouts](https://hipstats.com/hippocampus) |
| `get_total_distributed_rewards_by_node_type` | node type | `0` | [Hipstats payouts](https://hipstats.com/hippocampus) |
| `get_miners_total_rewards` | node type | `[]` | [Hipstats payouts](https://hipstats.com/hippocampus) |
| `get_account_pending_rewards` | account | `[]` | [Hipstats payouts](https://hipstats.com/hippocampus) |
| `get_miners_pending_rewards` | node type | `[]`, or entries with reward `0` | [Hipstats payouts](https://hipstats.com/hippocampus) |
| `get_user_files` | account | `[]` | [S3](/use/quickstart) or the [HCFS API](/hcfs/api/overview) |
| `calculate_total_file_size`, `total_file_size_fulfilled` | account | `0` | [S3](/use/quickstart) or the [HCFS API](/hcfs/api/overview) |
| `get_client_ip` | account | `null` | - |
| `get_vm_ip`, `get_hypervisor_ip`, `get_storage_miner_ip` | bytes | `null` | [Management API](/use/api) for VMs |

## Removed methods

If you followed an older version of this page, these calls now fail.

| Method | Error | Replacement |
|---|---|---|
| `get_free_credits_rpc` | `-32601` Method not found | [`get_free_credits`](#get_free_credits) |
| `get_user_buckets`, `get_bucket_size`, `get_total_bucket_size`, `get_user_bandwidth` | `-32601` Method not found | [S3 API](/use/quickstart) |
| `get_user_vms` | `-32601` Method not found | [Management API](/use/api) |
| `get_referral_rewards`, `total_referral_rewards` | `-32603` Exported method is not found | [Hipstats referrals](https://hipstats.com/referrals) |

## Read any chain state

Balances, staking, registrations and every other storage item are readable with a Substrate client. This prints an account's free balance in hALPHA:

```bash
python3 -m venv hippius-rpc && source hippius-rpc/bin/activate
pip install substrate-interface
```

```python title="balance.py"
from substrateinterface import SubstrateInterface

chain = SubstrateInterface(url="wss://rpc.hippius.network")
account = chain.query(
    "System", "Account", ["5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY"]
)
print(account.value["data"]["free"] / 10**18)
```

Submitting transactions works the same way as on any Substrate chain: sign locally, then send with `author_submitExtrinsic`. The [pallet list](/blockchain/pallets) shows what the runtime contains.

## Ethereum JSON-RPC

The same URL answers `eth_*`, `net_*` and `web3_*` calls, so EVM tools can connect to it.

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"eth_chainId","params":[]}'
```

## Errors

The endpoint answers most errors with HTTP 200, so check for an `error` field rather than the status code.

| Code and message | Cause | What to do |
|---|---|---|
| `-32601` Method not found | Wrong name, or a [removed method](#removed-methods) | Check the name against `rpc_methods` |
| `-32601` RPC call is unsafe to be called externally | A node-operator method such as `author_insertKey` | Call it on your own node, over `localhost` |
| `-32602` Invalid params, `Invalid checksum` | The address is mistyped | Copy the address again |
| `-32602` Invalid params, `expected a sequence` | A string was sent where bytes are needed | Send a [byte array](#parameter-types) |
| `-32602` Invalid params, `No more params` | A required parameter is missing | Add it to `params` |
| `-32603` Exported method is not found | The runtime no longer has that call | See [removed methods](#removed-methods) |
