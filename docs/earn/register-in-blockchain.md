---
description: Bind your node to your account on the Hippius chain with the registration tool, verify it, fix common errors, and unregister it.
---

# Registering in the Hippius Blockchain

Registration links your node's identity (its peer ID) to your coldkey account. The chain needs that link before a storage family can add miners. This guide registers the **main (coldkey) node** with the registration tool, `hippius` 0.2.77.

Storage miners can also do this in the browser: see [Create your family](/operators/getting-started#create-your-family-arion-storage).

:::warning Check these limits first
As of December 2026:

- **Validator registration is switched off** on chain. It fails with `NodeTypeDisabled`.
- **All 600 storage family slots are taken.** You can register a coldkey node, but adding the first miner of a new family fails with `TooManyFamilies` until a slot frees up. Existing families are not affected.

See [Check the current limits](#check-the-current-limits) for live values.
:::

## Prerequisites

- A running [blockchain node](/earn/arion/running-blockchain-node) or [validator](/earn/installing-validator)
- A coldkey account that is **registered on Bittensor subnet 75**, as a miner for a storage node or as a validator for a validator node. The chain copies the subnet every 80 blocks, so a new registration takes a few minutes to appear
- A small hALPHA balance on that account for the transaction fee. Registration itself is free at the moment
- Python 3.10 to 3.13

One account can register one main node.

## 1. Install the registration tool

Run this on the machine that runs your node, so the node key never leaves it.

```bash
sudo apt install -y python3-venv xxd
python3 -m venv hippius-env
source hippius-env/bin/activate
pip install "hippius==0.2.77"
```

:::note Keep the version pin
Without `==0.2.77`, pip installs the current [Hippius command line](/cli), a different program with the same name. The virtual environment keeps the two apart.
:::

## 2. Add your coldkey

```bash
hippius account login-seed
hippius account list
```

`login-seed` asks for an account name, the 12 or 24 word seed phrase, and a password that encrypts it on disk. Plain `hippius account login` is for storage API keys and cannot sign chain transactions.

## 3. Read your node's identity

Set the path of your node key:

```bash
# Storage miner, following the blockchain node guide
NODE_KEY=/var/lib/hippius/chain/chains/hippius-mainnet/network/secret_ed25519

# Validator, installed with the Ansible playbook
NODE_KEY=/opt/hippius/data/chains/hippius_mainnet/network/secret_ed25519
```

Load the private key as hex. The file holds either 32 raw bytes or 64 hex characters, and this handles both:

```bash
if [ "$(sudo stat -c %s "$NODE_KEY")" -eq 32 ]; then
  NODE_PRIV=$(sudo xxd -p -c 64 "$NODE_KEY")
else
  NODE_PRIV=$(sudo cat "$NODE_KEY")
fi
```

Then ask your node for its peer ID:

```bash
NODE_ID=$(curl -s -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"system_localPeerId","params":[]}' \
  http://localhost:9944 | python3 -c 'import json,sys; print(json.load(sys.stdin)["result"])')
echo "$NODE_ID"
```

It starts with `12D3KooW`.

:::danger Do not generate a new key for a registered node
`hippius key generate-node-key` creates a new identity. The registration of the old one no longer matches your node.
:::

## 4. Register

Add `--dry-run` first to print the transaction without sending it:

```bash
hippius miner register-coldkey \
  --node-id "$NODE_ID" \
  --node-priv-hex "$NODE_PRIV" \
  --node-type StorageMiner \
  --dry-run
```

If it looks right, run it again without `--dry-run`. For a validator, use `--node-type Validator`.

| Option | Meaning |
|---|---|
| `--node-type` | `StorageMiner`, `Validator`, `ComputeMiner`, `StorageS3` or `GpuMiner` |
| `--expires-in` | Blocks the signed challenge stays valid. Default 10, about one minute |
| `--block-width` | `u32` or `u64`. Leave the default, `u64` |
| `--pay-in-credits` | Do not use. The chain rejects it with `PayInCreditsDisabled` |

Clear the key from your shell when you are done:

```bash
unset NODE_PRIV
```

## 5. Verify

```bash
curl -s https://rpc.hippius.network \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_miner_info","params":["<your-coldkey-address>"]}'
```

A registered storage node returns `["StorageMiner","Online"]`. `null` means the account has no registered node.

To see the full record, open [Polkadot.js Apps → Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate) and query `registration` → `coldkeyNodeRegistrationV2` with your peer ID.

## 6. Register your miners

There is no separate hotkey registration in this pallet. The tool still lists `hippius miner register-hotkey`, but the chain no longer has the call behind it.

Storage miners are added to the family as **child accounts** on the Arion pallet: continue with [Arion Miner Setup](/earn/arion/running-miner#5-register-the-miner). Validators continue with [Register a validator](/earn/register-validator-in-chain).

## Unregister a node

1. Open [Polkadot.js Apps → Extrinsics](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics) and select your coldkey.
2. Choose `registration` → `unregisterMainNode(nodeId)`.
3. Enter your peer ID (`12D3KooW...`) as text and submit.

What happens depends on the node type:

- **Validator and compute nodes** are removed. The same node can be registered again after 500 blocks, about 50 minutes.
- **Storage miners are not removed.** The node's status changes to `Degraded`, and both the peer ID and the account stay registered. To use another account for the node, call `registration` → `swapNodeOwner(nodeId, newOwner)` instead.

To take a storage family out of service, [deregister its miners](/earn/arion/running-miner#deregister-a-miner). That stops the work and releases their deposits.

## Check the current limits

In [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate):

| Question | Query |
|---|---|
| Is a node type switched off? | `registration` → `disabledNodeTypes` |
| Is there a registration fee? | `registration` → `feeChargingEnabled` |
| How many storage families exist? | `arion` → `familyCount`. The limit is the constant `arion` → `maxFamilies` |

## Errors

| Error | Cause | What to do |
|---|---|---|
| `NodeNotInUids` | The coldkey is not on subnet 75, or the chain has not copied it yet | Register on the subnet, then wait a few minutes |
| `NodeTypeMismatch` | Your subnet 75 role does not match `--node-type` | Use the type that matches your role |
| `NodeTypeDisabled` | This node type is switched off | Wait until it is enabled. There is no workaround |
| `OwnerAlreadyRegistered` | The account already has a main node | Use another account. A storage node [cannot be removed](#unregister-a-node) from the account, only moved to a new owner |
| `NodeAlreadyRegistered` | The peer ID is already registered | Check that you copied the right node's key |
| `ChallengeExpired` | The transaction landed too late | Run the command again, or raise `--expires-in` |
| `NodeCooldownPeriodNotExpired` | The node was unregistered less than 500 blocks ago | Wait, then retry |
| `NotNodeOwner` | The signer is not the account in the registration | Sign with the coldkey itself |
| `No active account` (from the tool) | No seed phrase has been added | Run `hippius account login-seed` |
