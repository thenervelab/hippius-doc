---
description: 6
---

# Installing a Validator Node

A validator node is a crucial component of the Hippius network that helps secure the network, validate transactions, and participate in consensus. Validators also observe miner performance — scoring nodes on bandwidth, storage, and uptime — and submit those weights to determine [how rewards are distributed](/learn/weights).

This guide will walk you through the process of setting up and running a validator node using our professional-grade Ansible deployment.

:::warning Check before you buy hardware
As of December 2026, new validators cannot register: the chain rejects them with `NodeTypeDisabled`, and the active set is limited to one validator. Ask in the [Hippius Discord](https://discord.hippius.com) first. See [how to check the current state](/earn/register-in-blockchain#check-the-current-limits).
:::

## Prerequisites

- Target host running Ubuntu 24.04
- SSH access to target host
- Ansible installed on your control machine, with the `community.general` and `community.docker` collections:

  ```bash
  ansible-galaxy collection install community.general community.docker
  ```

- Minimum system requirements:
  - 12 CPU cores
  - 128GB RAM
  - 2TB NVME storage
  - Stable internet connection
- hALPHA for transaction fees and for your bond

## Installation Steps

### 1. Clone the Deployment Repository

```bash
git clone https://github.com/thenervelab/hippius-validator
cd hippius-validator
```

### 2. Configure Your Inventory

Create or modify the inventory file at `inventory/production/hosts.yml`:

```yaml
all:
  children:
    ipfs_nodes: # The playbook only runs on this group
      hosts:
        YOUR_VALIDATOR_IP: # Replace with your server's IP address, keep the colon
      vars:
        ansible_user: ubuntu
        ansible_become: yes
        ansible_python_interpreter: /usr/bin/python3
```

For example, if your validator's IP address is `123.45.67.89`, your `hosts.yml` would look like:

```yaml
all:
  children:
    ipfs_nodes:
      hosts:
        123.45.67.89:
      vars:
        ansible_user: ubuntu
        ansible_become: yes
        ansible_python_interpreter: /usr/bin/python3
```

Make sure to:

- Replace `YOUR_VALIDATOR_IP` with your actual server IP address
- Ensure the `ubuntu` user has sudo privileges on the target machine
- Verify Python 3 is installed on the target machine

### 3. Review Configuration (Optional)

The default configuration in `group_vars/all.yml` includes:

```yaml
# Hippius Configuration
hippius_binary_url: "https://download.hippius.com/hippius"
hippius_node_name: "hippius-validator"
hippius_ports:
  rpc: 9944
  p2p: 30333
  ws: 9933

# Subtensor Configuration
subtensor_ports:
  rpc: 9945
  p2p: 30334
  ws: 9934

```

You can modify these values if needed, but the defaults are recommended for most users.

### 4. Deploy the Validator

Check that the playbook finds your server. The output must say `hosts (1)`:

```bash
ansible-playbook -i inventory/production/hosts.yml site.yml --list-hosts
```

Then run it:

```bash
ansible-playbook -i inventory/production/hosts.yml site.yml
```

This will:

- Upgrade the system packages and install Docker
- Set up an IPFS node
- Set up Subtensor node (mainnet-lite)
- Deploy Hippius validator
- Configure firewall rules
- Set up systemd services

:::warning Close the RPC ports
The playbook opens the RPC ports 9944, 9933, 9945 and 9934 in the firewall. Nothing outside the server needs them. Close them after each run:

```bash
for p in 9944 9933 9945 9934; do sudo ufw delete allow $p/tcp; done
```
:::

### 5. Configure Validator Keys

After the deployment completes, you need to configure your validator keys. This is a crucial step for participating in consensus.

The keys need two different public keys from the same seed phrase. Run this on the validator and note both `Public key (hex)` values. It asks for the phrase (`URI:`) without showing it:

```bash
# Public key for imon, babe, role, acco and hips
/opt/hippius/bin/hippius key inspect --scheme sr25519

# Public key for gran
/opt/hippius/bin/hippius key inspect --scheme ed25519
```

1. First, stop the Hippius service:

```bash
sudo systemctl stop hippius
```

2. Start Hippius temporarily in non-validator mode:

```bash
sudo /opt/hippius/bin/hippius \
    --base-path /opt/hippius/data \
    --port 30333 \
    --rpc-cors all \
    --database paritydb \
    --name hippius-validator \
    --telemetry-url "wss://telemetry.polkadot.io/submit/ 0" \
    --chain hippius \
    --node-key-file /opt/hippius/data/chains/hippius_mainnet/network/secret_ed25519
```

3. In a new terminal **on the validator host**, inject your validator keys. Each key is one `author_insertKey` call to the node's local RPC. Replace `pubkey_in_hex_format` with the public key of each key; you are prompted for the seed phrase.

:::warning Keep the seed phrase off the command line
Don't paste the seed phrase into a `curl -d '{...}'` command. The shell saves the whole command in its history file, and while it runs every user on the host can read it in the process list (`ps`). The commands below read the phrase without echoing it, write each request to a file that only you can read, send it with `curl -d @file`, and shred the file. Run them on the validator itself, against `localhost` only, and never type the phrase into a web page.
:::

```bash
# Read the hotkey seed phrase: it is not echoed and not saved in the shell history
read -rs -p "Hotkey seed phrase: " HOTKEY_SEED; echo

umask 077                # files created from here on are readable by you only
PAYLOAD="$(mktemp)"

insert_key() {           # usage: insert_key <key type> <public key in hex>
  # printf is a shell builtin, so the phrase never shows up in the process list
  printf '{"jsonrpc":"2.0","id":1,"method":"author_insertKey","params":["%s","%s","%s"]}\n' \
    "$1" "$HOTKEY_SEED" "$2" > "$PAYLOAD"
  curl -sS -H "Content-Type: application/json" -d @"$PAYLOAD" http://localhost:9944/
  echo
}

insert_key imon pubkey_in_hex_format   # IMON key
insert_key babe pubkey_in_hex_format   # BABE key
insert_key role pubkey_in_hex_format   # ROLE key
insert_key acco pubkey_in_hex_format   # ACCO key
insert_key gran pubkey_in_hex_format   # GRAN key
insert_key hips pubkey_in_hex_format   # HIPS key

shred -u "$PAYLOAD"      # overwrite, then delete, the request file
unset HOTKEY_SEED
```

Each call answers `{"jsonrpc":"2.0","id":1,"result":null}` when the key is stored.

4. After successfully injecting all keys, stop the temporary node (Ctrl+C in the terminal running Hippius)

5. Restart Hippius in validator mode:

```bash
sudo systemctl start hippius
```

6. Verify the service is running:

```bash
sudo systemctl status hippius
```

:::warning
Keep your seed phrase and keys secure. Never share them with anyone. Make sure to back them up safely.
:::

### 6. Generate and Register Session Keys

In addition to the keys above, you need to generate session keys and register them in the blockchain:

1. With your Hippius node running, execute the following command on your validator server:

```bash
curl -H "Content-Type: application/json" -d '{"id":1, "jsonrpc":"2.0", "method": "author_rotateKeys", "params":[]}' http://localhost:9944
```

2. The response will contain a session key in the format:

```json
{
  "jsonrpc": "2.0",
  "result": "0x...",
  "id": 1
}
```

3. Save the value from the "result" field (starting with "0x"). This is your session key that will be used when staking.

## Register, Bond and Validate

Continue with [Register a Validator in the Chain](/earn/register-validator-in-chain). It covers registration, bonding, submitting the session key, and how to stop validating.

If you need help, join the [Hippius Discord community](https://discord.hippius.com).

## Components Installed

### Subtensor Node

- Runs via Docker
- External ports:
  - RPC: 9945
  - P2P: 30334
  - WebSocket: 9934
- Uses warp sync for faster synchronization

### Hippius Validator

- Runs with off-chain worker support
- Default ports:
  - RPC (HTTP and WebSocket): 9944, localhost only
  - P2P: 30333
- Automatic ED25519 key management

## Monitoring Your Validator

### Check Service Status

```bash
# Check Subtensor status
docker-compose -f /opt/subtensor/docker-compose.yml ps

# Check Hippius validator status
systemctl status hippius
```

### View Logs

```bash
# Subtensor logs
docker-compose -f /opt/subtensor/docker-compose.yml logs -f

# Hippius validator logs
journalctl -u hippius -f
```

## Security Considerations

The Ansible deployment automatically implements several security best practices:

- Subtensor runs in a Docker container with resource limits
- Firewall rules are automatically configured
- Secure key management for the validator
- Regular system updates

## Troubleshooting

### Common Issues

1. Deployment fails

   - Check SSH connectivity
   - Verify Ansible version
   - Ensure target host meets requirements
   - Check network connectivity

2. Services not starting

   - Check system resources
   - Verify port availability
   - Review service logs

3. Node not syncing
   - Check network connectivity
   - Verify chain spec
   - Review Subtensor and Hippius logs

### Getting Help

- Join our Discord community
- Check the validator documentation
- Contact our support team
- Review the [GitHub repository](https://github.com/thenervelab/hippius-validator)

## Best Practices

- Regularly monitor system resources
- Keep the host system updated
- Back up validator keys
- Monitor validator performance
- Set up alerting for service issues

Remember to maintain your validator node regularly and stay updated with network upgrades. The Ansible deployment makes maintenance easier by providing a consistent and automated setup process.
