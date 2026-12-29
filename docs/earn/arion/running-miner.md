# Arion Miner Setup

This guide explains how to set up and run a Hippius storage miner.

:::info Important
Before running a miner, you need to set up and run a **Hippius Blockchain Node**. The blockchain node is required for on-chain registration and network participation.

📖 **Please complete the [Running Blockchain Node](./running-blockchain-node) setup first**, then return to this guide.
:::

## Prerequisites

:::info
You should have completed the [Running Blockchain Node](./running-blockchain-node) guide, which includes:
- Setting up the Hippius blockchain node
- Registering your coldkey or child node on-chain
:::

**System Requirements:**
- Ubuntu 22.04+ (or similar Linux)
- 8GB+ RAM, 2+ CPU cores
- 2TB+ available storage
- A public IPv4 address, with UDP port `11220` open to the internet

Run the miner directly on the host. Docker with bridge networking does not work, because the validator cannot reach the container's private address.

## 1. Install the Miner

The release binary runs on x86-64 Linux with glibc 2.39 or newer, such as Ubuntu 24.04. On Ubuntu 22.04, build from source.

```bash
sudo mkdir -p /var/lib/hippius/miner
sudo chown -R $USER:$USER /var/lib/hippius/miner
cd /var/lib/hippius/miner
curl -fL -o miner https://github.com/thenervelab/arion/releases/latest/download/miner-linux-x86_64
chmod +x miner
./miner --version
```


### Build from Source

You also need this for `miner-cli`, the command line for registering and deregistering miners. It is not part of the release.

```bash
sudo apt update
sudo apt install -y build-essential git perl pkg-config libssl-dev
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source "$HOME/.cargo/env"

git clone https://github.com/thenervelab/arion.git ~/arion
cd ~/arion
cargo build --release --bin miner --bin miner-cli
cp target/release/miner target/release/miner-cli /var/lib/hippius/miner/
```

## 2. Configure the Miner

Create `miner.toml` in the miner's working directory:

```toml title="/var/lib/hippius/miner/miner.toml"
[network]
hostname = "<your-public-ipv4>"
p2p_port = 11220
family_id = "<your-coldkey-ss58-address>"

[storage]
path = "/var/lib/hippius/miner/data/blobs"
max_storage_gb = 2000   # 0 means no limit

[validator]
node_id = "185651f2fb19c919d40c3c58660cf463ebe7ded1c1a326eef4dad28292171cdb"
```

If Docker is installed on the same host, also set `bind_ipv4 = "<your-public-ipv4>"` under `[network]`. Otherwise the miner can advertise the Docker address.

:::warning Remove an old warden ID
Earlier versions of this guide set `WARDEN_NODE_ID`. Remove it from your environment and service file. The miner ships with the current warden and receives updates from the validator.
:::

## 3. Open the P2P Port

```bash
sudo ufw allow 11220/udp
```

If your provider has its own firewall, open the port there too.

## 4. Run the Miner

Create the service. Change `User` if you do not run as `ubuntu`:

```ini title="/etc/systemd/system/hippius-miner.service"
[Unit]
Description=Hippius Miner
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/var/lib/hippius/miner
Environment="RUST_LOG=info"
Environment="AUTO_UPDATE_DISABLED=true"
ExecStart=/var/lib/hippius/miner/miner
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now hippius-miner
journalctl -u hippius-miner -f
```

