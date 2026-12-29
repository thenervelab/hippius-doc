# Running Hippius Blockchain Node

This guide explains how to set up and run a Hippius Substrate-based blockchain node for storage miners. The blockchain node is required for miners to participate in the network and register on-chain.

:::note
This guide is specifically for **miner nodes**. If you're setting up a validator node, please refer to the [validator setup guide](/earn/installing-validator).
:::

:::info Complete Miner Setup
To run a complete Hippius storage miner, you need **two components running**:

1. **Hippius Blockchain Node** (this guide) — sync, keys, and **coldkey (main) node** registration on the Registration pallet
2. **Arion Miner** — the mining software; **hotkey / child** registration and Arion pallet steps are documented there, not in this page

After completing this guide, proceed to the [**Arion Miner Setup**](./running-miner) to run the miner and complete child/hotkey registration.
:::

## Server Requirements

### Ideal Server Specifications

#### CPU
- **Minimum**: 4 dedicated cores (8 vCPUs)
- **Recommended**: 8+ dedicated cores (16+ vCPUs)
- **Reasoning**: The blockchain node needs consistent CPU performance for validation and processing.

#### Memory (RAM)
- **Minimum**: 16GB
- **Recommended**: 32GB or more
- **Reasoning**:
  - Blockchain nodes typically require 8-16GB RAM for optimal performance
  - Arion miner benefits from additional RAM for shard operations

#### Storage

:::warning Minimum Storage Requirement
Miners must provide **at least 2TB of total storage capacity**. This is a mandatory requirement to participate in the network.
:::

**Total Storage Breakdown:**

**System Disk:**
- 100GB+ SSD for OS and applications

**Arion Storage (Primary Storage):**
- **Minimum**: 2TB usable space **(required)**
- **Recommended**: 4TB+ usable space
- **Disk Type**: NVMe SSDs or enterprise SSDs preferred for performance

**Blockchain Data:**
- **Initial**: 100GB reserved, SSD-based storage
- **Growth**: Plan for 50-100GB+ annual growth

**Minimum Total:** 2TB+ (primarily for Arion storage)

#### Network
- **Bandwidth**: 1Gbps minimum, with at least 100Mbps sustained throughput
- **Monthly Traffic**: Plan for 5-10TB+ of monthly traffic
- **Public IP**: Static public IP address recommended

## Prerequisites

Before starting, ensure you have the following installed:

