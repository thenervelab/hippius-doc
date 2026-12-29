---
description: "Keeps pools of IP addresses for VMs, hypervisors, clients and storage miners."
---

# PalletIp Pallet

Keeps pools of IP addresses for VMs, hypervisors, clients and storage miners.

Only root can add or remove addresses. The current compute service does not assign addresses here: see [VM networking](/use/compute/networking).

## Calls

| Call | Arguments | Description |
|---|---|---|
| `add_available_vm_ip` | `ip` | Root only. Add an address to the VM pool. |
| `add_available_hypervisor_ip` | `ip` | Root only. Add an address to the hypervisor pool. |
| `add_available_client_ip` | `ip` | Root only. Add an address to the client pool. |
| `add_available_storage_miner_ip` | `ip` | Root only. Add an address to the storage miner pool. |
| `remove_available_vm_ip` | `ip` | Root only. Remove an address from the VM pool. |
| `remove_available_hypervisor_ip` | `ip` | Root only. Remove an address from the hypervisor pool. |
| `remove_available_client_ip` | `ip` | Root only. Remove an address from the client pool. |
| `remove_available_storage_miner_ip` | `ip` | Root only. Remove an address from the storage miner pool. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`AvailableHypervisorIps`, `AvailableClientIps`, `AvailableStorageMinerIps`, `VmAvailableIps`, `AssignedVmIps`, `AssignedClientIps`, `IpToRole`, `RoleToIp`, `IpReleaseRequests`.

## Errors

`NoAvailableIp`, `VmAlreadyHasIp`, `VmHasNoIp`, `IpAlreadyExists`, `RoleAlreadyHasIp`.

## Events

`IpAssigned`, `IpReturned`, `IpRetrieved`, `IpAdded`, `IpRemoved`.
