---
description: "Switches that turn background jobs of the runtime on or off."
---

# Utils Pallet

Switches that turn background jobs of the runtime on or off.

Only root can change them.

## Calls

| Call | Arguments | Description |
|---|---|---|
| `set_metagraph_submission_enabled` | `enabled` | Enable or disable copying the subnet data. |
| `set_weight_submission_enabled` | `enabled` | Enable or disable submitting weights to Bittensor. |
| `set_compute_scoring_authorities` | `authorities` | Replace the compute-scoring authority set. |

## Storage

Read these in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).

`MetagraphSubmissionEnabled`, `WeightSubmissionEnabled`, `ComputeScoringAuthorities`.

## Errors

| Error | Meaning |
|---|---|
| `TooManyComputeScoringAuthorities` | More than `MAX_COMPUTE_SCORING_AUTHORITIES` accounts. |
| `EmptyComputeScoringAuthorities` | The set must not be empty: that would lock out every compute-scoring admin call. |

Also: `NoneValue`, `StorageOverflow`.

## Events

`ComputeScoringAuthoritiesSet`.