1. **Rust Toolchain**
   - Install Rust via [rustup](https://rustup.rs/): `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
   - Load it into your shell: `source "$HOME/.cargo/env"`
   - The repository pins its own Rust version, which `rustup` installs on the first build

2. **Git**
   - Install Git from [git-scm.com](https://git-scm.com/)
   - Ubuntu/Debian: `sudo apt install git`

3. **Build Dependencies**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install -y build-essential clang cmake curl libssl-dev llvm libudev-dev make pkg-config protobuf-compiler
   ```

4. **Key Pair**
   - You'll need a mnemonic phrase or seed for your miner account
   - This should be the same account used in the Arion miner registration

## 1. Clone and Build the Node

### Clone the Repository

```bash
# Clone the Hippius brain repository
git clone https://github.com/thenervelab/thebrain.git
cd thebrain

# Ensure you're on the latest version
git pull origin main
```

### Build the Node

```bash
# Build the release binary (this may take 15-30 minutes)
cargo build --release

# The binary will be at: target/release/hippius
```

### Verify Build

```bash
# Check the binary works
./target/release/hippius --version
```

## 2. Run the Blockchain Node

### Start the Node

Create the data directory, then start the node:

```bash
sudo mkdir -p /var/lib/hippius/chain
sudo chown -R $USER:$USER /var/lib/hippius

./target/release/hippius \
  --base-path /var/lib/hippius/chain \
  --chain hippius \
  --bootnodes /ip4/198.244.165.236/tcp/30333/ws/p2p/12D3KooWAXNTAcp2d8rFG6iW43nYhkciWepUFJxr8yzZbELyYByb \
  --offchain-worker Always \
  --name "My Miner Node"
```

The node logs `Syncing` with a peer count above zero. Stop it with Ctrl+C before you set up the service below.

:::danger Keep RPC on localhost
By default the node answers RPC only on `localhost:9944`, which is all this guide needs. Do not add `--rpc-external` together with `--rpc-methods Unsafe`: anyone on the internet could then insert or rotate the keys of your node.
:::

#### Important Parameters:

| Parameter | Description | Required |
|-----------|-------------|----------|
| `--base-path` | Directory for blockchain data | Yes |
| `--chain` | Network to join. Use `hippius`; the chain spec is built into the binary | Yes |
| `--bootnodes` | Validator node(s) to connect to | Yes |
| `--offchain-worker` | Enable offchain worker (required for miners) | Yes |
| `--name` | Human-readable node name | Optional |
| `--rpc-port` | Port for both HTTP and WebSocket RPC, 9944 by default | Optional |

### Run as Systemd Service (Recommended)

Create `/etc/systemd/system/hippius-node.service`:

```ini
[Unit]
Description=Hippius Blockchain Node
After=network.target

[Service]
Type=simple
User=ubuntu
ExecStart=/usr/local/bin/hippius \
  --base-path /var/lib/hippius/chain \
  --chain hippius \
  --bootnodes /ip4/198.244.165.236/tcp/30333/ws/p2p/12D3KooWAXNTAcp2d8rFG6iW43nYhkciWepUFJxr8yzZbELyYByb \
  --offchain-worker Always \
  --name "Miner Node"
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Change `User` if you do not run as `ubuntu`. Enable and start the service:

```bash
# Copy binary to system location
sudo cp target/release/hippius /usr/local/bin/

# Start the service
sudo systemctl daemon-reload
sudo systemctl enable hippius-node
sudo systemctl start hippius-node

# Check status
sudo systemctl status hippius-node

# View logs
journalctl -u hippius-node -f
```

## 3. Insert Keys via RPC

After the node is running, you need to insert your miner keys. This allows the node to sign transactions on behalf of your miner account.

### Get Your Node Identity

When the node starts, it will log its Node Identity. Look for a line like:

```
🏷  Local node identity is: 12D3KooWXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Insert Keys Using RPC

The key type ID for miners is `hips`:

Run this **on the node itself**. You are prompted for the mnemonic; replace `<your_public_key>` with your account's public key in hex.

:::warning Keep the mnemonic off the command line
Don't paste the mnemonic into a `curl -d '{...}'` command. The shell saves the whole command in its history file, and while it runs every user on the host can read it in the process list (`ps`). The commands below read it without echoing it, write the request to a file that only you can read, send it with `curl -d @file`, and shred the file.
:::

```bash
# Read the mnemonic: it is not echoed and not saved in the shell history
read -rs -p "Miner mnemonic: " MINER_MNEMONIC; echo

umask 077                # files created from here on are readable by you only
PAYLOAD="$(mktemp)"

# printf is a shell builtin, so the mnemonic never shows up in the process list
printf '{"jsonrpc":"2.0","id":1,"method":"author_insertKey","params":["hips","%s","%s"]}\n' \
  "$MINER_MNEMONIC" "<your_public_key>" > "$PAYLOAD"

curl -sS -H "Content-Type: application/json" -d @"$PAYLOAD" http://localhost:9944
echo

shred -u "$PAYLOAD"      # overwrite, then delete, the request file
unset MINER_MNEMONIC
```

:::danger Don't type the mnemonic into a hosted web UI
Hosted pages such as Polkadot.js Apps (`polkadot.js.org/apps`) can also call `author_insertKey`, but then your mnemonic is typed into a page served by a third party, where the browser and every extension in it can read it, and the node's RPC has to be reachable from that browser. Insert the key from the node's own shell, as above.
:::

### Verify Key Insertion

The insert call answers `"result":null` when the key is stored. To check it again later:

```bash
curl -s -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"author_hasKey","params":["<your_public_key>","hips"]}' \
  http://localhost:9944
```

`"result":true` means the key is in the node's keystore.

## 4. Register Your Node On-Chain

After inserting keys, register your **main (coldkey) node** on the **Registration** pallet so the chain binds your **libp2p node identity** (peer ID from the logs in step 3) to your **owner** account. That flow uses **`register_node_with_coldkey`** (challenge + Ed25519 proof); it is **not** documented step-by-step here.

### Coldkey (main node) registration

Follow the dedicated guide on the machine that runs the node. It reads the **peer ID** and the **Ed25519 node key** for you.

**[Registering in the Hippius Blockchain](/earn/register-in-blockchain)** — coldkey registration with `--node-type StorageMiner`, how to verify it, and the limits on new registrations. Validator-only staking steps stay in **[Register a validator in the chain](/earn/register-validator-in-chain)**.

Pallet-level behavior (challenge domain, storage maps) is summarized in **[Registration pallet](/pallets/registration)**.

:::tip
You can also create your storage family from the provider dashboard, signing everything in your wallet extension: see **[Create your family](/operators/getting-started#create-your-family-arion-storage)**.
:::

:::tip
Use the same **coldkey** account you use in the CLI (`hippius account login-seed`) and whose keys you inserted via RPC in **Section 3** above, so the node can sign on-chain operations consistently.
:::

### Hotkey / child node — not on this page

**Hotkey** (child) setup, proxies, signatures, and **Arion pallet** registration are **not** done from the blockchain-node guide. Complete them only after you have the miner running:

**[Arion Miner Setup — Section 5: Register the miner](./running-miner#5-register-the-miner)**

That section covers registering the child account and the deposit. Then continue with the rest of [**Arion Miner Setup**](./running-miner).

## 5. Setup and Run Arion Miner

:::warning Critical Next Step
After setting up your blockchain node, you **must** set up and run the **Arion Miner** to actually perform storage mining operations and earn rewards.

The blockchain node is a prerequisite that runs in the background. The **Arion Miner is the actual mining software** that:
- Connects to the validator via P2P
- Stores and retrieves data shards
- Participates in proof-of-storage challenges
- Earns mining rewards

🚀 **[Proceed to Arion Miner Setup Guide](./running-miner)** to complete your miner setup.
:::

## 6. Verify Node Operation

### Check Sync Status

```bash
# View logs
journalctl -u hippius-node -f

# Look for sync progress:
# ⚙️  Syncing 1234 bps, target=#56789 (12 peers)
```

### Check RPC Connectivity

```bash
# Test RPC endpoint
curl -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"system_health","params":[],"id":1}' \
  http://localhost:9944

