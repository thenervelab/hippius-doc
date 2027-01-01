---
sidebar_label: Substrate & Staking
sidebar_position: 3
---

import Ordered from '@site/src/components/Ordered';
import Unordered from '@site/src/components/Unordered';

# Substrate, BABE, and Staking

An accessible guide to the core technologies powering the Hippius network.

## Substrate Framework

Substrate is a modular blockchain development framework created by Parity Technologies. It provides a flexible foundation for building custom blockchains without having to implement every component from scratch.

**Key benefits of Substrate for Hippius:**

<Unordered>
  <li><strong>Modularity</strong>: Customizable runtime modules (pallets) for specific functionality</li>
  <li><strong>Upgradability</strong>: Forkless runtime upgrades via on-chain governance</li>
  <li><strong>Performance</strong>: Efficient, lightweight client with WebAssembly execution</li>
  <li><strong>Flexibility</strong>: Adaptable to various consensus mechanisms and network designs</li>
</Unordered>

Hippius leverages Substrate's architecture to deliver a specialized blockchain optimized for distributed storage and compute services.

## BABE Consensus Mechanism

Blind Assignment for Blockchain Extension (BABE) is the consensus protocol used by Hippius to determine block production rights.

**How BABE works:**

<Ordered>
  <li><strong>Epoch-based timing</strong>: The chain is divided into epochs (time periods)</li>
  <li><strong>VRF-based slot assignment</strong>: Validators use Verifiable Random Functions to determine if they have the right to produce a block in a given slot</li>
  <li><strong>Probabilistic finality</strong>: Initially provides probabilistic finality</li>
  <li><strong>GRANDPA finality</strong>: Works alongside GRANDPA for deterministic finality</li>
</Ordered>

This hybrid approach ensures both consistent block production and fast finality, making the network responsive while maintaining security.

## Nominated Proof-of-Stake (NPoS)

Hippius uses Nominated Proof-of-Stake to secure the network and distribute staking rewards.

**Key components of NPoS:**

<Ordered>
  <li><strong>Validators</strong>: Node operators who produce blocks and validate transactions</li>
  <li><strong>Nominators</strong>: Token holders who stake their tokens to support validators</li>
  <li><strong>Stake-weighted selection</strong>: Validators are selected based on total stake (their own plus nominations)</li>
  <li><strong>Reward distribution</strong>: Rewards are distributed proportionally to stake</li>
</Ordered>

**Benefits of NPoS:**

<Unordered>
  <li>More energy-efficient than Proof-of-Work systems</li>
  <li>Broader participation than traditional Proof-of-Stake</li>
  <li>Economic security through stake slashing for malicious behavior</li>
  <li>Lower barrier to participation through nomination</li>
</Unordered>

## Staking Rewards and Risks

Staking locks your hALPHA to help secure the network, and pays you for it:

<Unordered>
  <li><strong>Where rewards come from</strong>: Alpha earned on Bittensor is bridged to Hippius as hALPHA and paid into the staking pot</li>
  <li><strong>How they are shared</strong>: in proportion to stake, once per era. An era lasts 6 hours</li>
  <li><strong>Unbonding</strong>: when you unstake, your tokens stay locked for 8 eras, 2 days, and earn nothing in that time</li>
  <li><strong>Slashing</strong>: if a validator breaks the consensus rules, for example by signing two blocks for the same slot, part of its stake and of its nominators' stake can be taken</li>
</Unordered>

Marketplace revenue is not shared with stakers.

To stake, use the [Console](/use/console/staking). To see validators, stake and recent rewards, open [Hipstats](https://hipstats.com/staking).

Storage miners are paid separately, from the network's bank: see [How Weights & Rewards Work](/learn/weights).
