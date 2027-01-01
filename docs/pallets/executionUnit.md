---
description: "Holds hardware details, uptime and challenge results of registered nodes."
---

# ExecutionUnit Pallet

Holds hardware details, uptime and challenge results of registered nodes.

The calls are for nodes and operators of the network, not for end users. To read the data, use the RPC methods [`get_node_metrics`](/blockchain/api) and `get_active_nodes_metrics_by_type`.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `add_hardware_info` | `node_id`, `system_info` | Store the hardware details a node reports. |
| `metrics_data_update` | `node_id`, `storage_proof_time_ms`, `latency_ms`, `peer_count`, `failed_challenges_count`, `successful_challenges`, `total_challenges`, `uptime_minutes`, `total_minutes`, `consecutive_reliable_days`, `recent_downtime_hours`, `block_number` | Update uptime, latency and challenge counts of a node. |
| `sudo_enable_purge_deregistered_nodes` | none | Enable purging of deregistered nodes |
| `sudo_disable_purge_deregistered_nodes` | none | Disable purging of deregistered nodes |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`BlockNumbers`, `NodeMetrics`, `PurgeDeregisteredNodesEnabled`, `TemporaryPinReports`, `RequestsCount`, `HardwareRequestsCount`, `TotalPinChecksPerEpoch`, `SuccessfulPinChecksPerEpoch`, `TotalPingChecksPerEpoch`, `SuccessfulPingChecksPerEpoch`, `HardwareRequestsLastBlock`.

## Errors

| Error | Meaning |
|---|---|
| `NoPrimaryNetworkInterface` | Primary network interface is not provided. |
| `EmptyDisksArray` | Disks array is empty. |

Also: `MetricsNotFound`, `InvalidJson`, `InvalidCid`, `StorageOverflow`, `IpfsError`, `TooManyRequests`, `NodeNotRegistered`, `InvalidNodeType`, `StorageBelowTwoTB`, `ArithmeticOverflow`, `MemoryExceedsFiveTB`, `ConsensusNotReached`, `SuccessfulPinsExceedTotal`.

## Events

`BenchmarkStarted`, `BenchmarkCompleted`, `BenchmarkFailed`, `NodeSpecsStored`, `SignedPayloadProcessed`, `PinCheckMetricsUpdated`, `PurgeDeregisteredNodesStatusChanged`, `StorageBelowTwoTB`, `NoPrimaryNetworkInterface`, `EmptyDisksArray`, `MemoryExceedsFiveTB`, `ConsensusReached`, `ConsensusFailed`.