# Expected response:
# {"jsonrpc":"2.0","result":{"peers":3,"isSyncing":false,"shouldHavePeers":true},"id":1}
```

### Monitor Node Health

```bash
# Check process status
sudo systemctl status hippius-node

# Check recent logs
journalctl -u hippius-node --since "10 minutes ago"

# Check disk usage
df -h /var/lib/hippius/chain
```

## 7. Configuration Reference

### Network Ports

| Port | Protocol | Purpose | Required |
|------|----------|---------|----------|
| 30333 | TCP | P2P communication | Yes |
| 9944 | TCP | RPC over HTTP and WebSocket, localhost only | Do not expose |

### Firewall Configuration

```bash
# Allow P2P port
sudo ufw allow 30333/tcp
```

## 8. Troubleshooting

### "Failed to connect to bootnode"

- Verify the bootnode address is correct
- Check network connectivity: `nc -vz 198.244.165.236 30333`
- Ensure port 30333 is not blocked by firewall

### "RPC call failed"

- Ensure node is running: `sudo systemctl status hippius-node`
- Send the request from the node itself: RPC listens on `localhost` only
- Check that something listens on the port: `ss -tlnp | grep 9944`

### "Key insertion failed"

- Ensure the mnemonic phrase is correct
- Verify the public key matches the mnemonic
- `RPC call is unsafe to be called externally` means the request did not come from localhost. Run it on the node itself

### Node Won't Sync

- Verify bootnode is reachable
- Check system time is synchronized: `timedatectl`
- Ensure sufficient disk space: `df -h`


## 9. Maintenance

### Update Node

```bash
cd ~/thebrain
git pull origin main
cargo build --release
sudo systemctl stop hippius-node
sudo cp target/release/hippius /usr/local/bin/
sudo systemctl start hippius-node
```

### Backup Node Data

```bash
# Back up the keystore (your inserted keys) and the node key (your peer ID)
sudo sh -c 'umask 077; tar -czf hippius-node-backup.tar.gz \
  /var/lib/hippius/chain/chains/*/keystore \
  /var/lib/hippius/chain/chains/*/network/secret_ed25519'

# Store it securely: anyone who has it can act as your node
```

### Clean Old Chain Data

```bash
# Stop node
sudo systemctl stop hippius-node

# Remove chain data (keeps keystore)
sudo rm -rf /var/lib/hippius/chain/chains/*/db

# Restart to resync
sudo systemctl start hippius-node
```

### Remove the Node

[Deregister your miners](./running-miner#deregister-a-miner) first, and make a backup: the node stays registered to your account, so you need its identity if you come back. Then:

```bash
sudo systemctl disable --now hippius-node
sudo rm /etc/systemd/system/hippius-node.service /usr/local/bin/hippius
sudo systemctl daemon-reload
sudo rm -rf /var/lib/hippius/chain
```

## 10. Next Steps

After setting up your blockchain node:

1. ✅ Ensure blockchain node is fully synced
2. ✅ Verify keys are inserted in blockchain node
3. ✅ Register **coldkey** on-chain — [Registering in the Hippius Blockchain](/earn/register-in-blockchain); **hotkey/child** — [Arion Miner, section 5](./running-miner#5-register-the-miner)
4. 🚀 **[Set up and run Arion Miner](./running-miner)** - Required to start mining!

:::warning Important
The blockchain node must remain running in the background. The **Arion Miner** is what actually performs storage mining operations. You need both components (blockchain node and Arion miner) running to earn rewards.
:::
