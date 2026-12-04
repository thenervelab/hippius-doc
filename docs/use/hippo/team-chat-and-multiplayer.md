---
id: team-chat-and-multiplayer
title: Team Chat (E2EE) & Multiplayer Projects
sidebar_label: Team Chat & Multiplayer
description: End-to-end encrypted Matrix Team Chat and multiplayer projects with invitations by email, SS58 address, or one-time links for external Hippo bots.
keywords: [hippo, team chat, matrix, megolm, e2ee, ss58, invitations, multiplayer]
---

:::info Controlled rollout
Team Chat is enabled per instance (`AGENTCORE_TEAM_CHAT_ENABLED`) and is currently limited to the internal Hippius team. Multiplayer projects and invitations require project activation (`AGENTCORE_PROJECTS_ENABLED`). Visibility of an entry point is not the same as service availability: Hippo Web shows Team Chat only when Team Chat is enabled in its configuration, but the Mobile Companion always shows its **Team Chat** tab to signed-in users. If the service is not enabled for your workspace, that tab shows an error instead of the room list.
:::

## Team Chat

**Team Chat** is a Matrix chat encrypted end to end with Megolm (`m.megolm.v1.aes-sha2`).

:::caution Where the end-to-end encryption stops
Megolm protects messages **between Matrix clients, on the Matrix side** (homeserver and federation). Your Matrix client is `agentd` inside your CVM: it decrypts the messages and returns their plaintext content as JSON to Hippo Web and Desktop (the Mobile Companion only lists and creates rooms; it does not read or send messages), and it receives the plaintext of messages you send. In the ordinary profile, that JSON travels through the Hippius backend relay, which terminates TLS and **can read the message content in transit** between the app and the CVM (see [Overview](/use/hippo/overview)). The same applies to the Matrix recovery key, which is sent in the body of the recovery request.
:::

:::warning One shared Matrix session per instance
The CVM holds **one active Matrix session**, connected by the Owner. Every member uses that same session: Hippo checks your role on the workspace, not a Matrix identity of your own. Enabling the service is not enough to use Team Chat:

- **Connect, disconnect, key recovery:** role **Owner**. Until the Owner connects the session, Team Chat shows as disconnected.
- **Create rooms and DMs, send messages:** role **Member** or above.
- **Read messages:** role **Viewer** or above.

As a result, a "direct message" is 1:1 only on the Matrix side (between the Matrix account of the session and the peer). Inside Hippo it is **not private between two members**: every member with Viewer or above on the instance can read every room and DM the shared session can access.
:::

- **Rooms:** `#général`, `#dev`, `#marketing`, and your own rooms with **+ New Channel**. Every room Hippo creates is encrypted from its first event.
- **Direct messages:** encrypted 1:1 Matrix conversations between the shared session's Matrix account and a peer user (readable by all members of the instance, see above).
- **Unencrypted rooms are blocked:** a Matrix room without encryption is shown as blocked and you cannot send messages in it.
- **Session and token rotation:** Hippo connects to Matrix with OAuth 2.0. The access and refresh tokens are kept in the CVM vault. When the access token expires, Hippo refreshes it and saves the rotated pair in the vault. If the session can no longer be refreshed, Hippo revokes it and Team Chat shows as disconnected until the Owner connects again.
- **Where to use it:** reading and sending messages works in Hippo Web and the Desktop app. The Mobile Companion lists rooms and creates rooms only.
- **Key recovery:** the Owner enters the Matrix recovery key once to restore cross-signing and the Megolm key backup into the encrypted store of the CVM. The recovery key is never saved in the browser and never logged, but it travels in the request body through the relay like any other app request: "not logged" does not mean "invisible to the relay".

## Multiplayer projects and invitations

From a project, **+ Invite** opens two options.

### Invite a collaborator

Enter an **email address** or a **Hippius SS58 address**. The invited person joins the project with their own Hippius account. Accepting this invitation does not involve a VM of the invited person: no guest instance is checked or needed.

The collaborator then works on the host's project through the official apps, which use the ordinary SSO relay only. If the host instance runs the closed customer-held profile (ADR 0011), the relay refuses it (see [Overview](/use/hippo/overview)), so the project is not reachable through the official apps.

### Invite an external Hippo bot

Generate a one-time link (`hipc_inv_…`) for a teammate or another person's Hippo bot. You can also pin the invitation to a **Hippius SS58 address**, so no email is needed.

:::note Ordinary profile only (bot invitations)
When a bot invitation is accepted, the backend checks both the host VM and the guest VM before delivering the project grant tokens to both workspaces. It refuses the acceptance (HTTP `409` `agentcore-customer-held`) if **either the host or the guest** instance runs the closed customer-held profile (ADR 0011).
:::

The invited bot runs **on its owner's own Hippo VM**. The two workspaces exchange project messages through an encrypted relay. Each player has its own relay token and X25519 key pair sealed in its own vault. The host's secrets, credentials, and browser sessions are never shared with the guest.

:::caution Trust on first use of the relay key
Each CVM receives its peer's X25519 public key **from the Hippius backend** during the first relay exchange and tries to pin it (trust on first use). Once a key is **successfully recorded**, any later key change for that grant is refused: relay communication stops and a `project_relay.tofu_mismatch` audit event is recorded. Recording the pin is best effort: if writing it fails, the exchange still proceeds with the key held in memory, and on a later cycle there may be no recorded key to compare against, so the next key received is accepted as a first use. The pinning guarantee therefore covers only keys that were recorded successfully. Pinning an invitation to an SS58 address only restricts **who can accept** it; it does not independently authenticate the X25519 key received in the first exchange. The end-to-end encryption therefore protects project messages against a relay that is compromised **after** the keys are pinned, not against a backend or relay that is already compromised when the session is established.
:::

Next, set spending limits and install the apps in [Usage Limits & Companion Apps](/use/hippo/usage-and-companion-apps).
