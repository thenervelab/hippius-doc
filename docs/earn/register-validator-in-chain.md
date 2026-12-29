# Register a Validator in the Chain

This guide will walk you through the process of registering your validator node in the Hippius blockchain.

:::warning Validator registration is switched off
As of December 2026 the chain rejects step 1 for new validators with `NodeTypeDisabled`, and the active validator set is limited to one. Ask in the [Hippius Discord](https://discord.hippius.com) before you set up a validator. See [how to check the current state](/earn/register-in-blockchain#check-the-current-limits).
:::

## Prerequisites

Before proceeding, ensure you have:
- A fully configured validator node
- An account registered as a **validator on Bittensor subnet 75**
- hALPHA for transaction fees and for the amount you want to bond

## Steps to Register Your Validator

### Step 1: Register Your Node in the Blockchain

Follow [Registering in the Hippius Blockchain](/earn/register-in-blockchain) on the validator, and pass `--node-type Validator` in step 4.

The transaction carries a challenge signed with your node key, so it cannot be filled in by hand in Polkadot.js Apps.

### Step 2: Generate Session Keys

1. Get the session key for your validator node by running this command on your validator:

```bash
curl -H "Content-Type: application/json" -d '{"id":1, "jsonrpc":"2.0", "method": "author_rotateKeys", "params":[]}' http://localhost:9944
```


2. Copy the `result` value for the next step. The private keys stay in the node's keystore; back that up, not this value.


### Step 3: Register for Staking

Now that your validator is registered to submit weight on the Bittensor network and the session key is ready, you need to register in the staking page:

1. Go to [Polkadot.js Apps Staking Actions](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/staking/actions)

2. Click the "+ Validator" button:

   ![Add Validator Button](/img/validators/validator-button.png)

3. Bond a value (for example, 2 hALPHA - you can add more later):
   ![Bond Value](/img/validators/bond-value.png)

4. Click "Next"

5. On the SetupValidator 2/2 page, enter the session key you obtained from your server:

   ![SetupValidator2/2](/img/validators/SetupValidator2:2.png)


6. Click on the "Bond & Validate" button.


### Step 4: Verify Registration

Your validator is now listed under **Waiting** on the staking page. It becomes active when an election picks it for the active set. An era lasts 6 hours.

## Stop Validating

1. On [Staking → Accounts](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/staking/actions), choose **Stop** (`staking.chill`). You leave the set at the next election.
2. When your validator is no longer active, submit `session` → `purgeKeys` from [Extrinsics](https://polkadot.js.org/apps/?rpc=wss%3A%2F%2Frpc.hippius.network#/extrinsics).
3. Unbond with `staking` → `unbond`. After 8 eras (2 days), withdraw with `staking` → `withdrawUnbonded`.
4. [Unregister the node](/earn/register-in-blockchain#unregister-a-node).


## Next Steps

After your validator is registered:
- Monitor its status regularly
- Ensure your node remains online and properly synced
- Consider setting up monitoring alerts for your validator
