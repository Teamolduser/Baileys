# Business, catalog and labels

Business accounts get product and label calls on top of the normal surface.

### Products

```ts
const { products } = await sock.getCatalog({ jid: businessJid })
await sock.productCreate({ name: 'Anya Pro', price: 900, currency: 'INR', … })
await sock.productUpdate(productId, { price: 1200 })
await sock.productDelete([productId])
```

Prices are in the smallest unit of the currency (`900` = ₹9.00 for INR, `900` = $9.00 for USD) — the same `offset`
convention `money()` from the payment extras uses.

### Profile and quick replies

```ts
await sock.updateProfileStatus('Back at 6')
await sock.updateProfileName('Support bot')
await sock.updateBusinessProfile({ address: '…', email: '…', description: '…' })

await sock.addOrEditQuickReply({ shortcut: '/hours', message: 'We are open 9–6 IST' })
const replies = await sock.getQuickReply()
```

### Group member labels

Member labels are the business tags shown next to a participant:

```ts
await sock.updateMemberLabel(jid, 'VIP')
await sock.updateMemberLabel(jid, '')   // clear
```

### Business agents and chat assignment

A WhatsApp Business account can hand chats to its agents (linked devices). The directory arrives with the `regular` app-state sync; a read rebuilds it from a resync when the store predates it, and rejects with `409` if it is still not synchronised.

```ts
const agents = await sock.getAgents()                  // BusinessAgent[]: id, name, deviceId, deleted, isMe
const owner = await sock.getChatAssignment(chatJid)    // the assigned agent, or undefined
const chats = await sock.getAssignedChats(agents[0])   // chat JIDs; takes an agent or its id

await sock.assignChat(chatJid, agents[0])              // assign or transfer
await sock.unassignChat(chatJid)                       // clear the assignment

sock.ev.on('agent.update', agent => {})                // BusinessAgentUpdate: a BusinessAgent plus `removed`
sock.ev.on('chat-assignment.update', ({ jid, agentId }) => {})   // agentId '' means cleared
```

`getAgents()` also lists soft-deleted devices, check `agent.deleted`. `deviceId` is `0` for the primary device and `-1` when unknown.

Catalog writes on WhatsApp Web go to Facebook's GraphQL API with the business's ad-account token. `src/Socket/business-graphql.ts` implements that token flow: `makeBusinessGraphQLClient` sends a silent nonce request, waits for the `wa_ad_account_nonce` push, exchanges the nonce for the token, caches it, and retries once when the nonce is rejected (432). Its helpers are `makeSilentNonceRequest`, `makeAccessTokenRequest`, `parseAccessTokenResponse`, `isFacebookGraphQLAuthError` and the constant `FACEBOOK_GRAPHQL_ENDPOINT`. Nothing in the socket calls it yet, so it does not run in a normal session.

### Re-fetching expired media

Media URLs expire. Re-request instead of re-downloading from a saved URL:

```ts
await sock.updateMediaMessage({ key: msg.key, message: msg.message })
```
