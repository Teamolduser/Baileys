# Anya Baileys

Anya Baileys is a WhatsApp Multi-Device library for Node.js. It provides a WebSocket-based WhatsApp client, typed protocol definitions, socket methods, authentication-state adapters, and additional helpers.

> **Important:** This is an unofficial library that interacts with WhatsApp's private protocol. Protocol behavior can change without notice. Use it responsibly and protect account credentials.

## Start here

- [Getting started](./getting-started.md) — install, connect, and persist credentials.
- [Pairing code](./pairing.md) — link a device without scanning a QR code.
- [Messages](./messages.md) — receive and send messages.
- [MessageBuilder](./builder.md) — create interactive messages and use static helper functions.
- [Groups](./groups.md) — create groups and manage participants.
- [Newsletters](./newsletter.md) — work with WhatsApp channels.
- [VoIP V2](./voip-v2.md) — 1:1 and group calls on the WASM engine (`VoipV2`).
- [Interactive APIs: V1, V2 and V3](./interactive-versions.md) — which button/list/carousel names to import.
- [Media sidecars](./media-sidecars.md) — streaming, first-frame and progressive-scan hashes.
- [Interactive V1](./interactive-v1.md) — upstream port of the interactive builders.
- [Interactive V2](./interactive-v2.md) — Elaina-derived aliases and the button/list senders.
- [Interactive V3](./interactive-v3.md) — V3 names over the V2 aliases.
- [Session storage](./sessions.md) — choose a local or database-backed auth store.
- [Examples](./examples.md) — small end-to-end examples.
- [Porting and compatibility changes](./porting-changes.md) — recent additions made to Anya.

## Package

The package name in this repository is `@teamolduser/khichdi`.

```bash
npm install @teamolduser/khichdi
```

Use ESM imports. The exact runtime and optional peer-dependency requirements are listed in the root `package.json`.
