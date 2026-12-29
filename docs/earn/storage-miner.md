---
description: Arion Storage Miner Overview
---

# Storage Miner Overview

A storage miner in the Hippius network is a node that provides distributed storage capacity. Miners participate in the Arion network by storing shards of encrypted user data and proving their storage continuously to the blockchain. In return, they earn rewards for their contribution to the network.

## What a Miner Does

- **Stores Data Shards**: Receives and stores encrypted fragments (shards) of user files using Reed-Solomon erasure coding.
- **Proves Storage**: Continuously answers cryptographic challenges to prove they are storing the exact data they claim to hold.
- **Participates in Consensus**: Runs a Substrate blockchain node to sync network state, register their presence, and receive instructions.
- **Earns Rewards**: Gets compensated based on the amount of data stored and their reliability in answering challenges. See [How Weights & Rewards Work](/learn/weights) for the full breakdown.

## System Requirements

:::warning Minimum Requirements
Miners must provide at least **2TB of storage** and a **static public IP**. Machines that don't meet these requirements will fail registration or won't earn rewards.
:::

- **OS**: Ubuntu 24.04 (on 22.04 you must build the miner from source)
- **CPU**: 4+ dedicated cores (8+ vCPUs recommended)
- **RAM**: 16GB minimum (32GB+ recommended for ZFS)
- **Storage (Blockchain)**: 100GB+ SSD
- **Storage (Arion Data)**: **2TB+ minimum usable space** (NVMe/Enterprise SSDs preferred)
- **Network**: 1Gbps connection with a **static public IP address**

## Before You Start

:::warning New families cannot join at the moment
As of December 2026 all 600 storage family slots are taken, so the first miner of a new family is rejected with `TooManyFamilies`. Existing families can still add miners. See [how to check the current limits](/earn/register-in-blockchain#check-the-current-limits) before you buy hardware.
:::

- Your family (coldkey) account must be registered as a miner on **Bittensor subnet 75**
- The first miner of a family needs no deposit. Each further one reserves a [refundable deposit](/earn/arion/running-miner#deposit), currently 50,000 hALPHA

## Getting Started

Setting up a storage miner involves two main steps:

1. **[Running a Blockchain Node](./arion/running-blockchain-node.md)**: First, you need to set up and sync the Hippius Substrate node to connect to the network.
2. **[Running the Arion Miner](./arion/running-miner.md)**: Once your node is synced, you configure and start the Arion miner service to begin accepting storage and earning rewards.

You can also create your storage family and register the node from the [provider dashboard](/operators/getting-started) at [provider.hippius.com](https://provider.hippius.com), signing each step in your wallet extension. Once your node is registered, follow it there.

:::info Running compute too
A family registers compute nodes only if it already runs at least one Active Arion storage node. Each compute node needs its own child account: an Arion storage child can't also be a compute child. See [Adding a node](/operators/getting-started#adding-a-node).
:::