:::note Automatic updates
The miner can install new releases itself, but it then restarts its service with `systemctl`, which needs root. The service above runs as a normal user, so automatic updates are off: [update it yourself](#8-update-the-miner). To use automatic updates, run the service as root, remove the `AUTO_UPDATE_DISABLED` line and add `Environment="MINER_SERVICE_NAME=hippius-miner"`.
:::

On the first start the miner creates its identity in `/var/lib/hippius/miner/data/miner/keypair.bin`. [Back it up](#backup--recovery) now.

Until you complete the next step, the log shows `FAMILY_REJECTED`: the validator only accepts miners that are registered on chain.

## 5. Register the Miner

Your family (coldkey) adds the miner to the chain as a **child account**. The family account signs, and must already have a registered main node: see [Registering in the Hippius Blockchain](/earn/register-in-blockchain).

:::warning New families cannot join at the moment
As of December 2026 all 600 family slots are taken. The first miner of a new family fails with `TooManyFamilies` until a slot frees up. Check `arion` → `familyCount` in [Chain state](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/chainstate).
:::

### Deposit

The first miner of a family is free, once. Every further miner reserves a deposit from the family account, currently **50,000 hALPHA**. The price is shared by the whole network: it doubles after each paid registration and halves every 24 hours, down to a floor of 50,000 hALPHA. You get the deposit back after you [deregister the miner](#deregister-a-miner).

A family can run up to 35 miners.

### Link the Child Account

Create a fresh account for the miner in your wallet: one child per miner. The family must add it as a **proxy** before it can register it. This is free apart from the transaction fee.

1. Open [Polkadot.js Apps → Extrinsics](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics) and select your **family (coldkey) account**.
2. Choose `proxy` → `addProxy`.
3. Set `delegate` to the child account, `proxyType` to `NonTransfer` and `delay` to `0`.
4. Sign and submit.

![Add the child account as a proxy](/img/arion/register-proxy.png)

:::warning
Choose `NonTransfer`, not `Any`. With `Any`, whoever holds the child's key can move the family's funds. Keep the child's key safe in either case: it can sign other calls for the family.
:::

Then register the miner in one of three ways.

### Option A: Provider Dashboard

The [provider dashboard](/operators/getting-started#adding-a-node) checks the limits for you, and you sign in your wallet extension.

### Option B: Command Line

You need `miner-cli` ([build from source](#build-from-source)) and the child account's address. Put the family's seed phrase in a file only you can read, so it stays out of your shell history:

```bash
cd /var/lib/hippius/miner
(umask 077; read -rs -p "Family seed phrase: " M; echo; printf '%s' "$M" > family.txt)

./miner-cli \
  --chain-ws-url wss://rpc.hippius.network \
  --family-mnemonic-file family.txt \
  register-child --child-ss58 <your-child-ss58-address>

shred -u family.txt
```

It reads the miner's key from `data/miner`, checks cooldowns, submits the transaction and prints `SUCCESS: Miner registered on-chain`.

### Option C: Polkadot.js Apps

Use this if you prefer to sign in a browser wallet. You first create a signature with the miner's key, using a tool in the Arion repository. The tool is not part of the default build, so add it to the workspace once:

```bash
cd ~/arion
sed -i 's/^    "miner-cli",$/    "miner-cli",\n    "tools",/' Cargo.toml
cargo build --release -p tools --bin generate_registration_data

./target/release/generate_registration_data \
  --family <your-coldkey-ss58-address> \
  --child <your-child-ss58-address> \
  --miner-id 1 \
  --keypair /var/lib/hippius/miner/data/miner/keypair.bin
```

`--miner-id` is only a label. If this miner was registered before, add `--nonce` with the value of `arion` → `nodeIdNonce` for its node ID.

1. Open [Polkadot.js Apps → Extrinsics](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics) and select your **family (coldkey) account**.
2. Choose `arion` → `registerChild`.
3. Fill in `family`, `child`, `nodeId` and `nodeSig` from the tool's output.
4. Sign and submit.

![Register Child in Arion](/img/arion/register-child-arion.png)

### Registration Errors

| Error | Cause | What to do |
|---|---|---|
| `FamilyNotRegistered` | The family has no registered main node | [Register it](/earn/register-in-blockchain) |
| `ProxyVerificationFailed` | The child is not a proxy of the family | [Add it as a proxy](#link-the-child-account) |
| `TooManyFamilies` | All family slots are taken | Wait for a free slot |
| `TooManyChildrenTotal`, `TooManyChildrenInFamily` | The network or your family is at its miner limit | Wait, or deregister a miner |
| `InsufficientDeposit` | The family's free balance is below the deposit | Add hALPHA to the family account |
| `ChildAlreadyRegistered`, `NodeIdAlreadyRegistered` | The account or the miner key is in use | Use a new child account, or deregister the old miner |
| `ChildInCooldown`, `NodeIdInCooldown` | Deregistered less than 12 hours ago | Wait, then retry |
| `InvalidNodeSignature` | Wrong key, family, child or nonce in the signature | Generate the signature again |
| `BadOrigin` | Signed by another account | Sign with the family account |

## 6. Verify

Watch the log. The validator refreshes its copy of the chain about every 30 seconds:

```bash
journalctl -u hippius-miner -f | grep -i "registered with validator"
```

`Registered with validator via P2P` means the miner has joined the network. You can also look it up on [Hipstats](https://hipstats.com/nodes).

## 7. Monitor Health

```bash
# Service status and recent logs
sudo systemctl status hippius-miner
journalctl -u hippius-miner --since "5 minutes ago"

# Space used by stored shards
du -sh /var/lib/hippius/miner/data/blobs
```

## 8. Update the Miner

New versions are on the [releases page](https://github.com/thenervelab/arion/releases). Download next to the running binary, then swap it:

```bash
cd /var/lib/hippius/miner
curl -fL -o miner.new https://github.com/thenervelab/arion/releases/latest/download/miner-linux-x86_64
chmod +x miner.new
./miner.new --version
mv miner.new miner
sudo systemctl restart hippius-miner
```

## Deregister a Miner

Deregistering takes two steps, both signed by the family account:

1. **Deregister** - Unregister the miner and enter unbonding period
2. **Claim Unbonded** - Claim your deposit after the unbonding period ends

From the command line, put the seed phrase in a private file as in [step 5](#option-b-command-line), and delete the file after each step:

```bash
cd /var/lib/hippius/miner

# Step 1
./miner-cli --chain-ws-url wss://rpc.hippius.network \
  --family-mnemonic-file family.txt \
  deregister-child --child-ss58 <your-child-ss58-address>
shred -u family.txt

# Step 2, after 7 days if you paid a deposit
./miner-cli --chain-ws-url wss://rpc.hippius.network \
  --family-mnemonic-file family.txt \
  claim-unbonded --child-ss58 <your-child-ss58-address>

shred -u family.txt
```

Or use Polkadot.js Apps as described below.

### Step 1: Deregister Child (Miner)

This will unregister your miner from the network and start the unbonding period for your deposit.

1. Navigate to [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics)
2. Go to **Developer → Extrinsics**
3. Select your **coldkey account** (family/main account)
4. Choose pallet: **arion**
5. Choose extrinsic: **deregisterChild**
6. Fill in the parameters:
   - `child`: Your hotkey account address (AccountId32) - the child account used for mining operations
7. Sign and submit the transaction

![Deregister Child in Arion](/img/arion/deregister-child-arion.png)

:::warning
Once you deregister your miner:
- The miner will be **immediately unregistered** from the network
- Your miner will **stop receiving** storage assignments
- Its **unpaid rewards are forfeited**
- Your deposit enters a **7-day unbonding period**. A free miner has no deposit and can be claimed at once
- You **cannot re-register** the same child account or miner key for **12 hours**
:::

### Step 2: Claim Unbonded Deposit

After the unbonding period has ended, you can claim your deposit back.

1. Navigate to [Polkadot.js Apps](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics)
2. Go to **Developer → Extrinsics**
3. Select your **coldkey account** (family/main account)
4. Choose pallet: **arion**
5. Choose extrinsic: **claimUnbonded**
6. Fill in the parameters:
   - `child`: Your hotkey account address (AccountId32) - the same child account you deregistered
7. Sign and submit the transaction

![Claim Unbonded in Arion](/img/arion/claim-unbonded-arion.png)

:::info Unbonding Period
The unbonding period is 100,800 blocks, about 7 days. Until it ends, `claimUnbonded` fails with `UnbondingNotReady`.

To check if your unbonding period has ended, you can query the chain state in Polkadot.js Apps:
- Go to **Developer → Chain State**
- Select **arion** pallet
- Select **childRegistrations(AccountId32)** storage
- Enter your child account address to check the `unbonding_end` block number
:::

If you will not use the child account again, remove its rights: sign `proxy` → `removeProxy` with the family account, with the same values you used to add it.

When the miner is deregistered, stop it and remove its data. Keep the keypair backup if you may register it again:

```bash
sudo systemctl disable --now hippius-miner
sudo rm /etc/systemd/system/hippius-miner.service
sudo systemctl daemon-reload
rm -rf /var/lib/hippius/miner
```

## Configuration Options

Settings come from the command line first, then the environment, then `miner.toml`.

| `miner.toml` | Env var | Flag | Description | Default |
|---|---|---|---|---|
| `network.hostname` | `HOSTNAME` | `--hostname` | Public IP or DNS name | Detected with STUN |
| `network.p2p_port` | `P2P_PORT` | - | UDP port | `11220` |
| `network.bind_ipv4` | `P2P_BIND_IPV4` | - | Address to bind and advertise | Default route |
| `network.family_id` | `FAMILY_ID` | `--family-id` | Coldkey address of the family | `default` |
| `network.relay_url` | `IROH_RELAY_URL` | - | Custom relay | Hippius relays |
| `storage.path` | `STORAGE_PATH` | `--storage-path` | Directory for shards | `data/miner/blobs` |
| `storage.paths` | `STORAGE_PATHS` | - | Several directories, one per disk | - |
| `storage.data_dir` | - | - | Directory for the keypair and state | `data/miner` |
| `storage.max_storage_gb` | `MAX_STORAGE_GB` | - | Storage limit in GB, `0` for none | `0` |
| `validator.node_id` | `VALIDATOR_NODE_ID` | `--validator-node-id` | Validator node ID | Required |

Relative paths start at the directory the miner runs in. The full list is in [`miner.example.toml`](https://github.com/thenervelab/arion/blob/main/miner/miner.example.toml).

:::note `HOSTNAME` in a shell
Bash sets `HOSTNAME` to the machine's name. If it is exported, it overrides `miner.toml`. The systemd service above is not affected.
:::

## Troubleshooting

### `unexpected argument '--port' found`

The miner has no `--port`, `--max-storage` or `--relay-url` flag. Use the settings in [Configuration Options](#configuration-options).

### `FAMILY_REJECTED`

The miner is not registered on chain, or `family_id` is not the family that registered it. Check [step 5](#5-register-the-miner).

### Miner cannot reach the validator

- Check that outgoing UDP is allowed and that UDP `11220` is open for incoming traffic
- Check that `hostname` is your public IP, not a private address

### "Rate limited" on registration

- Normal when retrying too quickly; the miner backs off and retries automatically.

### Miner not receiving shards

- Verify that UDP port `11220` is open from outside your network
- If Docker runs on the host, set `bind_ipv4` to your public IP

## Backup & Recovery

```bash
# Back up the miner's identity
cp /var/lib/hippius/miner/data/miner/keypair.bin ~/miner-keypair-backup.bin
chmod 600 ~/miner-keypair-backup.bin

# Restore on a new machine, before the first start
mkdir -p /var/lib/hippius/miner/data/miner
cp ~/miner-keypair-backup.bin /var/lib/hippius/miner/data/miner/keypair.bin
chmod 600 /var/lib/hippius/miner/data/miner/keypair.bin
```

The keypair determines your miner's node ID - losing it means re-registering as a new miner.

:::info How rewards are calculated
Once your miner is registered and running, your rewards depend on bandwidth served, storage held, and uptime. Rewards are paid automatically to the family account. See [How Weights & Rewards Work](/learn/weights) for the full details.
:::

