# 🌱 @teamolduser/khichdi

<h1 align='center'><img alt="Baileys logo" src="Media/logo.png" height="75"/></h1>

<p align="center">
   An extended fork of Baileys — the WebSockets-based TypeScript library for the WhatsApp Web API — with 35+ addon modules, interactive messages, albums, LaTeX rendering, rich responses, and additional message types.
   <br><br>
   <a href="https://www.npmjs.com/package/@teamolduser/khichdi">
      <img src="https://img.shields.io/npm/v/@teamolduser/khichdi?style=for-the-badge&logo=npm"/>
   </a>
   <a href="https://github.com/Teamolduser/khichdi">
      <img src="https://img.shields.io/github/stars/Teamolduser/khichdi?style=for-the-badge&logo=github"/>
   </a>
   <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge"/>
   </a>
   <a href="https://nodejs.org">
      <img src="https://img.shields.io/badge/node-%3E%3D22-339933?logo=node.js&labelColor=green&logoColor=white&style=for-the-badge"/>
   </a>
   <a href="#">
      <img src="https://img.shields.io/badge/ESM-only?logo=javascript&labelColor=yellow&logoColor=black&style=for-the-badge"/>
   </a>
   <a href="https://deepwiki.com/Teamolduser/khichdi">
      <img src="https://deepwiki.com/badge.svg" alt="Ask Deep-Wiki"/>
   </a>
</p>

---

## ⚠️ Important Notice

This library is an unofficial, community-maintained fork and is in no way affiliated with or endorsed by WhatsApp/Meta. Use at your own discretion. Do not spam people with this. We discourage any stalkerware, bulk or automated messaging usage.

---

## 📌 Overview

### ✨ Highlights

| Feature | What it covers |
|---|---|
| 🔌 Multi-Device | Connects to WhatsApp through the Baileys Multi-Device protocol. |
| 🔐 Pairing code | Supports the regular pairing code and a custom 8-character code. |
| 🖱️ Interactive buttons | Quick reply, URL, copy, call, list/select, location and the other native-flow buttons. |
| 🧱 MessageBuilder built in | `Button`, `ButtonV2`, `Carousel` (exported as `CarouselV2` / `MB.Carousel`), `AIRich` and `Toolkit` ship in the same package. |
| 🖼️ Albums | Sends several images/videos as a single album message. |
| 📢 Channels | Creates, follows, edits, reacts to and reads WhatsApp Channels. |
| 👥 Groups | Group creation, member management, metadata, description changes and more. |
| 🪪 LID / PN addressing | Supports the newer LID addressing and exposes the PN/JID alternative WhatsApp provides when there is one. |
| 📷 Profile photo | Fetches, changes and removes profile photos. |
| 🤖 AI Rich | Experimental rich-response builder for text, code, tables, media, suggestions and other layouts. |
| 📞 Voice and video calls | Audio, video and screen-share calls on sessions the bot already owns, with a playlist driving the call. |
| 🗄️ Database sessions | Keeps the session in SQLite, PostgreSQL, MySQL, MongoDB, Redis or NekoDB instead of files. |
| 📦 ESM | ESM-first package; needs Node.js 24 or newer. |

### 🗺️ What can it do?

New here? This is the whole library at a glance. Every row links to the section that shows the code.

| I want to… | Use | Read |
|---|---|---|
| Log in and stay logged in | `useMultiFileAuthState`, `usePostgresAuthState`, … | [Session storage](en/sessions.md), [Database auth states](#database-auth-states) |
| Log in without scanning a QR | pairing code | [Pairing code guide](en/pairing.md), [Request custom pairing code](#-request-custom-pairing-code) |
| React to incoming messages | `messages.upsert` | [Messages guide](en/messages.md), [Events](#-events) |
| Send text, images, video, files, location, polls | `sock.sendMessage` | [Sending messages](#%EF%B8%8F-sending-messages), [Sending media](#-sending-media-messages) |
| Send buttons, lists, carousels | `Button`, `ButtonV2`, `CarouselV2` (`MB.Carousel`) | [Sending interactive messages](#-sending-interactive-messages), [MessageBuilder / AIRich](#messagebuilder--airich) |
| Send AI-style cards | `AIRich`, A2UI | [MessageBuilder / AIRich](#messagebuilder--airich), [A2UI cards](#a2ui-cards-and-airichmessage) |
| Read rich messages sent by other bots | `readRichMessage` | [A2UI cards](#a2ui-cards-and-airichmessage), [All message types](#-all-message-types) |
| Send several photos as one post | album message | [Album](#%EF%B8%8F-album-image--video) |
| Manage channels | channel helpers | [Newsletter management](#-newsletter-management), [Channel methods](#channel-newsletter-methods) |
| Manage groups | `groupCreate`, `groupParticipantsUpdate`, … | [Group management](#-group-management) |
| Manage communities | community helpers | [Community management](#-community-management) |
| Block, unblock, report spam | `updateBlockStatus`, `reportSpam` | [Account and chat methods](#account-and-chat-methods), [Privacy management](#-privacy-management) |
| Show typing, read receipts, presence | `sendPresenceUpdate`, `readMessages` | [Chat control](#10-chat-control-typing--pinned-messages--read-receipts), [Presence monitor](#33-presence-monitor-onlineoffline-tracking) |
| Pin, archive, mute, star chats | `chatModify` | [Chat control](#10-chat-control-typing--pinned-messages--read-receipts), [Account and chat methods](#account-and-chat-methods) |
| Use business labels and the catalog | label and catalog helpers | [Business management](#-business-management), [Account and chat methods](#account-and-chat-methods) |
| Create call links, reject calls | `createCallLink`, `rejectCall` | [Call handling](#16-call-handling-full) |
| Call people and play audio | `makeVoipClient`, `voip.call` | [Voice calling](#30-voice-calling-wasm-based-same-session) |
| Play a queue of tracks in a call | `playlist`, `enqueue`, `idleGraceMs` | [Call queues](#audio-queue) |
| Send video or share the screen in a call | `video: true`, `screenShare: true` | [Video calls](#video-calls), [Screen sharing](#screen-sharing) |
| Call a whole group at once | `voip.callGroup` | [Group calls](#group-calls) |
| Change or read profile photos | profile photo helpers | [Profile management](#-profile-management) |
| Schedule messages for later | scheduled messages | [Message scheduler](#8-message-scheduler), [Scheduled-message protocol helpers](#scheduled-message-protocol-helpers) |
| Follow WhatsApp Web changes | `npm run wa:update` | [Updating the WhatsApp Web version](#-updating-the-whatsapp-web-version) |
| Know when my number is in trouble | account health signals | [Account health signals](#%EF%B8%8F-account-health-signals) |
| Understand LID vs PN jids | addressing helpers | [JID utilities & LID support](#17-jid-utilities--lid-support) |
| Find out why `conversation` is empty | `normalizeMessageContent` | [All message types](#-all-message-types) |
| Fix what is broken | — | [Troubleshooting](#-troubleshooting) |

---

### 📚 Documentation

English guides are maintained in [`docs/en/`](en/index.md): [getting started](en/getting-started.md), [MessageBuilder](en/builder.md), [groups](en/groups.md), [newsletters](en/newsletter.md), [session storage](en/sessions.md), `sticker packs`, [unified VoIP](en/voip.md), and the [porting/compatibility change log](en/porting-changes.md). See [`docs/README.md`](README.md) for the guide index. The generated TypeScript API reference can be built with `yarn build:docs`.

### Ported-feature usage map

The cumulative Anya/Elaina work is documented below; start with the examples in this README, then use the focused guides for details.

| Feature / API | Where to find usage |
| --- | --- |
| MessageBuilder / AIRich, `MB` static helpers | [MessageBuilder guide](en/builder.md), [README section](#messagebuilder--airich) |
| Store root exports (`makeInMemoryStore`, `makeOrderedDictionary`, `ObjectRepository`) | [README section](#store-apis-at-the-package-root), [porting guide](en/porting-changes.md#2-store-root-exports) |
| MongoDB `useMongoAuthState2`, SQLite `useSqliteAuthState2` | [Session guide](en/sessions.md), [README auth-state sections](#mongodb-auth-state-2-usemongoauthstate2) |
| PostgreSQL, MySQL/MariaDB, Redis and NekoDB auth adapters | [Session guide](en/sessions.md), [README database auth states](#database-auth-states) |
| Sticker packs: Elaina flat syntax and Anya nested syntax | `Sticker-pack guide`, [README sticker-pack section](#-sticker-pack) |
| TTL cache, HTML mini-app validation / multiplayer, voice transcription / wake phrases | [README ported utilities](#additional-ported-utilities), `addons reference` |
| Status stickers, social/video preview metadata, scheduled-message helpers | [README ported utilities](#additional-ported-utilities), [porting guide](en/porting-changes.md) |
| Native-flow validation and group-metadata guards | [README ported utilities](#additional-ported-utilities) |
| Unified Anya + Elaina VoIP (`sock.makeVoipClient()`) | [VoIP guide](en/voip.md), [README unified VoIP section](#unified-voip-api) |
| Remaining protocol/socket additions, newsletter/account/message APIs | [README compatibility and ported API sections](#innovatorssoft-readme-compatibility), [porting changelog](en/porting-changes.md) |
| **Complete usage index — every feature, old and new** | [Usage index](#usage-index--everything-old-and-new) |

The root README is the broad usage catalog. The guide pages explain setup and lifecycle details. Ported source files retain their source and license headers where applicable.

### ✨ Highlights

This fork is based on the original open-source Baileys library
and adds fork-exclusive functionality on top of it — 35+ addon modules
(rich responses, interactive buttons, scheduling, status posting, call
handling, extra auth-state backends, and more), a WhatsApp username API,
album send, sticker packs, LaTeX rendering, and features ported from other
community forks (credited inline throughout this README and in
`src/Addons/`).

> [!IMPORTANT]
> Full credit and respect for the original library belong to
> its maintainers and contributors:
> [purpshell](https://github.com/purpshell),
> [jlucaso1](https://github.com/jlucaso1),
> [adiwajshing](https://github.com/adiwajshing). Where a specific feature
> in this fork was ported from another community fork rather than written
> from scratch, it is credited at the point it's documented below and in
> the source comment where it lives.

### 📥 Install

```
yarn add @teamolduser/khichdi
```

or

```
npm install @teamolduser/khichdi
```

For the latest unreleased fixes/features straight from source, clone this
repository and install locally:

```
git clone https://github.com/Teamolduser/khichdi
cd Bail
yarn install
yarn build
```

Then import your code using:

```ts
import makeWASocket from '@teamolduser/khichdi'
```

Do check out & run `example.ts` or
[`assets/examples/example.js`](../assets/examples/example.js) to see an example
usage of the library, covering most common use cases plus this fork's
addon-based features (pairing code, media handling, link previews, and
more).

### 🚀 Quick Start

Connect, listen for messages, and auto-reply — in under 15 lines:

```ts
import makeWASocket, { DisconnectReason, useMultiFileAuthState } from '@teamolduser/khichdi'
import { Boom } from '@hapi/boom'

async function connect() {
	const { state, saveCreds } = await useMultiFileAuthState('baileys_auth_info')
	const sock = makeWASocket({ auth: state, printQRInTerminal: true })

	sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
		if (connection === 'close') {
			const shouldReconnect = (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut
			if (shouldReconnect) connect()
		} else if (connection === 'open') {
			console.log('✅ Connected!')
		}
	})

	sock.ev.on('messages.upsert', ({ messages }) => {
		for (const msg of messages) {
			if (!msg.key.fromMe) sock.sendMessage(msg.key.remoteJid!, { text: 'Hello!' })
		}
	})

	sock.ev.on('creds.update', saveCreds)
}

connect()
```

> 💡 Scan the QR code printed in your terminal with WhatsApp on your phone to log in.
> Prefer a pairing code instead? See [Request Custom Pairing Code](#-request-custom-pairing-code) below.

#### 📋 A Few More, Copy-Paste Ready

**1️⃣ Text with mentions**
```ts
await sock.sendMessage(jid, { text: 'Hi @123456789!', mentions: ['123456789@s.whatsapp.net'] })
```

**2️⃣ Image with caption**
```ts
await sock.sendMessage(jid, { image: { url: './photo.jpg' }, caption: 'Check this out 📸' })
```

**3️⃣ Interactive buttons**
```ts
await sock.sendMessage(jid, {
	text: 'Pick one:',
	interactiveButtons: [
		{ text: 'Visit site', url: 'https://example.com' },
		{ text: 'Reply', id: 'reply-1' }
	]
})
```

**4️⃣ Poll**
```ts
await sock.sendMessage(jid, { poll: { name: 'Best day?', values: ['Mon', 'Fri'], selectableCount: 1 } })
```

Every feature this fork adds beyond upstream Baileys — album send, sticker
packs, rich AI-style responses, LaTeX, scheduling helpers, and more — is
documented in full below, in
[🧩 @teamolduser/khichdi Fork-Exclusive Features](#-teamolduserkhichdi-fork-exclusive-features).

### 📋 Table of Contents
- [🚀 Quick Start](#-quick-start)
- [📋 Table of Contents](#-table-of-contents)
- [✨ Highlights](#-highlights)
- [🛠️ Internal Adjustments](#%EF%B8%8F-internal-adjustments)
- [📨 Messages Handling & Compatibility](#-highlights)
- [🧩 Additional Message Options](#-additional-message-options)
- [📥 Installation](#-installation)
   - [🧩 Import (ESM & CJS)](#-import-esm--cjs)
- [🌐 Connect to WhatsApp (Quick Step)](#-connect-to-whatsapp-quick-step)
   - [🔐 Auth State](#-auth-state)
- [🗄️ Implementing Data Store](#%EF%B8%8F-implementing-data-store)
- [🪪 WhatsApp IDs Explain](#-whatsapp-ids-explain)
- [✉️ Sending Messages](#%EF%B8%8F-sending-messages)
   - [🔠 Text](#-text)
   - [🔔 Mention](#-mention)
   - [😁 Reaction](#-reaction)
   - [📌 Pin Message](#-pin-message)
   - [🔖 Keep Chat](#-keep-chat)
   - [➡️ Forward Message](#%EF%B8%8F-forward-message)
   - [👤 Contact](#-contact)
   - [📍 Location](#-location)
   - [🗓️ Event](#%EF%B8%8F-event)
   - [👥 Group Invite](#-group-invite)
   - [🛍️ Product](#%EF%B8%8F-product)
   - [📊 Poll](#-poll)
   - [💭 Button Response](#-button-response)
   - [✨ Rich Response](#-rich-response)
   - [🧾 Message with Code Block](#-message-with-code-block)
   - [🌏 Message with Inline Entities](#-message-with-inline-entities)
   - [📋 Message with Table](#-message-with-table)
   - [🎞️ Status Mention](#%EF%B8%8F-status-mention)
- [📁 Sending Media Messages](#-sending-media-messages)
   - [🖼️ Image](#%EF%B8%8F-image)
   - [🎥 Video](#-video)
   - [📃 Sticker](#-sticker)
   - [💽 Audio](#-audio)
   - [🗂️ Document](#%EF%B8%8F-document)
   - [🖼️ Album (Image & Video)](#%EF%B8%8F-album-image--video)
   - [📦 Sticker Pack](#-sticker-pack)
- [👉🏻 Sending Interactive Messages](#-sending-interactive-messages)
   - [🔘 Buttons](#-buttons)
   - [📋 List](#-list)
   - [🗄️ Interactive](#%EF%B8%8F-interactive)
   - [🫙 Hydrated Template](#-hydrated-template)
- [💳 Sending Payment Messages](#-sending-payment-messages)
   - [➕ Invite Payment](#-invite-payment)
   - [🧾 Invoice](#-invoice)
   - [🛍️ Order](#%EF%B8%8F-order)
   - [💳 Request Payment](#-request-payment)
- [👁️ Other Message Options](#%EF%B8%8F-other-message-options)
   - [🤖 AI Icon](#-ai-icon)
   - [🕒 Ephemeral](#-ephemeral)
   - [📰 External Ad Reply](#-external-ad-reply)
   - [🧑‍🧑‍🧒 Group Status](#%E2%80%8D%E2%80%8D-group-status)
   - [🐱 Lottie Sticker](#-lottie-sticker)
   - [🧩 Raw](#-raw)
   - [🏷️ Secure Meta Service Label](#%EF%B8%8F-secure-meta-service-label)
   - [📑 Spoiler](#-spoiler)
   - [👁️ View Once](#%EF%B8%8F-view-once)
   - [👁️ View Once V2](#%EF%B8%8F-view-once-v2)
   - [👁️ View Once V2 Extension](#%EF%B8%8F-view-once-v2-extension)
- [♻️ Modify Messages](#%EF%B8%8F-modify-messages)
   - [🗑️ Delete Messages](#%EF%B8%8F-delete-messages)
   - [✏️ Edit Messages](#%EF%B8%8F-edit-messages)
- [🧰 Additional Contents](#-additional-contents)
   - [🏷️ Find User ID (JID|PN/LID)](#%EF%B8%8F-find-user-id-jidpnlid)
   - [🔑 Request Custom Pairing Code](#-request-custom-pairing-code)
   - [🖼️ Image Processing](#%EF%B8%8F-image-processing)
   - [📣 Newsletter Management](#-newsletter-management)
   - [👥 Group Management](#-group-management)
   - [👥 Community Management](#-community-management)
   - [👤 Profile Management](#-profile-management)
   - [🛒 Business Management](#-business-management)
   - [🔐 Privacy Management](#-privacy-management)
   - [📡 Events](#-events)
- [🧩 @teamolduser/khichdi Fork-Exclusive Features](#-teamolduserkhichdi-fork-exclusive-features)
- [📦 Fork Base](#-fork-base)
- [📣 Credits](#-credits)
- [Elaina Baileys 1.4.5 sync](#elaina-baileys-145-sync)

### 🛠️ Internal Adjustments
- 🖼️ Fixed an issue where media could not be sent to newsletters due to an upstream issue.
- 📁 Reintroduced [`makeInMemoryStore`](#%EF%B8%8F-implementing-data-store) with a minimal ESM adaptation and small adjustments for Baileys v7.
- 📦 Switched FFmpeg execution from `exec` to `spawn` for safer process handling.
- 🗃️ Added [`@napi-rs/image`](https://www.npmjs.com/package/@napi-rs/image) as a supported image processing backend in [`getImageProcessingLibrary()`](#%EF%B8%8F-image-processing), offering a balance between performance and compatibility.

### 📨 Messages Handling & Compatibility
- 📩 Expanded messages support for:
   - 🖼️ [Album Message](#%EF%B8%8F-album-image--video)
   - 👤 [Group Status Message](#%E2%80%8D%E2%80%8D-group-status)
   - 👉🏻 [Interactive Message](#-sending-interactive-messages) (buttons, lists, native flows, templates, carousels).
   - 🎞️ [Status Mention Message](#%EF%B8%8F-status-mention)
   - 📦 [Sticker Pack Message](#-sticker-pack)
   - ✨ [Rich Response Message](#-rich-response) **[NEW]**
   - 🧾 [Message with Code Blocks](#-message-with-code-block) **[NEW]**
   - [🌏 Message with Inline Entities](#-message-with-inline-entities) **[NEW]**
   - 📋 [Message with Table](#-message-with-table) **[NEW]**
   - 💳 [Payment-related Message](#-sending-payment-messages) (payment requests, invites, orders, invoices).
- 📰 Simplified sending messages with ad thumbnail using [`externalAdReply`](#-external-ad-reply), without requiring manual `contextInfo`.
- 💭 Added support for quoting messages inside channel (newsletter). **[NEW]**
- 🎀 Added support for [custom button icon](#%EF%B8%8F-interactive). **[NEW]**

### 🧩 Additional Message Options
- 👁️ Added optional boolean flags for message handling:  
   - 🤖 [`ai`](#-ai-icon) - AI icon on message
   - 📣 [`mentionAll`](#-mention) - Mention all group participants without requiring their JIDs in `mentions` or `mentionedJid` **[NEW]**
   - 🔧 [`ephemeral`](#-ephemeral), [`groupStatus`](#%E2%80%8D%E2%80%8D-group-status), [`isLottie`](#-lottie-sticker), [`spoiler`](#-spoiler), [`viewOnce`](#%EF%B8%8F-view-once), [`viewOnceV2`](#%EF%B8%8F-view-once-v2), [`viewOnceV2Extension`](#%EF%B8%8F-view-once-v2-extension), [`interactiveAsTemplate`](#%EF%B8%8F-interactive) - Message wrappers
   - 🔒 [`secureMetaServiceLabel`](#%EF%B8%8F-secure-meta-service-label) - Secure meta service label on message **[NEW]**
   - 📄 [`raw`](#-raw) - Build your message manually **(DO NOT USE FOR EXPLOITATION)**

### 📥 Installation

- 📄 Via `package.json`

```json
# NPM
"dependencies": {
   "@teamolduser/khichdi": "latest"
}

# GitHub
"dependencies": {
   "@teamolduser/khichdi": "github:Teamolduser/khichdi"
}
```

- ⌨️ Via terminal

```bash
# NPM
npm i @teamolduser/khichdi@latest

# GitHub
npm i github:Teamolduser/khichdi
```

#### 🧩 Import (ESM & CJS)

```javascript
// --- ESM
import { makeWASocket } from '@teamolduser/khichdi'

// --- CJS (tested and working on Node.js 24 ✅)
const { makeWASocket } = require('@teamolduser/khichdi')
```

### 🌐 Connect to WhatsApp (Quick Step)

```javascript
import { makeWASocket, delay, DisconnectReason, useMultiFileAuthState } from '@teamolduser/khichdi'
import { Boom } from '@hapi/boom'
import pino from 'pino'

// --- Connect with pairing code
const myPhoneNumber = '6288888888888'

const logger = pino({ level: 'silent' })

const connectToWhatsApp = async () => {
   const { state, saveCreds } = await useMultiFileAuthState('session')
    
   const sock = makeWASocket({
      logger,
      auth: state
   })

   sock.ev.on('creds.update', saveCreds)

   sock.ev.on('connection.update', (update) => {
      const { connection, lastDisconnect } = update
      if (connection === 'connecting' && !sock.authState.creds.registered) {
         await delay(1500)
         const code = await sock.requestPairingCode(myPhoneNumber)
         console.log('🔗 Pairing code', ':', code)
      }
      else if (connection === 'close') {
         const shouldReconnect = new Boom(connection?.lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut
         console.log('⚠️ Connection closed because', lastDisconnect.error, ', reconnecting ', shouldReconnect)
         if (shouldReconnect) {
            connectToWhatsApp()
         }
      }
      else if (connection === 'open') {
         console.log('✅ Successfully connected to WhatsApp')
      }
   })

   sock.ev.on('messages.upsert', async ({ messages }) => {
      for (const message of messages) {
         if (!message.message) continue

         console.log('🔔 Got new message', ':', message)
         await sock.sendMessage(message.key.remoteJid, {
            text: '👋🏻 Hello world'
         })
      }
   })
}

connectToWhatsApp()
```

#### 🔐 Auth State

> [!NOTE]
> You can use the experimental `useSingleFileAuthState` and `useSqliteAuthState` as an alternative to `useMultiFileAuthState`. However, `useSingleFileAuthState` already includes an internal caching mechanism, so there is no need to wrap `state.keys` with `makeCacheableSignalKeyStore`.

### 🗄️ Implementing Data Store

> [!CAUTION]
> I highly recommend building your own data store, as keeping an entire chat history in memory can lead to excessive RAM usage.

```javascript
import { makeWASocket, makeInMemoryStore, delay, DisconnectReason, useMultiFileAuthState } from '@teamolduser/khichdi'
import { Boom } from '@hapi/boom'
import pino from 'pino'

const myPhoneNumber = '6288888888888'

// --- Create your store path
const storePath = './store.json'

const logger = pino({ level: 'silent' })

const connectToWhatsApp = async () => {
   const { state, saveCreds } = await useMultiFileAuthState('session')
    
   const sock = makeWASocket({
      logger,
      auth: state
   })

   const store = makeInMemoryStore({
      logger,
      socket: sock
   })

   store.bind(sock.ev)

   sock.ev.on('creds.update', saveCreds)

   sock.ev.on('connection.update', (update) => {
      const { connection, lastDisconnect } = update
      if (connection === 'connecting' && !sock.authState.creds.registered) {
         await delay(1500)
         const code = await sock.requestPairingCode(myPhoneNumber)
         console.log('🔗 Pairing code', ':', code)
      }
      else if (connection === 'close') {
         const shouldReconnect = new Boom(connection?.lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut
         console.log('⚠️ Connection closed because', lastDisconnect.error, ', reconnecting ', shouldReconnect)
         if (shouldReconnect) {
            connectToWhatsApp()
         }
      }
      else if (connection === 'open') {
         console.log('✅ Successfully connected to WhatsApp')
      }
   })

   sock.ev.on('chats.upsert', () => {
      console.log('✉️ Got chats', store.chats.all())
   })

   sock.ev.on('contacts.upsert', () => {
      console.log('👥 Got contacts', Object.values(store.contacts))
   })

   // --- Read store from file
   store.readFromFile(storePath)

   // --- Save store every 3 minutes
   setInterval(() => {
      store.writeToFile(storePath)
   }, 180000)
}

connectToWhatsApp()
```

### 🪪 WhatsApp IDs Explain

`id` is the WhatsApp ID, called `jid` and `lid` too, of the person or group you're sending the message to.
- It must be in the format `[country code][phone number]@s.whatsapp.net`
   - Example for people: `19999999999@s.whatsapp.net` and `12699999999@lid`.
   - For groups, it must be in the format `123456789-123345@g.us`.
- For Meta AI, it's `11111111111@bot`.
- For broadcast lists, it's `[timestamp of creation]@broadcast`.
- For stories, the ID is `status@broadcast`.

### ✉️ Sending Messages

> [!NOTE]
> You can get the `jid` from `message.key.remoteJid` in the first example.

#### 🔠 Text

```javascript
// --- Send a regular text message
sock.sendMessage(jid, {
   text: '👋🏻 Hello'
}, {
   quoted: message
})

// --- Send a text message with a link preview
const urlA = 'https://www.npmjs.com/package/@teamolduser/khichdi'

sock.sendMessage(jid, {
   text: urlA + ' 👆🏻 Check it out!',
   linkPreview: {
      'matched-text': urlA,
      title: '🌱 @teamolduser/khichdi',
      description: 'Underrated Baileys Fork',
      previewType: 0, // --- Use 1 for video playback in the link preview
      jpegThumbnail: fs.readFileSync('./path/to/image.jpg')
   }
})

> [!NOTE]
> **`linkPreview` field shapes:**
> - Omit it, or pass `linkPreview: true` → auto-detects the first URL in
>   `text` and fetches a preview for it automatically. (`true` used to fall
>   through and silently produce a broken, empty preview — fixed to behave
>   the same as omitting it.)
> - A full object (as above) → used as-is, no fetch.
> - A bare string, e.g. `linkPreview: 'https://example.com'` → fetches a
>   preview for *that* URL specifically, even if it differs from what's in
>   `text`. (Passing a string used to silently produce a broken, empty
>   preview — fixed to actually fetch now.)
> - `null` → forces no preview at all, even if `text` contains a URL.
>
> **Auto-detection requires `link-preview-js` to be installed** —
> it's an optional peer dependency (not pulled in automatically by
> `npm install @teamolduser/khichdi`), since not everyone needs link
> previews. Run `npm install link-preview-js` (or `yarn add
> link-preview-js`) once, or the message still sends fine but silently
> without a preview. A one-line warning is logged if it's missing.

#### `sock.sendLinkPreviewFor()` — fetch + send a preview for a specific URL

A reusable helper for "fetch a real preview for this URL and send it",
rather than hand-rolling `getUrlInfo` + `prepareWAMessageMedia` +
`generateWAMessageFromContent` + `relayMessage` yourself each time:

```javascript
// Just the URL — message text defaults to the URL itself
await sock.sendLinkPreviewFor(jid, 'https://github.com/WhiskeySockets/Baileys')

// Custom message text, real fetched preview
await sock.sendLinkPreviewFor(jid, url, '🚀 Check this out!')

// Keep the real fetched OG image/description, override just the title
await sock.sendLinkPreviewFor(jid, url, { text: '🚀 Check this out!', title: 'My own title' })
```

Unlike the auto-detect-from-`text` path (which fails silently by
design — a preview is a nice-to-have, it shouldn't block sending), this
throws if the URL genuinely can't be resolved, since here you explicitly
asked for a preview of it. Same optional-`link-preview-js`/
`generateHighQualityLinkPreview` behavior applies underneath.

// --- Send a text message with a large link preview and favicon
import { prepareWAMessageMedia } from '@teamolduser/khichdi'

const urlB = 'https://www.npmjs.com/package/@teamolduser/khichdi#readme'

const { imageMessage: image } = await prepareWAMessageMedia({
   image: {
      url: './path/to/image.jpg'
   }
}, {
   upload: sock.waUploadToServer,
   mediaTypeOverride: 'thumbnail-link'
})

// --- Set the thumbnail display size
image.height = 720
image.width = 480

sock.sendMessage(jid, {
   text: urlB + ' 👆🏻 Check it out!',
   linkPreview: {
      'matched-text': urlB,
      title: '🌱 @teamolduser/khichdi',
      description: 'Underrated Baileys Fork',
      previewType: 0,
      jpegThumbnail: fs.readFileSync('./path/to/image.jpg'),
      highQualityThumbnail: image,
      linkPreviewMetadata: {
         linkMediaDuration: 0, // --- Duration in seconds (for video/audio content)
         socialMediaPostType: 1, // --- Enum: 0 = NONE, 1 = REEL, 2 = LIVE_VIDEO, 3 = LONG_VIDEO, 4 = SINGLE_IMAGE, 5 = CAROUSEL
      } // --- Additional metadata for large link preview
   },
   favicon: {
      url: './path/to/tiny-image.ico'
   }
})
```

#### 🔔 Mention

```javascript
// --- Regular mention
sock.sendMessage(jid, {
   text: '👋🏻 Hello @628123456789',
   mentions: ['628123456789@s.whatsapp.net']
}, {
   quoted: message
})

// --- Mention all
sock.sendMessage(jid, {
   text: '👋🏻 Hello @all',
   mentionAll: true
}, {
   quoted: message
})

// --- Mention a group (the `@<group id>` token is appended to the text when it is missing)
sock.sendMessage(jid, {
   text: '📣 Join us in',
   groupMentions: [{ groupJid: '120363000000000000@g.us', groupSubject: 'Team chat' }]
})
```

#### 😁 Reaction

```javascript
sock.sendMessage(jid, {
   react: {
      key: message.key,
      text: '✨'
   }
})
```

#### 📌 Pin Message

```javascript
sock.sendMessage(jid, {
   pin: message.key,
   time: 86400, // --- Set the value in seconds: 86400 (1d), 604800 (7d), or 2592000 (30d)
   type: 1 // --- Or 2 to remove
})
```

#### 🔖 Keep Chat

> [!NOTE]
> Keep Chat can only be used in chats or groups with disappearing messages enabled.

```javascript
sock.sendMessage(jid, {
   keep: message.key,
   type: 1 // --- Or 2 to remove
})
```

#### ➡️ Forward Message

```javascript
sock.sendMessage(jid, {
   forward: message,
   force: true // --- Optional
})
```

#### 👤 Contact

```javascript
const vcard = 'BEGIN:VCARD\n'
            + 'VERSION:3.0\n'
            + 'FN:Jane Doe\n'
            + 'ORG:Waitress;\n'
            + 'TEL;type=CELL;type=VOICE;waid=628123456789:+62 8123 4567 89\n'
            + 'END:VCARD'

sock.sendMessage(jid, {
   contacts: {
      displayName: 'Jane Doe',
      contacts: [
         { vcard }
      ]
   }
}, {
   quoted: message
})
```

#### 📍 Location

```javascript
sock.sendMessage(jid, {
   location: {
      degreesLatitude: 24.121231,
      degreesLongitude: 55.1121221,
      name: '👋🏻 I am here'
   }
}, {
   quoted: message
})
```

#### 🗓️ Event

```javascript
sock.sendMessage(jid, {
   event: {
      name: '🎶 Meet & Mingle Party',
      description: 'Meet & Mingle Party is a fun, casual gathering to connect, chat, and build new relationships within the community.',
      call: 'audio', // --- Or "video", this field is optional
      startDate: new Date(Date.now() + 3600000),
      endDate: new Date(Date.now() + 28800000),
      isCancelled: false, // --- Optional
      isScheduleCall: false, // --- Optional
      extraGuestsAllowed: false, // --- Optional
      location: {
         name: 'Jakarta',
         degreesLatitude: -6.2,
         degreesLongitude: 106.8
      }
   }
}, {
   quoted: message
})
```

#### 👥 Group Invite

```javascript
const inviteCode = groupUrl
   .split('chat.whatsapp.com/')[1]
   ?.split('?')[0]

const groupJid = '1201111111111@g.us'
const groupName = '@teamolduser/khichdi'

sock.sendMessage(jid, {
   groupInvite: {
      inviteCode,
      inviteExpiration: Date.now() + 86400000,
      text: '👋🏻 Hello, we invite you to join our group.',
      jid: groupJid,
      subject: groupName,
   }
}, {
   quoted: message
})
```

#### 👥 Group Invite (v4, direct to a participant)

Lower-level than `content.groupInvite` above — it doesn't auto-fetch the
group's profile picture, so pass `jpegThumbnail` yourself if you want one
shown. Available both as dedicated functions and as `sendMessage` content
keys; `sendGroupV4Invite`/`sock.sendGroupV4Invite` and
`sendGroupInviteV4`/`sock.sendGroupInviteV4` are identical aliases of each
other, so use whichever name reads better to you.

```javascript
// --- As a dedicated function call
await sock.sendGroupV4Invite(
   groupJid,          // --- The group's jid
   participantJid,    // --- Who to send the invite to
   inviteCode,
   Date.now() + 86400000, // --- inviteExpiration, optional
   groupName,          // --- optional
   '👋🏻 Hello, we invite you to join our group.', // --- caption, optional
   jpegThumbnail        // --- Buffer, optional
)

// --- Alias, same signature
await sock.sendGroupInviteV4(groupJid, participantJid, inviteCode)

// --- As sendMessage content-key shorthand
sock.sendMessage(participantJid, {
   sendGroupV4Invite: {
      groupJid,
      inviteCode,
      inviteExpiration: Date.now() + 86400000, // --- Optional
      groupName,                                // --- Optional
      caption: '👋🏻 Hello, we invite you to join our group.', // --- Optional
      jpegThumbnail                             // --- Buffer, optional
   }
})

// --- Same, via the sendGroupInviteV4 alias key
sock.sendMessage(participantJid, {
   sendGroupInviteV4: {
      groupJid,
      inviteCode,
      inviteExpiration: Date.now() + 86400000,
      groupName,
      caption: '👋🏻 Hello, we invite you to join our group.',
      jpegThumbnail
   }
})
```

#### 🛍️ Product

```javascript
import { randomUUID } from 'crypto'

sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   body: '👋🏻 Check my product here!',
   footer: '@teamolduser/khichdi',
   product: {
      currencyCode: 'INR',
      description: '🛍️ Interesting product!',
      priceAmount1000: 70_000_000,
      productId: randomUUID(),
      productImageCount: 1,
      salePriceAmount1000: 65_000_000,
      signedUrl: 'https://www.npmjs.com/package/@teamolduser/khichdi',
      title: '📦 Store (Premium)',
      url: 'https://www.npmjs.com/package/@teamolduser/khichdi'
   },
   businessOwnerJid: '0@s.whatsapp.net'
})
```

#### 📊 Poll

```javascript
// --- Regular poll message
sock.sendMessage(jid, {
   poll: {
      name: '🔥 Voting time',
      values: ['Yes', 'No'],
      selectableCount: 1,
      toAnnouncementGroup: false,
      endDate: new Date(Date.now() + 28800000), // --- Optional
      hideVoter: false, // --- Optional
      canAddOption: false // --- Optional
   }
}, {
   quoted: message
})

// --- Photo poll: options with a picture (V3 poll message, each picture is sent as a linked message)
sock.sendMessage(jid, {
   poll: {
      name: '🍕 Pick one',
      values: [
         { name: 'Margherita', image: { url: './margherita.jpg' } },
         { name: 'Pepperoni', image: { url: './pepperoni.jpg' } },
         'No picture option'
      ],
      selectableCount: 1
   }
})
// `{ name, optionHash }` reuses a picture that was already uploaded: getPollOptionHash(name, fileSha256)

// --- Quiz (only for newsletter)
sock.sendMessage('1211111111111@newsletter', {
   poll: {
      name: '🔥 Quiz',
      values: ['Yes', 'No'],
      correctAnswer: 'Yes',
      pollType: 1
   }
}, {
   quoted: message
})

// --- Poll result
sock.sendMessage(jid, {
   pollResult: {
      name: '📝 Poll Result',
      votes: [{
         name: 'Nice',
         voteCount: 10
      }, {
         name: 'Nah',
         voteCount: 2
      }],
      pollType: 0 // Or 1 for quiz
   }
}, {
   quoted: message
})

// --- Poll update
sock.sendMessage(jid, {
   pollUpdate: {
      metadata: {},
      key: message.key,
      vote: {
         enclv: /* <Buffer> */,
         encPayload: /* <Buffer> */
      }
   }
}, {
   quoted: message
})
```

#### 💭 Button Response

```javascript
// --- Using buttonsResponseMessage
sock.sendMessage(jid, {
   type: 'plain',
   buttonReply: {
      id: '#Menu',
      displayText: '✨ Interesting Menu'
   }
}, {
   quoted: message
})

// --- Using interactiveResponseMessage
sock.sendMessage(jid, {
   flowReply: {
      format: 0,
      text: '💭 Response',
      name: 'menu_options',
      paramsJson: JSON.stringify({
         id: '#Menu',
         description: '✨ Interesting Menu'
      })
   }
}, {
   quoted: message
})

// --- Using listResponseMessage
sock.sendMessage(jid, {
   listReply: {
      title: '📄 See More',
      description: '✨ Interesting Menu',
      id: '#Menu'
   }
}, {
   quoted: message
})

// --- Using templateButtonReplyMessage
sock.sendMessage(jid, {
   type: 'template',
   buttonReply: {
      id: '#Menu',
      displayText: '✨ Interesting Menu',
      index: 1
   }
}, {
   quoted: message
})
```

#### ✨ Rich Response

> [!NOTE]
> `richResponse[]` is a representation of [`submessages[]`](https://baileys.wiki/docs/api/namespaces/proto/interfaces/IAIRichResponseSubMessage) inside `richResponseMessage`.

> [!TIP]
> You can still use the original [`submessages[]`](https://baileys.wiki/docs/api/namespaces/proto/interfaces/IAIRichResponseSubMessage) field directly.
> The code example below is just an implementation using a helper, not a required structure.

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'RAW submessages structure example',
   richResponse: [{
      text: 'Example Usage',
   }, {
      language: 'javascript',
      code: [{
         highlightType: 0,
         codeContent: 'console.log("Hello, World!")'
      }]
   }, {
      text: 'Pretty simple, right?\n'
   }, {
      text: 'Comparison between Node.js, Bun, and Deno',
   }, {
      title: 'Runtime Comparison',
      table: [{
         isHeading: true,
         items: ['', 'Node.js', 'Bun', 'Deno']
      }, {
         isHeading: false,
         items: ['Engine', 'V8 (C++)', 'JavaScriptCore (C++)', 'V8 (C++)']
      }, {
         isHeading: false,
         items: ['Performance', '4/5', '5/5', '4/5']
      }]
   }, {
      text: 'Does this help clarify the differences?'
   }]
})
```

> [!TIP]
> You can easily add syntax highlighting by importing `tokenizeCode` directly from Baileys.

```javascript
import { tokenizeCode } from '@teamolduser/khichdi'

const language = 'javascript'
const code = 'console.log("Hello, World!")'

sock.sendMessage(jid, {
   disclaimerText: 'Example of tokenizing Code Block',
   richResponse: [{
      text: 'Example Usage',
   }, {
      language,
      code: tokenizeCode(code, language)
   }, {
      text: 'Pretty simple, right?'
   }]
})
```

> 💡 Supported Languages: `css`, `html`, `javascript`, `typescript`, `python`, `golang`, `rust`, `c`, `c#`, `c++`, `bash`, `bat`, `powershell`.

#### 🧾 Message with Code Block

> [!NOTE]
> This feature already includes a built-in tokenizer with `tokenizeCode`.

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Code Block',
   headerText: '## Example Usage',
   contentText: '---',
   code: 'console.log("Hello, World!")',
   language: 'javascript',
   footerText: 'Pretty simple, right?'
})
```

#### 🌏 Message with Inline Entities

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Inline Entities',
   headerText: '## Check Out!',
   contentText: '---',
   links: [{
      text: '1. Google',
      title: 'Popular Search Engine',
      url: 'https://www.google.com/'
   }, {
      text: '2. YouTube',
      title: 'Popular Streaming Platform',
      url: 'https://www.youtube.com/'
   }, {
      text: '3. Modded Baileys',
      title: 'Underrated Baileys Fork',
      url: 'https://www.npmjs.com/package/@teamolduser/khichdi'
   }],
   footerText: '---'
})
```

#### 📋 Message with Table

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Table',
   headerText: '## Comparison between Node.js, Bun, and Deno',
   contentText: '---',
   title: 'Runtime Comparison',
   table: [
      ['', 'Node.js', 'Bun', 'Deno'],
      ['Engine', 'V8 (C++)', 'JavaScriptCore (C++)', 'V8 (C++)'],
      ['Performance', '4/5', '5/5', '4/5']
   ],
   noHeading: false, // --- Optional
   footerText: 'Does this help clarify the differences?'
})
```

#### 🎞️ Status Mention

Posts a single status update and mentions each jid — group jids are
automatically expanded to their participants, so you can mix users and
groups freely. Works with any status content (text, image, video, or
audio), and each mentioned user gets an individual mention notification
in addition to the status post.

```javascript
// shorthand — array as the jid
sock.sendMessage([jidA, jidB, jidC], {
   text: 'Hello! 👋🏻'
})

// same thing, via the named method
sock.sendStatusMentions([jidA, jidB, groupJid], {
   text: 'Hello! 👋🏻'
})

// works with media too
sock.sendStatusMentions([jidA, jidB], {
   image: { url: './path/to/image.jpg' },
   caption: 'Check this out!'
})
```

### 📁 Sending Media Messages

> [!NOTE]
> For media messages, you can pass a `Buffer` directly, or an object with either `{ stream: Readable }` or `{ url: string }` (local file path or HTTP/HTTPS URL).

#### 🖼️ Image

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '🔥 Superb'
}, {
   quoted: message
})
```

#### 🎥 Video

```javascript
sock.sendMessage(jid, {
   video: {
      url: './path/to/video.mp4'
   },
   gifPlayback: false, // --- Set true if you want to send video as GIF
   ptv: false,  // --- Set true if you want to send video as PTV
   caption: '🔥 Superb'
}, {
   quoted: message
})
```

#### 📃 Sticker

```javascript
sock.sendMessage(jid, {
   sticker: {
      url: './path/to/sticker.webp'
   }
}, {
   quoted: message
})
```

#### 💽 Audio

```javascript
sock.sendMessage(jid, {
   audio: {
      url: './path/to/audio.mp3'
   },
   ptt: false // --- Set true if you want to send audio as Voice Note
}, {
   quoted: message
})
```

#### 🗂️ Document

```javascript
sock.sendMessage(jid, {
   document: {
      url: './path/to/document.pdf'
   },
   mimetype: 'application/pdf',
   caption: '✨ My work!'
}, {
   quoted: message
})
```

#### 🖼️ Album (Image & Video)

```javascript
sock.sendMessage(jid, {
   album: [{
      image: {
         url: './path/to/image.jpg'
      },
      caption: '1st image'
   }, {
      video: {
         url: './path/to/video.mp4'
      },
      caption: '1st video'
   }, {
      image: {
         url: './path/to/image.jpg'
      },
      caption: '2nd image'
   }, {
      video: {
         url: './path/to/video.mp4'
      },
      caption: '2nd video'
   }]
}, {
   quoted: message
})
```

#### 📦 Sticker Pack

> [!IMPORTANT]
> **No limits**: any number of stickers (100+ works) and no size cap (25MB+ packs work). Media keeps its **original size and
> quality**. `sharp` and `@napi-rs/image` are both installed automatically with this package and convert non-WebP media (`sharp` first,
> `@napi-rs/image` as the fallback) - already-WebP media never needs a converter; if neither can load on your platform, `cover` and
> `stickers` must already be WebP. Lottie (`.was` / raw Lottie JSON) stickers are kept as Lottie.
> WebP is sent untouched; PNG/JPG/GIF/video are converted to WebP at the original size and original quality (lossless; optional `maxSize` /
> `quality` / `concurrency`, Lottie stickers and the other builders: [Sticker Packs](#4-sticker-packs)).

```javascript
sock.sendMessage(jid, {
   cover: {
      url: './path/to/image.webp'
   },
   stickers: [{
      data: {
         url: './path/to/image.webp'
      },
      emojis: ['😀'], // optional (default ['✨'])
      accessibilityLabel: 'Smile', // optional
      // `sticker: {...}` also works as an alias of `data`
      isAnimated: false, // optional (auto-detected)
      isLottie: false // optional (auto-detected, Lottie `.was` / raw Lottie JSON)
   }, {
      data: {
         url: './path/to/image.webp'
      }
   }, {
      data: {
         url: './path/to/image.webp'
      }
   }],
   name: '📦 @teamolduser/khichdi Sticker Pack System',
   publisher: '🌟 @teamolduser/khichdi Publisher System',
   description: '🏷️ @teamolduser/khichdi Description System',
   // packId: 'my-pack-001', // optional (random if omitted)
   // concurrency: 10, // optional: stickers converted at once (default 15)
   // maxSize: 512, // optional: longest side in px for converted stickers (default: original size)
   // quality: 'original' // optional: 'original' (default, lossless) or 1-100 (lossy, smaller files)
}, {
   quoted: message
})

// nested style, same result
sock.sendMessage(jid, { stickerPack: { cover, stickers, name: 'My pack' } })
```

Sticker packs built from URL-based stickers are cached when `mediaCache` is configured.

Two more ways to send the same pack:

```javascript
import { prepareStickerPackMessage } from '@teamolduser/khichdi'

const pack = {
   cover: { url: './path/to/image.webp' },
   stickers: [{ data: { url: './path/to/image.webp' } }],
   name: '📦 @teamolduser/khichdi Sticker Pack System',
   publisher: '🌟 @teamolduser/khichdi Publisher System'
   // concurrency / maxSize / quality work here too
}

// prepare + relay
const stickerPackMessage = await prepareStickerPackMessage(pack, { upload: sock.waUploadToServer })
await sock.relayMessage(jid, { stickerPackMessage }, {})

// the same in one call
await sock.sendStickerPack(jid, pack)
```

### 👉🏻 Sending Interactive Messages

#### 🔘 Buttons

```javascript
// --- Regular buttons message
sock.sendMessage(jid, {
   text: '👆🏻 Buttons!',
   footer: '@teamolduser/khichdi',
   buttons: [{
      text: '👋🏻 SignUp',
      id: '#SignUp'
   }]
}, {
   quoted: message
})

// --- Buttons with Media & Native Flow
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👆🏻 Buttons and Native Flow!',
   footer: '@teamolduser/khichdi',
   buttons: [{
      text: '👋🏻 Rating',
      id: '#Rating'
   }, {
      text: '📋 Select',
      sections: [{
         title: '✨ Section 1',
         rows: [{
            header: '',
            title: '💭 Secret Ingredient',
            description: '',
            id: '#SecretIngredient'
         }]
      }, {
         title: '✨ Section 2',
         highlight_label: '🔥 Popular',
         rows: [{
            header: '',
            title: '🏷️ Coupon',
            description: '',
            id: '#CouponCode'
         }]
      }]
   }]
}, {
   quoted: message
})
```

#### 📋 List

> [!NOTE]
> It only works in private chat (`@s.whatsapp.net`).

```javascript
sock.sendMessage(jid, {
   text: '📋 List!',
   footer: '@teamolduser/khichdi',
   buttonText: '📋 Select',
   title: '👋🏻 Hello',
   sections: [{
      title: '🚀 Menu 1',
      rows: [{
         title: '✨ AI',
         description: '',
         rowId: '#AI'
      }]
   }, {
      title: '🌱 Menu 2',
      rows: [{
         title: '🔍 Search',
         description: '',
         rowId: '#Search'
      }]
   }]
}, {
   quoted: message
})
```

#### 🗄️ Interactive

```javascript
// --- Native Flow
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '🗄️️ Interactive!',
   footer: '@teamolduser/khichdi',
   optionText: '👉🏻 Select Options', // --- Optional, wrap all native flow into a single list
   optionTitle: '📄 Select Options', // --- Optional
   offerText: '🏷️ Newest Coupon!', // --- Optional, add an offer into message
   offerCode: '@teamolduser/khichdi', // --- Optional
   offerUrl: 'https://www.npmjs.com/package/@teamolduser/khichdi', // --- Optional, falls back to FALLBACK_LINK_URL if omitted
   offerExpiration: Date.now() + 3_600_000, // --- Optional
   nativeFlow: [{
      text: '👋🏻 Greeting',
      id: '#Greeting',
      icon: 'review' // --- Optional
   }, {
      text: '📞 Call',
      call: '628123456789'
   }, {
      text: '📋 Copy',
      copy: '@teamolduser/khichdi'
   }, {
      text: '🌐 Source',
      url: 'https://www.npmjs.com/package/@teamolduser/khichdi',
      useWebview: true // --- Optional
   }, {
      text: '📋 Select',
      sections: [{
         title: '✨ Section 1',
         rows: [{
            header: '',
            title: '🏷️ Coupon',
            description: '',
            id: '#CouponCode'
         }]
      }, {
         title: '✨ Section 2',
         highlight_label: '🔥 Popular',
         rows: [{
            header: '',
            title: '💭 Secret Ingredient',
            description: '',
            id: '#SecretIngredient'
         }]
      }],
      icon: 'default' // --- Optional
   }],
   interactiveAsTemplate: false, // --- Optional, wrap the interactive message into a template
}, {
   quoted: message
})

// --- Carousel & Native Flow
sock.sendMessage(jid, {
   text: '🗂️ Interactive with Carousel!',
   footer: '@teamolduser/khichdi',
   cards: [{
      image: {
         url: './path/to/image.jpg'
      },
      caption: '🖼️ Image 1',
      footer: '🏷️️ Pinterest',
      nativeFlow: [{
         text: '🌐 Source',
         url: 'https://www.npmjs.com/package/@teamolduser/khichdi',
         useWebview: true
      }]
   }, {
      image: {
         url: './path/to/image.jpg'
      },
      caption: '🖼️ Image 2',
      footer: '🏷️ Pinterest',
      offerText: '🏷️ New Coupon!',
      offerCode: '@teamolduser/khichdi',
      offerUrl: 'https://www.npmjs.com/package/@teamolduser/khichdi',
      offerExpiration: Date.now() + 3_600_000,
      nativeFlow: [{
         text: '🌐 Source',
         url: 'https://www.npmjs.com/package/@teamolduser/khichdi'
      }]
   }, {
      image: {
         url: './path/to/image.jpg'
      },
      caption: '🖼️ Image 3',
      footer: '🏷️ Pinterest',
      optionText: '👉🏻 Select Options',
      optionTitle: '👉🏻 Select Options',
      offerText: '🏷️ New Coupon!',
      offerCode: '@teamolduser/khichdi',
      offerUrl: 'https://www.npmjs.com/package/@teamolduser/khichdi',
      offerExpiration: Date.now() + 3_600_000,
      nativeFlow: [{
         text: '🛒 Product',
         id: '#Product',
         icon: 'default'
      }, {
         text: '🌐 Source',
         url: 'https://www.npmjs.com/package/@teamolduser/khichdi'
      }]
   }]
}, {
   quoted: message
})

// --- Native Flow with Audio in the Footer
sock.sendMessage(jid, {
   text: '🔈 Music in the footer!',
   audioFooter: {
      url: './path/to/audio.mp3'
   }, // --- Like other media upload methods, buffers and streams are supported
   nativeFlow: [{
      text: '👍🏻 Good, next',
      id: '#Next',
      icon: 'review'
   }, {
      text: '👎🏻 Skip',
      id: '#Skip',
      icon: 'default'
   }]
}, {
   quoted: message
})
```

#### 🫙 Hydrated Template

```javascript
sock.sendMessage(jid, {
   title: '👋🏻 Hello',
   image: {
      url: './path/to/image.jpg'
   },
   caption: '🫙 Template!',
   footer: '@teamolduser/khichdi',
   templateButtons: [{
      text: '👉?? Tap Here',
      id: '#Order'
   }, {
      text: '🌐 Source',
      url: 'https://www.npmjs.com/package/@teamolduser/khichdi'
   }, {
      text: '📞 Call',
      call: '628123456789'
   }]
}, {
   quoted: message
})
```

### 💳 Sending Payment Messages

#### 💰 Request Payment

```javascript
sock.sendMessage(jid, {
   payment: {
      note: 'Payment for services',
      currency: 'INR', // optional - defaults to 'INR'
      amount: 100, // smallest currency unit — 100 = ₹1.00 (paise)
      expiry: Date.now() + 86400000
   }
})
```

#### ➕ Invite Payment

```javascript
sock.sendMessage(jid, {
   paymentInviteServiceType: 3 // 1, 2, or 3
})
```

#### 🧾 Invoice

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   invoiceNote: '🏷️ Invoice'
})
```

#### 🛍️ Order

```javascript
sock.sendMessage(chat, {
   orderText: '🛍️ Order',
   thumbnail: fs.readFileSync('./path/to/image.jpg') // --- Must in buffer format
}, {
   quoted: message
})
```

#### 💳 Request Payment

```javascript
sock.sendMessage(jid, {
   text: '💳 Request Payment',
   requestPaymentFrom: '0@s.whatsapp.net'
})
```

### 👁️ Other Message Options

#### 🤖 AI Icon

> [!NOTE]
> It only works in private chat (`@s.whatsapp.net`).

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '🤖 With AI icon!',
   ai: true
}, {
   quoted: message
})
```

#### 🕒 Ephemeral

> [!NOTE]
> Wrap message into `ephemeralMessage`

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👁️ Ephemeral',
   ephemeral: true
})
```

#### 📰 External Ad Reply

> [!NOTE]
> Add an ad thumbnail to messages (may not be displayed on some WhatsApp versions).

```javascript
sock.sendMessage(jid, {
   text: '📰 External Ad Reply',
   externalAdReply: {
      title: '📝 Did you know?',
      body: '❓ I dont know',
      thumbnail: fs.readFileSync('./path/to/image.jpg'), // --- Must in buffer format
      largeThumbnail: false, // --- Or true for bigger thumbnail
      url: 'https://www.npmjs.com/package/@teamolduser/khichdi' // --- Optional, used for WhatsApp internal thumbnail caching and direct URL
   }
}, {
   quoted: message
})
```

> [!NOTE]
> `url` and `largeThumbnail` are friendly shorthand — the real WhatsApp
> proto has no such fields, only `mediaUrl`/`sourceUrl`/`thumbnailUrl` and
> `renderLargerThumbnail`. `url` maps to all three URL fields at once, and
> `largeThumbnail` maps to `renderLargerThumbnail`. If you already set one
> of the real proto field names explicitly, it always wins over the
> shorthand. If you omit `url` entirely, it falls back to
> ``FALLBACK_LINK_URL`` (defaults to this repo's
> own link) rather than leaving the ad-reply's link fields empty — change
> that constant if you want a different default, or always pass your own
> `url` to avoid the fallback.

#### 🧑‍🧑‍🧒 Group Status

> [!NOTE]
> It only works in group chat (`@g.us`)

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👥 Group Status!',
   groupStatus: true
})
```

> [!NOTE]
> Besides `contextInfo.isGroupStatus`, `groupStatus: true` also auto-fills
> `statusAttributions` (crediting you as the author — needs `sendMessage`'s
> own `userJid`, which is always available when called through the socket),
> `featureEligibilities` (`canBeReshared`/`canReceiveMultiReact`, both
> `true`), and `pairedMediaType`/`forwardingScore` (both `0`) — a group
> status built with only `isGroupStatus` set doesn't get these, and some
> WhatsApp clients then don't treat it as fully reshare/react-eligible.
> Set any of these fields yourself in advance (e.g. via `relayMessage`
> with hand-built content) if you need different values — an explicit
> value always wins over these defaults.

#### 🐱 Lottie Sticker

> [!NOTE]
> Wrap message into `lottieStickerMessage`

```javascript
sock.sendMessage(jid, {
   sticker: {
      url: './path/to/sticker.webp'
   },
   isLottie: true
})
```

`isLottie: true` is auto-detected and doesn't need to be passed explicitly
if the sticker's mimetype is already `application/was` (the `.was` Lottie
sticker format) — either way, it's wrapped in `lottieStickerMessage`
rather than sent as a plain sticker, since mobile clients silently drop
Lottie payloads sent as a plain `stickerMessage` even with `isLottie` set
on it (PR: `Baileys-feat-lottie-sticker-message`).

#### 🧩 Raw

```javascript
sock.sendMessage(jid, {
   extendedTextMessage: {
      text: '📃 Built manually from scratch using the raw WhatsApp proto structure',
      contextInfo: {
         externalAdReply: {
            title: '@teamolduser/khichdi',
            thumbnail: fs.readFileSync('./path/to/image.jpg'),
            sourceApp: 'whatsapp',
            showAdAttribution: true,
            mediaType: 1
         }
      }
   },
   raw: true
}, {
   quoted: message
})
```

#### 🏷️ Secure Meta Service Label

```javascript
sock.sendMessage(jid, {
   text: '🏷️ Just a label!',
   secureMetaServiceLabel: true
})
```

#### 📑 Spoiler

> [!NOTE]
> Wrap message into `spoilerMessage`

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '❔ Spoiler',
   spoiler: true
})
```

#### 👁️ View Once

> [!NOTE]
> Wrap message into `viewOnceMessage`

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👁️ View Once',
   viewOnce: true
})
```

#### 👁️ View Once V2

> [!NOTE]
> Wrap message into `viewOnceMessageV2`

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👁️ View Once V2',
   viewOnceV2: true
})
```

#### 👁️ View Once V2 Extension

> [!NOTE]
> Wrap message into `viewOnceMessageV2Extension`

```javascript
sock.sendMessage(jid, {
   image: {
      url: './path/to/image.jpg'
   },
   caption: '👁️ View Once V2 Extension',
   viewOnceV2Extension: true
})
```

### ♻️ Modify Messages

#### 🗑️ Delete Messages

```javascript
sock.sendMessage(jid, {
   delete: message.key
})
```

#### ✏️ Edit Messages

```javascript
// --- Edit plain text
sock.sendMessage(jid, {
   text: '✨ I mean, nice!',
   edit: message.key
})

// --- Edit media messages caption
sock.sendMessage(jid, {
   caption: '✨ I mean, here is the image!',
   edit: message.key
})
```

### 🧰 Additional Contents

#### 🏷️ Find User ID (JID|PN/LID)

> [!NOTE]
> The ID must contain numbers only (no +, (), or -) and must include the country code with WhatsApp ID format.

```javascript
// --- PN (Phone Number)
const phoneNumber = '6281111111111@s.whatsapp.net'

const ids = await sock.findUserId(phoneNumber)

console.log('🏷️ Got user ID', ':', ids)

// --- LID (Local Identifier)
const lid = '43411111111111@lid'

const ids = await sock.findUserId(lid)

console.log('🏷️ Got user ID', ':', ids)

// --- Output
// {
//    phoneNumber: '6281111111111@s.whatsapp.net',
//    lid: '43411111111111@lid'
// }
// --- Output when failed
// {
//    phoneNumber: '6281111111111@s.whatsapp.net',
//    lid: undefined
// }
// --- Same output shape regardless of input type
```

#### 🔑 Request Custom Pairing Code

> [!NOTE]
> The phone number must contain numbers only (no +, (), or -) and must include the country code.

```javascript
const phoneNumber = '6281111111111'
const customPairingCode = 'STARFALL'

await sock.requestPairingCode(phoneNumber, customPairingCode)

console.log('🔗 Pairing code', ':', customPairingCode)

// A registered pairing code stays pending until it is used or expires
// (`pairingCodeTimeoutMs`, default 180000, plus a 30 s grace for the phone's reply).
// Requesting another one meanwhile throws a 409 - cancel the pending one first:
sock.cancelPairingCode() // -> true when one was pending
```

#### 🖼️ Image Processing

> [!NOTE]
> Automatically use available image processing library: `sharp`, `@napi-rs/image`, or `jimp`

```javascript
import { getImageProcessingLibrary } from '@teamolduser/khichdi'
import { readFile } from 'fs/promises'

const lib = await getImageProcessingLibrary()

const bufferOrFilePath = './path/to/image.jpg'
const width = 512

let output

// --- If sharp installed
if (lib.sharp?.default) {
   const img = lib.sharp.default(bufferOrFilePath)

   output = await img.resize(width)
      .jpeg({ quality: 80 })
      .toBuffer()
}

// --- If @napi-rs/image installed
else if (lib.image?.Transformer) {
   // --- Must in buffer format
   const inputBuffer = Buffer.isBuffer(bufferOrFilePath)
      ? bufferOrFilePath
      : await readFile(bufferOrFilePath)

   const img = new lib.image.Transformer(inputBuffer)

   output = await img.resize(width, undefined, 0)
      .jpeg(50)
}

// --- If jimp installed
else if (lib.jimp?.Jimp) {
   const img = await lib.jimp.Jimp.read(bufferOrFilePath)

   output = await img
      .resize({ w: width, mode: lib.jimp.ResizeStrategy.BILINEAR })
      .getBuffer('image/jpeg', { quality: 50 })
}

// --- Fallback
else {
   throw new Error('No image processing available')
}

console.log('✅ Process completed!')
console.dir(output, { depth: null })
```

#### 📣 Newsletter Management

```javascript
// --- Create a new one
sock.newsletterCreate('@teamolduser/khichdi', '📣 Fresh updates weekly')

// --- Get info (the follower count is `subscribers` in the result)
const metadata = await sock.newsletterMetadata('jid', '1231111111111@newsletter')
console.dir(metadata, { depth: null })

// --- Optional switches: fetchPinnedMessages, fetchStatusMetadata, fetchWamoSub, viewRole, ...
await sock.newsletterMetadata('invite', 'inviteCode', { fetchPinnedMessages: true })

// --- Get the followers (the list, not a count): id, phoneNumber, displayName, username, role, followTime
const followers = await sock.newsletterSubscribers('1231111111111@newsletter', { count: 100 })
console.dir(followers, { depth: null })

// --- Follow and Unfollow
sock.newsletterFollow('1231111111111@newsletter')
sock.newsletterUnfollow('1231111111111@newsletter')

// --- Mute and Unmute (a user setting; resolves with { id, state })
await sock.newsletterMute('1231111111111@newsletter')
await sock.newsletterUnmute('1231111111111@newsletter')

// --- Demote admin
sock.newsletterDemote('1231111111111@newsletter', '6281111111111@s.whatsapp.net')

// --- Change owner
sock.newsletterChangeOwner('1231111111111@newsletter', '6281111111111@s.whatsapp.net')

// --- Update newsletter
sock.newsletterUpdate('1231111111111@newsletter', { name: '@teamolduser/khichdi' })

// --- Change name
sock.newsletterUpdateName('1231111111111@newsletter', '📦 @teamolduser/khichdi')

// --- Change description
sock.newsletterUpdateDescription('1231111111111@newsletter', '📣 Fresh updates weekly')

// --- Change photo
sock.newsletterUpdatePicture('1231111111111@newsletter', {
   url: 'path/to/image.jpg'
})

// --- Remove photo
sock.newsletterRemovePicture('1231111111111@newsletter')

// --- React to a message
sock.newsletterReactMessage('1231111111111@newsletter', '100', '💛')

// --- Get admin count
const count = await sock.newsletterAdminCount('1231111111111@newsletter')

// --- Get all subscribed newsletters (optional: { fetchStatusMetadata, fetchWamoSub })
const newsletters = await sock.newsletterSubscribed()
console.dir(newsletters, { depth: null })

// --- Fetch newsletter messages
const messages = sock.newsletterFetchMessages('jid', '1231111111111@newsletter', 50, 0, 0)
console.dir(messages, { depth: null })

// --- Delete newsletter
sock.newsletterDelete('1231111111111@newsletter')
```

#### 👥 Group Management

```javascript
// --- Create a new one and add participants using their JIDs
const group = sock.groupCreate('@teamolduser/khichdi', ['628123456789@s.whatsapp.net'])
console.dir(group, { depth: null })

// --- Get info
const metadata = await sock.groupMetadata(jid)
console.dir(metadata, { depth: null })

// --- Get group invite code
const inviteCode = await sock.groupInviteCode(jid)
console.dir(inviteCode, { depth: null })


// --- Revoke invite link
sock.groupRevokeInvite(jid)

// --- Accept group invite
sock.groupAcceptInvite(inviteCode)

// --- Leave group
sock.groupLeave(jid)

// --- Add participants
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'add')

// --- Add a participant, automatically falling back to a v4 group invite
// (see "👥 Group Invite (v4, direct to a participant)" above) for anyone
// WhatsApp refuses to add directly (status 403). Returns one result per
// participant: { jid, status, invited, message }. `invited: true` means a
// v4 invite was sent instead of a direct add; other non-200 statuses
// (401, 404, 409, ...) are reported with their own message and no invite sent.
const inviteResults = await sock.sendGroupInvite(jid, '628123456789@s.whatsapp.net')
console.dir(inviteResults, { depth: null })

// --- Remove participants
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'remove')

// --- Promote to admin
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'promote')

// --- Demote from admin
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'demote')

// --- Accept join requests
sock.groupRequestParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'approve')

// --- Change name
sock.groupUpdateSubject(jid, '📦 @teamolduser/khichdi')

// --- Change description
sock.groupUpdateDescription(jid, 'Updated description')

// --- Change photo
sock.updateProfilePicture(jid, {
   url: 'path/to/image.jpg'
})

// --- Remove photo
sock.removeProfilePicture(jid)

// --- Set group as admin only for chatting
sock.groupSettingUpdate(jid, 'announcement')

// --- Set group as open to all for chatting
sock.groupSettingUpdate(jid, 'not_announcement')

// --- Set admin only can edit group info
sock.groupSettingUpdate(jid, 'locked')

// --- Set all participants can edit group info
sock.groupSettingUpdate(jid, 'unlocked')

// --- Set admin only can add participants
sock.groupMemberAddMode(jid, 'admin_add')

// --- Set all participants can add participants
sock.groupMemberAddMode(jid, 'all_member_add')

// --- Enable or disable temporary messages with seconds format
sock.groupToggleEphemeral(jid, 86400)

// --- Disable temporary messages
sock.groupToggleEphemeral(jid, 0)

// --- Enable or disable membership approval mode
sock.groupJoinApprovalMode(jid, 'on')
sock.groupJoinApprovalMode(jid, 'off')

// --- Get all groups metadata
const groups = await sock.groupFetchAllParticipating()
console.dir(groups, { depth: null })

// --- Get pending join requests
const requests = await sock.groupRequestParticipantsList(jid)
console.dir(requests, { depth: null })

// --- Get group info from link
const group = await sock.groupGetInviteInfo('ABC123456789')
console.log('👥 Got group info from invite code', ':', group)

// --- Update bot member label
sock.updateMemberLabel(jid, '@teamolduser/khichdi')
```

#### 👥 Community Management

```javascript
// --- Create a new one and add description
const community = await sock.communityCreate('@teamolduser/khichdi', '📣 Fresh updates weekly')
console.dir(community, { depth: null })

// --- Create a subgroup for community and add participants using their JIDs
const group = await sock.communityCreateGroup('📢 Announcements', ['628123456789@s.whatsapp.net'], communityJid)

// --- Link an existing group
sock.communityLinkGroup(groupJid, communityJid)

// --- Unlink an existing group
sock.communityUnlinkGroup(groupJid, communityJid)

// --- Get info
const metadata = await sock.communityMetadata(jid)
console.dir(metadata, { depth: null })

// --- Get community invite code
const inviteCode = await sock.communityInviteCode(jid)
console.dir(inviteCode, { depth: null })

// --- Revoke invite link
sock.communityRevokeInvite(jid)

// --- Accept community invite
sock.communityAcceptInvite(inviteCode)

// --- Leave community
sock.communityLeave(jid)

// --- Accept join requests
sock.communityRequestParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'approve')

// --- Change name
sock.communityUpdateSubject(jid, '📦 @teamolduser/khichdi')

// --- Change description
sock.communityUpdateDescription(jid, 'Updated description')

// --- Set community as admin only for chatting
sock.communitySettingUpdate(jid, 'announcement')

// --- Set community as open to all for chatting
sock.communitySettingUpdate(jid, 'not_announcement')

// --- Set admin only can edit community info
sock.communitySettingUpdate(jid, 'locked')

// --- Set all participants can edit community info
sock.communitySettingUpdate(jid, 'unlocked')

// --- Set admin only can add participants
sock.communityMemberAddMode(jid, 'admin_add')

// --- Set all participants can add participants
sock.communityMemberAddMode(jid, 'all_member_add')

// --- Enable or disable temporary messages with seconds format
sock.communityToggleEphemeral(jid, 86400)

// --- Disable temporary messages
sock.communityToggleEphemeral(jid, 0)

// --- Enable or disable membership approval mode
sock.communityJoinApprovalMode(jid, 'on')
sock.communityJoinApprovalMode(jid, 'off')

// --- Get all communities metadata
const communities = await sock.communityFetchAllParticipating()
console.dir(communities, { depth: null })

// --- Get all community linked groups
const linked = await sock.communityFetchLinkedGroups(jid)
console.dir(linked, { depth: null })

// --- Get pending join requests
const requests = await sock.communityRequestParticipantsList(jid)
console.dir(requests, { depth: null })

// --- Get community info from link
const community = await sock.communityGetInviteInfo('ABC123456789')
console.log('👥 Got community info from invite code', ':', community)
```

#### 👤 Profile Management

```javascript
// --- Get user profile picture
const url = await sock.profilePictureUrl(jid, 'image')
console.log('🖼️ Got user profile url', url)

// --- Update profile picture
sock.updateProfilePicture(jid, buffer)
sock.updateProfilePicture(jid, { url })

// --- Remove profile picture
sock.removeProfilePicture(jid)

// --- Update profile name
sock.updateProfileName('My Name')

// --- Update profile status
sock.updateProfileStatus('Available')

// --- Presence
sock.sendPresenceUpdate('available', jid)
sock.presenceSubscribe(jid)

// --- Read receipts
sock.readMessages([message.key])
sock.sendReceipt(jid, participant, [messageId], 'read')

// --- Block user
sock.updateBlockStatus(jid, 'block')

// --- Unblock user
sock.updateBlockStatus(jid, 'unblock')

// --- Fetch blocklist
const blocked = await sock.fetchBlocklist()
console.dir(blocked, { depth: null })

// --- Modify chats
sock.chatModify({
   archive: true,
   lastMessageOrig: message,
   lastMessage: message
}, jid)

// --- Star messages
sock.star(jid, [{ id: messageId, fromMe: true }], true)

// --- Contact
sock.addOrEditContact(jid, { displayName: 'Store' })
sock.removeContact(jid)

// --- Label
sock.addChatLabel(jid, labelId)
sock.removeChatLabel(jid, labelId)
sock.addMessageLabel(jid, messageId, labelId)

// --- App state sync
sock.resyncAppState(['regular', 'critical_block'], true)

// --- Get business profile
const profile = await sock.getBusinessProfile(jid)
console.dir(profile, { depth: null })

// --- Get broadcast list info (⚠️ experimental — see note below)
const bList = await sock.getBroadcastListInfo('1234567890@broadcast')
console.log(`Name: ${bList.name}, Recipients: ${bList.recipients}`)
```

> **⚠️ `getBroadcastListInfo` is experimental / unverified.** It was
> documented in the upstream fork this was ported from, but was never
> actually implemented there either — there's no known-working reference
> to copy, so this is a best-effort query using the same IQ shape as
> `getBusinessProfile` with the `w:b` (broadcast) namespace. It has not
> been confirmed against a live WhatsApp connection. Test it before
> relying on it, and treat an empty `recipients` array as "unconfirmed",
> not necessarily "no recipients."


#### 🛒 Business Management

```javascript
// --- Create a new product
const product = await sock.productCreate({
   name: '🧩 Store (Premium)',
   description: 'Get a full version of Starseed!',
   price: 100000,
   currency: 'INR',
   originCountryCode: 'ID',
   images: [
      bufferImage,
      {
         url: './path/to/image.jpg'
      }
   ]
})
console.dir(product, { depth: null })

// --- Update product
await sock.productUpdate(productId, {
   name: '🧩 Store (Premium)',
   description: 'Get a full version of Starseed with more features!',
   price: 75000,
   currency: 'INR',
   images: [
      {
         url: './path/to/image.jpg'
      }
   ]
})

// --- Delete product
sock.productDelete([productId])

// --- Get catalog info
const { products, nextPageCursor } = await sock.getCatalog({
  jid: '628123456789@s.whatsapp.net',
  limit: 10
})

// --- Get collections
const collections = await sock.getCollections('628123456789@s.whatsapp.net', 10)
console.dir(collections, { depth: null })

// --- Get order info
const order = await sock.getOrderDetails(orderId, tokenBase64)
console.dir(order, { depth: null })

// --- Get order info for a specific seller/buyer jid (optional 3rd param).
// Fetched via WhatsApp's MEX endpoint, which rejects your own LID jid —
// if `jid` is one of your own aliases, it's automatically resolved to
// your PN form for you.
const orderForJid = await sock.getOrderDetails(orderId, tokenBase64, sellerJid)

// --- Update business profile
await sock.updateBusinessProfile({
   address: 'Jakarta, Indonesia',
   description: '🛒 Official Store',
   websites: ['https://www.npmjs.com/package/@teamolduser/khichdi'],
   email: 'store@example.com',
   hours: {
      timezone: 'Asia/Jakarta',
      days: [{ day: 'mon', mode: 'open_24h' }]
   }
})

// --- Update cover
sock.updateCoverPhoto({
   url: './path/to/image.jpg'
})

// --- Remove cover
sock.removeCoverPhoto(coverId)

// --- Update quick replies
sock.addOrEditQuickReply({
  shortcut: 'hello',
  message: 'Hello from business account',
})

// --- Remove quick reply
sock.removeQuickReply(timestamp)
```

#### 🔐 Privacy Management

```javascript
// --- Update last seen privacy
sock.updateLastSeenPrivacy('all')
sock.updateLastSeenPrivacy('contacts')
sock.updateLastSeenPrivacy('contact_blacklist')
sock.updateLastSeenPrivacy('nobody')

// --- Update online privacy
sock.updateOnlinePrivacy('all')
sock.updateOnlinePrivacy('match_last_seen')

// --- Update profile picture privacy
sock.updateProfilePicturePrivacy('contacts')

// --- Update status privacy
sock.updateStatusPrivacy('contacts')

// --- Update read receipts privacy
sock.updateReadReceiptsPrivacy('all')
sock.updateReadReceiptsPrivacy('none')

// --- Update groups add privacy
sock.updateGroupsAddPrivacy('all')
sock.updateGroupsAddPrivacy('contacts')

// --- Update messages privacy
sock.updateMessagesPrivacy('all')
sock.updateMessagesPrivacy('contacts')
sock.updateMessagesPrivacy('nobody')

// --- Update call privacy
sock.updateCallPrivacy('everyone')

// --- Update default disappearing mode (seconds, or a shorthand: 24 / 1 = 24h, 7 = 7 days, 30 = 30 days, 90 = 90 days, 0 = off)
sock.updateDefaultDisappearingMode(86400)
sock.updateDefaultDisappearing(7)        // alias → 7 days (604800 s)
sock.updateDisappearingDuration('30')    // alias → 30 days (2592000 s), numeric strings work too
sock.updateDisappearingDuration(0)       // off

// --- Update link previews privacy
sock.updateDisableLinkPreviewsPrivacy(true)
```

#### 📡 Events

```javascript
sock.ev.on('connection.update', (update) => {})
sock.ev.on('creds.update', (update) => {})
sock.ev.on('messaging-history.set', (update) => {})
sock.ev.on('messaging-history.status', (update) => {})
sock.ev.on('chats.upsert', (update) => {})
sock.ev.on('chats.update', (update) => {})
sock.ev.on('chats.delete', (update) => {})
sock.ev.on('chats.lock', (update) => {})
sock.ev.on('lid-mapping.update', (update) => {})
sock.ev.on('presence.update', (update) => {})
sock.ev.on('contacts.upsert', (update) => {})
sock.ev.on('contacts.update', (update) => {})
sock.ev.on('messages.delete', (update) => {})
sock.ev.on('messages.update', (update) => {})
sock.ev.on('messages.media-update', (update) => {})
sock.ev.on('messages.upsert', (update) => {})
sock.ev.on('messages.reaction', (update) => {})
sock.ev.on('message-receipt.update', (update) => {})
sock.ev.on('groups.upsert', (update) => {})
sock.ev.on('groups.update', (update) => {})
sock.ev.on('group-participants.update', (update) => {})
sock.ev.on('group.join-request', (update) => {})
sock.ev.on('group.member-tag.update', (update) => {})
sock.ev.on('blocklist.set', (update) => {})
sock.ev.on('blocklist.update', (update) => {})
sock.ev.on('call', (update) => {})
sock.ev.on('labels.edit', (update) => {})
sock.ev.on('labels.association', (update) => {})
sock.ev.on('newsletter.reaction', (update) => {})
sock.ev.on('newsletter.view', (update) => {})
sock.ev.on('newsletter-participants.update', (update) => {})
sock.ev.on('newsletter-settings.update', (update) => {})
sock.ev.on('settings.update', (update) => {})
```

### 🧩 @teamolduser/khichdi Fork-Exclusive Features

Everything below this point is exclusive to this fork (`@teamolduser/khichdi`)
and does not exist in the upstream library.

### 1. Rich AI-Style Responses

Native WhatsApp "rich response" content — tables, syntax-highlighted code
blocks, LaTeX, markdown, and citations, rendered as native UI primitives
(not plain text).

### Quick content-type shorthand

```ts
await sock.sendMessage(jid, {
	richResponse: {
		text: 'Here is a JavaScript example:',
		code: `const greet = (name) => console.log('Hello, ' + name)`,
		language: 'javascript'
	}
})
```

Also accepts `table`, `links`, `inlineImage`, `latex` (array), `headerText`,
`footerText`, `disclaimerText`, `noHeading`. Can combine several in one call:

```ts
await sock.sendMessage(jid, {
	headerText: 'Search results:',
	links: [{ text: 'Docs', url: 'https://example.com', sources: [{ displayName: 'Wiki' }] }],
	code: 'npm install foo',
	language: 'bash',
	latex: ['E=mc^2'],
	footerText: 'Powered by Baileys'
})
```

### Socket-level helpers

```ts
await sock.sendTable(
	jid,
	'Price List',
	['Item', 'Qty', 'Price'],
	[
		['Apple', '3', '₹1.50'],
		['Banana', '6', '₹0.90']
	]
)

await sock.sendList(jid, 'Todo', ['Buy milk', 'Walk dog'])

await sock.sendCodeBlock(jid, 'console.log("Hello World")', null, {
	title: 'Example',
	language: 'javascript'
})

await sock.sendLatex(jid, 'E=mc^2') // inline text-style
await sock.sendLatexImage(jid, null, 'E=mc^2') // rendered as PNG (local MathJax, no external API)
await sock.sendLatexInlineImage(jid, null, 'E=mc^2') // inline variant

await sock.sendMarkdown(jid, '# H1\n## H2\n==Highlighted==\n_Italics_ and **Bold**!')

await sock.sendRichHtml(jid, '<b>Hello</b> <i>world</i>!', null, {
	title: 'My HTML Message',
	source: 'example.com'
})
```

#### Inline entities — links, citations, and LaTeX

`sendMarkdown`/`sendRichMessage` content is scanned for inline
`[text](url)`-style syntax and turned into real, natively-rendered
entities instead of being sent as plain bracket text:

```ts
// Hyperlink — renders as a clickable, styled link
await sock.sendMarkdown(jid, 'Check out [Google](https://google.com)!')

// Untrusted link — prefix the URL with `!` to mark it as untrusted
await sock.sendMarkdown(jid, 'Careful: [this site](!https://sketchy.example)')

// Citation — empty link text renders as a numbered reference
await sock.sendMarkdown(jid, 'As shown in the docs. [](https://openai.com)')

// LaTeX image embed — `[expression|width|height]<imageUrl>`
await sock.sendMarkdown(jid, '[E=mc^2|400|200]<https://example.com/eq.png>')
```

Each of these can be toggled off individually via the `extract` options
(`hyperlink`, `citation`, `latex`, or `extract: false` to disable all
parsing and send the raw bracket text as-is):

```ts
await sock.sendMarkdown(jid, text, null, { citation: false })
```

Underlying machinery: `extractIE` (`src/Addons/message-composer.ts`).

### Fully custom — raw submessages + native rendering

```ts
import { RichSubMessageType } from '@teamolduser/khichdi'

await sock.sendRichMessage(jid, [
  { messageType: RichSubMessageType.TEXT, messageText: 'Report:' },
  { messageType: RichSubMessageType.CODE, codeMetadata: { codeLanguage: 'python', codeBlocks: [...] } }
], /* quoted */ null, { useMarkdown: true }) // useMarkdown: renders as native primitives, not plain text
```

### Capturing AI-style unified responses (for logging/analytics)

```ts
import { captureUnifiedResponse, sendUnifiedResponse, getCapturedResponses } from '@teamolduser/khichdi'

captureUnifiedResponse(someIncomingMessage)
const captured = getCapturedResponses()
```

Underlying machinery:
`generateRichMessageContent`, `generateMarkdownContent`, `generateTableContent`,
`generateCodeBlockContent` (`src/Addons/message-composer.ts`), and
`prepareRichResponseMessage`/`toUnified` (`src/Addons/bot-forwarded-message.ts`).

---

### 2. Interactive Buttons

### Shorthand builder (recommended)

```ts
import { generateCombinedButtons } from '@teamolduser/khichdi'

const msg = generateCombinedButtons(
	'Choose an option:',
	[
		{ type: 'reply', displayText: 'Track Order', id: 'track', icon: 'default' },
		{ type: 'url', displayText: 'Visit Site', url: 'https://example.com', useWebview: true },
		{ type: 'copy', displayText: 'Copy Code', copyCode: 'SALE10' },
		{ type: 'call', displayText: 'Call Us', phoneNumber: '+11234567890' },
		{
			type: 'sections',
			displayText: 'Pick a category',
			sections: [{ title: 'Fruits', rows: [{ title: 'Apple', id: 'apple' }] }]
		},
		// Bare native format also works, no `type` field needed — auto-detected:
		{ name: 'cta_catalog', buttonParamsJson: JSON.stringify({ business_phone_number: '628xxx' }) }
	],
	{
		footer: 'Powered by Baileys',
		offer: { text: '10% off today!', code: 'SALE10' }, // → limited_time_offer banner
		bottomSheet: { title: 'More options', buttonText: 'View' } // → collapses into a sheet
	}
)

await sock.sendMessage(jid, msg)
```

### Content-type shorthand

```ts
await sock.sendMessage(jid, {
	interactiveButtons: [{ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Yes', id: 'yes' }) }]
})
```

Implementation: `src/Addons/interactive-message.ts`.

---

### 3. Carousel Messages (multi-card, native flow)

```ts
await sock.sendMessage(jid, {
	text: 'Check out these products!',
	footer: '@teamolduser/khichdi',
	cards: [
		{
			image: { url: 'https://example.com/1.jpg' },
			caption: 'Product 1', // alias for `body`
			nativeFlow: [
				// alias for `buttons`, shorthand-converted
				{ text: 'Buy Now', url: 'https://shop.example.com/1', useWebview: true }
			]
		},
		{
			image: { url: 'https://example.com/2.jpg' },
			caption: 'Product 2 — On Sale!',
			offerText: '20% off',
			offerCode: 'SALE20',
			offerUrl: 'https://example.com',
			nativeFlow: [{ text: 'Order', id: '#order-2', icon: 'cart' }]
		},
		{
			image: { url: 'https://example.com/3.jpg' },
			caption: 'Product 3',
			optionText: 'More info',
			optionTitle: 'Select an option',
			nativeFlow: [
				{ text: 'Details', id: '#details-3' },
				{ text: 'Source', url: 'https://example.com' }
			]
		}
	]
})
```

Implementation: `src/Utils/messages.ts`, `cards` content-type
dispatch, including the fix for carousel messages not sending their
required `biz` binary node.

---

### 4. Sticker Packs

Both APIs are supported: **Elaina-compatible flat `stickers` syntax** and Anya's existing nested `stickerPack` syntax. The flat API is not a replacement; it is an additional compatible entry point, and both accept the same pack options (`cover`, `stickers`, `name`, `publisher`, `description`, `packId`, `concurrency`, `maxSize`, and `quality`). `sock.sendStickerPack()` and `prepareStickerPackMessage()` remain available too.

**Elaina-compatible flat syntax:**

```ts
await sock.sendMessage(jid, {
  cover,
  stickers: [{ data: stickerBuffer, emojis: ['😀'] }],
  name: 'My pack',
  publisher: 'My bot',
  description: 'Sticker pack description',
  packId: 'my-pack-001',
  concurrency: 5,
  maxSize: 512,
  quality: 80
})
```

**Anya's existing nested syntax (still supported):**

```ts
await sock.sendMessage(jid, {
  stickerPack: {
    cover,
    stickers: [{ data: stickerBuffer, emojis: ['😀'] }],
    name: 'My pack',
    publisher: 'My bot',
    description: 'Sticker pack description',
    packId: 'my-pack-001',
    concurrency: 5,
    maxSize: 512,
    quality: 80
  }
})
```

Two implementations are available — pick whichever fits your workflow:

### A. Raw proto builder (upstream-PR-based, `from-messages.ts`)

Full pipeline (WebP conversion incl. Lottie/WAS animated stickers, ZIP,
encrypt, upload) built into `sock.sendMessage`:

```ts
await sock.sendMessage(jid, {
	stickerPack: {
		name: '📦 @teamolduser/khichdi Sticker Pack System',
		publisher: '🌟 @teamolduser/khichdi Publisher System',
		stickers: [
			{ data: fs.readFileSync('./sticker1.png') },
			{ data: 'https://example.com/sticker2.webp', emojis: ['😀'] }
		],
		cover: fs.readFileSync('./cover.png')
	}
})
```

**Media handling (both builders)** - WebP stickers are used at their **original size and quality**
(the innovatorssoft way) and non-WebP media is converted to WebP automatically (the itsliaaa way):

| Input | Result |
| --- | --- |
| WebP (static or animated) | used as-is - bytes untouched (size, quality, EXIF, animation kept) |
| PNG / JPG / GIF / ... | converted to WebP at the **original size** and **original quality** (lossless, never lowered automatically). Set `maxSize` (e.g. `512`, WhatsApp's own sticker size) to scale the longest side **down** - smaller images are never upscaled. `quality: 1-100` switches to lossy WebP (smaller files). Animated GIFs stay animated |
| Video (mp4 / webm / mkv) | animated WebP via `ffmpeg` (`ffmpeg-static` or a system `ffmpeg`), original fps, lossless by default (`quality` for lossy), scaled down like images when `maxSize` is set, first 10s |
| Lottie (`.was` / raw Lottie JSON) | kept as Lottie (`sendMessage({ stickerPack })` builder only) |

The converter uses `sharp` and falls back to `@napi-rs/image` (both regular dependencies, installed automatically);
if neither can load on your platform you get a clear error (or pass WebP directly). Sticker media goes in `data`; `sticker` works as an alias (the field name used by
`@innovatorssoft/baileys`), and `packId` is honoured by both builders.

There is **no sticker-count limit and no per-sticker or total size cap** - packs with more than 60 stickers and
stickers/packs of 10MB and more are sent as they are (quality is never lowered). Stickers are processed in
batches of 15 concurrently by default; at least 1 sticker and a cover are still required.

**Size / quality of converted stickers.** Images that have to be converted (PNG/JPG/GIF/video) keep their **original size**
and **original quality** (lossless WebP) by default (no cap, never upscaled; files can be big). Big images such as phone screenshots (e.g. 1080x2400) can make WhatsApp
show the pack card and cover fine but the stickers inside as empty grey boxes - for those set `maxSize` (stickers made with
WhatsApp's own "create sticker" are 512x512). `quality` is `'original'` by default (lossless); give a number 1-100 only if you
want smaller lossy files.

```ts
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers } })                     // default: original size, quality: 'original' (lossless)
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, maxSize: 512 } })       // longest side max 512 px
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, quality: 'original' } })  // same as the default: lossless
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, quality: 80 } })         // lossy WebP quality 80 (smaller files)
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, concurrency: 5 } })     // 5 stickers converted at once (default 15)
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, maxSize: 512, quality: 80, concurrency: 5 } }) // all together
await sock.sendMessage(jid, { stickerPack: { name, publisher, cover, stickers, maxSize: false } })     // same as the default: original size
```

`maxSize` and `quality` only apply to stickers that are converted - WebP you pass in is never touched. The tray icon
inside the pack always stays at its original size and quality (`maxSize` / `quality` don't touch it); the cover picture on the card comes from a separate 252x252 thumbnail.
Sticker file names inside the zip use the same scheme as `@itsliaaa/baileys` (base64 with `/` -> `-`).

**Memory / speed knob:** set `concurrency` to change how many stickers are converted at the same time -
lower it on low-RAM hosts (phone / Termux, big GIF or video packs), raise it on a strong server. Works the same in
`sock.sendMessage(jid, { stickerPack })`, the flat style, `prepareStickerPackMessage` and `sock.sendStickerPack`:

```ts
await sock.sendMessage(jid, {
	stickerPack: { name: 'My pack', publisher: 'Me', cover, stickers, concurrency: 10 } // default 15
})
await sock.sendStickerPack(jid, { cover, stickers, concurrency: 5 })
```

Rough peak RAM while converting is `concurrency x (width x height x 4 bytes x frames x ~2)` per batch, so `10` uses
about two thirds of what `15` does; already-WebP stickers are not converted and barely count. Invalid values
(0, negative, NaN, text) fall back to 15, decimals are rounded down. It only affects speed and memory - never the
number of stickers in the pack or their order. A random `packId` is generated automatically
if you don't supply one — pass `packId: generateStickerPackId()` yourself
if you need to know it ahead of time (e.g. to reference the pack elsewhere
before sending).

**Options reference** (same names in all four ways):

| Pack option | Default | What it does |
| --- | --- | --- |
| `cover` | required | tray icon / card cover - always kept at its original size and quality |
| `stickers` | required (1+) | list of stickers, no count limit |
| `name` / `publisher` / `description` | `'📦 Sticker Pack'` / `'@teamolduser/khichdi'` / - | pack metadata |
| `packId` | random | fixed pack id (`generateStickerPackId()` makes one) |
| `concurrency` | `15` | stickers converted at the same time (lower = less RAM) |
| `maxSize` | `false` (original size) | longest side in px for converted stickers, never upscaled (e.g. `512`) |
| `quality` | `'original'` (lossless) | `'original'` or a number `1-100` (lossy WebP, smaller files) |

| Sticker option | Default | What it does |
| --- | --- | --- |
| `data` (alias `sticker`) | required | Buffer / `{ url }` / stream / path |
| `emojis` | `['✨']` | emoji tags |
| `accessibilityLabel` | - | accessibility text |
| `isAnimated` | auto-detected | force animated / static |
| `isLottie` | auto-detected | force Lottie (`.was` / raw Lottie JSON) |

```ts
await sock.sendMessage(jid, {
	stickerPack: {
		name: 'My pack',
		publisher: 'Me',
		cover,
		stickers: [
			{ data: fs.readFileSync('./a.png'), emojis: ['😀'], accessibilityLabel: 'Smile' },
			{ sticker: { url: './b.webp' } },                                   // `sticker` = alias of `data`
			{ data: fs.readFileSync('./c.json'), isLottie: true }               // Lottie sticker (raw JSON -> .was)
		],
		maxSize: 512,          // optional, default: original size
		quality: 'original',   // optional, default 'original' (lossless) - or 1-100
		concurrency: 10        // optional, default 15
	}
})
```

### B. Alternate builder (standalone, returns a ready-to-send message)

A second, independent sticker-pack builder — use whichever produces
the result you need; both are fully supported.

```ts
import { prepareStickerPackMessage } from '@teamolduser/khichdi'

const stickerPackMessage = await prepareStickerPackMessage(
	{
		cover: coverBuffer,
		stickers: [{ data: sticker1Buffer, emojis: ['🎉'] }, { data: sticker2Buffer }],
		name: '📦 @teamolduser/khichdi Sticker Pack System',
		publisher: '🌟 @teamolduser/khichdi Publisher System'
	},
	{
		upload: sock.waUploadToServer, // required
		mediaCache: myOptionalCache, // optional — caches by sticker URLs + pack settings
		mediaUploadTimeoutMs: 60_000 // optional
	}
)

await sock.relayMessage(jid, { stickerPackMessage }, {})
```

Or use the dedicated socket method, which does the same thing in one call:

```ts
await sock.sendStickerPack(jid, {
	cover: coverBuffer,
	stickers: [{ data: sticker1Buffer, emojis: ['🎉'] }, { data: sticker2Buffer }],
	name: '📦 @teamolduser/khichdi Sticker Pack System',
	publisher: '🌟 @teamolduser/khichdi Publisher System',
	maxSize: 512, // optional (default: original size)
	quality: 'original', // optional (default 'original' = lossless, or 1-100)
	concurrency: 10 // optional (default 15)
}, { mediaCache: myOptionalCache }) // 3rd argument: optional mediaCache / mediaUploadTimeoutMs
```

Need just a sticker (not a pack)? `convertToWebP` converts any Buffer / URL / stream to a WebP sticker at original size and quality:

```ts
import { convertToWebP } from '@teamolduser/khichdi'
const { buffer, isAnimated } = await convertToWebP({ url: './pic.png' })
```

#### All four ways at a glance

Same media rules everywhere (WebP untouched, non-WebP converted at the original size and original (lossless) quality unless `maxSize` / `quality` are set, no sticker-count or file-size limit), same optional
`packId`, `concurrency`, `maxSize` and `quality` (you can leave them out). Sticker media goes in `data` (`sticker` is accepted as an alias).

```ts
const stickers = [
	{ data: fs.readFileSync('./a.webp'), emojis: ['😀'] },
	{ data: fs.readFileSync('./b.png') },                      // converted to WebP automatically
	{ data: { url: 'https://example.com/c.gif' } }
]
const cover = fs.readFileSync('./cover.png')
const meta = { name: 'My pack', publisher: 'Me', description: 'Hello' }
// optional extras for `meta`: packId: 'my-pack-001', concurrency: 10 (stickers converted at once, default 15),
//                            maxSize: 512 (default: original size), quality: 'original' (default, lossless) or 1-100

// 1) nested style (also supports Lottie stickers)
await sock.sendMessage(jid, { stickerPack: { ...meta, cover, stickers } })

// 2) flat style - same builder as 1)
await sock.sendMessage(jid, { ...meta, cover, stickers })

// 3) prepare + relay - alternate builder, you get the message object first
import { prepareStickerPackMessage } from '@teamolduser/khichdi'
const stickerPackMessage = await prepareStickerPackMessage(
	{ ...meta, cover, stickers },
	{ upload: sock.waUploadToServer, mediaUploadTimeoutMs: 120_000 } // `logger` and `mediaCache` are optional too
)
await sock.relayMessage(jid, { stickerPackMessage }, {})

// 4) the same as 3) in one call
await sock.sendStickerPack(jid, { ...meta, cover, stickers })
```

Runnable versions of all four: [`assets/examples/example.js`](../assets/examples/example.js) (`!stickerpack`, `!stickerpackflat`, `!stickerpackprep`,
`!stickerpack2`).

### Standalone WebP converter

```ts
import { convertToWebP } from '@teamolduser/khichdi'

const { buffer, isAnimated } = await convertToWebP('https://example.com/pic.png')
// or: await convertToWebP(fs.readFileSync('./sticker.jpg'))
```

Implementation: shell/proto from `Baileys-feat-add-stickerpack-support`
(a real upstream PR); `convertToWebP` and the safety limits above.

---

### 5. Newsletter Extensions

Beyond the standard newsletter methods, this fork adds:

```ts
await sock.newsletterSubscribed() // list all subscribed newsletters
await sock.newsletterReactionMode(newsletterJid, 'admin') // who can react to posts
await sock.newsletterAction(newsletterJid, 'FOLLOW') // generic QueryIds dispatcher
await sock.newsletterFetchUpdates(newsletterJid, 50) // fetch state-update events (not message content)
```

---

### 6. Chat History Helpers

```ts
import { getLastMessageInChat, getOldestMessageInChat, copyNForward, makeSimpleInMemoryStore } from '@teamolduser/khichdi'

const store = makeSimpleInMemoryStore()
store.bind(sock.ev)

const last = getLastMessageInChat(store, jid)
const oldest = getOldestMessageInChat(store, jid) // useful as fetchMessageHistory's cursor

await copyNForward(sock, targetJid, someMessage) // re-send/forward a message
```

Note: these three didn't exist as real implementations elsewhere — they
were "implement this yourself" stubs, implemented here for real on top
of the store + `generateForwardMessageContent`.

---

### 6b. Past Group Participants (history sync)

WhatsApp's history sync can include a list of people who've left/been
removed from a group (`pastParticipants`), sent as raw protobuf data on
the `messaging-history.set` event. `processPastParticipants` turns that
into a plain, easy-to-use shape:

```ts
import { processPastParticipants, hasPastParticipants } from '@teamolduser/khichdi'

sock.ev.on('messaging-history.set', ({ pastParticipants }) => {
	if (!pastParticipants?.length) return

	const results = processPastParticipants(pastParticipants)
	for (const { groupJid, participants } of results) {
		for (const p of participants) {
			console.log(`${p.jid} ${p.leaveReason} group ${groupJid} at ${p.leaveTs}`)
		}
	}
})

// hasPastParticipants(event) is a quick boolean check for the same field,
// if you just need to know whether any are present.
```

Implementation: `src/Addons/past-participants.ts` (PR: `Baileys-pastParticepnts`).

---

### 7. Auto-Reply System

```ts
import { createAutoReply } from '@teamolduser/khichdi'

const autoReply = createAutoReply(sock.sendMessage, (jid, presence) => sock.sendPresenceUpdate(presence, jid), {
	simulateTyping: true,
	typingDuration: 1500,
	globalCooldown: 1000
})

autoReply.addRule({ keywords: ['hi', 'hello'], response: 'Hey there! 👋' })
autoReply.addRule({
	pattern: /order\s+#?(\d+)/i,
	response: async (match, msg) => `Looking up order ${match[1]}...`
})

sock.ev.on('messages.upsert', ({ messages }) => {
	for (const msg of messages) autoReply.processMessage(msg)
})
```

Implementation: `src/Addons/auto-reply.ts`.

---

### 8. Message Scheduler

```ts
import { createMessageScheduler } from '@teamolduser/khichdi'

const scheduler = createMessageScheduler(sock.sendMessage, {
	onSent: (s, msg) => console.log(`Sent to ${s.jid}`),
	onFailed: (s, err) => console.error(`Failed: ${err.message}`)
})

scheduler.schedule(jid, { text: 'Happy New Year!' }, new Date('2027-01-01T00:00:00'))
scheduler.scheduleDelay(jid, { text: 'Reminder' }, 60_000) // in 1 minute
```

Implementation: `src/Addons/scheduling.ts`.

---

### 9. Anti-Delete

```ts
import { createAntiDeleteHandler, makeInMemoryStore } from '@teamolduser/khichdi'

const store = makeInMemoryStore()
store.bind(sock.ev)

const antiDelete = createAntiDeleteHandler(store, { notifyJid: yourOwnJid })
sock.ev.on('messages.update', updates => antiDelete.handleUpdates(updates, sock))
```

`makeInMemoryStore().bind(sock.ev)` above feeds the store automatically. If
you're using your own `MessageStore`-compatible store instead and want a
ready-made `messages.upsert` handler for it (filters out protocol/
sender-key-distribution messages before storing), use
`createMessageStoreHandler(store)`:
```ts
import { createMessageStoreHandler } from '@teamolduser/khichdi'

sock.ev.on('messages.upsert', createMessageStoreHandler(store))
```

Implementation: `src/Addons/anti-delete.ts`.

---

### 10. Chat Control (Typing / Pinned Messages / Read Receipts)

```ts
import {
	createTypingIndicator,
	createPinnedMessagesManager,
	createReadReceiptController,
	DISAPPEARING_DURATIONS
} from '@teamolduser/khichdi'

const typing = createTypingIndicator(sock.sendPresenceUpdate)
await typing.start(jid)
await typing.stop(jid)

const pinned = createPinnedMessagesManager()
pinned.pin(jid, messageKey, DISAPPEARING_DURATIONS.ONE_DAY)

const receipts = createReadReceiptController(sock.readMessages)
```

Implementation: `src/Addons/chat-control.ts`.

---

### 11. Status Posting (StatusHelper)

```ts
import { StatusHelper, STATUS_BACKGROUNDS, STATUS_FONTS } from '@teamolduser/khichdi'

await sock.sendMessage(
	'status@broadcast',
	StatusHelper.createTextStatus({
		text: 'Hello world!',
		backgroundColor: STATUS_BACKGROUNDS.gradient.sunset,
		font: STATUS_FONTS.BEBASNEUE
	})
)

await sock.sendMessage('status@broadcast', StatusHelper.createImageStatus(buffer, { caption: 'Nice view' }))
await sock.sendMessage('status@broadcast', StatusHelper.createVideoStatus(buffer))
await sock.sendMessage('status@broadcast', StatusHelper.gif(buffer)) // video status marked as gifPlayback
```

Implementation: `src/Addons/status-helpers.ts`. Colors
and font IDs verified byte-identical.

---

### 12. Message Templates

Reusable text templates with `{{variable}}` placeholders. A placeholder can carry a default: `{{variable:default}}`.

```ts
import { createTemplateManager, renderTemplate, PRESET_TEMPLATES } from '@teamolduser/khichdi'

const templates = createTemplateManager(true) // true = load the built-in presets (false = empty manager)

// render a built-in preset by id
const invoiceText = templates.render('invoice', {
	invoiceNumber: 'INV-111',
	customerName: 'John Doe',
	invoiceDate: '2026-01-15',
	dueDate: 'on receipt',
	items: '1x Widget - ₹10',
	subtotal: '₹10',
	total: '₹10'
})
await sock.sendMessage(jid, { text: invoiceText })

// quick one-off render without a manager
const quick = renderTemplate('Hi {{name}}, your order #{{orderId}} is {{status:processing}}', {
	name: 'Alice',
	orderId: '123'
}) // → 'Hi Alice, your order #123 is processing'
```

**Built-in presets**

| id | name | category | variables (`?` = has a default) |
| --- | --- | --- | --- |
| `order_confirmation` | Order Confirmation | `order` | `orderId`, `customerName`, `orderDate`, `items`, `total` |
| `welcome` | Welcome Message | `greeting` | `name`, `companyName?` |
| `reminder` | Reminder | `notification` | `name`, `subject`, `date`, `time`, `location?` |
| `support_ticket` | Support Ticket | `support` | `ticketId`, `subject`, `name`, `responseTime?` |
| `birthday` | Birthday Wishes | `greeting` | `name`, `code`, `discount?` |
| `invoice` | Invoice | `invoice` | `invoiceNumber`, `customerName`, `invoiceDate`, `dueDate?`, `items`, `subtotal`, `total` |

The same data is available as `PRESET_TEMPLATES` (`ORDER_CONFIRMATION`, `WELCOME`, `REMINDER`, `SUPPORT_TICKET`, `BIRTHDAY`, `INVOICE`);
list the ids with `templates.getAll().map(t => t.id)`.

**Your own templates**

```ts
const promo = templates.create({
	name: 'Promo Message',                 // required
	content: 'Hello {{name}}! Use code {{code}} for {{discount:10}}% off.', // required
	category: 'marketing',                 // optional
	description: 'Weekly promo',           // optional
	id: 'promo'                            // optional - generated (`tpl_...`) when omitted
})

templates.render('promo', { name: 'Budi', code: 'SAVE' })          // by id
templates.render('Promo Message', { name: 'Budi', code: 'SAVE' })  // by exact name
templates.render('promo_message', { name: 'Budi', code: 'SAVE' })  // by name slug (lower-case, spaces → `_`)

templates.validate('promo', { name: 'Budi' }) // → { valid: false, missing: ['code'] }  (variables with a default are optional)

templates.get('promo')                // template by id
templates.getByName('Promo Message')  // template by exact name
templates.getAll()                    // every template
templates.getByCategory('marketing')  // templates of one category
templates.update('promo', { content: 'Hi {{name}}!' }) // variables are re-detected
templates.delete('promo')

// persist / restore
const json = templates.export()
templates.import(json, /* overwrite */ false) // returns how many templates were imported
```

Lookup order for `render` / `validate`: **id first**, then exact name / name slug. When several templates share a name, the most
recently added one wins - so a template you create called `Welcome Message` is used for `render('welcome_message')` instead of the
built-in `welcome` preset (which can still be rendered with `render('welcome')`). A missing template throws `Template not found: <id>`.

Try it in [`assets/examples/example.js`](../assets/examples/example.js): `!msgtemplate list`, `!msgtemplate render invoice invoiceNumber=INV-1 ...`,
`!msgtemplate create Name | Hello {{name}}`, `!msgtemplate delete <id>`, `!templaterender`.

Implementation: `src/Addons/templates.ts`.

---

### 13. vCard Contact Builder

```ts
import { generateVCard, createContactCard, createContactCards, quickContact } from '@teamolduser/khichdi'

const vcard = generateVCard({
  fullName: 'John Doe',
  phones: [{ number: '+11234567890', type: 'CELL' }],
  emails: [{ email: 'john@example.com' }]
})

await sock.sendMessage(jid, createContactCard({ fullName: 'John Doe', phones: [...] }))
await sock.sendMessage(jid, createContactCards([contact1, contact2]))

// quickContact — shorthand for a simple single-contact ContactData object
await sock.sendMessage(jid, createContactCard(quickContact('Jane Doe', '+11234567890', { organization: 'Acme', email: 'jane@example.com' })))
```

Implementation: `src/Addons/vcard.ts`.

---

### 14. Message Search (client-side index)

```ts
import { createMessageSearch } from '@teamolduser/khichdi'

const search = createMessageSearch(store) // pass your message store
const results = search.searchMessages(jid, 'invoice', { limit: 10 })
```

Implementation: `src/Addons/message-search.ts`.

---

### 15. Alternate Auth State Backends

```ts
import { useSqliteAuthState } from '@teamolduser/khichdi'
import { useCacheManagerAuthState } from '@teamolduser/khichdi' // Redis/Memcached/etc via cache-manager v5
import { useMongoFileAuthState } from '@teamolduser/khichdi'
import { useSingleFileAuthState } from '@teamolduser/khichdi'

// `dbPath` = file path (created if missing). To reuse your own better-sqlite3 handle pass `{ database: db }` instead.
const { state, saveCreds } = await useSqliteAuthState({ dbPath: './auth.db' })
```

> **Name aliases:** `useMongoAuthState` is the same function as `useMongoFileAuthState`, and
> `makeCacheManagerAuthState` the same as `useCacheManagerAuthState` (the name used by
> `@innovatorssoft/baileys`), so code written against either fork keeps working.
> `useSqliteAuthState` needs `better-sqlite3` (a regular dependency of this package); if it is missing the
> error tells you to run `yarn add better-sqlite3`.

> **Legacy variant:** `useSingleFileAuthStateLegacy` is also available —
> a synchronous, non-cached, non-debounced implementation kept only for
> exact compatibility with the original upstream reference example.
> **Not recommended for production** (no atomic writes, writes to disk on
> every single `set()` call); use `useSingleFileAuthState` instead unless
> you specifically need this file's exact legacy behavior.

---

### 16. Call Handling (Full)

```ts
// Wired directly into every socket via Socket/messages-recv.ts — no
// import needed beyond sock = makeWASocket(...):

// Convenience wrapper — calls offerCall() and tracks it in the call-offer
// cache for you, returning the generated callId:
const { callId, to, isVideo } = await sock.WAInitiateCall(jid, { isVideo: true })

await sock.offerCall(jid, isVideo)
await sock.acceptCall(callId, callFrom, isVideo)
await sock.preacceptCall(callId, callCreator, isVideo)
await sock.terminateCall(callId, callTo)
await sock.cancelCall(callId, callTo) // alias for terminateCall
await sock.muteCall(callId, callCreator, to, muted)
await sock.joinCallLink(link)
await sock.queryCallLink(token)
await sock.sendHeartbeat(callId, callCreator)
await sock.sendCallDuration(callId, callCreator, to, durationSeconds)
```

Implementation: `Socket/messages-recv.ts`'s call-handling section (full
offer/accept/preaccept/terminate/mute/heartbeat/transport/relay-latency/
enc-rekey/video-state support), including `sanitizeCallerPn` for a
Brazilian-landline caller-ID quirk. `WAInitiateCall`/`offerCall` only
place the WhatsApp-protocol call **signal** (rings the other device) —
there's no actual audio/video media here; for a call that streams real
audio/video, use `sock.initiateCall()` from
[§30 Voice Calling](#30-voice-calling-wasm-based-same-session) instead.
`src/Addons/call-handler.ts` documents the same signaling-only API as a
standalone, uninjected addon — kept for reference, but not wired into
the socket: every method it provides already exists, fully wired, in
`messages-recv.ts` (wiring it in as well would just duplicate working
code, and its `initiateCall` export would collide with the unrelated
WASM-based `sock.initiateCall()` mentioned above).

---

### 17. JID Utilities & LID Support

```ts
import { getSenderPn, normalizePhoneToJid, plotJid } from '@teamolduser/khichdi'

// sock.onWhatsApp() accepts LID (@lid) jids directly, alongside phone-number
// jids — LID jids are resolved to their phone-number form internally and
// existence-checked the same way, with results reported back under the
// original LID.
const result = await sock.onWhatsApp('1234567890', '5511@lid')
```

Implementation: `jid-plotting.ts` for `plotJid`/`normalizePhoneToJid`/
`getSenderPn`; LID support in `onWhatsApp` from the real
`Baileys-fix-on-whatsapp-lid-support` upstream PR branch, wired into
`sock.onWhatsApp()` directly via
``src/Addons/lid-support.ts``.

---

### 18. Browser Presets

```ts
import { Browsers } from '@teamolduser/khichdi'

makeWASocket({ browser: Browsers.android('Chrome') })
makeWASocket({ browser: Browsers.solaris('Chrome') })
```

`solaris` preset is exclusive to this fork.
`android` preset + `ANDROID_PHONE` PlatformType fallback are from real
upstream PR branches (`Baileys-android-browser`,
`InfiniteAPI-feat-android-browser-upstream`).

---

### 19. Miscellaneous PR-Sourced Fixes (real upstream PR branches, unmerged)

These are core-file patches, not addons — no import needed, they just work:

- **Pairing-code queue fix** — waits for `pair-device` stanza before sending
  the pairing IQ (PR: `Baileys-fix-pairing-code`)
- **Pairing-code companion_platform_display OS fallback** — a non-canonical
  `browser[0]` (e.g. a custom product name like `"Aidy Staging"` instead of
  `"Mac OS"`/`"Windows"`/`"Ubuntu"`) used to be sent to WhatsApp verbatim
  (a leftover no-op fallback), which the pairing-code registration endpoint
  rejects with a 400. It now falls back to `"Ubuntu"` when the browser name
  is Firefox (even overriding an already-canonical `os`), or `"Mac OS"` for
  every other browser — same as `config.companionPlatformDisplay` already
  let you override manually (PR:
  `Baileys-fix-pairing-code-regression-upstream`)
- **Community metadata group-node fallback** — `sock.communityMetadata()`
  (and anything built on `extractCommunityMetadata`, e.g.
  `communityGetInviteInfo`) used to crash with a raw "Cannot read
  properties of undefined" if WhatsApp responded with a `<group>` node
  instead of `<community>`; it now falls back to `<group>` and throws a
  descriptive `Boom` error only if neither is present (PR:
  `Baileys-fix-community-metadata-group-fallback`)
- **Order-details PN/LID fix** — `sock.getOrderDetails()` now queries
  through WhatsApp's MEX endpoint instead of the legacy `fb:thrift_iq`
  query, and auto-resolves your own LID jid to its PN alias when you're
  fetching your own order (the MEX endpoint rejects LID jids for this)
  (PR: `Baileys-fix-order-details-pn-lid`)
- **Profile status MEX+legacy dual-write fallback** — see
  [§29 Profile Status](#29-profile-status--emoji--auto-expiry) (PR:
  `Baileys-fix-update-profile-status-about`)
- **Username ingestion** — `Contact.username` populated from
  `participant_username`/`username` attrs (PR: `Baileys-username-ingest`)
- **Mex notification dispatch** & **linked-profiles fix** (PRs:
  `Baileys-feat-mex-notification-dispatch`, `Baileys-fix-mex-linked-profiles`)
- **Browser identity in QR pairing data** (PR: `Baileys-feat-add-browser-to-qr`)
- **`companion_reg_refresh` QR-pairing fix** — when WhatsApp retires an
  unpaired companion's registration mid-flow (a `<notification
  type="companion_reg_refresh">`), Baileys now rotates the advertisement
  secret and re-renders the on-screen QR with it, instead of leaving a QR
  code on screen that the phone will always report as a failed link.
  Nothing to call — it applies automatically while a QR is displayed and
  pairing hasn't completed yet. (Upstream PR #2765, fixes #2737)
- **`INITIAL_STATUS_V3` history sync** — statuses posted before you linked
  the device are now parsed out of history sync and delivered through the
  normal `messaging-history.set` event, instead of being downloaded and
  silently dropped. Nothing to call — just listen for
  `messaging-history.set` as usual and status messages (`key.remoteJid ===
  'status@broadcast'`) will be included. (Upstream PR #2756)
- **Newsletter admin-demote events** — `NotificationNewsletterAdminDemote`
  is routed to this fork's legacy-mex newsletter handler alongside
  `NotificationNewsletterAdminPromote`, but had no case of its own there,
  so every demotion fell through to the "unhandled" default and never
  emitted `newsletter-participants.update`. It now emits the same event a
  promotion does, with `action: 'demote'` and `new_role: 'SUBSCRIBER'`
  via `emitNewsletterRoleUpdate` in
  ``src/Addons/newsletter-role-updates.ts``.
  (`author`/`user` also default to an empty string rather than
  `undefined` if the server omits them.)
- **`lottieStickerMessage` unwrapping** — messages get wrapped in
  `lottieStickerMessage` when sent as animated (Lottie) stickers, but the
  content-normalization helper that unwraps future-proof envelopes
  (`ephemeralMessage`, `viewOnceMessage`, `editedMessage`, etc.) didn't
  know about that wrapper, so callers reading `message.message` on a
  Lottie sticker got the wrapper instead of the actual sticker content.
  Nothing to call — normal message handling now unwraps it like any
  other envelope type.
- **`a.whatsapp.net` no longer used as a media download host** —
  `downloadContentFromMessage` builds its download URL from, in order: an
  explicit `host` option, the host parsed from the message's `url` field,
  then `DEF_MEDIA_HOST`. `a.whatsapp.net` is the host WhatsApp puts on
  that generic `url` field, not an actual media CDN host, so treating it
  as a valid directPath host made those downloads fail. It's now treated
  the same as "no host was carried on the message", i.e. `DEF_MEDIA_HOST`
  is used instead. See `resolveDownloadHost` in
  ``src/Utils/messages-media.ts``.
- **`blocklist.set` now actually fires** — `BaileysEventMap` has always
  declared a `blocklist.set` event (the full blocklist snapshot, as
  opposed to `blocklist.update`'s incremental add/remove), and
  `fetchBlocklist()` has always queried the server for the full list on
  every connection open as part of `executeInitQueries()` — but the
  result was discarded rather than emitted, so nothing that only listened
  for `blocklist.set` ever received the initial blocklist. It's now
  emitted from inside `fetchBlocklist()`
  (``src/Socket/chats.ts``) right after the fetch,
  both on the automatic connect-time call and any manual
  `sock.fetchBlocklist()` call.
- **`'everyone'`/`'nobody'` privacy value aliases** — the various
  `update*Privacy()` functions (`updateLastSeenPrivacy`,
  `updateReadReceiptsPrivacy`, etc.) accept these as friendlier aliases
  for the wire-protocol values `'all'`/`'none'`. Only added where the
  canonical value they alias is itself valid for that setting —
  `updateMessagesPrivacy`, for instance, has no `'none'`/`'nobody'` level
  upstream (only `'all'`/`'contacts'`), so it accepts `'everyone'` but not
  `'nobody'`. The alias is normalized to the canonical value in
  `privacyQuery()` (``src/Socket/chats.ts``) right
  before it reaches WhatsApp's privacy XML — the server itself never sees
  `'everyone'`/`'nobody'` literally.
- **`updateBusinessProfile` alias** — this fork's business profile
  updater was originally named `updateBussinesProfile` (missing an "s"
  in "Business"). That name is unchanged for backwards compatibility,
  but `sock.updateBusinessProfile(...)` — the correctly-spelled name
  used by most examples — now resolves to the same function too. See
  ``src/Socket/business.ts``.
- **Encrypted message edits** (`secretEncryptedMessage` /
  `SecretEncType.MESSAGE_EDIT`) — WhatsApp added an E2EE envelope for
  message edits (May 2026) alongside the older
  `protocolMessage.editedMessage` path. This fork didn't decrypt it at
  all before, so an edit sent through the new path was silently dropped.
  It's now decrypted (same HKDF-derivation pattern as the existing poll
  vote / event response decryption right above it in the same file) and
  surfaced through the same `messages.update` event the legacy edit path
  already uses, so no new event type is needed. See
  `decryptMessageEdit`/`buildEditUpdate` in
  ``src/Utils/process-message.ts``.
- **`businessOwnerJid` validation on product messages** — sending a
  `product:` message with no `businessOwnerJid` now throws immediately
  instead of silently building a malformed `productMessage` that
  WhatsApp would reject anyway.
- **Standalone `interactiveButtons` messages now have full parity with
  carousel cards** — the carousel `cards` path already accepted
  convenient button shorthand (`{ text, url }`, `{ text, copy }`,
  `{ text, call }`, `{ text, sections }`, or the default `{ text, id }`
  quick-reply shape), `offerText`/`offerCode`/`offerUrl`/
  `offerExpiration` (a limited-time-offer banner), `optionText`/
  `optionTitle` (a "view more" bottom sheet), and converted it all to
  native_flow's `{ name, buttonParamsJson }` form. A standalone
  (non-carousel) interactive message with `interactiveButtons` only
  accepted the fully-formed button objects and had none of the
  offer/option support. Both paths now share
  `convertNativeFlowButtons` and `buildNativeFlowMessageParamsJson`
  (both in ``src/Utils/messages.ts``), so the same
  shorthand and offer/option fields work either way. An `audioFooter`
  option (audio instead of a text footer) was also added to the
  standalone path, matching what carousel cards already had.
- **Quoting inside newsletters (channels)** — `generateWAMessageFromContent`
  previously disabled quoting entirely when the target was a newsletter
  (`if (quoted && !isJidNewsletter(jid))`). Quoting now works inside
  newsletters; only `contextInfo.remoteJid` is skipped for them, since
  that field only makes sense for cross-chat (group) quoting.
- **`previewType` on link previews** — `WAUrlInfo` gained a
  `previewType` field (e.g. to request video-style preview playback);
  previously always hardcoded to `0` regardless of what was passed. Only
  takes effect if you set it — omitted, behavior is unchanged.
- **Poll expiry, add-option, and quiz support** — `PollMessageOptions`
  gained `endDate` (expiration), `canAddOption` (let participants add
  their own options), and `pollType`/`correctAnswer` (quiz polls,
  newsletter-only — throws if `correctAnswer` is missing when
  `pollType: 1`). Required adding `endTime` and `allowAddOption` fields
  to `PollCreationMessage` in `WAProto.proto` itself (verified against
  another fork's actual wire encoding before adding — WhatsApp had
  added these to the protocol but this fork's proto never had them) and
  regenerating the proto bindings.
- **`pollResult` (poll-results summary) now actually works** —
  `AnyMessageContent` had a `pollResult` type declared, but nothing in
  `generateWAMessageContent` ever implemented it — sending it did
  nothing (same bug class as the `blocklist.set` fix). Replaced with a
  friendly `PollResultOptions` (`name`/`votes`/`pollType`) type and a
  real implementation.
- **`pollUpdate`** (send a raw, pre-encrypted poll vote) — new, advanced/
  low-level API; the caller supplies an already-encrypted vote payload.
- **`richResponse[]` array format is now correctly typed** — the runtime
  already supported passing `richResponse` as an array of submessages
  (text/code/table items), via `src/Addons/rich-message-utils.ts`, but
  the public `AnyMessageContent` type only declared the flat
  single-object shorthand — passing an array was a TypeScript error even
  though it worked at runtime. Fixed by using the addon's own
  (already-correct) `RichContent` type for the public API instead of a
  narrower duplicate declaration.
- **`flowReply`** (reply to a native-flow interactive message,
  `interactiveResponseMessage`) — was completely missing; proto already
  supported it.
- **`buttons:` array shorthand now supports `sections`/native-flow
  buttons** — previously every button in a plain `buttons:` array was
  force-set to a classic `RESPONSE` type, so a button with `sections`
  (meant to become a `single_select` native-flow button) was silently
  turned into a broken/invalid button. Buttons with `sections` or a raw
  `name` now correctly route to native_flow; everything else still
  becomes a classic response button.
- **`templateButtons:` shorthand** — previously required fully-formed
  `IHydratedTemplateButton` objects; now also accepts `{ text, id }` →
  quickReplyButton, `{ text, url }` → urlButton, `{ text, call }` →
  callButton shorthand, matching the documented examples.
- **Convenience proto enum aliases** — `ButtonHeaderType`, `ButtonType`,
  `CarouselCardType`, `ProtocolType` exported as shorter aliases for
  their `WAProto.Message.*` equivalents (e.g. `ButtonType` for
  `WAProto.Message.ButtonsMessage.Button.Type`). No new capability —
  the underlying enums were already reachable via `WAProto`, just longer
  to type.
- **Quiz-poll-only-in-newsletter validation** — sending a quiz poll
  (`pollType: 1`) outside a newsletter now throws instead of silently
  producing a poll WhatsApp would reject.
- **Correct `edit` attribute for newsletter message edits** — was always
  `'1'`; edits inside a newsletter now correctly send `'3'`. Keep-in-chat
  messages are now grouped with delete-messages for this attribute
  (both need the same admin-delete-detection logic).
- **AI-icon-only-in-private-chat now throws instead of silently no-op'ing**
  — sending `{ ai: true }` outside a 1:1 chat previously just skipped
  adding the AI icon without telling the caller; it now throws so the
  mistake is caught immediately.
- **Album minimum-2-media validation** — sending an album with fewer
  than 2 items now throws instead of producing a malformed album
  message.
- **`externalAdReply` direct shorthand** — attach an ad-reply preview
  without building `contextInfo` yourself first:
  `sock.sendMessage(jid, { text, externalAdReply: {...} })`. Includes a
  thumbnail-buffer-type validation. The capability already existed via
  raw `contextInfo.externalAdReply`; this is a shorthand, not new
  reach.
- **Poll `messageContextInfo` ordering bug** — `m.messageContextInfo`
  was being set on the message object *before* the actual
  `pollCreationMessage*` field. Several downstream steps
  (`groupStatus`, `spoiler`, `externalAdReply`, mentions, ephemeral
  expiration) detect "the message type" via `Object.keys(m)[0]` —
  with `messageContextInfo` set first, that resolved to
  `'messageContextInfo'` instead of the actual poll field, silently
  misplacing any of those options when combined with a poll. Fixed by
  setting `messageContextInfo` after the poll field, matching every
  other message type's ordering.
- **`refreshMediaConn` race condition** — wasn't guarded by a mutex, so
  two concurrent calls needing a refresh (e.g. two messages sent at
  once) could race: duplicate network requests and inconsistent shared
  state. Now uses the same `makeKeyedMutex` pattern already used for
  Signal session encryption in the same file.
- **`sock.onWhatsApp()` now accepts LID jids** — previously only accepted
  phone-number jids and logged a warning for any LID passed in. LID jids
  are now resolved to their phone-number form via
  `signalRepository.lidMapping.getPNForLID()` and existence-checked the
  same way as any other number, with results reported back under the
  original LID. A LID with no known PN mapping is reported as not
  existing rather than guessed at. Uses the helpers in
  ``src/Addons/lid-support.ts``.
- **`sock.sendStickerPack()`** — a dedicated method for the alternate
  sticker-pack builder (`prepareStickerPackMessage`,
  ``src/Addons/stickerpack.ts``). This builder
  is a separate implementation from the one
  `sock.sendMessage(jid, { stickerPack: {...} })` already uses
  internally; both remain available, and `sendStickerPack` gives the
  alternate one a normal `sock.*` call instead of requiring
  `sock.relayMessage()` directly:
  ```ts
  await sock.sendStickerPack(jid, {
     cover: coverBuffer,
     stickers: [{ data: sticker1Buffer, emojis: ['🎉'] }, { data: sticker2Buffer }],
     name: '📦 @teamolduser/khichdi Sticker Pack System',
     publisher: '🌟 @teamolduser/khichdi Publisher System'
  })
  ```
- **Dual content/options flags** — `groupStatus`, `isLottie`, `spoiler`,
  `secureMetaServiceLabel`, `ai`, and `ephemeral` can each be set either
  as a content-level property or as an options-level property —
  whichever is set wins; if both are set, content takes priority:
  ```ts
  // these two are equivalent
  await sock.sendMessage(jid, { image: {...}, spoiler: true })
  await sock.sendMessage(jid, { image: {...} }, { spoiler: true })
  ```
- **`ephemeral: true` shorthand** — sends a disappearing message using
  WhatsApp's default expiration, without needing to compute
  `ephemeralExpiration` yourself (an explicit `ephemeralExpiration`
  always takes priority if given):
  ```ts
  await sock.sendMessage(jid, { image: {...}, ephemeral: true })
  ```

---

### 20. Album Send

Send multiple images/videos as a native WhatsApp album (carousel of media):

```ts
await sock.sendMessage(jid, {
    album: [
        { image: { url: 'https://example.com/photo1.jpg' }, caption: 'First photo' },
        { image: fs.readFileSync('./photo2.png') },
        { video: { url: 'https://example.com/clip.mp4' }, caption: 'Short clip' }
    ]
}, {
    delayMs: 800  // delay between each media relay (default: 800ms)
})
```

**How it works:**
1. An `albumMessage` container is sent first (with expected image/video counts)
2. Each media item is then relayed individually, linked back to the parent via `messageAssociation`
3. `hasValidAlbumMedia` validates each item is image or video before sending
4. Invalid items throw `400 Bad Request` instead of silently failing

---

### 21. WhatsApp Username Socket

Full WhatsApp username management — check availability, set, pin, find users:

```ts
// Check if username is available
const result = await sock.checkUsername('myusername')
if (result.available) {
    console.log('Available!')
} else {
    console.log('Taken. Suggestions:', result.suggestions)
}

// Set your username
await sock.setUsername('myusername', {
    source: 'USER_INPUT' // or 'FB', 'IG', 'SUGGESTION'
})

// Get your current username
const username = await sock.getMyUsername()

// Pin username with a PIN (for cross-platform discovery)
await sock.setUsernamePin('1234')

// Find a user by their username (returns their JID)
const user = await sock.findUserByUsername('theirusername')
console.log(user?.jid) // '1234567890@s.whatsapp.net'

// Fetch usernames of known contacts (USync)
const contacts = await sock.fetchContactUsernames(
    '1234567890@s.whatsapp.net',
    '0987654321@s.whatsapp.net'
)

// Check multiple usernames at once
const multi = await sock.checkUsernameMulti(['name1', 'name2', 'name3'])

// Delete your username
await sock.deleteUsername()

// Get username recommendations
const recs = await sock.getUsernameRecommendations()
```

> **Note:** `USERNAME_QUERY_IDS` are captured from live WA Web sessions and
> may rotate with WA updates. Use the `proto-extract` tool to refresh them.

**Constants exposed:**
```ts
sock.USERNAME_QUERY_IDS  // { CHECK, CHECK_MULTI, SET, GET, GET_RECOMMENDATIONS, PIN_SET }
sock.USERNAME_CHECK_RESULT  // { SUCCESS, INVALID }
sock.USERNAME_SOURCE  // { FB, IG, USER_INPUT, SUGGESTION }
```

---

### 22. Enterprise Bot Framework (`src/Framework/`)

A high-level `Bot` class with middleware routing, command handling, SQLite-backed
sessions/stats, and automatic reconnect with message queueing.

```ts
import { Bot } from '@teamolduser/khichdi'
import { useMultiFileAuthState } from '@teamolduser/khichdi'
import pino from 'pino'

const { state, saveCreds } = await useMultiFileAuthState('./auth_info')
const logger = pino({ level: 'info' })

const bot = new Bot({
    socketConfig: { auth: state, logger },
    dbPath: './bot_store.db',   // per-instance — avoids shared-DB collisions
    enableStats: true,
    logger
})

await bot.start()                          // creates bot.socket
bot.socket!.ev.on('creds.update', saveCreds) // register AFTER start()

bot.command('!sticker', async ctx => {
    await ctx.replySticker(imageBuffer, { packname: '📦 @teamolduser/khichdi Sticker Pack System', author: '🌟 @teamolduser/khichdi Publisher System' })
})

bot.command('!ghosts', async ctx => {
    const ghosts = await bot.stats!.getGhosts(ctx.remoteJid!, true, 30)
    // ...
})
```

**Source:** PR #2710 (LuferOS). The upstream PR had **12
reviewer-flagged bugs across P0–P3 severity and was never revised** — all are
fixed here before inclusion:

| # | Bug | Severity | Fix |
|---|---|---|---|
| 1 | `bot.socket?.ev.on('creds.update', ...)` called before `bot.start()` — socket is `undefined`, listener silently never registers, session lost on every restart | P0 | `bot-example.ts` now calls `await bot.start()` **first**, then registers `creds.update` |
| 2 | `require('node-webpmux')` — CJS `require` crashes in ESM at import time | P1 | `createRequire(import.meta.url)` in `MediaManager.ts` |
| 3 | Voice notes missing `-ac 1` / `-ar 16000` / `-application voip` — WA rejects or misplays non-mono Opus | P1 | Full param set added in `convertToVoiceNote()` |
| 4 | Stats stored/queried with raw (non-normalized) JIDs — device-suffix variants split into separate entries, active users misreported as "ghosts" | P1 | `jidNormalizedUser()` applied in `observeMessage()` and `getGhosts()` |
| 5 | `text.startsWith(cmd)` matches `!stickerSpam` for command `!sticker` | P2 | `Bot.command()` now requires exact match or `cmd + ' '` prefix |
| 6 | Message queue never rejected on `DisconnectReason.loggedOut` — pending promises hang forever | P2 | `rejectQueue()` called on logged-out close with `Boom(401)` |
| 7 | `fs.writeFileSync`/`readFileSync`/`unlinkSync` block the event loop during media conversion | P2 | All I/O switched to `fs.promises.*` in `MediaManager.ts` |
| 8 | `SQLiteStore.set()` stored raw strings unconditionally — `get<string>()` on a JSON-looking string round-trips incorrectly | P2 | Always `JSON.stringify()` on write, `JSON.parse()` on read, with legacy fallback |
| 9 | `new SQLiteStore('baileys_store.db')` hardcoded — two Bot instances in the same directory share (and corrupt) state | P2 | `BotConfig.dbPath` is now required/configurable, defaults documented |
| 10 | All logging via `console.log`, including raw JIDs in log lines — no log-level control, not Pino-compatible | P2 | `BotConfig.logger: ILogger` — structured, Pino-compatible logging throughout |
| 11 | `Context.text` only reads `conversation`/`extendedTextMessage` — a command sent as an image caption never matches | P3 | `text` getter also checks `imageMessage.caption`, `videoMessage.caption`, `documentMessage.caption` |
| 12 | `import makeWASocket` (value import) used only as a type — breaks under `verbatimModuleSyntax` | P1 | Changed to `import type makeWASocket` in `Context.ts` |

**Dependencies:** `node-webpmux`, `fluent-ffmpeg`, `ffmpeg-static`, `better-sqlite3` are
regular (hard) dependencies of this package — since `Framework/` is exported
unconditionally from the package root, they must always be installed rather
than left as optional peer dependencies (which previously caused `Cannot find
module` build failures for anyone who hadn't separately installed them).

---

### 23. WAProto Schema Extensions

74 extra message types beyond the real upstream library — bots,
polls-add-option, split-payments, event-invites, chat-theming,
subscription/broadcast app-state-sync actions, and more. **Schema-only**
— encode/decode works
(`proto.SplitPaymentMessage.create({...})`), but no `Socket` helper sends
or recognizes them automatically yet. See `WAProto/WAProto.proto` for the
full schema.

### 24. Hidden-Voter Polls (V6)

Send a poll where WhatsApp hides individual voter names in the results:

```ts
await sock.sendMessage(jid, {
	poll: {
		name: 'Pick a time',
		values: ['9 AM', '2 PM', '6 PM'],
		selectableCount: 1,
		hideVoterNames: true // uses the V6 poll wire format
	}
})
```

`hideVoter` works as an alias, and `endDate` / `canAddOption` also switch the poll to V6 (see *Elaina 1.4.7 follow-up sync*).

Omit `hideVoterNames` (or set it `false`) for a normal poll — the standard
V2/V3/V1 format is used as before.

### 25. Phone-Generated Link Previews

Ask the paired phone to generate a high-quality link preview natively
(better quality than fetching + parsing the URL yourself), instead of the
default local `link-preview-js` fetch:

```ts
const requestId = await sock.requestPhoneLinkPreview('https://example.com')

sock.ev.on('link-preview.update', ({ requestId: id, url, urlInfo }) => {
	console.log('Preview ready for', url, urlInfo.title)
	// use urlInfo as the `linkPreview` field when you send the actual message
})
```

The response arrives asynchronously via the `link-preview.update` event —
match it to your request using the returned `requestId`.

### 26. Shortcake Passkey Companion Linking

Complete WhatsApp's passkey-based companion-linking handshake headlessly,
by providing a callback that signs the WA challenge with your platform's
passkey/WebAuthn provider:

```ts
const sock = makeWASocket({
	auth: state,
	signPasskeyAssertion: async challenge => {
		// sign `challenge` with your platform's FIDO2/WebAuthn authenticator
		// and return the raw assertion signature bytes
		return await myPasskeyProvider.sign(challenge)
	}
})

sock.ev.on('connection.update', ({ passkeyRequest }) => {
	if (passkeyRequest) {
		console.log('Passkey linking step:', passkeyRequest.type)
		// handshake completes automatically if signPasskeyAssertion is set;
		// this event fires either way so you can show UI/logs
	}
})
```

Without `signPasskeyAssertion`, the `passkeyRequest` event still fires (so
you know a passkey step occurred), but the handshake itself won't be
completed automatically.

### 27. Jimp Profile-Picture Generators (`media-messages.ts` / `media-set.ts`)

Lower-level Jimp-based image resizing + profile-picture setters, useful
when you want to generate the resized buffer yourself before sending (e.g.
to preview it, cache it, or pick which variant to upload):

```ts
import {
	generateProfilePictureFull, // wide/panoramic-style resize (720 or 324 wide, by aspect)
	generateProfilePictureFP, // square: { img: 720x720 fit, preview: normalized }
	generatePP, // alias of generateProfilePictureFP
	generateProfilePicturee, // flexible input (Buffer | { url } | { stream }), 720px longer side
	updateProfilePictureFull, // sets the main (scaled-to-fit) image via w:profile:picture IQ
	updateProfilePictureFull2, // sets the normalized preview image via w:profile:picture IQ
	groupStatus, // send a group-only status update to one group
	groupStatusV2, // send a group-only status update to multiple groups
	groupSetMemberLabel // set/update a member's label in a group (awaited)
} from '@teamolduser/khichdi'

// Resize + set a group's profile picture in one go:
const buffer = await fs.promises.readFile('./photo.jpg')
await updateProfilePictureFull(groupJid, buffer, sock)

// Or generate the buffer yourself first (e.g. to preview before sending):
const { img, preview } = await generateProfilePictureFP(buffer)
```

> For most cases, prefer the standard [`updateProfilePicture`](#-sending-media-messages)
> (see Change Profile, above) — these lower-level generators are for when
> you specifically need the resized buffer itself, or the group-status /
> member-label helpers, which aren't in the standard API.
>
> `changeprofileFull` is an alias of `generateProfilePictureFull`.
> `groupLabel(jid, text, sock)` is a fire-and-forget variant of
> `groupSetMemberLabel` (errors are swallowed rather than thrown) —
> prefer `groupSetMemberLabel` if you need to await/observe failures.

### 28. Panoramic (Wide/Banner) Profile Picture

Set a full-width banner-style profile picture (in addition to the normal
square one) without square cropping:

```ts
const buffer = await fs.promises.readFile('./wide-banner.jpg')
await sock.updatePanoramaProfilePicture(jid, buffer, {
	maxWidth: 720, // optional, defaults to 720
	quality: 90 // optional JPEG quality, defaults to 100
})
```

### 29. Profile Status — Emoji & Auto-Expiry

The standard `updateProfileStatus` now optionally accepts an emoji and an
auto-expiry duration (in seconds). (Upstream PR #2755)

```ts
// Plain text status (unchanged, still works)
await sock.updateProfileStatus('Busy right now')

// With emoji + auto-expiry after 1 hour
await sock.updateProfileStatus('In a meeting', '📅', 3600)

// Object form — same fields, explicit
await sock.updateProfileStatus({ text: 'In a meeting', emoji: '📅', ephemeralDuration: 3600 })

// Clear the status
await sock.updateProfileStatus('')
```

Status text is truncated to 50 Unicode code points if longer (matching
WhatsApp's current About-text limit). If you don't pass a duration, it
defaults to 24 hours — WhatsApp's MEX endpoint rejects an explicit `0`
with a 400 error when *setting* a status (`0` is only valid when
*clearing* one).

This writes through both WhatsApp's modern MEX endpoint and the legacy
`xmlns: 'status'` IQ — some surfaces still read the legacy field, so both
get updated. If the MEX write fails, the legacy one is still attempted
rather than failing outright immediately (PR:
`Baileys-fix-update-profile-status-about`).

To **read** a contact's modern text status (emoji + auto-expiry included,
unlike the legacy plain-text status), use a USync query with
`withTextStatusProtocol()`:

```ts
import { USyncQuery, USyncUser } from '@teamolduser/khichdi'

const query = new USyncQuery()
	.withTextStatusProtocol()
	.withUser(new USyncUser().withPhoneNumber('12345678901'))

const result = await sock.executeUSyncQuery(query)
const textStatus = result?.list[0]?.text_status
// { text, emoji, ephemeralDurationSeconds, lastUpdateTime }
```

### 30. Voice Calling (WASM-based, same session)

Place an actual voice call — real audio in and out — directly from your
existing socket, no separate connection needed:

```ts
const call = await sock.initiateCall(normalizedJid, {
	audioSource: './audio.mp3', // MP3/WAV file path, or 'silence' for an empty uplink
	durationMs: 30000 // optional; auto-hangup after this long (default 120000)
})

call.on('ringing', () => console.log('Call is ringing...'))
call.on('connected', () => console.log('Connected & streaming audio!'))
call.on('audio', pcmChunk => {
	/* incoming 16 kHz Float32Array PCM */
})
call.on('ended', reason => console.log('Call ended:', reason))
call.on('error', err => console.log('Call error:', err))
```

The WASM voice-calling engine only initializes on your **first**
`initiateCall()` — bots that never place a call pay no extra startup cost.
The required runtime dependency `@roamhq/wrtc` (native WebRTC bindings) is installed automatically with the package. Its platform-specific native binary must be available for your OS/CPU architecture.

#### Video Calls

```ts
const videoCall = await sock.initiateCall(normalizedJid, {
	isVideo: true,
	videoSource: './video.mp4',
	audioSource: './audio.mp3', // or 'silence', or the same file as videoSource
	videoWidth: 640,            // default: 640 (rounded up to even)
	videoHeight: 480,           // default: 480 (rounded up to even)
	videoFps: 15,               // default: 15
	videoLoop: true,            // loop the video source until durationMs
	durationMs: 30000
})

videoCall.on('videoStarted', () => console.log('video stream started'))
videoCall.on('videoEnded', () => console.log('video stream ended (source EOF)'))
videoCall.on('videoError', err => console.error('video stream error:', err))
```

Video frames are decoded from `videoSource` (MP4/MKV/MOV/AVI, anything
ffmpeg reads) into raw YUV420p and pushed into the same call the audio
pipeline uses — video starts once the call's audio pipeline is confirmed
live, since that's a reliably-observed signal; there's no separate
WASM-side "video ready" callback to wait on.

##### Orientation (landscape video)

```ts
const videoCall = await sock.initiateCall(normalizedJid, {
	isVideo: true,
	videoSource: './video.mp4',
	isHorizontal: true // stream landscape instead of the default portrait
	// or set the raw orientation flag directly: orientation: 2
})
```

#### Repeating the audio/video source

By default `audioSource`/`videoSource` play once and then the call falls
back to silence/frozen frame until `durationMs` hits. Pass `repeatAudio`
(alias: `repeat`) / `videoLoop` (aliases: `repeatVideo`, `loop`) to loop
the file continuously for the life of the call instead:

```ts
const call = await sock.initiateCall(normalizedJid, {
	audioSource: './hold-music.mp3',
	repeatAudio: true, // loops hold-music.mp3 until durationMs / call.end()
	durationMs: 60000
})
```

#### Call status, muting, and waiting for the end

Besides the numeric `call.state` (mirrors the raw WASM `CallState`),
every call also exposes a higher-level `call.status` string plus a
`stateChange` event — useful when you just want to know "is this call
still going" without decoding WASM state numbers:

```ts
const call = await sock.initiateCall(normalizedJid, { audioSource: './hi.mp3' })

call.on('stateChange', status => console.log('status →', status))
// idle → initiating → ringing → accepted → connected → audio_ready → streaming → ended
// (or: → unreachable / rejected / timeout / failed, if the call doesn't connect)

call.on('accepted', () => console.log('remote device accepted the call'))
call.on('audioReady', () => console.log('audio pipeline is live'))
call.on('streaming', () => console.log('first audio chunk sent'))

call.mute(true) // mute your outgoing audio without ending the call
const reason = await call.waitForEnd() // resolves once the call ends, with the reason

console.log(call.peerJid, call.phoneNumber, call.startedAt, call.getSummary())
```

If the remote device never confirms ringing within `preRingingTimeoutMs`
(default 20000ms), the call auto-ends with status `'unreachable'` instead
of sitting around until `durationMs` — useful for detecting dead/invalid
numbers quickly:

```ts
const call = await sock.initiateCall(normalizedJid, {
	audioSource: './hi.mp3',
	preRingingTimeoutMs: 8000 // fail fast after 8s of no ringing confirmation
})
call.on('ended', reason => {
	// reason is one of: 'completed' | 'unreachable' | 'rejected' | 'timeout' |
	//                    'remote_end' | 'disconnect' | 'ended' | <error message>
})
```

#### Concurrent calls

`initiateCall()` can be called multiple times without waiting for the
previous call to end — each call gets its own isolated WASM engine, so
they don't share audio/video buffers or interfere with each other:

```ts
// Place several calls at once
const [placedCall1, placedCall2] = await Promise.all([
	sock.initiateCall('12345678901', { audioSource: './a.mp3' }),
	sock.initiateCall('19876543210', { audioSource: './b.mp3' })
])

// or the batch helper, which doesn't let one failure stop the rest
const calls = await sock.initiateCalls([
	{ jid: '12345678901', options: { audioSource: './a.mp3' } },
	{ jid: '19876543210', options: { audioSource: './b.mp3' } }
])

// Manage everything currently open on this socket
console.log(await sock.getActiveCallCount())
console.log(await sock.getActiveCalls()) // CallSummary[]
const one = await sock.getCall(placedCall1.callId)
await sock.endCall(placedCall1.callId)
await sock.endAllCalls()

// Cap how many calls this socket will run at once (default: unlimited)
await sock.setVoipOptions({ maxConcurrentCalls: 5 })
```

#### Call links & rejecting incoming calls

```ts
// Get a shareable call.whatsapp.com link (doesn't place a call itself)
const token = await sock.createCallLink('video') // or 'audio'
console.log(`https://call.whatsapp.com/video/${token}`)

// Reject an incoming call (e.g. from a call-offer event)
sock.ev.on('call', async ([call]) => {
	if (call.status === 'offer') {
		await sock.rejectCall(call.id, call.from)
	}
})
```

Ported from [`baileys-caller`](https://github.com/SheIITear/baileys-caller)
and adapted to run on your **existing** socket/session (the original
package creates its own separate connection).

#### Legacy standalone client (reference-only)

The older `createVoipClient({ authDir })` factory has been removed from the public exports (its source was removed from this tree along with the other pre-merge snapshots). The Elaina class names `VoipClient` (separate-session client), `ActiveCall`, `AudioFeeder`, `VideoFeeder` and `VIDEO_FORMAT_I420` **are exported again from the package root** so Elaina code keeps working - see [Elaina name compatibility](#elaina-name-compatibility). For a socket you already have, use the unified same-socket API above.

### 31. `companionPlatformDisplay` Override (Pairing by Code)

WhatsApp validates the `companion_platform_display` field sent during
pairing-by-code registration. Baileys derives it from your `browser`
config as `` `${browser[1]} (${browser[0]})` `` — e.g. `Chrome (Windows)`.
QR pairing accepts any value here, but pairing **by code** does not: if
you put a product name in `browser[0]` (a common integrator pattern, since
that's also what shows up under WhatsApp's "Linked devices" list), the
server rejects the `companion_hello` with `400 bad-request`.

Because `requestPairingCode()` generates the code locally before the
stanza is even acknowledged, this failure used to be **silent** — the
promise resolved, a code came back, and the user would type a code that
could never work, with no error surfaced anywhere below `trace`-level
logging.

Two fixes ship together here:

1. An optional `companionPlatformDisplay` on the socket config lets you
   keep a product name in `browser[0]` (for the Linked-devices UI) while
   sending a value WhatsApp actually accepts for validation.
   `DEFAULT_CONNECTION_CONFIG` (`src/Defaults/index.ts`) carries a real
   default for it, derived from the same `Browsers.ubuntu('Firefox')` used
   for the default `browser`. If you override `browser` without also
   setting `companionPlatformDisplay`, you'll get this default's display
   string rather than one derived from your own `browser` — set both
   together if you're overriding `browser`.
2. The registration IQ is now awaited (`query` instead of fire-and-forget),
   and credentials are only persisted after the server actually accepts —
   so a rejected or timed-out registration now throws instead of quietly
   handing back a dead code.

```ts
const sock = makeWASocket({
	browser: ['My Product', 'Chrome', '10.0'], // shown under Linked Devices
	companionPlatformDisplay: 'Chrome (Windows)' // what WhatsApp validates — omit to fall back to `${browser[1]} (${browser[0]})`
})

const code = await sock.requestPairingCode('XXXXXXXXXXX')
```

If omitted, behavior is unchanged (byte-identical payload to before). If the
server rejects the registration (bad `companionPlatformDisplay` value,
rate-limited, or timed out), `requestPairingCode()` now throws instead of
returning a code that will never work.

(Upstream PR #2769)

---


### 32. Recent Merged Updates & New APIs

This section collects the newer additions/ports that were merged after
 the earlier feature documentation. The APIs below are available from
`@teamolduser/khichdi` unless noted otherwise.

#### Group Status — explicit socket helper

Group-status sending is available both through the normal `sendMessage()`
shorthand and through an explicit socket helper.

```ts
// Simple shorthand — wraps the generated message in groupStatusMessageV2
await sock.sendMessage('120363000000000000@g.us', {
	text: 'Hello group!',
	groupStatus: true
})

// Explicit helper
await sock.sendGroupStatus('120363000000000000@g.us', {
	text: 'Hello group!'
})
```

The helper validates that the target is a group JID, generates the inner
message using the normal Baileys message pipeline, marks its `contextInfo`
with `isGroupStatus`, wraps it in `groupStatusMessageV2`, and relays it with
the generated message ID.

A second helper, `sendGroupStatusV2`, is available alongside `sendGroupStatus`
rather than replacing it:

```ts
await sock.sendGroupStatusV2('120363000000000000@g.us', {
	text: 'Hello group!'
})
```

It does the same `groupStatusMessageV2` wrap and `isGroupStatus` marking, but
differs in a couple of ways: it requires `sock.user` to already be set
(throwing if the socket isn't authenticated yet, rather than passing a
possibly-undefined JID through), and it assigns its own `4NY4W3B`-prefixed
message ID — matching the ID shape a real WhatsApp client uses for
group-status messages — unless the caller already supplied one via
`options.messageId`.

#### Local LaTeX rendering — MathJax + Sharp

LaTeX image rendering no longer needs a remote equation-rendering service.
The addon uses `mathjax-full` to generate SVG and `sharp` to convert it to
PNG locally.

```ts
import {
	convertLatexToSvg,
	convertLatexToPng,
	renderLatexToPng
} from '@teamolduser/khichdi'

const svg = convertLatexToSvg('E = mc^2')

const { buffer, width, height } = await renderLatexToPng('\\frac{a}{b} = c', {
	outputScale: 2,
	background: '#ffffff'
})

// convertLatexToPng is an alias of renderLatexToPng
const png = await convertLatexToPng('\\sqrt{x^2 + y^2}')
```

Supported scale values include numeric values and presets such as `50%`,
`100%`, `200%`, and `500%`. Unsafe TeX commands such as `\\input`,
`\\include`, and `\\write18` are rejected.

The rich-message helpers (`sendLatex`, `sendLatexImage`, and
`sendLatexInlineImage`) use the local renderer through the message-composer
pipeline.

`sock.sendLatexImage`/`sock.sendLatexInlineImage` accept a flexible call
shape — a bare LaTeX string, `{ formula }`/`{ latex }`/`{ text }`, a bare
array of expressions, or the full `{ expressions: LatexExpression[] }`
form — and `quoted`/`renderLatexToPng`/`uploadFn` are all optional,
defaulting to the local MathJax renderer and the socket's own upload
function:

```ts
// All of these work:
await sock.sendLatexImage(jid, null, 'E=mc^2')
await sock.sendLatexImage(jid, quotedMsg, { formula: 'E=mc^2' })
await sock.sendLatexImage(jid, null, { expressions: [{ latexExpression: 'E=mc^2' }] })

// Bring your own renderer/uploader if you need to override the defaults —
// still supported, just no longer required:
await sock.sendLatexImage(jid, null, { expressions: [...] }, myRenderFn, myUploadFn)
```

#### WhatsApp Username resolution + cache

The username socket now includes direct username-to-JID resolution with
positive/negative caching, batch resolution, cache invalidation, and refresh.

```ts
// Resolve one username
const user = await sock.resolveUsername('alice')
console.log(user?.jid, user?.pn, user?.lid)

// Resolve several usernames
const users = await sock.resolveUsernames(['alice', 'bob', 'charlie'])

// Force a fresh lookup
await sock.refreshUsername('alice')

// Remove one cached result
await sock.invalidateUsername('alice')
```

The existing username management APIs remain available as well:
`checkUsername`, `checkUsernameMulti`, `setUsername`, `deleteUsername`,
`getMyUsername`, `setUsernamePin`, `findUserByUsername`,
`fetchContactUsernames`, and `getUsernameRecommendations`.

A custom cache can be supplied through `SocketConfig.usernameCache`.
Username resolution also attempts to preserve/store PN↔LID mappings when both
forms are available.

#### Mixed `sock.onWhatsApp()` lookup — phone numbers, LIDs, and usernames

`sock.onWhatsApp()` accepts phone numbers, LID (`@lid`) jids, `@username`
strings, and `{ type: 'username', username }` target objects in the same
call, and every result — regardless of which kind of target it came from —
carries `jid`, `exists`, `lid`, and `pn` where known:

```ts
const results = await sock.onWhatsApp(
	'+1234567890',
	'169702865256530@lid',
	'@midsoune',
	{ type: 'username', username: 'another_user' }
)

for (const res of results) {
	console.log(`JID: ${res.jid} | Exists: ${res.exists} | LID: ${res.lid ?? 'N/A'} | PN: ${res.pn ?? 'N/A'}`)
}
```

Username-type targets resolve through the same `resolveUsername()`/
`resolveUsernames()` path documented above (so they get its caching too),
rather than a separate raw USync-only lookup that didn't carry `lid`/`pn`.
Phone/LID-type targets also now report `pn` (previously only `lid` was
populated for those) — for a plain phone number it's the same value as
`jid`; for a LID that resolves to a known phone number, it's that resolved
number; if no PN mapping is known for a given LID, `pn` is left `undefined`.

#### PN ↔ LID JID plotting utilities

For applications that need an in-memory mapping independent of the socket's
Signal repository, the JID plot addon provides a small explicit API:

```ts
import {
	plotJidPair,
	plotJidPairs,
	resolvePnJid,
	resolveLidJid,
	hasLidMapping,
	hasPnMapping,
	getAllJidPlotEntries,
	clearJidPlot,
	normalizeJidForSend
} from '@teamolduser/khichdi'

plotJidPair(
	'1234567890@s.whatsapp.net',
	'1234567890@lid'
)

console.log(resolveLidJid('1234567890@s.whatsapp.net'))
console.log(resolvePnJid('1234567890@lid'))
console.log(normalizeJidForSend('1234567890@c.us'))
```

`normalizeJidForSend()` also converts `@c.us` to `@s.whatsapp.net`, removes
device information where appropriate, and resolves a known LID back to PN.

#### Raw protobuf messages

For message types that do not have a dedicated high-level content helper,
`sendMessage()` can accept a pre-built protobuf `IMessage` through `raw`.
This bypasses normal content generation.

```ts
import { proto } from '@teamolduser/khichdi'

const rawMessage: proto.IMessage = {
	extendedTextMessage: {
		text: 'Hello from a raw protobuf message'
	}
}

await sock.sendMessage(jid, { raw: rawMessage })
```

Use this only when you intentionally want to work at the protobuf/message
layer. The supplied object is sent as the message content rather than being
converted by the normal `AnyMessageContent` builders.

#### Button helper is vendored, not a runtime dependency

The enhanced button sender implementation is included directly in
`src/Addons/button-sender.ts`. It does not require installing
`@ryuu-reinzz/button-helper` at runtime.

```ts
import { sendButtons, sendInteractiveMessage } from '@teamolduser/khichdi'

await sendButtons(sock, jid, {
	text: 'Choose an option',
	buttons: [
		{ type: 'reply', displayText: 'Yes', id: 'yes' },
		{ type: 'reply', displayText: 'No', id: 'no' }
	]
})
```

The implementation includes normalization for native-flow button payloads
and is kept inside the fork so deployments do not depend on that helper
package being installed separately.

#### Internal reliability / compatibility hardening

The merged source also contains several internal fixes that require no new
application API:

- Event-buffer merges preserve an existing decoded `messageTimestamp`.
- Media output streams propagate source-stream errors instead of silently
  ending.
- Signal-key-store transactions use a per-underlying-store mutex to avoid
  concurrent transaction races.
- LID↔PN mappings discovered from history/group metadata are retained and
  reused by the socket's mapping layer.
- Username/LID/PN resolution paths preserve useful identifiers instead of
  dropping alternate forms.
- The pairing flow supports `companionPlatformDisplay` and waits for server
  acceptance before treating pairing-by-code registration as successful.
- The bundled WAProto schema extensions are merged directly under
  `WAProto/`, while the existing fork-specific protobuf types are preserved.

These changes are mostly transparent to existing bots; they are intended to
improve compatibility with current WhatsApp Web behavior and reduce edge-case
failures.

### 33. Presence Monitor (online/offline tracking)

_Source: `@innovatorssoft/baileys` fork._

> ⚠️ **Use responsibly.** This watches when a contact comes online/offline and
> for how long. Only monitor accounts you own or contacts who have agreed to
> be tracked — using this to monitor someone without their knowledge or
> consent is a misuse of the feature.

`monitorPresence(sock, targets, options?)` watches one or more contacts'
`presence.update` events and turns them into `online` / `offline` / `session`
events with computed durations — no polling, and it reuses the socket's
existing event emitter rather than opening anything new. It's also available
as `sock.monitorPresence(targets, options?)` directly on the socket — the
convenience wrapper used in the examples below.

#### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `logToConsole` | `boolean` | `false` | Log transitions to console automatically |
| `autoResubscribe` | `boolean` | `false` | Re-subscribe automatically when the socket reconnects |
| `timezone` | `string` | `undefined` | Display timezone offset, e.g. `'+05:00'` |

**Basic usage — single contact:**

```javascript
import { makeWASocket, useMultiFileAuthState } from '@teamolduser/khichdi'

const { state, saveCreds } = await useMultiFileAuthState('auth')
const sock = makeWASocket({ auth: state, logger: require('pino')({ level: 'silent' }) })

const pm = sock.monitorPresence('923001234567@s.whatsapp.net', {
    logToConsole: true,
    autoResubscribe: true,
    timezone: '+05:00'
})

pm.on('online',  data => console.log(`🟢 ${data.jid} ONLINE at ${new Date(data.onlineAt).toLocaleTimeString()}`))
pm.on('offline', data => console.log(`🔴 ${data.jid} OFFLINE (was online for ${data.duration})`))
pm.on('session', data => console.log(`📋 Session: ${data.jid} — ${data.duration}`))
pm.on('error',   err  => console.error('[Presence] Error:', err.message))

// Later, stop monitoring:
// pm.stop()
```

**Multiple contacts at once:**

```javascript
const pm = sock.monitorPresence([
    '923001234567@s.whatsapp.net',
    '447498792682@s.whatsapp.net'
], { autoResubscribe: true })
```

**Event payload shapes:**

```javascript
// 'online' event
{
    jid: '923001234567@s.whatsapp.net',   // JID as originally requested
    status: 'online',
    onlineAt: 1731806400000,               // epoch ms
    lastSeen?: 1731806400                  // optional, if WhatsApp provides it (unix seconds)
}

// 'offline' event
{
    jid: '923001234567@s.whatsapp.net',
    status: 'offline',
    onlineAt: 1731806400000,
    offlineAt: 1731806500000,              // epoch ms
    durationMs: 100000,
    duration: '00:01:40',                  // HH:MM:SS (hours don't wrap at 24)
    lastSeen?: 1731806500
}

// 'session' event — same shape as 'offline', emitted right after the session is recorded
```

**Query methods:**

```javascript
// Current state for one JID
const state = pm.getState('923001234567@s.whatsapp.net')
// → { jid, status: 'online'|'offline', onlineAt, offlineAt, durationMs, duration, lastSeen }

// All monitored JIDs
const allStates = pm.getState()
// → { '923001234567@s.whatsapp.net': {...}, '447498792682@s.whatsapp.net': {...} }

// Most recent session for a JID
const lastSession = pm.getSession('923001234567@s.whatsapp.net')

// All sessions for a JID (or for all if omitted)
const sessions = pm.getSessions()

// Check if a JID is being monitored
pm.isMonitoring('923001234567@s.whatsapp.net') // → true

// List of originally requested JIDs
pm.getMonitoredJids() // → ['923001234567@s.whatsapp.net', '447498792682@s.whatsapp.net']

// Stop watching (cannot be restarted — create a new monitor instead)
pm.stop()
```

**Wiring it into `connection.update`:**

```javascript
sock.ev.on('connection.update', async (update) => {
    const { connection } = update

    if (connection === 'open') {
        const targets = ['923001234567@s.whatsapp.net', '447498792682@s.whatsapp.net']

        const pm = sock.monitorPresence(targets, {
            logToConsole: false,
            autoResubscribe: true,
            timezone: '+05:00'
        })

        pm.on('online',  d => console.log(`[Presence] 🟢 ${d.jid} ONLINE at ${new Date(d.onlineAt).toLocaleTimeString()}`))
        pm.on('offline', d => console.log(`[Presence] 🔴 ${d.jid} OFFLINE (was online for ${d.duration})`))
        pm.on('session', d => console.log(`[Presence] 📋 Session ended: ${d.jid} — ${d.duration}`))
        pm.on('error',   e => console.error('[Presence] Error:', e.message))
    }
})
```

**`formatDuration` (standalone export):**

```javascript
import { formatDuration } from '@teamolduser/khichdi'

formatDuration(0)           // '00:00:00'
formatDuration(90000)       // '00:01:30'
formatDuration(991504000)   // '27:32:30' (hours don't wrap)
```

**Behavior notes:**

- Accepts a single jid or an array of jids; each is tracked independently.
- `autoResubscribe: true` re-subscribes presence after a reconnect
  (`connection.update` → `connection === 'open'`) without fabricating fake
  online/offline transitions for the gap.
- Resolves PN↔LID automatically: tries the phone-number jid first, falls back
  to `signalRepository.lidMapping.getLIDForPN` (then `sock.onWhatsApp`) to
  also subscribe the LID form, and keeps matching presence events addressed
  to either form to the same tracked contact.
- `lastSeen` is only ever set from a real WhatsApp-provided timestamp on the
  presence payload — never inferred from `offlineAt` — and is left off events
  entirely when WhatsApp doesn't supply one (privacy settings permitting).
- Duplicate `available`/`unavailable` events are idempotent: no repeated
  online/offline/session emissions, and an `unavailable` with no prior online
  state updates the status but emits nothing (no fake duration).

### 34. Additional Message & Addon Recipes

Small recipes that complement the sections above. Everything here is wired
into the socket or exported from `@teamolduser/khichdi`.

#### HD image / video

```ts
await sock.sendMessage(jid, { image: { url: 'https://example.com/photo.jpg' }, caption: 'Full quality', hd: true })
await sock.sendMessage(jid, { video: { url: 'https://example.com/video.mp4' }, caption: 'HD video', hd: true })
```

#### Scheduled call message

```ts
// Schedules a call entry in the chat (does not ring — use sock.initiateCall() for a real call)
await sock.sendMessage(jid, { call: { name: 'Team Call', time: Date.now() + 3600000, type: 1 } }) // 1 = audio, 2 = video
```

#### Admin invite (newsletter)

```ts
await sock.sendMessage(jid, {
  adminInvite: {
    jid: '120363xxxxxx@newsletter',
    name: 'My Channel',
    caption: 'Join my channel!',
    expiration: Date.now() + 604800000
  }
})
```

#### Share / request phone number

```ts
await sock.sendMessage(jid, { sharePhoneNumber: true })
await sock.sendMessage(jid, { requestPhoneNumber: true })
```

#### Disappearing messages & clear message

```ts
await sock.sendMessage(jid, { disappearingMessagesInChat: true })   // 24h
await sock.sendMessage(jid, { disappearingMessagesInChat: 604800 }) // 7 days
await sock.sendMessage(jid, { disappearingMessagesInChat: false })  // off

// Clear/delete a message for me only
await sock.clearMessage(jid, messageKey, messageTimestamp)
```

#### Shop & Collection messages

```ts
await sock.sendMessage(jid, {
  text: 'Welcome to our shop!',
  title: 'Our Store',
  footer: 'Shop Now',
  shop: { surface: 1, id: 'https://example.com/shop' }
})

await sock.sendMessage(jid, {
  text: 'Product Collection',
  footer: 'Browse All',
  collection: { bizJid: '628xxx@s.whatsapp.net', id: 'collection_id', version: 1 }
})
```

#### Native-flow buttons: CTA, PAY, PIX

```ts
await sock.sendMessage(jid, {
  image: { url: 'https://example.com/img.jpg' },
  caption: 'Choose an action',
  footer: 'Footer',
  hasMediaAttachment: true,
  interactiveButtons: [
    { name: 'cta_url', buttonParamsJson: JSON.stringify({ display_text: '🌐 Visit', url: 'https://example.com' }) },
    { name: 'cta_copy', buttonParamsJson: JSON.stringify({ display_text: '📋 Copy Code', copy_code: 'ABC123' }) },
    { name: 'cta_call', buttonParamsJson: JSON.stringify({ display_text: '📞 Call', phone_number: '+911234567890' }) }
  ]
})

// PAY — review_and_pay
await sock.sendMessage(jid, {
  text: 'Complete your payment',
  interactiveButtons: [{
    name: 'review_and_pay',
    buttonParamsJson: JSON.stringify({
      currency: 'INR',
      total_amount: { value: '100000', offset: '100' },
      reference_id: 'REF123',
      type: 'physical-goods',
      payment_type: 'confirm',
      payment_status: 'captured',
      payment_timestamp: Math.floor(Date.now() / 1000),
      order: {
        status: 'completed',
        order_type: 'PAYMENT_REQUEST',
        subtotal: { value: '100000', offset: '100' },
        items: [{ retailer_id: 'item_001', name: 'Product Name', amount: { value: '100000', offset: '100' }, quantity: '1' }]
      }
    })
  }]
})

// PIX — payment_info
await sock.sendMessage(jid, {
  text: '',
  interactiveButtons: [{
    name: 'payment_info',
    buttonParamsJson: JSON.stringify({
      payment_settings: [{
        type: 'pix_static_code',
        pix_static_code: { merchant_name: 'My Store', key: 'example@email.com', key_type: 'EMAIL' } // PHONE | EMAIL | CPF | EVP
      }]
    })
  }]
})
```

#### Interactive helpers

```ts
import {
  generateQuickReplyButtons,
  generateUrlButtonMessage,
  generateCopyCodeButton,
  generateCombinedButtons,
  generateInteractiveListMessage
} from '@teamolduser/khichdi'

const qr = generateQuickReplyButtons('Choose an option:', [
  { id: 'btn1', displayText: '✅ Accept' },
  { id: 'btn2', displayText: '❌ Reject' }
], { footer: 'Powered by Bot' })
await sock.sendMessage(jid, qr.interactiveMessage)

const url = generateUrlButtonMessage('Visit our website', [{ displayText: '🌐 Open', url: 'https://example.com' }], { title: 'Our Site', footer: 'Click to open' })
await sock.sendMessage(jid, url.interactiveMessage)

const copy = generateCopyCodeButton('Your OTP:', '483920', '📋 Copy OTP')
await sock.sendMessage(jid, copy.interactiveMessage)

const combined = generateCombinedButtons('What would you like?', [
  { type: 'url', displayText: '🌐 Website', url: 'https://example.com' },
  { type: 'reply', displayText: '💬 Chat', id: 'start_chat' },
  { type: 'copy', displayText: '📋 Promo', copyCode: 'PROMO2025' },
  { type: 'call', displayText: '📞 Call', phoneNumber: '+911234567890' }
], { footer: 'Choose any option' })
await sock.sendMessage(jid, combined.interactiveMessage)

const list = generateInteractiveListMessage({
  title: '📋 Menu',
  buttonText: 'Open Menu',
  description: 'Select an item',
  footer: 'Bot',
  sections: [{ title: 'Food', rows: [{ rowId: 'rice', title: 'Rice', description: '₹2' }] }]
})
await sock.sendMessage(jid, list.listMessage)
```

#### Status to a specific audience

```ts
await sock.sendMessage(
  'status@broadcast',
  { text: 'Hello Everyone! 👋', backgroundColor: '#25D366', font: 2 },
  { statusJidList: ['628xxx@s.whatsapp.net', '629xxx@s.whatsapp.net'] }
)

await sock.sendMessage(
  'status@broadcast',
  { image: { url: 'https://example.com/img.jpg' }, caption: 'Good morning! ☀️' },
  { statusJidList: ['628xxx@s.whatsapp.net'] }
)
```

#### Addon extras

```ts
// Message Scheduler (§8)
scheduler.cancelForJid(jid) // cancel everything queued for one chat
scheduler.clearAll()        // cancel all
scheduler.stop(); scheduler.start()

// Auto-Reply (§7)
autoReply.setRuleActive('rule_id', false) // enable/disable a rule at runtime

// Message Templates (§12)
const { valid, missing } = manager.validate('order', { orderId: '123' })
if (!valid) console.log('Missing:', missing)

// Message Search (§14)
const search = new MessageSearchManager()
search.searchRegex(/\d{6}/, { limit: 5 })
search.getByType('image')
search.getByJid('group@g.us')

// Chat Control (§10)
await typing.startRecording(jid, { duration: 2000 }) // "recording audio…" indicator

// JID helpers (§17)
import { parseJid, isSameUser, formatJidDisplay, getJidVariants, createJidPlotter } from '@teamolduser/khichdi'

parseJid('628xxx@s.whatsapp.net')                       // { isPn, isGroup, user, ... }
isSameUser('628xxx@s.whatsapp.net', '628xxx@lid')       // true when both map to one user
formatJidDisplay('628xxx:2@s.whatsapp.net', { showDevice: true, showType: true })
getJidVariants('628123456789')                          // all JID forms for a number

const plotter = createJidPlotter(
  pn => signalRepository.lidMapping.getLIDForPN(pn),
  lid => signalRepository.lidMapping.getPNForLID(lid)
)
const { pn, lid } = await plotter.plotBidirectional('628xxx@s.whatsapp.net')
```

---

### 📦 Fork Base

This fork is based on the original open-source Baileys library.

### 📣 Credits

This fork uses Protocol Buffer definitions maintained by [WPP Connect](https://github.com/wppconnect-team) via [`wa-proto`](https://github.com/wppconnect-team/wa-proto).

Full credit is attributed to the original maintainers and contributors of Baileys:
- [purpshell](https://github.com/purpshell)
- [jlucaso1](https://github.com/jlucaso1)
- [adiwajshing](https://github.com/adiwajshing)

Several fork-exclusive features documented above were adapted from other
community projects in the Baileys ecosystem, including the third-party
[baileys-caller](https://github.com/SheIITear/baileys-caller) SDK
(VoIP calling).

---

### 35. Interactive Messages — Buttons, List, Native Flow, Carousel, Template (fixed & unified)

Ported/aligned with `@itsliaaa/baileys` and `@innovatorssoft/baileys`. Logic lives in
`src/Addons/native-flow-interactive.ts` and is used by `sock.sendMessage(...)` for every
shape below (all examples were verified to build the right WhatsApp proto).

| Key | Result | Notes |
| --- | --- | --- |
| `buttons` (+ optional `image`/`video`/`document`) | `buttonsMessage` | classic `{ buttonId, buttonText }` or shorthand `{ text, id }` / `{ text, sections }` |
| `sections` + `buttonText` | `listMessage` | private chats only |
| `nativeFlow` | `interactiveMessage` (native flow) | shorthand buttons, optional media header |
| `interactiveButtons` | `interactiveMessage` (native flow) | shorthand **or** raw `{ name, buttonParamsJson }` |
| `cards` | carousel `interactiveMessage` | each card needs `image`/`video`/`product`; `nativeFlow` or `buttons` |
| `templateButtons` | `templateMessage` | `{ text, id \| url \| call }`; `title` only without media |
| `interactiveAsTemplate: true` (+ `id`) | `templateMessage.interactiveMessageTemplate` | wraps any native-flow message |
| `interactiveMessage` / `buttonsMessage` / `listMessage` / `templateMessage` | raw pass-through | normalised via proto `fromObject` |

```javascript
// Native flow shorthand (image header optional)
await sock.sendMessage(jid, {
   image: { url: './image.jpg' },
   caption: 'Native flow!',
   footer: '@teamolduser/khichdi',
   optionText: '👉🏻 Select Options',   // optional bottom sheet
   offerText: '🏷️ Coupon', offerCode: 'CODE', offerUrl: 'https://example.com',
   offerExpiration: Date.now() + 3_600_000, // ms, converted to seconds
   nativeFlow: [
      { text: 'Reply', id: '#reply' },
      { text: 'Open', url: 'https://example.com', useWebview: true },
      { text: 'Copy', copy: 'CODE' },
      { text: 'Call', call: '628123456789' },
      { text: 'Select', sections: [{ title: 'S1', rows: [{ title: 'Row', id: '#row' }] }] }
   ]
})

// Raw pass-through + template wrapper
await sock.sendMessage(jid, {
   interactiveMessage: {
      body: { text: 'Hello!' },
      nativeFlowMessage: { buttons: [{ name: 'quick_reply', buttonParamsJson: '{"display_text":"Click","id":"1"}' }] }
   },
   interactiveAsTemplate: true,
   id: 'my-template-001'
})
```

Button labels accept `text`, `display_text`, `displayText` (and `buttonText`) interchangeably in
`buttons`, `nativeFlow`, `cards`, `interactiveButtons`, `templateButtons` and `sendButtons()`;
the list button accepts `buttonText` / `display_text`.

Fixed in this release: `nativeFlow` was ignored; media sent next to `buttons` /
`interactiveButtons` was dropped; raw `interactiveMessage` / `buttonsMessage` / `listMessage` /
`templateMessage` threw "Invalid media type"; `offerText` used the wrong JSON keys;
templates lacked `templateId`; carousels lacked `messageVersion`.

### 36. Example Bot Parity with `@innovatorssoft/baileys` ([`assets/examples/example.js`](../assets/examples/example.js))

[`assets/examples/example.js`](../assets/examples/example.js) now has the same command set as the innovatorssoft example:
`!presence [number]`, `!timezone` / `!tz`, `!isonwhatsapp`, `!resolveusername`,
`!acceptcall`, `!rejectcall`, `!mute`, `!unmute`, `!voipstats`, and a `!callinfo` that
includes VoIP resource stats, plus the `call.incoming` auto-answer handler. Presence tracking uses `monitorPresence(...)` with a
timezone, and the helpers `formatDuration`, `formatTimeAgo`, `normalizeContactJid`.

New socket helpers (same shape as innovatorssoft):

```javascript
const stats = await sock.getVoipMemoryStats()
// { process: { rssMb, heapUsedMb, heapTotalMb, externalMb },
//   calls: { activeCalls, maxConcurrentCalls },
//   resourceManager: { activeWorkers, activeRelayConnections, activeFfmpegProcesses, compiledModulesCached } }

const voip = await sock.getVoipClient()   // { calls: Map<callId, call>, getCall, endCall, endAllCalls, ... }
voip.calls.get(callId)?.mute(true)
```

#### Incoming calls (answer + stream audio)

Pass `voip` in the socket config to turn incoming-call handling on. Each incoming offer rings the
caller (`preaccept`), gets its own isolated WASM engine, and is emitted as `call.incoming`.

```javascript
const sock = makeWASocket({ auth: state, voip: { maxConcurrentCalls: 3 } })

sock.ev.on('call.incoming', async (session) => {
   console.log(session.callId, session.peerJid, session.callerPn, session.isVideo, session.status)

   session.on('connected', () => console.log('connected'))
   session.on('audio', (pcm) => { /* 16 kHz mono Float32Array from the caller */ })
   session.on('ended', (reason) => console.log('ended', reason))

   await session.accept({ audioSource: './audio.mp3', repeatAudio: false }) // or 'silence'
   // await session.reject('busy')                    // decline instead
})

// by id (works for incoming calls and falls back to plain signaling for others)
await sock.acceptCall(callId, undefined, false, { audio: './audio.mp3' })
await sock.rejectCall(callId, undefined, 'declined')

const voip = await sock.getVoipClient()
voip.calls.get(callId)?.mute(true)
```

| Option (`accept`) | Meaning |
| --- | --- |
| `audioSource` / `audio` | MP3/WAV path streamed to the caller, or `'silence'` (default) |
| `repeatAudio` | loop the audio for the whole call |
| `durationMs` | auto-hangup (default 120000, `0` = no limit) |
| `videoSource` | video file for incoming video calls |

Calls arriving while `maxConcurrentCalls` is reached are rejected as `busy`; offers older than
90 s (offline replays) are ignored; an unanswered call is declined after 90 s.

> [!NOTE]
> Verified offline: ring → `call.incoming`, capacity/busy, stale-offer filtering, caller hang-up,
> `reject`, and the real WASM engine accepting a fed offer. The accept → audio path itself follows
> the same stanza order as `@innovatorssoft/baileys` (`mute_v2` → `transport` → `accept(enc)` →
> engine accept) but needs a real WhatsApp call to confirm end-to-end on your account.

`sock.sendRichHtml` accepts both forms: `sendRichHtml(jid, '<div/>', quoted, opts)` and the
innovatorssoft form `sendRichHtml(jid, { id, title, html, source }, quoted)`. The default HTML
primitive typename now matches `@innovatorssoft/baileys`; override with `typename`.
`sock.captureUnifiedResponse` is an alias of `sock.extractUnifiedResponse`. `viewOnceV2` /
`viewOnceV2Extension` now flag the inner media `viewOnce: true`.

`renderLatexToPng` (used by `sendLatexImage`, `sendLatexInlineImage`, `sendRichMessage`) no longer needs
`sharp`: it tries `sharp`, then `@napi-rs/image`, then the online codecogs renderer, and throws one clear
error listing what was tried. Lottie stickers (`isLottie: true` with a `.was` zip) are sent untouched instead of
being converted to WebP. Group statuses now carry `<meta is_group_status="true"/>` (same as `@itsliaaa/baileys`),
and `secureMetaServiceLabel` only adds the `<biz>` node (the invented `meta_secure_service` node was removed).

### 37. Compatibility Ports — `@itsliaaa/baileys` & `@innovatorssoft/baileys`

Small gaps that were still open after the big merges. Everything below is exported from the package root.

#### Carousel card header check (from `@itsliaaa/baileys`)

Every card in `cards` needs real media — `image`, `video`, `document` or `product`. A card without one used to be
sent anyway and rejected by WhatsApp; now `sendMessage` throws a `Boom` (`400`, `Invalid media type for carousel card`).

```ts
await sock.sendMessage(jid, {
  cards: [
    { image: { url: 'https://example.com/a.jpg' }, title: 'Card 1', caption: 'Hello', buttons: [/* ... */] },
    { video: { url: 'https://example.com/b.mp4' }, title: 'Card 2', caption: 'World' }
  ]
})

import { hasValidCarouselHeader } from '@teamolduser/khichdi' // (proto.IMessage) => boolean
```

#### Group / community notification events (from `@innovatorssoft/baileys`)

| Event | Payload | Fires when |
| --- | --- | --- |
| `limit-sharing.update` | `{ id, author, action: 'on' \| 'off', trigger?, update_time? }` | "Limit sharing" is toggled — from the MEX notification *and* from the `LIMIT_SHARING` protocol message |
| `community-owner.update` | `{ id, author, user, new_role, update_time? }` | A community owner / super-admin role changes |
| `groups.update` | `[{ id, author, member_link_mode }]` | Who may share the group link changes (`member_link_mode`) |

```ts
sock.ev.on('limit-sharing.update', ({ id, author, action }) => console.log(id, 'limit sharing', action, 'by', author))
sock.ev.on('community-owner.update', ({ id, user, new_role }) => console.log(user, 'is now', new_role, 'in', id))
sock.ev.on('groups.update', updates => {
  for (const u of updates) if (u.member_link_mode) console.log(u.id, 'link mode ->', u.member_link_mode)
})
```

#### `sock.unmuteCall`

```ts
await sock.muteCall(callId, callCreator, to, true)  // mute
await sock.unmuteCall(callId, callCreator, to)      // = muteCall(..., false)
// for calls placed with sock.initiateCall() you can also just use call.mute(true) / call.unmute()
```

#### Presence helpers (from `@innovatorssoft/baileys`)

`PresenceTracker` is the same class as `PresenceMonitor`, and `createPresenceTracker` the same function as
`monitorPresence` (see section 33). Plus the small helpers:

```ts
import {
  createPresenceTracker, PresenceTracker,
  isOnlinePresence, isOfflinePresence,
  setDefaultTimezone, getDefaultTimezone, formatTime, formatDateTime
} from '@teamolduser/khichdi'

setDefaultTimezone('+05:00')            // '+05:00', '+5', 5, 'Asia/Karachi' or 'UTC' (default: 'UTC')
formatTime(Date.now())                  // 'HH:MM:SS' in the default timezone
formatDateTime(new Date(), 'UTC')       // 'YYYY-MM-DD HH:MM:SS' in an explicit zone

isOnlinePresence('composing')           // true  (available | composing | recording | paused)
isOfflinePresence('unavailable')        // true

const tracker = createPresenceTracker(sock, ['1234567890@s.whatsapp.net'])
```

> The global default is `'UTC'` here (innovatorssoft hard-codes `+05:00`) — call `setDefaultTimezone('+05:00')`
> once if you relied on that. A monitor's own `timezone` option still wins over the global default.

#### Voice calling compat layer — `CallManager`, `CallSession`, `VoipResourceManager`, `ensureWasmAssets`

These sit **on top of** the same-session engine from section 30 (`sock.initiateCall()`); they do not start a second
engine and never touch call stanzas.

```ts
import {
  CallManager, CallSession, CallDirection, CallMediaType,
  VoipResourceManager, resolvePthreadPoolSize, ensureWasmAssets
} from '@teamolduser/khichdi'

// Concurrency limit with an optional waiting queue (the engine itself has no limit by default)
const calls = new CallManager({ sock, maxConcurrentCalls: 2, onLimit: 'queue' }) // or 'reject' (default) -> throws at the limit

calls.on('call.queued', ({ jid, position }) => console.log(jid, 'is waiting at', position))
calls.on('call.started', call => console.log('started', call.callId))
calls.on('call.ended', ({ callId, reason }) => console.log('ended', callId, reason))

const call = await calls.startCall('12345678901', { audioSource: './hello.mp3' }) // resolves once the call really starts
calls.activeCallCount; calls.waitingCallCount
calls.getActiveCalls(); calls.getWaitingCalls(); calls.getMemoryStats()
calls.endCall(call.callId); calls.endAllCalls(); calls.cleanup()

// ActiveCall == CallSession; handy getters: call.direction (CallDirection), call.isIncoming, call.isOutgoing,
// call.canAccept, call.mediaType (CallMediaType.Audio | CallMediaType.Video)

// WASM assets: verify, or copy into a writable folder and pass that as `resourcesPath`
ensureWasmAssets()              // -> '<package>/assets/wasm' (or null if something is missing)
ensureWasmAssets('./voip-wasm') // copies whatsapp.wasm, loader.js, worker-modules.js there if absent

VoipResourceManager.getMemoryStats()    // process memory + worker/relay counters + cached WASM modules
resolvePthreadPoolSize('auto')          // 2–6 depending on CPU cores; a number is clamped to 2–16; default 4
```

> **Answering incoming calls:** `sock.acceptCall(callId, { audioSource: './audio.mp3', repeatAudio: false })` (options as the
> 2nd argument, innovatorssoft style) and `session.accept({ ... })` do the same for a ringing `call.incoming` session.
> `sock.acceptCall(callId, callFrom, isVideo)` still sends the plain signaling accept for anything else.
> `sock.getVoipMemoryStats()` also returns `calls.waitingCalls` (always `0` - this engine does not queue incoming calls)
> and `calls.totalManagedCalls`.

> `resolvePthreadPoolSize` is a helper only: this fork's engine keeps its fixed 20-thread pthread pool per call.
> `VoipResourceManager`'s worker/relay counters are not auto-registered by the engine — `CallManager.getMemoryStats()`
> fills them from the number of open calls (one isolated engine per call), like `sock.getVoipMemoryStats()` does.

#### `PHONENUMBER_MCC`

```ts
import { PHONENUMBER_MCC } from '@teamolduser/khichdi'
PHONENUMBER_MCC['92']   // 410  (dialing prefix -> mobile country code; NANP territories use keys like '1-684')
```

## innovatorssoft README compatibility

Everything documented in the `@innovatorssoft/baileys` README works here in the same format. Where this fork already had its own
shape (upstream style), **both forms are accepted** - nothing that worked before changed. The sections below show each form;
[`assets/examples/example.js`](../assets/examples/example.js) has a ready-to-run command for every one of them (listed at the end).

### Live location

```ts
await sock.sendMessage(jid, {
    location: { degreesLatitude: 24.121231, degreesLongitude: 55.1121221 },
    live: true // sends a liveLocationMessage instead of a plain locationMessage
})
```

### Pin message

```ts
// innovatorssoft form
await sock.sendMessage(jid, { pin: { key: message.key, type: 1, time: 86400 } }) // type 2 = unpin
// upstream form (still works)
await sock.sendMessage(jid, { pin: message.key, type: 1, time: 86400 })
```

`time` is 86400 (24h), 604800 (7d) or 2592000 (30d).

### Poll result

```ts
// innovatorssoft form
await sock.sendMessage(jid, {
    pollResult: { name: 'Favourite', values: [['Option 1', 1000], ['Option 2', 2000]] }
})
// upstream form (still works)
await sock.sendMessage(jid, {
    pollResult: { name: 'Favourite', votes: [{ name: 'Option 1', voteCount: 1000 }] }
})
```

Without `values` or `votes` it throws `Invalid pollResult values` (400).

### Event message

```ts
await sock.sendMessage(jid, {
    event: {
        name: 'Holiday together!',
        description: 'Who wants to come along?',
        startTime: Math.floor(Date.now() / 1000) + 3600, // unix seconds (milliseconds are accepted too)
        endTime: Math.floor(Date.now() / 1000) + 7200,
        isCanceled: false,                               // `isCancelled` works as well
        location: { degreesLatitude: 24.121231, degreesLongitude: 55.1121221, name: 'Place' },
        call: 'audio',                                   // 'audio' | 'video' (needs getCallLink)
        extraGuestsAllowed: true
    }
})
// upstream form (still works): startDate / endDate as Date objects
```

`startTime`/`startDate` is optional - it defaults to tomorrow.

### Group invite message

```ts
// innovatorssoft form
await sock.sendMessage(jid, {
    groupInvite: {
        jid: '123xxx@g.us',
        name: 'group_name',
        caption: 'Please join my WhatsApp group',
        code: 'invite_code',
        expiration: 86400,
        jpegThumbnail: buffer // optional - when given, the profile picture is not fetched
    }
})
// upstream form (still works): { inviteCode, inviteExpiration, text, jid, subject }
```

### Payment message

```ts
await sock.sendMessage(jid, {
    payment: {
        note: 'Hi!',
        currency: 'INR',             // default 'INR'
        amount: '10000',             // number or numeric string, in the currency's smallest unit
        offset: 100,                 // optional, default 100 (0 / unset = 100)
        expiry: 0,                   // optional
        from: '628xxxx@s.whatsapp.net', // optional, same as `receiverJid`
        image: {                     // optional - bubble background colours (ARGB numbers)
            placeholderArgb: 4278190080,
            textArgb: 4294967295,
            subtextArgb: 4294967295
        }
    }
})
```

> `amount` is interpreted in the currency's smallest unit (offset 100, paise for INR), so `'10000'` is shown as `₹100.00` - use `'1000000'` for `₹10,000.00`. The default currency is `INR`.

> **Default currency is `INR` everywhere**: `payment`, `requestPaymentFrom`, `orderText` / `order` (`totalCurrencyCode`),
> `product` messages (`currencyCode`, also when the product is a shop / interactive header), `interactivePAY` and
> `sock.productCreate({ ... })` (`currency`). Pass any other ISO code (e.g. `'USD'`) to override it. `productUpdate` leaves the currency unchanged unless you pass one.

### Shop / Collection with location or product header

`shop` and `collection` messages accept `image`, `video`, `document`, **`location`** and **`product`** as the header:

```ts
await sock.sendMessage(jid, {
    product: { productImage: { url }, productId: '836xxx', title: 'Title', description: 'Description',
               currencyCode: 'INR', priceAmount1000: '283000', retailerId: 'shop', url: 'https://example.com', productImageCount: 1 },
    businessOwnerJid: '628xxx@s.whatsapp.net',
    caption: 'Body', title: 'Title', subtitle: 'Subtitle', footer: 'Footer',
    shop: { surface: 1, id: 'https://example.com' },
    viewOnce: true
})
```

### Raw message (`raw: true`)

Build a message straight from `proto.Message` keys:

```ts
await sock.sendMessage(jid, {
    extendedTextMessage: {
        text: 'Built manually from the raw WhatsApp proto structure',
        contextInfo: { externalAdReply: { title: 'Title', thumbnail: buffer, sourceApp: 'whatsapp', showAdAttribution: true, mediaType: 1 } }
    },
    raw: true
}, { quoted: message })
```

Rules (checked before anything else, so they cannot be bypassed by another content key):

- `raw: true` is explicit - no guessing.
- Every top-level key must be a valid `proto.Message` key, otherwise `Raw mode payload contains unsupported top-level keys: ...` (400).
- Helper fields (`text`, `image`, `buttons`, `interactiveButtons`, `mentions`, ...) must **not** be mixed in: `Raw mode does not support helper fields: text` (400).
- An empty payload throws `Raw mode payload must include at least one proto message key`.
- The older `{ raw: { extendedTextMessage: { ... } } }` form still works.

The helper is exported as `buildRawMessageContent` (`Addons/raw-message.ts`).

### `sendRichHtml`

```ts
import { sendRichHtml } from '@teamolduser/khichdi'

// socket method
await sock.sendRichHtml(jid, { id: 'dashboard-001', title: 'Sales Dashboard', html: '<div>...</div>', source: 'dashboard_service' }, quoted)

// standalone function: sendRichHtml(socket, jid, options, quoted?, relayOptions?)
await sendRichHtml(sock, jid, { id: 'card', title: 'Card', html: '<div>Hello</div>', source: 'custom' }, null, { /* relayMessage options */ })
```

Both return `{ message, messageId }`.

### `sock.resize`

Resizes an image to exactly `width` x `height` and returns a JPEG `Buffer` - handy for `jpegThumbnail`:

```ts
const thumb = await sock.resize('https://example.com/pic.jpg', 320, 320) // URL, file path, Buffer, { url } or { stream }
await sock.sendMessage(jid, { document: { url }, mimetype: 'image/jpeg', jpegThumbnail: thumb, caption: 'Body' })
```

Uses whichever image library is installed (`sharp`, `@napi-rs/image` or `jimp`); the same helper is exported as `resizeImage`.

### `sock.copyNForward`

```ts
await sock.copyNForward(jid, message, forceForward /* default false */, options /* sendMessage options */)
// same as sock.sendMessage(jid, { forward: message, force: forceForward }, options)
```

### Other small compatibility additions

```ts
// presence tracker: every monitored contact at once (Map keyed by the JID you passed in)
const pm = monitorPresence(sock, ['923001234567@s.whatsapp.net'])
const all = pm.getAllStatuses()

// single-file auth: `saveState` is the same function as `saveCreds`
const { state, saveState } = await useSingleFileAuthState('./auth.json')
sock.ev.on('creds.update', saveState)

// templates: render by id, by exact name or by name slug (an id match wins; your own templates win over presets) - see §12
templates.create({ name: 'Promo Message', content: 'Hello {{name}}!', category: 'marketing' })
templates.render('promo_message', { name: 'Budi' })

// default disappearing timer: `updateDefaultDisappearingMode` has two aliases and takes shorthands
// 24 / 1 = 24h · 7 = 7 days · 30 = 30 days · 90 = 90 days · 0 = off · any other number = seconds
await sock.updateDisappearingDuration(7)    // = updateDefaultDisappearing(7) = updateDefaultDisappearingMode(604800)

// incoming calls: options may be the 2nd argument (ringing call.incoming sessions only)
await sock.acceptCall(callId, { audioSource: './audio.mp3', repeatAudio: false })
```

### Example commands

[`assets/examples/example.js`](../assets/examples/example.js) (send them to the bot as `!command`):

| Command | Shows |
| --- | --- |
| `!live` | live location (`live: true`) |
| `!pin` | pin the message you send (`pin: { key, type, time }`) |
| `!pollresult` | `pollResult` with `values` |
| `!event` | `event` with `startTime` / `endTime` |
| `!groupinvite` | `groupInvite` with `code` / `name` / `caption` (groups only) |
| `!payment` | `payment` with `from`, `offset`, `image` |
| `!shopproduct` | shop message with a product header |
| `!raw` | `raw: true` (and a rejected mix with `text`) |
| `!richhtml2` | standalone `sendRichHtml(sock, jid, ...)` |
| `!resize` | `sock.resize` |
| `!forward` | `sock.copyNForward` |
| `!allstatuses` | `getAllStatuses()` of the presence tracker |
| `!templaterender` | custom template overriding a preset, rendered by name slug |
| `!msgtemplate` | `list` / `render <id> k=v ...` / `create Name \| content` / `delete <id>` message templates |
| `!defaultdisappearing` | `updateDisappearingDuration(24 \| 7 \| 30 \| 90 \| 0 \| seconds)` |

# Ported from other forks (`src/Extras`)

Code ported from [`@rexxhayanasi/elaina-baileys`](https://www.npmjs.com/package/@rexxhayanasi/elaina-baileys) 1.4.5 (MIT) and rewritten
in TypeScript. It lives in `src/Extras`, next to `src/Addons`, so it is always clear where it came from; every file names its
source in its header and the applicable source/license notices are retained with the ported code. All of it is exported from the package root and the
socket methods are available on `sock` like any other.

> **MessageBuilder / AIRich:** `src/Extras/MessageBuilder` is copied from elaina-baileys together with its author's watermark and
> license header (Nixel, `MessageBuilder/index.ts`). That header has to stay in the file, and the module may not be reuploaded or
> redistributed as a standalone product - keep the original watermark and license header in that file.
>
> `cancelPairingCode` and `outboundResendCache` are implemented in the core socket (`src/Socket/socket.ts`, `messages-send.ts`), not in
> `src/Extras`.
>
> **Note:** the query ids and stanza formats come from elaina-baileys. They were checked with fake sockets (70+ tests in
> `src/__tests__/Extras`) but **not against a live WhatsApp server** - test on your own bot before relying on them.

## Database auth states

```ts
import makeWASocket, { usePostgresAuthState, usePostgresAuthState2, usePostgresAuthState3, useMySQLAuthState, useRedisAuthState, useNekoDBAuth, useTursoAuthState } from '@teamolduser/khichdi'

// PostgreSQL (`pg` is installed with the package) - pass a connectionString / config, or your own Pool
const { state, saveCreds, clearAuth, close } = await usePostgresAuthState({ connectionString: process.env.DATABASE_URL, session: 'bot-1' })
// PostgreSQL on postgres.js (`postgres`) - reads the URL: 6543/pgbouncer/-pooler -> prepare:false, remote host -> ssl:'require'
const pgjs = await usePostgresAuthState2({ connectionString: process.env.DATABASE_URL, session: 'bot-1' })
// PostgreSQL on pg with an explicit ssl switch and your own pool config
const pgexplicit = await usePostgresAuthState3({ connectionString: process.env.DATABASE_URL, ssl: true, session: 'bot-1' })
// MySQL / MariaDB (`mysql2` is installed with the package)
const mysql = await useMySQLAuthState({ uri: 'mysql://user:pass@host/db', table: 'baileys_auth', session: 'bot-1' })
// Redis (`ioredis` is installed with the package) - one hash per key type: <prefix>:<session>:<type>
const redis = await useRedisAuthState({ uri: 'redis://localhost:6379', session: 'bot-1' })
// NekoDB - pass a connected NekoDB instance
const neko = await useNekoDBAuth(db, 'baileys_auth')
// Turso / libSQL - local file, or Turso cloud with a token
const tursoLocal = await useTursoAuthState({ path: './auth.db', session: 'bot-1' })
const tursoCloud = await useTursoAuthState({ url: 'libsql://my-db-myorg.turso.io', authToken: process.env.TURSO_TOKEN, session: 'bot-1' })

const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)
```

- The MongoDB (`mongodb`), MySQL/MariaDB (`mysql2`), PostgreSQL (`pg`), and Redis (`ioredis`) drivers are declared as runtime dependencies, so the package manager installs them automatically. They are loaded only when the corresponding adapter is used. NekoDB still expects you to pass an already connected database instance.
- `session` lets several bots share one backend — a table, a Redis prefix, a folder or a file. Every adapter takes it
  now, including the file-based ones (`useMultiFileAuthState(folder, { session })`, `useSingleFileAuthState(file, { session })`);
  see [sessions across the file-based adapters](en/sessions.md#sessions-across-the-file-based-adapters). `clearAuth()`
  deletes only that session, `close()` closes a connection the helper created itself (a pool / client you passed in is
  never closed).
- Writes are transactional (PostgreSQL / MySQL) or `MULTI` (Redis). Table names must be plain identifiers.
- `makeAuthStateFromStore(store)` builds the same thing on top of any key/value store that implements `AuthStore`.

## MongoDB Auth State 2 (`useMongoAuthState2`)

`useMongoAuthState2` is the Elaina-compatible MongoDB adapter added without changing the existing `useMongoAuthState` API. The `mongodb` driver is declared as a runtime dependency and is installed automatically with the package. Create a MongoDB-backed auth state from a URI:

```ts
import makeWASocket, { useMongoAuthState2 } from '@teamolduser/khichdi'

const auth = await useMongoAuthState2({
  uri: process.env.MONGODB_URI!,
  dbName: 'whatsapp',
  collectionName: 'baileys_auth',
  session: 'bot-1'
})

const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// On an intentional logout/reset, this deletes only the selected session.
// await auth.clearAuth()

// Call only when this auth-state instance is no longer needed.
// Since the adapter created the client from `uri`, close() closes that client.
// await auth.close()
```

You can instead pass an existing MongoDB `client`, `db`, or `collection`; those resources remain caller-owned and `close()` will not close them. Use the same `session` string to resume a bot and a different string for each independent bot sharing the collection. `clearAuth()` is destructive for that session. The adapter creates a unique `{ session, type, id }` index and uses batched reads plus `bulkWrite` for key updates/removals.

## SQLite Auth State 2 (`useSqliteAuthState2`)

`useSqliteAuthState2` is a separate Elaina-compatible SQLite adapter. The existing `useSqliteAuthState` remains unchanged. This adapter adds `clearAuth()` and `close()` lifecycle methods.

```ts
import makeWASocket, { useSqliteAuthState2 } from '@teamolduser/khichdi'

const auth = await useSqliteAuthState2({ dbPath: './auth.db' })
const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// Destructive: clears auth rows from the `creds` and `signal_keys` tables.
// await auth.clearAuth()

// Closes the database only when the adapter opened it from dbPath.
await auth.close()
```

To reuse an existing `better-sqlite3` connection, pass `{ database: db }`. The adapter will not close a caller-owned database handle. The adapter uses the Elaina-compatible `creds` and `signal_keys` schema. `better-sqlite3` is already a dependency of this package.

---

## Turso / libSQL Auth State (`useTursoAuthState`)

One adapter for both shapes Turso offers, because `@libsql/client` speaks the same protocol for each:

| Target | What to pass | Resulting URL |
| --- | --- | --- |
| Local file | `{ path: './auth.db' }` | `file:./auth.db` |
| Turso cloud | `{ url: 'libsql://<db>-<org>.turso.io', authToken: '…' }` | used as given |
| Explicit | `{ url: 'file:./auth.db' }` | used as given |

```ts
import makeWASocket, { useTursoAuthState } from '@teamolduser/khichdi'

// local database file — no account, no token
const auth = await useTursoAuthState({ path: './auth.db', session: 'bot-1' })

const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// Turso cloud
const cloud = await useTursoAuthState({
    url: 'libsql://my-db-myorg.turso.io',
    authToken: process.env.TURSO_TOKEN,
    session: 'bot-1'
})

// Destructive: removes every row of this session
// await auth.clearAuth()

// Closes the client only when the adapter created it
await auth.close()
```

- A token is only sent when you supply one, so the local file needs neither an account nor a token.
- `session` lets several bots share one database; `table` (default `baileys_auth`) names the table. Rows are
  `(session, type, id, value)` with a composite primary key.
- `apply()` runs through `client.batch(…, 'write')`, so an app-state patch lands in one transaction.
- `@libsql/client` is a declared runtime dependency but is loaded lazily — a bot that never uses Turso does not touch it.
- `toLibsqlUrl({ path })` is exported if you want to resolve the URL yourself before calling.

---

## Store APIs at the package root

The existing in-memory store is available from the package root. It subscribes to socket events when bound and keeps an in-memory view of chats, contacts, messages, groups, presences, and labels. It is not a durable database by itself.

```ts
import makeWASocket, {
  makeInMemoryStore,
  makeOrderedDictionary,
  ObjectRepository,
  useMultiFileAuthState
} from '@teamolduser/khichdi'

const { state, saveCreds } = await useMultiFileAuthState('./auth')
const sock = makeWASocket({ auth: state })
const store = makeInMemoryStore({})
store.readFromFile('./baileys-store.json')
store.bind(sock.ev)

sock.ev.on('creds.update', saveCreds)
// Persist on your own chosen cadence or during graceful shutdown.
store.writeToFile('./baileys-store.json')

// Useful store lookups:
const message = await store.loadMessage('12345@s.whatsapp.net', 'MESSAGE_ID')
const latest = await store.mostRecentMessage('12345@s.whatsapp.net')
const group = await store.fetchGroupMetadata('GROUP_ID@g.us', sock)

// A small ordered dictionary keyed by an item's id:
const recent = makeOrderedDictionary<{ id: string; text: string }>(item => item.id)
recent.upsert({ id: 'm1', text: 'hello' }, 'append')
console.log(recent.get('m1'), recent.array)

// Generic in-memory repository for entities with string ids:
const labels = new ObjectRepository<{ id: string; name: string }>()
labels.upsertById('label-1', { id: 'label-1', name: 'Important' })
console.log(labels.findById('label-1'), labels.findAll())
```

`store.readFromFile()` / `writeToFile()` are synchronous JSON helpers. Protect the file appropriately and prefer a database-backed store if you need durability, concurrent writers, or large histories.

## Channel (newsletter) methods

```ts
const jid = '120363xxxxxxxxxxxx@newsletter'
await sock.newsletterUpdateUserSetting(jid, 'ADMIN_NOTIFICATIONS', true)   // mute / unmute
await sock.newsletterUpdateReactions(jid, 'BASIC')                          // ALL | BASIC | NONE | BLOCKLIST
await sock.newsletterAdminInfo(jid)               // { adminCount, adminProfile, adminProfilesEnabled }
await sock.newsletterAdminCapabilities(jid)       // ['CHANNEL_STATUS_PRODUCER', ...]
await sock.newsletterCanPostStatus(jid)           // { canPost, canPostMusic, capabilities }
await sock.newsletterCreateAdminInvite(jid, '9199xxxxxxxx@s.whatsapp.net')
await sock.newsletterRevokeAdminInvite(jid, userJid)   // + newsletterAcceptAdminInvite(jid), newsletterPendingAdminInvites(jid)
await sock.newsletterFollowers(jid, { count: 100 })
await sock.newsletterInsights(jid, { metrics: ['NET_FOLLOWS', 'UNFOLLOWS'] })
await sock.newsletterPinMessages(jid, [150, 151])      // + newsletterUnpinMessages  (server ids are 99..2147476647)
await sock.newsletterLabelAiContent(jid, 150)          // + newsletterLabelPaidPartnership
await sock.newsletterPollVoters(jid, 150)              // + newsletterReactionSenders(jid, 150)
await sock.newsletterSendPollVote(jid, 150, ['Option A'])
await sock.newsletterFetchMessageUpdates(jid, { count: 20 })
await sock.newsletterQuestionResponses(jid, 150)       // + newsletterQuestionResponseState(...)
await sock.newsletterMyAddOns()                        // + newsletterStatusMyAddOns()
await sock.newsletterEnforcements(jid)                 // + newsletterReports(), newsletterAppealReport(reportId, reason)
await sock.newsletterRecommended({ limit: 10 })        // + newsletterSimilar(jid)
await sock.newsletterDirectoryList({ view: 'RECOMMENDED' })   // + newsletterDirectorySearch('news'), newsletterDirectoryCategories()
```

Events `newsletter-admin-profile.update` / `mex.notification`, `newsletterMeta` on live channel messages and `key.isNewsletterSender` are described in *Elaina 1.4.7 follow-up sync*.

### Channel statuses

```ts
const sent = await sock.sendNewsletterStatus(jid, { text: 'New post!' })            // text / image / video / gif / audio / question
await sock.sendNewsletterStatus(jid, { image: { url: './pic.jpg' }, caption: 'hi' }, { aiContent: true })
await sock.sendNewsletterStatusReaction(jid, sent.newsletterStatusServerId, '🔥')   // reaction: null removes it
await sock.revokeNewsletterStatus(jid, sent.key.id)
const list = await sock.getNewsletterStatuses(jid, { count: 20 })                    // { jid, t, statuses: [...] }
const updates = await sock.getNewsletterStatusUpdates(jid, { since: 1700000000 })
```

You must be an admin with the `CHANNEL_STATUS_PRODUCER` capability (`sock.newsletterCanPostStatus(jid)` tells you). The status
is acknowledged by the server; its server id (needed for reactions / revoke) arrives in a separate `<status>` stanza, which is
waited for automatically (`resolveServerId: false` skips that).

## Account and chat methods

```ts
await sock.getUsername()                         // { username, state, pin }   (built on tb2's username socket)
await sock.checkUsernameAvailability('alice')    // { available, suggestions, response }
await sock.getUsernames(jid1, jid2)              // [{ jid, username }]
await sock.removeUsername()                      // same as deleteUsername()
await sock.removeUsernamePin()
await sock.fetchAbout('9199xxxxxxxx@s.whatsapp.net')      // { jid, status }
await sock.updateTextStatus('busy', { emoji: '🔥' })      // text: '' clears it
await sock.fetchUserNotices()                    // + updateUserNoticeStage(noticeId, stage)
await sock.fetchOptOutList()                     // + updateOptOut({ jid, category, action })
await sock.fetchPushSettings()
await sock.fetchServerLinkPreview('https://example.com')
await sock.reportSpam(jid, { flow: SPAM_FLOWS.OverflowMenuReport })   // SPAM_FLOWS is exported
await sock.getServerProps({ refresh: true })     // + fetchProps({ full: true })
await sock.checkAccountHealth('9199xxxxxxxx')    // { exists, isBusiness, about, hasProfilePhoto, self: { capped, warned, remaining }, notes }
```

## Message helpers

```ts
await sock.sendHD(jid, { image: { url: './photo.jpg' }, caption: 'HD' })        // SD message + linked HD child (image or video)
await sock.sendImgVid(jid, { image: { url: './a.jpg' }, video: { url: './a.mp4' }, caption: 'motion photo' })
await sock.removeMemberLabel(groupJid)                                           // = updateMemberLabel(groupJid, '')
await sock.resetGroupSenderKey(groupJid)                                         // { jid, cleared, devices } - redistributes the sender key
await sock.groupQuery(jid, 'get', [{ tag: 'query', attrs: { request: 'interactive' } }])   // raw w:g2 IQ, + communityQuery
await sock.executeWMexQuery({ newsletter_id: jid }, queryId, 'xwa2_newsletter_admin')       // raw WMex query
```

## New message content keys

`sock.sendMessage` understands these extra content keys (they are converted into raw proto content, see `src/Extras/modern-messages.ts`):

| Key | Example |
| --- | --- |
| `question` | `{ question: { text: 'Favourite colour?' } }` |
| `questionReply` / `questionResponse` | `{ questionResponse: { key, text: 'blue' } }` |
| `statusQuestionAnswer` / `statusQuoted` / `statusStickerInteraction` / `statusNotification` | status related replies (`key`, `stickerKey`, ...) |
| `comment` | `{ comment: { targetMessageKey: key, content: { text: 'nice' } } }` |
| `statusMention` | `{ statusMention: { key } }` (`group: true` for group statuses) |
| `groupStatusReaction` | `{ groupStatusReaction: { key, text: '🔥' } }` |
| `newsletterAdminInvite` / `newsletterFollowerInvite` | `{ newsletterAdminInvite: { newsletterJid, newsletterName, caption } }` |
| `scheduledCall` / `scheduledCallEdit` | `{ scheduledCall: { scheduledTimestampMs, callType, title } }` |
| `music` | `{ music: { songId, title, author, songUri, artworkUri } }` (uris must be WhatsApp / Meta hosted) |
| `splitPayment` / `splitPaymentUpdate` | `{ splitPayment: { splitId, total: 900, participants: [{ jid, amount: 300 }] } }` |
| `paymentReminder` | `{ paymentReminder: { reminderId, amount: 499, payeeVpa: 'shop@upi' } }` |
| `addYours` | `{ text: 'My turn!', addYours: statusKey }` (also `messageAssociation`) |
| `statusAudience` | `{ text: 'hi', statusAudience: 'Close friends' }` |
| `richLink` | `{ richLink: { url, title, description, image, text } }` - link card with your own title / description / picture |
| `song` | `{ song: { audio, artwork, title, author, url } }` - audio with a music-style card |
| `socialPreview` | `{ text: url, socialPreview: { ... } }` - social post metadata on a link preview (see `SocialMediaPostType`) |
| `statusLinkPreview` | `{ text: url, statusLinkPreview: 1 }` - status link-preview style (non-negative integer) |
| `groupMentions` | `{ text: 'hi', groupMentions: [{ groupJid, groupSubject }] }` |
| `forwardedNewsletter` | `{ text, forwardedNewsletter: { newsletterJid, serverMessageId, newsletterName } }` - "Forwarded from channel" header |
| `newsletterStatus` / `groupStatusAttribution` / `statusAttributions` | decorate a status with a channel / group reshare attribution |

- Money is the **human amount** and the default currency is **INR** for message content (payment, request payment, order, product, catalog create; pass `currency: 'USD'` for another). The standalone `money(amount, currencyCode)` helper keeps upstream behaviour and requires an explicit code, e.g. `money(500, 'INR')`.
- `pollAddOption` and `eventInvite` use `PollAddOptionMessage` / `EventInviteMessage` from this WAProto (found under `proto.Message` or as
  flat `proto.*` classes). The channel-status attribution type 9 is sent as a number.
- `addYours` / `statusAudience` cannot be combined with a key that builds its own message (`question`, `comment`, ...) - an error says so.
- Builders and readers are exported as well: `buildSplitPayment`, `readSplitPayment`, `buildPaymentReminder`, `readPaymentReminder`, `money`,
  `buildMusicMessage`, `readMusicMessage`, `locationSticker`, `channelSticker`, `linkSticker`, `musicSticker`, `messageSticker`,
  `normalizeStickers`, `readStickers`, `encodeScheduledMessage`, `decodeScheduledMessage`, `buildScheduledMsgMetaNode`,
  `buildUnscheduleProtocolMessage`, `isScheduledTimeValid`, `prepareModernMessageContent`.

### Example commands

[`assets/examples/example.js`](../assets/examples/example.js): `!question`, `!comment`, `!addyours`, `!splitpay`, `!remind`, `!hd`, `!motion`, `!health <number>`, `!about <number>`,
`!serverprops`, `!serverlink <url>`, `!nlinfo <channel jid>`, `!nldirectory <text>`, `!nlstatus <channel jid> <text>`, `!resetkey` (group).

# Elaina Baileys 1.4.5 sync

Everything that `@rexxhayanasi/elaina-baileys` 1.4.5 had and this fork did not is now here. Checked by instantiating both sockets: every
`sock.*` method of elaina-baileys exists in this package.

## WhatsApp version and WAProto

- Default WhatsApp Web version was `2.3000.1050764678` at 1.4.5; it is now `2.3000.1051456098` (see *Elaina 1.4.7 follow-up sync*).
- `WAProto/WAProto.proto` was updated from elaina's compiled proto (new messages such as `ChatThemeSetting` wallpapers, split payments,
  `PollAddOptionMessage` updates, `GroupHistoryToggleAction`, `ThreadPinAction`, ... plus the new fields on existing messages) and
  `index.js` / `index.d.ts` were regenerated (`yarn gen:protobuf`; `fix-imports.js` re-attaches the `merge.js` bridge).
- Where elaina and this proto disagree (e.g. `Message.pollResultSnapshotMessageV3` has another tag here) the existing definition was kept.

## New socket config options

| Option | Default | Meaning |
| --- | --- | --- |
| `ackRetryDelayMs` | `750` | base delay between resends after a retryable server nack (multiplied by the attempt) |
| `maxAckRetryCount` | `3` | max resends of one message after retryable nacks (`408`, `429`, `500`, `503`) |
| `outboundResendCache` | in-memory | cache (`get/set/del`) of recently sent messages used for those resends; exposed as `sock.outboundResendCache` |
| `pairingCodeTimeoutMs` | `180000` | how long a requested pairing code stays pending (+ `PAIRING_RESPONSE_GRACE_MS` = 30 s) |
| `maxEventListeners` | `64` | `setMaxListeners` for `sock.ev` |
| `AnchorGuard` / `AnchorGuardConfig` | `false` / `{}` | anti-crash guard, needs the optional `@rexxhayanasi/elaina-anchorguard`; exposed as `sock.anchorGuard` |
| `maxRetryQueueSize` | `64` | backlog cap for retry requests, see *Elaina 1.4.7 follow-up sync* |
| `inlineSenderKeyDistribution` | `true` | embed the SKDM in group messages when a sender key exists |
| `voiceRecognition` | off | `{ enabled: true, transcribe(ctx), allowFromMe?, pttOnly?, maxDuration? }` - transcribe incoming voice notes |

```ts
const sock = makeWASocket({ auth: state, ackRetryDelayMs: 1000, maxAckRetryCount: 2 })
sock.cancelPairingCode()   // abandon a pending pairing code
```

## Core changes

- **Retryable nack resend**: a `408/429/500/503` ack resends the same message (from `outboundResendCache`, falling back to `getMessage`)
  up to `maxAckRetryCount` times.
- **Cached group metadata** is only used when it has participants *and* an `addressingMode` (`isUsableGroupMetadata`); otherwise it is refetched.
- **Sender keys**: only devices that actually received the SKDM are remembered (`pickSenderKeyRecipients` / `commitSenderKeyDelivery`).
- **Edits**: `resolveMessageEditAuthor` maps LID senders/editors to phone numbers before the edit is decrypted.
- **Read mutexes** are reference counted, idle ones are dropped (the transaction mutex stays one per store).
- **Member labels**: `buildMemberLabelMessage(groupJid, label)` (labels are cut at `MEMBER_LABEL_MAX_LENGTH` = 30); an empty label sends `user_delete`.
- **Sync actions**: `GroupHistoryToggleAction` emits `groups.update` with `groupHistoryToggleMode` (`GroupHistoryToggleMode.DEFAULT/ON/OFF`).
- **Helpers**: `LOCATION_BROADCAST_JID` / `isJidLocationBroadcast`, `getPollOptionHash`, `countAuthFileLocks`, `DEFAULT_MAX_EVENT_LISTENERS`,
  `DEFAULT_MAX_MSG_RETRY_COUNT`, `DEFAULT_CACHE_MAX_KEYS`, `RETRYABLE_ACK_CODES`, `ListType`, `StatusFont`, `StatusNotificationType`.
- **Usernames**: `validateUsernameFormat(name)` (returns `{ isValid, errorType }`), `assertUsername`, `displayUsername`, `stripUsernamePrefix`,
  `isUsernamePin`, `UsernameValidationError`, `USERNAME_MIN_LENGTH/MAX_LENGTH/PIN_LENGTH`. (`validateUsername` keeps throwing as before.)

## Ported modules (`src/Extras`)

The table below maps each ported module family to its usage section in this README. The socket wrapper is installed internally; use the resulting `sock` methods rather than calling the wrapper yourself.

| Module / files | Public API or usage example in this README |
| --- | --- |
| `socket.ts` | Socket methods are installed by the library; see [Channel methods](#channel-newsletter-methods), [Account and chat methods](#account-and-chat-methods), and [Message helpers](#message-helpers). |
| `auth-store.ts` | `AuthStore`, `makeAuthStateFromStore` — [Database auth states](#database-auth-states). |
| `store-exports.ts` | `makeInMemoryStore`, `makeOrderedDictionary`, `ObjectRepository` — [Store APIs](#store-apis-at-the-package-root). |
| `use-mongo-auth-state2.ts` | `useMongoAuthState2`, session isolation, `clearAuth()`, `close()` — [MongoDB Auth State 2](#mongodb-auth-state-2-usemongoauthstate2). |
| `use-sqlite-auth-state2.ts` | `useSqliteAuthState2`, `clearAuth()`, owned-connection `close()` — [SQLite Auth State 2](#sqlite-auth-state-2-usesqliteauthstate2). |
| `use-postgres-auth-state.ts`, `use-mysql-auth-state.ts`, `use-redis-auth-state.ts`, `use-nekodb-auth-state.ts` | Optional database auth adapters — [Database auth states](#database-auth-states). |
| `newsletter-extras.ts`, `newsletter-status.ts` | Newsletter admin, directory, followers, insights, status send/reaction/revoke/fetch — [Channel methods](#channel-newsletter-methods) and [Channel statuses](#channel-statuses). |
| `chats-extras.ts` | Username, about, privacy, server properties, account health, spam reporting — [Account and chat methods](#account-and-chat-methods). |
| `messages-extras.ts`, `messages-helpers.ts` | HD/motion media, sender-key reset, native-flow and message helpers — [Message helpers](#message-helpers) and [Native-flow validation](#native-flow-validation-and-group-metadata-guards). |
| `modern-messages.ts` | Question, comment, status, association, music, social preview, split-payment, reminder and other content keys — [New message content keys](#new-message-content-keys). |
| `payment-messages.ts` | Split-payment and payment-reminder builders/readers — [New message content keys](#new-message-content-keys). |
| `scheduled-message.ts` | Scheduled-call content plus scheduled-message encode/decode and validation — [New message content keys](#new-message-content-keys). |
| `status-stickers.ts` | Location/channel/link/music/message annotations and sticker readers — [Status stickers and annotation helpers](#status-stickers-and-annotation-helpers). |
| `group-metadata-cache.ts`, `ttl-cache.ts` | Metadata guards and bounded TTL cache — [Native-flow validation](#native-flow-validation-and-group-metadata-guards) and [TTL cache](#ttl-cache). |
| `sender-key-memory.ts` | Recipient selection and sender-key reset helpers — [Message helpers](#message-helpers). |
| `optional-media.ts` | Lazy optional media dependency loading — [Native-flow validation](#native-flow-validation-and-group-metadata-guards). |
| `native-flow.ts` | Button names/limits and `checkNativeFlowButtons` — [Native-flow validation](#native-flow-validation-and-group-metadata-guards). |
| `html-app.ts`, `html-multiplayer.ts` | HTML size checks, mini-app sending, secure multiplayer prelude — [HTML mini-app validation and multiplayer prelude](#html-mini-app-validation-and-multiplayer-prelude). |
| `link-preview-metadata.ts` | Social preview build/read helpers — [New message content keys](#new-message-content-keys) and [Account and chat methods](#account-and-chat-methods). |
| `voice-recognition.ts` | Opt-in transcription binding and wake phrases — [Voice transcription and wake-phrase events](#voice-transcription-and-wake-phrase-events). |
| `MessageBuilder/` and `MessageBuilder/attach-static-helpers.ts` | `MB`, `MessageBuilder`, `Button`, `ButtonV2`, `AIRich`, `AIRichCarousel`, `Toolkit`, A2UI/Bloks/HTML helpers, static attachment — [MessageBuilder / AIRich](#messagebuilder--airich). |


> These modules are copied from elaina-baileys with only their imports changed and are type-checked loosely (`@ts-nocheck`).
> They are covered by a few unit tests, but **not tested against a live WhatsApp server**.

## MessageBuilder / AIRich

```ts
import { MB, MessageBuilder, AIRich, Button, sendA2UI, sendHtmlApp, sendAIRichMessage, readRichMessage, verifyRichResponseSignature, forwardRichResponse } from '@teamolduser/khichdi'

await new Button(sock).setTitle('Menu').addReply('Ping', 'ping').send(jid)

const rich = new AIRich(sock)
rich.addText('*Report*')
rich.addSection(MB.dividerSection())
rich.addSection(MB.taskSection({ taskId: 'job-1', title: 'Rendering', status: MB.TaskStatus.RUNNING }))
await rich.send(jid)

await sendHtmlApp(sock, jid, '<h1>Hello</h1>', { title: 'Mini app' })

// Elaina-compatible static helper attachment: helpers are available on MB/MessageBuilder.
const map = MB.mapSection({ items: [], queryStatus: 'FETCHED' })
const divider = MessageBuilder.dividerSection()

// Inspect/verify a received signed AI rich response before forwarding it.
const parsedRich = readRichMessage(incomingMessage)
const signature = verifyRichResponseSignature(incomingMessage) // { status: 'passed' } or { status: 'failed', reason }
if (parsedRich && signature.status === 'passed') {
  await forwardRichResponse(sock, jid, incomingMessage)
}
```

- The builder covers tables, code, A2UI cards, HTML mini apps, embedded screens and Meta AI sections (sports, places, quiz, search, ...).
- The Elaina name `Carousel` is **`CarouselV2`** here (the bare name `Carousel` is already a message type, so it is not exported). `CarouselV2`, `AIRichCarousel`, `AIRichCarouselV2` and `MB.Carousel` are all the same class - see [Elaina name compatibility](#elaina-name-compatibility).
- The builder is **licensed separately by its author** - keep the watermark in `src/Extras/MessageBuilder/index.ts` and keep the original watermark and license header in that file.

### AIRich widgets (`addHtmlCard`, `addSelectableText`, `addQuiz`, `addComparisonTable`, `addSports`)

Added from elaina-baileys commit `f025122` ("add the new 2.26.39.3 primitives to MessageBuilder"). Elaina dropped these five methods again in its 15-oct build; they are kept here. They live in `src/Extras/MessageBuilder` next to the other `add*` helpers, each returns the builder, and each also exists as an `...V2` alias (`addQuizV2`, ...). They are experimental, so check that your target clients draw them.

```js
import { AIRich } from '@teamolduser/khichdi'
import makeWASocket, { useMultiFileAuthState } from '@teamolduser/khichdi'

const { state, saveCreds } = await useMultiFileAuthState('./session')
const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)

// Send once the connection is open (connection.update -> connection === 'open').
const jid = '6281234567890@s.whatsapp.net'

await new AIRich(sock)
    .setTitle('Widgets')
    .addHtmlCard('<h1>Hello</h1>', { width: 320, height: 160 })          // GenAIHtmlCardPrimitive
    .addSelectableText('Select me', { selectionId: 'sel-1' })              // GenAISelectableTextPrimitive
    .addQuiz('2 + 2?', ['3', { text: '4', correct: true }], { explanation: 'Basic maths' })
    .addComparisonTable(['Feature', 'A', 'B'], [['Speed', 'fast', 'slow']], { highlightLabel: 'A' })
    .addSports([{ home: 'A', away: 'B' }, { home: 'C', away: 'D' }], { league: 'NBA' })
    .send(jid)
```

The global `MB` works exactly as in elaina-baileys: the builders take the socket as their first argument (`new MB.AIRich(sock)`). On top of that, the socket carries bound versions that add `sock` for you:

```js
import { AIRich, MB } from '@teamolduser/khichdi'

new MB.AIRich(sock)           // 1. as in elaina-baileys: socket as the first argument
new AIRich(sock)              // 2. named import, same thing
new sock.AIRich()             // 3. bound to this socket, no sock argument
sock.MB.AIRich                // 4. same class through sock.MB; sock.MB.sendA2UI(jid, ...) etc. also take no sock
```

`sock.MB` is `MB` with the builder classes (`AIRich`, `Button`, `ButtonV2`, `Carousel`) and the `send*` helpers (`sendA2UI`, `sendA2UIBloks`, `sendAIRichMessage`, ...) bound to that socket; every other member is passed through unchanged. The global `MB.sendA2UI(sock, jid, ...)` keeps its `sock` argument.

| Method | Arguments | Notes |
|---|---|---|
| `addHtmlCard(html, opts)` | `opts`: `mimeType` (`text/html`), `width` (300), `height` (200), `cardType`, `sandbox` | `html` must be a string |
| `addSelectableText(text, opts)` | `opts`: `selectionId` | the text is also sent as the plain submessage |
| `addQuiz(question, options, opts)` | `options`: non-empty array of strings or `{ text, correct }`; `opts`: `explanation` | a string option counts as a wrong answer |
| `addComparisonTable(columns, rows, opts)` | `rows`: arrays (wrapped into `{ cells }`) or row objects; `opts`: `highlightLabel` | |
| `addSports(games, opts)` | `games`: one game or an array; `opts`: `league` (default for each game) | one game uses the `Single` layout, several use `HScroll` |

All five accept `{ id, replace, insertAt }` like the other `add*` methods, and throw a `TypeError` for invalid input. A runnable version is in `assets/examples/airich_widgets.js`.

### Elaina sync notes (30-sep to 21-oct)

- Default WhatsApp Web version was `2.3000.1050764678` here (now `2.3000.1051456098`; `src/Defaults/index.ts`, `src/Utils/generics.ts`, `src/Defaults/baileys-version.json`, `WAProto/WAProto.proto` header).
- Carousel biz node: `shouldIncludeBizBinaryNode` only returns `true` for a carousel when at least one card holds a native flow message, and `getBizBinaryNode` falls back to the mixed native-flow node when only a later card carries the buttons.
- Interactive message headers (`generateWAMessageContent`) and `AIRich` headers no longer send an empty `title` / `subtitle` (`headerText` in `src/Utils/messages.ts`).
- WAProto additions from the 21-oct build: `Conversation.acp2HistoryWithheld`, `DeviceCapabilities.hostWriteMutationSupport`, `HistorySync.favoriteStickers` / `omittedConversations` / `omittedConversationsProvided`, `Message.instantImageMessage`, `MsgOpaqueData.musicData`, `PollAdditionalMetadata.originalOptions`, `SyncActionValue.communityNestingStateAction` / `sharedDeviceSecretAction`, `WebMessageInfo.eventInviteAdditionalMetadata`, plus the types `RecoverableHistoryConversation`, `EventInviteAdditionalMetadata`, `HostWriteMutationSupport`, `MusicData`, `CommunityNestingStateAction` and `SharedDeviceSecretAction`. `Message.requestLocationMessage` (136) / `requestLocationUpdateMessage` (138) are included too, but elaina references their message types without ever defining them, so here `Message.RequestLocationMessage` and `Message.RequestLocationUpdateMessage` are empty placeholder messages: they encode and decode, and any real contents WhatsApp sends are kept as unknown fields until the real definitions are known. The generated `WAProto/index.js` / `index.d.ts` were patched by hand for these additions; `yarn gen:protobuf` regenerates them from `WAProto/WAProto.proto`.
- `BotModeSelectionMetadata.BotUserSelectionMode` uses the latest names `DEFAULT_MODE` (0) and `THINK_HARD_MODE` (1) in `WAProto/index.js`, `index.d.ts`, `WAProto.proto` and the `BotMetadata` sub-proto (they were `UNKNOWN_MODE` / `REASONING_MODE`).
- `assets/examples/waproto_additions.js` round-trips the new WAProto fields locally (no WhatsApp connection) and prints the default WhatsApp Web version, which is a quick check after `yarn build`.
- `libsignal` stays on `@teamolduser/libsignal@1.0.1`; elaina's switch to the registry `libsignal@^6.0.0` was not adopted.
- `.github/workflows/auto-update.yml` follows elaina's 21-oct flow (manual runs publish only with `publish: true`) but uses yarn, `yarn update:version`, and this package name; the proto refresh stays in `update-proto.yml`.
- `sock.MB` and `sock.AIRich` are attached to the socket (`src/Extras/socket.ts`) and bound to it, so they need no `sock` argument. The global `MB` is unchanged from elaina-baileys (`new MB.AIRich(sock)`).
- ffmpeg: VoIP audio/video feeders and media conversion now spawn the bundled `ffmpeg-static` binary when it exists (`src/Utils/ffmpeg-path.ts`), and fall back to `ffmpeg` on PATH. `package.json` allows only the `ffmpeg-static` install script to run (`dependenciesMeta`), so `yarn install` downloads its binary even when Yarn disables dependency build scripts by default. If it was installed before this change, run `yarn rebuild ffmpeg-static` once; no system ffmpeg or PATH change is needed.
- Comparison against elaina-baileys 1.4.7 (exports, socket methods and behaviour): every socket method and export of elaina exists here (only `Carousel` is named `CarouselV2`, see above). Differences that were found and fixed: `sock.fetchNewChatMessageCap()` now sends the real query type `INDIVIDUAL_NEW_CHAT_THREAD` with id `27910975521856601` and returns the parsed object (`status`, `capped`, `warned`, `unlimited`, `remaining`, ...; see [Account health signals](#%EF%B8%8F-account-health-signals)); `normalizeMessageContent` unwraps all 32 `FUTURE_PROOF_MESSAGE_KEYS` instead of 11; a `quoted` message without readable content is sent without the quote (with a warning) instead of throwing; `requestPairingCode` validates the phone number format and strips punctuation; the `wa:update`, `wa:diff`, `audit:apk`, `verify:proto`, `verify:mex`, `fetch:bundle`, `check:proto`, `sync:proto`, `test:pairing` and `proto:update` npm scripts are wired and adapted to the TypeScript layout (see [Updating the WhatsApp Web version](#-updating-the-whatsapp-web-version)).
- Also taken from elaina 1.4.7: the persisted-query ids and paths of the core newsletter operations in `src/Types/Mex.ts` (`CREATE`, `METADATA`, `SUBSCRIBERS`/`FOLLOWERS`, `SUBSCRIBED`, `ADMIN_COUNT`, `CHANGE_OWNER`, `DEMOTE` and the `xwa2_newsletter_admin_demote` path) together with their call shapes: `newsletterSubscribers()` now returns the follower list (the count is `subscribers` of `newsletterMetadata()`), `newsletterMetadata()` and `newsletterSubscribed()` take the optional switches, `newsletterMute()` / `newsletterUnmute()` go through the user setting, and `newsletterUpdate()` no longer overwrites an update's own `settings` with `null`. `requestPairingCode` rejects an answer that carries no `link_code_pairing_ref` ("accepted without registering it") instead of saving `creds.me`; the pairing tests' server replies now include that reference like the real server's. Ack error `475` raises `message-capping.update`; `NACK_REASONS` gained `StaleGroupAddressingMode` (421) and `NewChatMessagesCapped` (475); 1:1 messages that carry a message secret get the recipient `deviceListMetadata`; `executeWMexQuery` errors name the query and carry the variables that were sent; `isValidUsername` / `validateUsername` follow WhatsApp's real username rules (3-35 characters, `_` allowed at the edges, at least one letter, no leading/trailing/double `.`, no reserved words or domain endings).
- Kept as Anya's own, because it is the better of the two: `fetchLatestBaileysVersion` (live version from wppconnect with a fallback, where elaina reads its own repository's `Defaults/index.js` by line number), `makeNewsletterStatus*` (thin aliases of one shared `makeNewsletterStatusExtras`), `useMongoAuthState` next to elaina's `useMongoAuthState2`, and `downloadMediaMessage`'s handling of Boom status codes. Whether the newsletter ids above are still served can be checked at any time with `npm run verify:mex`.
- Tests: `src/__tests__/Extras/airich-widgets.test.ts` and the extra cases in `src/__tests__/binary/carousel-biz-node.test.ts`.

### A2UI cards and AIRichMessage

Synced from the elaina-baileys 15-oct / 21-oct docs. The render notes below are elaina's findings from testing against real clients; they have not been re-verified for this package.

There are two A2UI payload shapes, and the difference matters:

| Shape | `data` content | Evidence |
|---|---|---|
| Ready-made element | `{"type":"info_card", ...}` and `{"type":"list_card", ...}` | Android knows exactly these two kinds, and WA Web's `a2ui_supported_elements` AB prop lists `"info_card, list_card"` |
| `createSurface` tree | `{version, createSurface:{surfaceId, root, components}}` | WA Web debug fixture; the renderer is lazy-loaded, so it is not verified from the bundle |

```js
import { MB } from '@teamolduser/khichdi'
import makeWASocket, { useMultiFileAuthState } from '@teamolduser/khichdi'

const { state, saveCreds } = await useMultiFileAuthState('./session')
const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)

// Send once the connection is open (connection.update -> connection === 'open').
const jid = '6281234567890@s.whatsapp.net'

// Ready-made element: the safest path, because Android only draws info_card and list_card.
await MB.sendA2UI(sock, jid, [], {
    type: 'im_a2ui',
    uuid: crypto.randomUUID(),
    fallback: 'MENU\nPick a category below.',
    data: MB.a2uiInfoCard({ title: 'MENU', body: 'Pick a category below.' })
})

// Same components tree through a rich response (AIRich + bloksSection).
await MB.sendA2UIBloks(sock, jid, [
    MB.a2uiColumn('root', ['img', 't1']),
    MB.a2uiImage('img', 'https://example.com/cover.jpg'),
    MB.a2uiText('t1', 'Hello')
], { uuid: crypto.randomUUID() })
```

- `a2uiInfoCard` / `a2uiListCard` build the element objects; `sendA2UI` and `sendA2UIBloks` both accept any element through `data`.
- `sendA2UIBloks` takes the same `components` tree as `sendA2UI` (raw `data` objects included). `buildA2UISection(components, options)` returns just the section if you want to assemble an `AIRich` yourself.
- `a2uiSurface` writes `root` and no longer adds `catalogId` / `sendDataModel` unless you pass them. When no `fallback` is given, `a2uiFallback` derives one from the card text.

> [!WARNING]
> Per elaina's testing, **a regular account cannot get an A2UI card drawn**, and this is not a payload bug. `sendA2UI` only shows the `fallback` text, and `sendA2UIBloks` shows an empty bubble. The WA Web client gates both: `bloksWidget` cards need `im_a2ui_require_bot_attribution` (default true) to be off or the message to be a 1P biz-bot message, and `WebMessageInfo.is1PBizBotMessage` is set by the server, so a sender cannot fill it. `FOABloksPrimitive` needs the `foABloksNodeRenderer`, which is only enabled behind a gatekeeper. Treat both helpers as tools to verify the payload shape, not as a way to get a rendered card out of a normal account.

`AIRichMessage` builds a full rich response, including the submessages and forwarding context the official generator stamps (`WAWebGenerateRichResponseMessageProto`). `sendAIRichMessage(sock, jid, options)` accepts `sections`, `text`, `nativeFlow` and `submessages` together:

```js
await MB.sendAIRichMessage(sock, jid, {
    text: 'Hello from AIRichMessage',
    submessages: [
        MB.AIRichMessage.inlineImage({ previewUrl: 'https://x/y.jpg', highResUrl: 'https://x/y-hi.jpg' }),
        MB.AIRichMessage.table({ rows: [{ items: ['Price', '10'], isHeading: true }] })
    ]
})
```

- `AIRichMessage.text`, `inlineImage`, `table` and `contentItems` are submessage factories; `AIRichMessage.textSection` and `nativeFlowSection` are section factories. `AIRichMessage.submessage(kind, payload)` picks a factory from `AI_RICH_SUBMESSAGE_KINDS` (`text`, `inline_image`, `table`, `content_items`).
- The forwarding context set by `AIRich.build` includes `botMessageSharingInfo` with `botEntryPointOrigin: 31` (`META_AI_FORWARD`) and a `forwardScore` equal to `forwardingScore`; both can be turned off with the `messageSharing` / `forwarded` options.
- `AIRich.addSubmessage` works without a section, so a submessage can be attached to a message whose sections are empty.
- `FOABloksPrimitive` now has a factory, `bloksSection`.

### Button label and payload forms

All forms below produce the same wire payload. The display-text aliases `display_text`, `text`, `displayText`, `displaytext` and
`buttonText` (string or `{ displayText }`) are accepted, and an already serialized `buttonParamsJson` string is kept byte-for-byte.

```ts
// Native flow button builder (interactiveMessage)
new Button(sock)
  .addButton('quick_reply', { text: 'Hi', id: '1' })                    // -> { text: 'Hi', id: '1', display_text: 'Hi' }
  .addButton('cta_url', JSON.stringify({ display_text: 'Site', url: 'https://example.com' })) // kept as is
  .addButton({ name: 'quick_reply', buttonParamsJson: { displayText: 'Yes', id: 'y' } })      // object form
  .addReply('Direct', '2')

// Legacy buttons builder (buttonsMessage)
new ButtonV2(sock)
  .addButton('Yes', 'y')                                    // addButton(label, id)
  .addButton({ text: 'No', id: 'n' })                       // object form: text | display_text | displayText, id | buttonId | button_id
  .addRawButton({ buttonId: 'm', text: 'Maybe', type: 1 })  // string buttonText / aliases become { displayText }
```

- `Button.addButton` throws a `TypeError` when no native flow button name is given.
- `ButtonV2.addButton({ id })` without any label falls back to an empty label.

## Additional ported utilities

### TTL cache

`TTLCache` is a bounded LRU cache with optional default TTL in seconds and per-entry TTL overrides:

```ts
import { TTLCache } from '@teamolduser/khichdi'

const cache = new TTLCache({ stdTTL: 60, maxKeys: 500 })
cache.set('group:123@g.us', { subject: 'Example' })
cache.set('temporary-token', 'abc', 5) // expires after about 5 seconds

const metadata = cache.get('group:123@g.us')
const many = cache.mget(['group:123@g.us', 'missing'])
console.log(cache.getStats()) // hits, misses, keys
cache.del('temporary-token')
// cache.close() clears the in-memory entries; it does not persist them.
```

### HTML mini-app validation and multiplayer prelude

The HTML app helpers validate the HTML payload against WhatsApp's size and WebView constraints before sending. Embed required assets as data URIs; remote subresources and ordinary HTTP requests are not available in the opaque app context.

```ts
import { checkHtmlApp, sendHtmlApp, withHtmlMultiplayer } from '@teamolduser/khichdi'

const html = '<!doctype html><html><body><h1>Hello from WhatsApp</h1></body></html>'
const report = checkHtmlApp(html, { height: 320 })
if (!report.ok) throw new Error(report.problems.join('; '))
console.log(report.bytes, report.wireBytes, report.warnings)
await sendHtmlApp(sock, jid, html, { title: 'Mini app', height: 320 })

// For a multiplayer page, supply a real secure WebSocket endpoint and a room id.
// The returned HTML includes a small window.room API (send/on/close).
const multiplayerHtml = withHtmlMultiplayer(html, {
  url: 'wss://your-game.example/ws',
  room: 'room-42',
  seat: 'player-1'
})
await sendHtmlApp(sock, jid, multiplayerHtml, { title: 'Multiplayer demo', height: 420 })
```

The multiplayer helper only injects client-side connection code; you must operate the `wss://` server yourself. Do not put credentials or secrets in the HTML payload.

### Voice transcription and wake-phrase events

`bindVoiceRecognition` is an opt-in event binding. Supply your own transcription provider—the library downloads eligible incoming voice notes and passes the audio buffer to your callback. It does not bundle a speech-to-text service.

```ts
import { bindVoiceRecognition } from '@teamolduser/khichdi'

const unbindVoice = bindVoiceRecognition(sock, {
  getMessage: store.getMessage,
  voiceRecognition: {
    enabled: true,
    pttOnly: true,
    maxDuration: 60,
    maxBytes: 16 * 1024 * 1024,
    wakePhrases: ['hey anya', 'okay anya'],
    transcribe: async ({ buffer, mimetype }) => {
      // Call your chosen speech-to-text service here.
      // Return a string or { text: 'recognized words' }.
      return await yourTranscriptionFunction(buffer, mimetype)
    }
  }
})

sock.ev.on('voice.transcription', event => {
  console.log('Transcript:', event.transcript)
})
sock.ev.on('voice.command', event => {
  console.log('Activation:', event.activation, 'Command:', event.commandText)
})

// When shutting down or disabling this feature:
unbindVoice()
```

The `transcribe` callback above is an application-provided placeholder, not a built-in function. Configure access controls and size/duration limits before enabling transcription in groups.

Runnable example: `[`assets/examples/voice_recognition.js`](../assets/examples/voice_recognition.js)`.

### Status stickers and annotation helpers

The port exports helpers to build supported interactive annotations for location, newsletter, link, music, and embedded-message stickers. The coordinates are fractions of the media dimensions (0–1), not pixels:

```ts
import { stickerArea, locationSticker, channelSticker, linkSticker, messageSticker, readStickers } from '@teamolduser/khichdi'

const area = stickerArea({ x: 0.1, y: 0.1, width: 0.3, height: 0.2 })
const locationAnnotation = locationSticker({ latitude: 37.7749, longitude: -122.4194, name: 'San Francisco', area: { x: 0.1, y: 0.1, width: 0.3, height: 0.2 } })
const channelAnnotation = channelSticker({ jid: '120363xxxxxxxxxxxx@newsletter', name: 'Updates', serverMessageId: 150 })
const linkAnnotation = linkSticker({ url: 'https://example.com', title: 'Open site' })
const embeddedAnnotation = messageSticker({ message: { conversation: 'Quoted content' } })

// Inspect annotations already present on an incoming image/video message:
const annotations = readStickers(incomingMessage.message)
```

Music annotations and standalone music messages:

```ts
import { musicSticker, buildMusicMessage, readMusicMessage } from '@teamolduser/khichdi'

// A music annotation needs a songId or a mediaId (both come from the Meta music catalog).
const musicAnnotation = musicSticker({
  songId: '1234567890',
  title: 'Song name',
  author: 'Artist',
  startTimeMs: 0,
  durationMs: 15000,
  area: { x: 0.3, y: 0.75, width: 0.4, height: 0.15 }
})

// songUri / artworkUri must be hosted on a WhatsApp, Facebook or Instagram host;
// any other host throws, because the client draws nothing for it.
const musicMessage = buildMusicMessage({
  songId: '1234567890',
  title: 'Song name',
  author: 'Artist',
  songUri: 'https://mmg.whatsapp.net/v/t62.0000-0/song.mp4',
  artworkUri: 'https://mmg.whatsapp.net/v/t62.0000-0/artwork.jpg'
})
console.log(readMusicMessage({ musicMessage }))
```

Runnable example: `[`assets/examples/status_stickers.js`](../assets/examples/status_stickers.js)`.

These helpers produce/parse annotation data; attach it only through a message shape supported by the target WhatsApp client and test on the client versions you intend to support. They do not upload media or guarantee server-side acceptance by themselves.

### Social/video link-preview metadata

The port provides explicit builders/readers for the fork's social-video preview metadata. Duration values are seconds, not milliseconds.

```ts
import { buildSocialPreview, readSocialPreview, videoEndCard, SocialMediaPostType } from '@teamolduser/khichdi'

const preview = buildSocialPreview({
  postType: SocialMediaPostType.REEL,
  videoUrl: 'https://media.example/video.mp4',
  videoCaption: 'Demo clip',
  durationSeconds: 42,
  muted: true,
  endCards: [videoEndCard({ username: 'example', caption: 'More clips', thumbnailUrl: 'https://example.com/thumb.jpg' })]
})

// `preview` is metadata to combine with the corresponding supported message content.
// On an incoming message, readSocialPreview accepts either WAMessage or its `.message` payload.
const parsedPreview = readSocialPreview(incomingMessage)
```

`buildSocialPreview` only constructs metadata; it does not download or host the media. Supply URLs/assets that your target client and the relevant WhatsApp message type can actually access.

### Scheduled-message protocol helpers

For applications that need the low-level conditional-reveal payload format, the exported helpers can encode and decode a protobuf message. This is a protocol-level building block, not a general-purpose job queue or a replacement for a durable scheduler.

```ts
import { proto, encodeScheduledMessage, decodeScheduledMessage, isScheduledTimeValid } from '@teamolduser/khichdi'

const scheduledAtSeconds = Math.floor(Date.now() / 1000) + 60 * 10
if (!isScheduledTimeValid(scheduledAtSeconds)) {
  throw new Error('The requested time is outside the supported scheduling window')
}

const original = { conversation: 'This content is revealed later' }
const encoded = encodeScheduledMessage(original)
// Persist encoded.revealKey and encoded.revealKeyId securely with the schedule metadata.
const decoded = decodeScheduledMessage(encoded.message, encoded.revealKey)
console.log(proto.Message.toObject(decoded), encoded.revealKeyId)
```

Do not log or expose `revealKey`; anyone holding it can decrypt the payload. The socket protocol metadata helpers (`buildScheduledMsgMetaNode`, `buildUnscheduleProtocolMessage`) are low-level primitives and should only be used with the matching protocol flow.

Runnable example: `[`assets/examples/scheduled_message.js`](../assets/examples/scheduled_message.js)`.

### Optional media dependencies

```ts
import { hasOptionalMedia, loadSharp, loadFfmpeg } from '@teamolduser/khichdi'

if (await hasOptionalMedia('sharp')) {
  const sharp = await loadSharp()
  // Use sharp for image transforms only in the code path that needs it.
}
if (await hasOptionalMedia('fluent-ffmpeg')) {
  const ffmpeg = await loadFfmpeg()
  // FFmpeg operations also require a system FFmpeg binary.
}
```

These modules are loaded lazily. Install optional packages only when the related feature is used; the existence of a Node package alone does not guarantee that a system codec/binary is installed.

### Native-flow validation and group metadata guards

```ts
import { checkNativeFlowButtons, isUsableGroupMetadata, describeUnusableGroupMetadata } from '@teamolduser/khichdi'

const result = checkNativeFlowButtons([
  { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: 'Hello', id: 'hello' }) }
])
console.log(result)

const metadata = await sock.groupMetadata(groupJid)
if (!isUsableGroupMetadata(metadata)) {
  console.warn(describeUnusableGroupMetadata(metadata))
  // Refresh/retry metadata rather than assuming participants are complete.
}
```

The validators help detect malformed or incomplete input; they do not override WhatsApp's server-side restrictions. Optional media libraries are loaded on demand: install `sharp` or another supported image library only if you use the related image-processing feature, and install `fluent-ffmpeg` plus a system FFmpeg binary for FFmpeg-dependent operations.

## Unified VoIP API

Anya and Elaina call features are exposed through **one `voip` client**. No engine-selection option is required: the method you invoke automatically selects the internal signaling engine. The merged implementation in `src/Voip/` is the only VoIP source in this tree.

```ts
import makeWASocket from '@teamolduser/khichdi'

const sock = makeWASocket({ auth: state })
const voip = await sock.makeVoipClient()

// Anya multi-call API
const call = await voip.initiateCall('15551234567', {
  audioSource: './audio.mp3',
  durationMs: 60_000
})
const activeCalls = await voip.getActiveCalls()

// Elaina media/group-call API is available on the same client.
// First end the previous call before switching internal signaling engines.
// const mediaCall = await voip.call('15551234567', { audioSource: './audio.mp3' })
// mediaCall.enqueue('./next-track.mp3')

// Alternative: import { makeVoipClient } and use the top-level factory:
// const socketVoip = await makeVoipClient(sock)
```

The same client exposes `initiateCall()`, `initiateCalls()`, `callMany()`, `acceptCall()`, `rejectCall()`, `call()`, `callGroup()`, `joinGroupCall()`, `getActiveCalls()`, `getCall()`, `getActiveCallCount()`, `endCall()`, `endAllCalls()`, `setOptions()`, `resetCallState()`, and `disconnect()`. The call object includes methods appropriate to the call-creation API: Anya calls expose incoming-call lifecycle and video controls; Elaina calls expose audio/video playlists and screen-sharing controls.

**Safety note:** Both original engines own WhatsApp signaling state, so they cannot safely manage active calls at the same time on one socket. The unified client switches automatically only when the previous engine has no active calls; it throws a clear error if a switch is attempted while a call is active. Do not start direct `sock.initiateCall()` calls while an Elaina media call is active. See [the complete VoIP API guide](en/voip.md).

## In-app HTML webview (`webView`)

One function: hand it the socket, the jid and the HTML, it sends the page. Nothing else — no markup helpers, no
validation layer, no height injection. The HTML goes out exactly as you wrote it.

```ts
import { webView } from '@teamolduser/khichdi'

const { messageId } = await webView(sock, jid, {
    html: page,                 // your full HTML document, sent byte-for-byte
    title: 'Order status',      // optional: disclaimer text + notification preview
    label: 'tap to open',       // optional: preview line on the card
    forwarded: false            // optional: no "Forwarded" badge
})
```

| Option | Meaning |
| --- | --- |
| `html` | the page — required, passed through untouched |
| `title` | `messageDisclaimerText` + notification preview |
| `label` | the submessage preview on the card |
| `forwarded` | `true` (default) = Meta-AI forward styling, `false` = clean origin |
| `quoted` | quote an existing message |
| `messageId` | reuse a specific id instead of generating one |

`web` and `sendHtmlWebview` are aliases of the same function — `web(sock, jid, { html })` works exactly the same, and
code written against the earlier name keeps working.

Two stanzas go out and both are needed: the `botForwardedMessage` rich response, then a `protocolMessage` **type-14
edit** of that same message id. The second is what makes the client render the page — send only the first and the card
never opens.

Validation is not done here. If you want a page checked before sending, run your own check first — this function sends
what you give it.

## Rolling out the risky divergences safely

This package carries fixes upstream has not merged. Two of them sit on the connection path, so they are the first things
to watch when you deploy. One is now switchable without a code change:

```js
const sock = makeWASocket({
  auth: state,
  // default: false — this package's behaviour, from upstream PR #2682 (closed stale, never merged)
  // true: exactly what WhiskeySockets sends today, for an A/B on one account
  passiveLogin: true
})
```

If pairing or reconnect starts failing with **428** right after the handshake, flip this first — it isolates the one
wire difference between this package and upstream. Registration always sends `passive: false` either way.

Watch these paths after a deploy:

| Change | Symptom if it is wrong |
|---|---|
| `passiveLogin` (#2682) | 428 within a second of connecting, before any QR |
| status update via `w:mex` (#2755) | `sock.sendMessage(statusJid, …)` hangs or throws |
| LID→PN recovery (#2744) | messages from LID-addressed contacts arrive with a `@lid` sender you cannot resolve |
| ack stanza (#2749) | repeated re-delivery of the same inbound message |

Roll back by pinning the previous release, not by patching individual files.

### Testing those four paths on a real account

`scripts/live-check.mjs` runs all four checks against your own number and prints PASS / FAIL / SKIP per path — handshake
and pairing, inbound message and ack, LID senders, status update. Nothing it does is destructive: it messages yourself
and posts a status only you can see.

```bash
npm run build
ANOTHER_AUTH_DIR=./auth-live node scripts/live-check.mjs        # all four
ANOTHER_AUTH_DIR=./auth-live node scripts/live-check.mjs --check 1
ANOTHER_PASSIVE=true ANOTHER_AUTH_DIR=./auth-live node scripts/live-check.mjs --check 1   # upstream's passive:true
```

Step-by-step instructions, including what each failure means: [docs/live-test.md](live-test.md).

## Node floor

One file, one floor:

| File | Floor | Runs |
| --- | --- | --- |
| `engine-requirements.js` | **Node 24+, Yarn 4.19+** | `preinstall` and `npm run check:engine` |

It folds in the two upstream floors (WhiskeySockets' and elaina-baileys', both Node 20+) as comments, and enforces this
package's own: Node 24 is the first release with a stable `node:sqlite`, and `better-sqlite3` ^13 — imported by the
SQLite auth state and the Framework store — is built against the same ABI.

## Tests and CI

```bash
npm run test2      # the unit suite (node --test, test/*.test.js) — this is the one CI runs
npm run test:e2e2  # transport smoke test against a local WebSocket endpoint — also in CI
npm test           # the older jest run over src/__tests__ (TypeScript)
npm run test:e2e   # the older jest e2e suite (src/__tests__/e2e, needs a mock server)
```

`npm run test2` and `npm run test:e2e2` need a build first (`npm run build`). The e2e suite needs no credentials and no
network: it starts a local `ws` server, connects a real socket to it and asserts the socket reaches
`connection: 'connecting'` and shuts down. Set `SOCKET_URL` to point it at a mock WhatsApp server if you have one.

CI runs the same two commands (`.github/workflows/test.yml`, `.github/workflows/e2e.yml`) plus lint. The `Verify`
workflow keeps only the scheduled client-revision check; run the parity audit by hand when you touch a ported module:

```bash
node scripts/audit-elaina-parity.mjs /path/to/elaina-baileys
node scripts/check-revision.mjs          # --fix rewrites the pinned revision
```

Security reports: see [`SECURITY.md`](../SECURITY.md).

## Proto field aliases (old names kept)

Four WAProto fields carry elaina's spelling so the generated types match the wire schema. The names this package used
before still work — each is a getter/setter on the generated prototype, so it reads and writes the same slot. One
field, two names; nothing is duplicated on the wire.

| Old name (still works) | Current name | Message | # |
| --- | --- | --- | --- |
| `oldestMessageTimestamp` | `oldestMessageTimestampInWindow` | `Message.MessageHistoryMetadata` | 2 |
| `hideVoterNames` | `hideParticipantName` | `Message.PollCreationMessage` | 10 |
| `deviceID` | `deviceId` | `SyncActionValue.AgentAction` | 2 |
| `deviceAgentID` | `deviceAgentId` | `SyncActionValue.ChatAssignmentAction` | 1 |

```js
const poll = proto.Message.PollCreationMessage.create({})
poll.hideVoterNames = true            // old name
poll.hideParticipantName              // true  — same field
proto.Message.PollCreationMessage.toObject(poll)   // { hideParticipantName: true }
```

The aliases are installed by `src/Utils/proto-compat.ts` at load time and covered by `test/proto-field-aliases.test.js`.

## VoIP diagnostics and call timelines

Ported from innovatorssoft/baileys. One shared instance records a bounded per-call timeline and redacts anything that
looks like key material before it reaches a log line.

```ts
import { voipDiagnostics, VoipDiagnostics, sanitizeJid, summarizeNode } from '@teamolduser/khichdi'

// one shared instance; pass your pino logger so lines go wherever the rest of your logs go
voipDiagnostics.setLogger(logger)
voipDiagnostics.setDiagnosticMode(true)   // elevates debug -> info in production

voipDiagnostics.log({
    component: 'Signaling',
    event: 'offer_received',
    callId,
    jid: peerJid,
    data: { retry: 2, enc: 'never logged' }   // enc comes out as [REDACTED]
})

// reconstruct a failed call
console.log(voipDiagnostics.formatTimeline(callId))
```

| Export | What it does |
| --- | --- |
| `voipDiagnostics` | shared `VoipDiagnostics` instance (one per process, across module copies) |
| `new VoipDiagnostics(logger, { diagnostic, logFile })` | your own instance; `logFile` is opt-in — nothing is written to disk unless you name a file |
| `CallTimelineStore` | the bounded timeline on its own (`maxEntriesPerCall`, `maxCalls`, `ttlMs`) |
| `sanitizeJid` / `summarizeAttrs` / `summarizeNode` | redaction helpers, usable in your own logging |

`CallSession` is the innovatorssoft name for the call object this package exposes as `ActiveCall`; both names are
exported from the package root.

## Elaina name compatibility

Names from `@rexxhayanasi/elaina-baileys` are available here; a few have a different name because tb2 already uses the original one.

| Elaina name | Use this | Notes |
| --- | --- | --- |
| `Carousel` (AIRich carousel builder) | **`CarouselV2`** | same class as `AIRichCarousel` and `MB.Carousel`; the bare `Carousel` is not exported (it is already a message type here) |
| `ActiveCall` | `ActiveCall` | call object of the unified VoIP client (`EventEmitter`) |
| `VoipClient` | `VoipClient` | separate-session client; prefer `sock.makeVoipClient()` on an existing socket |
| `AudioFeeder`, `VideoFeeder`, `VIDEO_FORMAT_I420` | same names | ffmpeg audio / video feeders and the I420 format constant (`0`) |
| `MB`, `MessageBuilder` | `MB`, `MessageBuilder` (alias `MBV2`, `MessageBuilderV2`) | `MB` carries all builder helpers as members (`MB.dividerSection()`, `MB.TaskStatus`, ...) |
| `VERSION` (builder version) | `MESSAGE_BUILDER_VERSION_V2` | |
| every other Elaina builder / section / constant | same name, plus an explicit **`...V2`** alias | e.g. `TaskStatus` / `TaskStatusV2` |

```ts
import { CarouselV2, AIRichCarousel, MB, VoipClient, ActiveCall, AudioFeeder, VideoFeeder, VIDEO_FORMAT_I420 } from '@teamolduser/khichdi'

CarouselV2 === AIRichCarousel   // true
MB.Carousel === CarouselV2      // true
```

- The `V2` aliases (222) are exported from `src/Extras/v2.ts` and re-exported through `src/Extras/index.ts`; they are the same functions / classes as the original names. The complete list is in [`docs/elaina-interactive-apis-v2.md`](elaina-interactive-apis-v2.md).
- Do not run two VoIP clients on one socket: both signaling engines own the call state.

## Elaina 1.4.7 follow-up sync

Gaps found by diffing `@rexxhayanasi/elaina-baileys` 1.4.7 against this fork. Everything is patched into the `.ts` sources (no compiled JS copied).

### WhatsApp version

Default WhatsApp Web version is now `2.3000.1051456098` (`src/Defaults/index.ts`, `src/Utils/generics.ts`, `src/Defaults/baileys-version.json`).
`WAProto/WAProto.proto`, `index.js` and `index.d.ts` were regenerated too, see *WAProto sync* below.

### New socket config options

| Option | Default | Meaning |
| --- | --- | --- |
| `maxRetryQueueSize` | `64` | backlog cap for retry requests: when this many messages are already queued behind the one being decrypted (messages are handled one at a time), an undecryptable message is acked without a retry request (`UnhandledError` nack, no nack for status), so a flood cannot trigger a retry storm |
| `inlineSenderKeyDistribution` | `true` | embed the sender key distribution message inside group messages when a sender key already exists; set `false` to turn it off |

```ts
const sock = makeWASocket({
	auth: state,
	maxRetryQueueSize: 32,
	inlineSenderKeyDistribution: false
})
```

### Automatic stanza changes (no API)

- `pinInChatMessage`, `keepInChatMessage` and `reactionMessage` now also send `<meta content_type="add_on"/>`.
- `decrypt-fail="hide"` is now set for pin, keep, reaction, member label (`protocolMessage.memberLabel`), edit and `mediaNotifyMessage`.

### Channel (newsletter) additions

```ts
// admin profile changed (xwa2_notify_newsletter_on_admin_metadata_update)
sock.ev.on('newsletter-admin-profile.update', ({ id, adminProfile }) => {
	// adminProfile: { id, name, pictureId, pictureDirectPath } | null
	console.log(id, adminProfile?.name)
})

// mex notifications this library does not model are no longer dropped
sock.ev.on('mex.notification', ({ operation, data }) => console.log(operation, data))

// live channel messages now carry the <meta> info and the sender flag
sock.ev.on('messages.upsert', ({ messages }) => {
	for (const m of messages) {
		if (!m.key.remoteJid?.endsWith('@newsletter')) continue
		// { adminProfile?, paidPartnership?, aiContent?, editTimestamp?, originalTimestamp? }
		console.log((m as any).newsletterMeta, m.pushName) // pushName falls back to the admin profile name
		if (m.key.isNewsletterSender) console.log('sent by this account') // key.fromMe is true as well
	}
})
```

`NotificationNewsletterPaidPartnershipUpdate` is handled like `NotificationNewsletterPaidPartnership`.
`extractNewsletterMessageMeta` moved to `src/Utils/newsletter-meta.ts` and is still exported from `src/Extras/newsletter-extras.ts`.

### Polls: `hideVoter`, `endDate`, `canAddOption`

`hideVoter` is an alias of `hideVoterNames`. Any of `hideVoterNames` / `hideVoter`, `endDate` or `canAddOption` makes the poll use the V6 format.

```ts
await sock.sendMessage(jid, {
	poll: {
		name: 'Lunch?',
		values: ['Pizza', 'Sushi'],
		selectableCount: 1,
		hideVoter: true,                              // = hideVoterNames
		endDate: new Date(Date.now() + 24 * 3600e3),  // voting closes
		canAddOption: true                            // members may add options
	}
})
```

| Poll | Format |
| --- | --- |
| plain, `selectableCount: 1` | `pollCreationMessageV3` |
| plain, `selectableCount > 1` | `pollCreationMessage` |
| `hideVoter` / `hideVoterNames`, `endDate` or `canAddOption` | `pollCreationMessageV6` |
| `toAnnouncementGroup` (without `hideVoterNames`) | `pollCreationMessageV2` |
| option images | `pollCreationMessageV3` |
| `pollType: 1` (quiz) | `pollCreationMessageV5` |

### Browser / platform

`Browsers.appropriate()` now has explicit `cygwin` and `netbsd` entries; both still resolve to `Unknown OS` as before (no behaviour change, the map is just complete).

### Extra scripts

Elaina's variants of scripts that already existed here are added with a `2` suffix (the originals are unchanged):

| Script | Runs |
| --- | --- |
| `yarn test2` | `node --test "test/*.test.js"` |
| `yarn update:version2` | `node ./script/updatewa.js` |
| `yarn build:docs2` | `node ./script/apiref.js site-api.json && node ./script/builddocs.js site` |
| `yarn verify:assets2` | `node ./script/verifyassets.js` |
| `yarn proto:update2` | `sync:proto` -> `verify:proto` -> `verify:mex` -> `wa:update --apply --keep 2` -> `update:version2` |

> `verify:assets2` and `build:docs2` work in this layout. `build:docs2` writes `site-api.json` and `site/` (269 socket members, 20 pages) from the built `lib/*.d.ts`, `docs/meta.json` and `docs/assets/`; both outputs are git-ignored. `yarn build:docs` (typedoc) is unchanged.
> `update:version2` / `proto:update2` need the network and were not run.

`test2` runs the ported node tests against the built `lib/`, so run `yarn build` first. Elaina's content keys (`splitPayment`, `music`, `richLink`, ...) are rewritten by
`preparePortedMessageContent` before `generateWAMessageContent`, exactly as `sock.sendMessage` does, through `test/ported-helpers.js`.
Result: 77 tests, 74 pass, 0 fail, 3 skipped (about 10 s). The skips are listed under *Tests that differ on purpose*.

### `sock.ev` is a full emitter

`sock.ev` now also has `once`, `addListener`, `removeListener`, `setMaxListeners`, `getMaxListeners`, `listenerCount`, `listeners`, `rawListeners` and `eventNames`.
`maxEventListeners` defaults to `64` (`DEFAULT_CONNECTION_CONFIG`).

```ts
sock.ev.once('connection.update', ({ connection }) => console.log(connection))
const onUpdate = (u) => {}
sock.ev.on('creds.update', onUpdate)
sock.ev.removeListener('creds.update', onUpdate)
```

### Stanza attributes

| Message | Stanza |
| --- | --- |
| lottie sticker / avatar sticker | `mediatype="1p_sticker"` / `"avatar_sticker"` |
| link preview text (`matchedText`) | `mediatype="url"` |
| text with `wa.me/c/…` / `wa.me/p/…` | `mediatype="cataloglink"` / `"productlink"` |
| channel `questionMessage` / `questionReplyMessage` / `questionResponseMessage` | `<meta questiontype="question\|reply\|response"/>` |
| `pollResult` | `<meta polltype="result_snapshot"/>` |
| poll vote (`pollUpdateMessage`) | `<meta polltype="vote"/>` |

### Group stubs, store, status stickers

- A group stub with missing or non-JSON `messageStubParameters` no longer throws in `processMessage`; it logs a warning and uses an empty / filtered list.
- `makeInMemoryStore({ socket })`: `contacts.update` with `imgUrl: 'changed'` re-fetches the picture through `socket.profilePictureUrl`, `'removed'` deletes it, and the 3 character hashed contact id is matched.
  New `store.fetchImageUrl(jid, sock?)` and `store.fetchMessageReceipts({ remoteJid, id })`.
- `statusStickers` is an alias of `interactiveAnnotations` on `image` / `video` (anything else throws) and is normalised through `normalizeStickers`.

```ts
await sock.sendMessage('status@broadcast', { image: buffer, statusStickers: [locationSticker({ latitude: 1, longitude: 2, name: 'Here' })] }, { statusJidList })
```

### Fixes found while porting the tests

- `Extras/messages-helpers.ts` used `fs` and `unixTimestampSeconds` without importing them, so `richLink` thumbnails threw `ReferenceError`.
- `externalAdReply`: the page `url` is only `sourceUrl`; it is no longer copied into `mediaUrl` / `thumbnailUrl`. A card with neither thumbnail nor `thumbnailUrl` logs a warning.
- `viewOnce`, `viewOnceV2`, `viewOnceV2Extension` flag the inner content with `viewOnce: true` for every type that has the field (so text works, not only media).
- Text status: `textColor` -> `textArgb`, and `0` is accepted for `backgroundColor`, `textColor` and `font` (it used to be dropped as falsy). `0` is a valid ARGB value now.
- `nativeFlow` sets `messageVersion: 1` and logs the button constraint warning (`{ buttons, limit, kinds }`).
- `generateWAMessageContent({ album: [...], caption })` counts images / videos from an array and keeps the caption.
- ffmpeg thumbnail extraction runs with `-loglevel error -an -sn -dn -map_metadata -1`.
- `linkPreview: { image }` (Buffer / url) becomes the small card plus the encrypted large preview (`thumbnail-link` upload).
- `nativeFlow` accepts `bloksWidget` and `flowName` (the name stays on the object, the proto has no field for it).
- `groupStatus` keeps the caller's `contextInfo` (for example `statusAudience`) on the inner message instead of the `groupStatusMessageV2` wrapper.
- Audio status `backgroundColor` is computed before the waveform / duration passes, so a failing waveform no longer loses it.
- Group participants expose both `lid` and `phoneNumber` whichever identity the group is addressed by, and `subjectOwner` / `subjectOwnerPn` are device-normalised like `owner`.
- Removed the legacy `QueryIds.MUTE` / `UNMUTE` and `xwa2_newsletter_(un)mute_v2` entries; channel mute goes through the user-setting mutation.
- `AudioFeeder` / `VideoFeeder` assemble ffmpeg reads from a list of parts instead of re-concatenating one growing Buffer on every read; `AudioFeeder` gets `queuedChunks` and `_absorb()`.
- `docs/meta.json` + `docs/assets/` (rebranded) so the docs site builds here.

### WAProto sync

Added from elaina 1.4.7: `OmittedConversationMetadata`, `DeviceCapabilities.BizAiWebOnboarding`, `Message.CoexConnectionDescriptor`, `Message.MusicMessage.Lyrics` (+ `Line`),
`Message.PeerDataOperationRequestMessage.RecentConversationsOnDemandRequest`, and the new fields `MusicMessage.lyrics`, `ProtocolMessage.additionalPromptIds`, `HistorySync.omittedConversationMetadata(+SnapshotId)`,
`DeviceProps.HistorySyncConfig.supportOmittedConversation{Index,Metadata}`, `ContextInfo.sourceExperienceId`, `MessageContextInfo.lightE2Ee`, `MsgOpaqueData.pollAddedOptionName` / `PollOption.localId, addOptionMsgT`, and a few more.
Not added: `ChatSolidColorWallpaper` ARGB fields (elaina's schema reuses field numbers 1 and 2), `oldestMessageTimestampInWindow` (same field 2 as the existing `oldestMessageTimestamp`), `deviceAgentId` (exists as `deviceAgentID`).
Regenerate with `cd WAProto && sh GenerateStatics.sh`.

### Tests that differ on purpose

- `voip.test.js`: `voip-playlist`, `voip-video` and `voip-session-client` are skipped. They test Elaina's playlist / queued feeders and its socket-only `VoipClient`;
  this fork's feeders are push-based and its `VoipClient` can also run standalone from an `authDir` (covered by `src/__tests__/Voip`). The `voip-audio-feeder` test keeps the chunk-assembly checks only,
  and the "must not reach for makeWASocket / authDir" source scan skips `voip-client.js` (the standalone client).
- Message ids keep the `4NY4W3B` prefix (25 chars), `MB` has 213 members, Elaina's `Carousel` is `CarouselV2` at the package root, `validateUsername` throws (the test uses `validateUsernameFormat`),
  `ConditionalRevealMessage` is top-level in this proto, an `event` without a start date defaults to tomorrow instead of being rejected, and `externalAdReply.thumbnail` errors say `Thumbnail must be a Buffer`.

### Docs and engines

`docs/id/` has the Indonesian translation of the core guides (English stays authoritative). `package.json` now declares `engines.node >= 24` (same check as `engine-requirements.js`).

### Verification

`src/__tests__/Socket/protocol-sim.test.ts` (runs with `yarn test`) drives a real `makeWASocket` against a local fake server: its websocket is a dummy, every outgoing frame is decoded and answered
(usync devices + LIDs, prekey bundles, group metadata) and sessions are real libsignal sessions, so the stanzas are the ones a device would send. It checks:

- reaction / pin / keep -> `<meta content_type="add_on"/>` and `decrypt-fail="hide"` on every `<enc>`; poll vote -> `<meta polltype="vote"/>`; a plain text message carries neither;
- group message -> from the second send on the sender key distribution message is embedded in the plaintext, and not when `inlineSenderKeyDistribution: false`;
- 8 undecryptable messages at once with `maxRetryQueueSize: 2` -> 2 retry receipts, with `64` -> 8; all 8 are acked either way;
- newsletter `mediatype` (`1p_sticker`, `avatar_sticker`, `cataloglink`, `productlink`, `url`) and `questiontype` / `result_snapshot` meta.

`src/__tests__/Voip/audio-feeder-absorb.test.ts` covers the feeder chunk assembly.
This is a simulation, not WhatsApp itself: a real account is still the only way to see how the servers react.

`update:version2` / `proto:update2` (and `check:proto`, `sync:proto`, `verify:proto`, `verify:mex`, `fetch:bundle`) read the live WhatsApp Web bundle from `web.whatsapp.com`, so they only run on a machine with network access.
Run them there in this order, then `yarn build` and `yarn test`:

```sh
yarn build
npm run fetch:bundle                 # saves the bundle snapshot (or set PROTO_BUNDLE_DIR to an existing one)
npm run proto:update2                # sync:proto -> verify:proto -> verify:mex -> wa:update --apply --keep 2 -> update:version2
```

### Checked and left as is

- `getTxMutex`: this fork already has the same ref-counted per-type read mutex (`getReadMutex`) **plus** one shared transaction mutex per store, so elaina's version was not ported.
- `@rexxhayanasi/wangcap-id-bridge` (elaina) is a renamed rebuild of `whatsapp-rust-bridge` with identical wasm exports / imports; this fork keeps the upstream `whatsapp-rust-bridge`.

## 🔄 Updating the WhatsApp Web version

One command runs the whole check. Build the library first, because the round-trip check reads the compiled `lib/`:

```bash
yarn build
npm run wa:update
```

It reads the pinned revision, fetches the live one, downloads the bundle into `.wa-bundle/<revision>/`, parses WhatsApp Web's protobuf specification and compares it with `WAProto`, compares the new snapshot with the previous one, pushes every field through the encoder for a round trip, then writes `.wa-bundle/report.md` and `report.json`.

The report ends with a single verdict:

| Verdict | Meaning |
|---|---|
| `no-change` | the live revision is the same as the pinned one |
| `bump-only` | the revision moved, no wire surface changed |
| `bump-and-review` | the revision moved **and** a wire surface changed — read the diff |
| `needs-work` | WhatsApp declares protobuf fields that `WAProto` does not have |
| `blocked` | the encoder round trip failed; do not raise the version |

Add `--apply` to raise the pinned revision. It is refused unless the verdict is a bump and the encoder passes.

```bash
npm run wa:update -- --apply
```

The pinned revision lives in `src/Defaults/index.ts`, `src/Utils/generics.ts` and `src/Defaults/baileys-version.json`; `--apply` rewrites all three together.

Supporting commands:

| Command | Purpose |
|---|---|
| `npm run wa:diff -- <old> <new>` | compare two bundle snapshots on their own |
| `npm run check:proto` | only the protobuf-gap check |
| `npm run sync:proto` | add the missing protobuf fields to `WAProto` |
| `npm run verify:proto` | only the encoder round trip (needs `yarn build`) |
| `npm run verify:mex` | match every `w:mex` query against the persisted queries in the bundle (needs `yarn build`) |
| `npm run verify:assets` | checksums and scan of the bundled VoIP resources |
| `npm run fetch:bundle -- <dir>` | download the raw bundle |
| `yarn update:version` | raise the pinned revision to the latest one, without any check (the original Anya script) |
| `npm run audit:apk -- <dir>` | compare `WAProto` with an extracted Android APK |
| `npm run sync:proto -- --gaps <file>` | patch `WAProto` from the `--json` output of an audit |
| `npm run test:pairing -- <number> --check-only` | check a pairing request without touching a running bot (needs `yarn build`) |
| `npm run proto:update` | the whole round: sync, build, verify, bump |

`proto:update` runs `sync:proto`, then `build`, then `verify:proto`, then `verify:mex`, then `wa:update --apply`, then `script/updatewa.js`, and that order carries weight. `wa:update` exits non-zero on a `needs-work` verdict and refuses `--apply`, so the protobuf gaps have to be closed first or the chain stops before it gets there.

**Checking the `w:mex` queries.** Channels, usernames, text status and the two account-health signals all run through persisted GraphQL queries — numeric ids kept in `src/Types/Mex.ts` (compiled to `lib/Types/Mex.js`). If WhatsApp changes an id, adds a required variable or renames a root field, the call fails on the server and no test notices. `verify:mex` reads the `params:{id,name}` and `LocalArgument` of every query in the bundle snapshot and matches them against each `executeWMexQuery` call in `lib/Socket`: ids that are no longer served, missing or undeclared variables, and `dataPath`s that the query's answer does not contain.

```bash
npm run verify:mex
PROTO_BUNDLE_DIR=.wa-bundle/1047416414 npm run verify:mex
```

Without `PROTO_BUNDLE_DIR` it uses the highest revision snapshot in `.wa-bundle`.

**Auditing against Android.** Everything above reads the WhatsApp **Web** bundle, so a field that the Android client knows and Web does not never reaches `WAProto`. `audit:apk` closes that blind spot: point it at a directory of extracted `classes*.dex` files and it parses the protobuf model classes straight from the dex — reading every `*_FIELD_NUMBER` constant and its value — then reports which fields and whole types are missing, with their field numbers.

```bash
npm run audit:apk -- /path/to/extracted-apk
```

Add `--json <file>` and it writes the gaps in the form `sync:proto` consumes, so the same generator that patches from the Web bundle can patch from the APK:

```bash
npm run audit:apk -- /path/to/extracted-apk /dev/null --json gaps.json
npm run sync:proto -- --gaps gaps.json
npm run verify:proto
```

Nothing is written by hand, and `sync:proto` is additive: it reads the existing `WAProto` as its base.

**Android is not the client this library presents.** Baileys links as a WhatsApp Web device, so a field the Web bundle does not declare is a field a real Web client never sends — decoding it costs nothing, while sending it makes this client look like neither Web nor Android. The auditor cross-checks every candidate against the Web bundle and flags the difference:

```
ANDROID-ONLY Message.AlbumMessage.caption — safe to decode, send only if intended
```

Treat that flag as a reason to keep the field readable but off by default.

Two more safeguards matter, because a name can match while the numbering does not: the auditor keeps only the one APK class that overlaps a type the most (several classes carry similar field names and the losers are false positives), and it refuses any field whose number is already taken in that type. Without the second safeguard `CtwaContextData.canonicalUrl=3` would be written straight over `sourceUrl` and silently corrupt the wire format.

The diff covers every surface through which a WhatsApp change can reach the wire — protobuf spec, stanza tags and attributes, `xmlns`, MEX operations, media paths — so a release that only moved UI code is reported as exactly that.

Set `PROTO_BUNDLE_DIR` to read from a local directory and `PROTO_OFFLINE=1` to skip the live revision lookup. Where the built-in `fetch` is refused, the scripts fall back to `curl` automatically. The scripts need network access to `web.whatsapp.com`.

`.wa-bundle/` is listed in `.gitignore`. For automated releases, commit only the files the updater actually changed and `package.json`; never commit `node_modules`.

---

## 🛡️ Account health signals

WhatsApp tracks how an account reaches out to people it has never talked to, and tells its client where it stands. Reading those two signals is far more dependable than guessing a safe pause.

Both are the same `w:mex` queries WA Web runs, so the answer comes from WhatsApp's server, not from a local count:

| Function | Persisted query | When it can be called |
| --- | --- | --- |
| `fetchNewChatMessageCap()` | `WAWebMexFetchNewChatMessageCappingInfoJobQuery` (`27910975521856601`) | any time after connecting |
| `fetchAccountReachoutTimelock()` | `WAWebMexFetchReachoutTimelockJobQuery` (`23983697327930364`) | any time after connecting |

### New-chat quota

```js
const cap = await sock.fetchNewChatMessageCap()
```

What comes back:

| Field | Meaning |
| --- | --- |
| `status` | `NONE` → `FIRST_WARNING` → `SECOND_WARNING` → `CAPPED`, WhatsApp's own escalation ladder |
| `capped` | `true` once `status` is `CAPPED`: sending to new chats is refused |
| `warned` | `true` on both `FIRST_WARNING` and `SECOND_WARNING` |
| `unlimited` | `true` when the server sent no quota (or a negative one), so there is nothing to count down |
| `totalQuota` | the new-chat allowance for one cycle |
| `usedQuota` | how much of it the cycle has used |
| `remaining` | `totalQuota - usedQuota`, never negative; `null` when `unlimited` |
| `cycleStart`, `cycleEnd` | start and end of the cycle, **unix seconds** — multiply by 1000 for `new Date` |
| `serverTime` | the server clock when it answered, to compare `cycleEnd` without trusting your machine's clock |
| `oteStatus`, `mvStatus`, `subscriptionStatus` | verification and subscription status that ride along in the answer |
| `response` | the raw reply, if you want a field that is not mapped yet |

Only **starting** a chat with a number you have never talked to uses the quota. Replying in a conversation someone else started does not count, and neither does sending again to an existing chat.

Worth knowing: this query asks for one kind of quota, `INDIVIDUAL_NEW_CHAT_THREAD` — the new-chat **thread** quota, not a message count. Earlier Anya builds sent `INDIVIDUAL_NEW_CHAT_MSG`, a name no WhatsApp client has, which is why the call could come back with an error or empty numbers, and returned the raw reply without the fields above. The server also pushes this state on its own as the `message-capping.update` event (the raw payload, snake_case). A send that WhatsApp refuses because of the quota (ack error `475`) raises the same event with `capping_status: 'CAPPED'`, the `jid` and the `messageId` of the rejected message, and is never retried.

### Reachout timelock

```js
const lock = await sock.fetchAccountReachoutTimelock()
```

| Field | Meaning |
| --- | --- |
| `isActive` | the account is currently restricted from contacting new people |
| `timeEnforcementEnds` | a `Date` for when the restriction lifts, `undefined` when the server sends `0` |
| `enforcementType` | the reason — `BIZ_QUALITY` is quality-based, `BIZ_COMMERCE_VIOLATION_*` are policy categories |

Calling it also emits `connection.update`, so one call informs the whole bot. The state also arrives unasked:

```js
sock.ev.on('connection.update', ({ reachoutTimeLock }) => {
  if (reachoutTimeLock?.isActive) stopSending()
})
```

### Using it as a guard

```js
const guard = async () => {
  const lock = await sock.fetchAccountReachoutTimelock()
  if (lock.isActive) return { send: false, reason: 'reachout timelock until ' + lock.timeEnforcementEnds }

  const cap = await sock.fetchNewChatMessageCap()
  if (cap.capped) return { send: false, reason: 'new-chat quota used up until ' + new Date(cap.cycleEnd * 1000) }
  if (cap.warned) return { send: false, reason: 'WhatsApp has already warned this account: ' + cap.status }
  if (cap.remaining !== null && cap.remaining < 10) return { send: false, reason: 'only ' + cap.remaining + ' left in this cycle' }

  return { send: true, remaining: cap.remaining }
}
```

Check before a round and again every batch — `SECOND_WARNING` is the last state before the quota lands, so stopping there is the difference between a pause and a block.

> [!NOTE]
> Bulk sending through an unofficial client is outside WhatsApp's Terms of Service, whatever the recipients agreed to. The sanctioned route for opt-in bulk sending is the WhatsApp Business Platform. These signals reduce the chance of tripping an automatic limit; they do not make an account safe.

---

## 📨 All message types

`message.message` is a box with exactly one key filled in, and the key names the type. Two things trip up almost everyone who is new, so read this section before hunting a bug that is not there.

### Why `conversation` is sometimes empty

**32 of the types are wrappers.** They carry no content of their own — they hold another message inside. A view-once photo is not an `imageMessage`, it is a `viewOnceMessageV2` that contains an `imageMessage`. A group-status reply is a `groupStatusMessageV2` that contains whatever was actually said. Read the outer key and you find nothing:

```js
const m = messages[0]
console.log(m.message.conversation)          // undefined
console.log(Object.keys(m.message))          // [ 'groupStatusMessageV2' ]
```

`normalizeMessageContent` unwraps them for you, up to five layers deep, because wrappers nest — a view-once photo that was edited inside a disappearing-messages chat is three wrappers stacked:

```js
import { normalizeMessageContent, getContentType } from '@teamolduser/khichdi'

const content = normalizeMessageContent(m.message)
const type = getContentType(content)        // 'imageMessage'
const text = content?.conversation || content?.extendedTextMessage?.text
```

Always normalize before you look. The full list of wrappers, so you recognize them when you meet one (also exported as `FUTURE_PROOF_MESSAGE_KEYS`):

| Group | Wrappers |
|---|---|
| Ephemeral and view-once | `ephemeralMessage`, `viewOnceMessage`, `viewOnceMessageV2`, `viewOnceMessageV2Extension`, `limitSharingMessage` |
| Edits and replies | `editedMessage`, `associatedChildMessage`, `questionMessage`, `questionReplyMessage` |
| Status | `statusMentionMessage`, `statusAddYours`, `groupStatusMessage`, `groupStatusMessageV2`, `groupStatusMentionMessage` |
| Group | `groupMentionedMessage` |
| Bot | `botInvokeMessage`, `botTaskMessage`, `botForwardedMessage`, `botGroupParticipantMessage`, `botPlatformRegistrationSuccessMessage` |
| Channel | `newsletterAdminProfileMessage`, `newsletterAdminProfileMessageV2`, `newsletterAdminProfileStatusMessage`, `newsletterScheduledMessage` |
| Polls and media | `pollCreationMessageV4`, `pollCreationOptionImageMessage`, `documentWithCaptionMessage`, `lottieStickerMessage`, `audioStickerMessage`, `eventCoverImage`, `spoilerMessage` |
| Settings | `acp2SettingMessage` |

Earlier Anya builds unwrapped only eleven of these (`ephemeralMessage`, the three view-once wrappers, `documentWithCaptionMessage`, `editedMessage`, `associatedChildMessage`, the two group-status wrappers, `spoilerMessage` and `lottieStickerMessage`), so a bot that received any of the others saw an opaque key and an empty `conversation`.

The list is kept honest by `npm run verify:proto`: it reads every `FutureProofMessage` field from the live WhatsApp Web bundle and fails if `normalizeMessageContent` would leave one wrapped. That check is what caught `acp2SettingMessage` and `audioStickerMessage` — both had been sitting in the protocol for a long time without being opened.

`audioStickerMessage` (field 134) arrives with one sibling, `stickerMessage.audioMessage` (field 26, inside the new `audio` oneof): a sticker that carries a voice clip. Both can be decoded and nothing renders them yet — WhatsApp Web maps `audioStickerMessage` to no message type at all, and its sticker parser does not read `audioMessage` back out. Treat both as fields to recognize when they start arriving, not to send.

### The rest

These carry their own content. You will use a handful all the time and never touch the others, but knowing they exist saves you from deciding a message is malformed when it is simply a type you have not met.

| Group | Types |
|---|---|
| Text and location | `conversation`, `extendedTextMessage`, `locationMessage`, `liveLocationMessage`, `contactMessage`, `contactsArrayMessage`, `groupInviteMessage`, `albumMessage`, `musicMessage`, `conditionalRevealMessage` |
| Media | `imageMessage`, `videoMessage`, `audioMessage`, `documentMessage`, `stickerMessage`, `stickerPackMessage`, `stickerSyncRmrMessage`, `ptvMessage` |
| Legacy | `chat` |
| Buttons and lists | `buttonsMessage`, `buttonsResponseMessage`, `listMessage`, `listResponseMessage`, `templateMessage`, `templateButtonReplyMessage`, `interactiveMessage`, `interactiveResponseMessage`, `highlyStructuredMessage` |
| Polls and events | `pollCreationMessage` … `pollCreationMessageV6`, `pollUpdateMessage`, `pollAddOptionMessage`, `pollResultSnapshotMessage`, `pollResultSnapshotMessageV3`, `eventMessage`, `eventInviteMessage`, `questionResponseMessage`, `keepInChatMessage` |
| Status | `statusNotificationMessage`, `statusQuestionAnswerMessage`, `statusQuotedMessage`, `statusStickerInteractionMessage`, `statusLinkPreviewMetadata` |
| Channel | `newsletterFollowerInviteMessage`, `newsletterFollowerInviteMessageV2`, `newsletterAdminInviteMessage` |
| Calls | `call`, `bcallMessage`, `callLogMesssage`, `scheduledCallCreationMessage`, `scheduledCallEditMessage` |
| Payments and shop | `sendPaymentMessage`, `requestPaymentMessage`, `declinePaymentRequestMessage`, `cancelPaymentRequestMessage`, `paymentInviteMessage`, `paymentReminderMessage`, `splitPaymentMessage`, `splitPaymentUpdateMessage`, `productMessage`, `orderMessage`, `invoiceMessage` |
| Reactions and comments | `reactionMessage`, `encReactionMessage`, `commentMessage`, `encCommentMessage`, `pinInChatMessage`, `encEventResponseMessage` |
| Bot and AI | `richResponseMessage`, `placeholderMessage` |
| Protocol and sync | `protocolMessage`, `deviceSentMessage`, `senderKeyDistributionMessage`, `fastRatchetKeySenderKeyDistributionMessage`, `messageContextInfo`, `messageHistoryBundle`, `messageHistoryNotice`, `secretEncryptedMessage`, `requestPhoneNumberMessage`, `groupRootKeyShare`, `rootSecretDistributeMessage` |

`protocolMessage` deserves a mention of its own: deletions, edits, disappearing-timer changes and app-state sync all arrive as this one type, told apart by its `type`. A bot that ignores it will look as if it never noticed a message was deleted.

### Reading rich messages

Messages from other bots — AI Rich, A2UI, Bloks — leave `conversation` empty, and `getContentType` only reports the wrapper. `readRichMessage` normalizes all of them into one shape; see [A2UI cards and AIRichMessage](#a2ui-cards-and-airichmessage).

---

## 🎧 Call queues, screen sharing and group calls

These options belong to the media-call methods of the unified `voip` client — `voip.call()`, `voip.callGroup()` and `voip.joinGroupCall()` (the Elaina-style engine). See the [unified VoIP API](#unified-voip-api) note about switching engines, and [Voice calling](#30-voice-calling-wasm-based-same-session) for the basics.

### Audio queue

```js
const voip = await sock.makeVoipClient()

const call = await voip.call('628123456789', {
  playlist: ['intro.mp3', 'song.mp3'],
  idleGraceMs: 30000,   // wait this long after the queue runs dry before hanging up
  durationMs: 0         // 0 = no fixed length, the queue decides
})

call.enqueue('next-track.mp3')   // add a track while the call is running
call.queued()                    // tracks still waiting
call.nowPlaying()                // the track being played
call.skip()                      // jump to the next track
```

By default the call ends once the queue is empty, after `idleGraceMs` (0 unless you set it); pass `endWhenQueueEmpty: false` to keep it open until you end it. Sources can be files, URLs or anything ffmpeg reads.

### Video queue

One-to-one and group calls both accept video. Frames come from ffmpeg just like the audio does, so the video source can be a file, a URL, a still image or a `lavfi:` generator.

```js
const call = await voip.call('628123456789', {
  video: true,
  videoPlaylist: ['clip.mp4'],
  playlist: ['song.mp3'],
  durationMs: 0
})

call.on('videotrack', track => console.log('now showing', track))
```

```js
const call = await voip.callGroup('12345-67890@g.us', {
  video: true,
  videoPlaylist: ['clip.mp4']
})
```

Video has its own queue, separate from the audio queue: `playVideo`, `enqueueVideo`, `skipVideo`, `queuedVideo` and `nowPlayingVideo`, with the `videotrack` and `videotrackend` events. The rule for ending the call stays tied to the audio queue, so the call ends when the audio runs out, not when the pictures do.

A still image is looped rather than shown for a single frame, which makes it an easy way to send a steady card:

```js
await voip.call('628123456789', { video: true, videoSource: './poster.jpg', playlist: ['song.mp3'] })
```

The engine picks the resolution and frame rate when the call connects, and the feeder scales to fit, padding so the aspect ratio is kept. Frames go to the WASM encoder as I420. When the queue runs dry the last frame is held instead of cutting to black, so a stall reads as a frozen picture, not a flicker.

Audio and video are two ffmpeg processes with two different clocks. Playing the same file through both will drift apart; if you need the two locked together, give the file to `playlist` only and keep the picture a still image.

### Screen sharing

The same video, sent as a screen share rather than as a camera. It is a separate WASM entry point, so the receiver sees it labelled as a shared screen instead of as if the bot turned its camera on.

```js
const call = await voip.call('628123456789', {
  screenShare: true,
  videoPlaylist: ['slide.png'],
  playlist: ['narration.mp3']
})
```

`screenShare: true` already implies `video: true`. Switch it on and off mid-call with `call.startScreenShare()` and `call.stopScreenShare()`; `call.isScreenShare()` reports which one is live.

Which is better depends on what you send, and both are worth testing on a real call:

- **Screen share** suits still content — slides, lyrics, a single card. The encoder favours sharpness over motion, and a 16:9 source is not forced into a portrait camera frame.
- **The camera path** suits moving pictures and reaches everyone. Screen sharing is gated by `calling_screen_share_milestone_version`: a recipient on an older WhatsApp gets an "please update" dialog instead of your content. Groups also cap how many participants may share, and usually only one may share at a time.

### Group calls

```js
const call = await voip.callGroup('12345-67890@g.us', {
  playlist: ['one.mp3', 'two.mp3'],
  idleGraceMs: 30000,
  durationMs: 0
})
```

`callGroup` reads the member list from the group's metadata, resolves each member's LID and devices, then calls them all. Pass `participants` to call only some of them, or `metadata` if you already have it and want to skip the fetch.

To join a call somebody else started, hand `joinGroupCall` what the incoming offer says:

```js
const call = await voip.joinGroupCall({
  callId,
  callCreatorJid,
  groupJid,
  playlist: ['one.mp3']
})
```

The queue behaves the same in a group call as in a one-to-one call.

Media is produced by ffmpeg: Anya uses the bundled `ffmpeg-static` binary when it exists and falls back to `ffmpeg` on the `PATH`; set `ffmpegPath` on the client to point at a specific binary. The VoIP resources (`whatsapp.wasm`, `loader.js`, `worker-modules.js`) are WhatsApp Web's own files, carried byte for byte; `npm run verify:assets` re-checks their checksums.

---

## 🐞 Troubleshooting

### `Cannot read properties of undefined (reading 'undefined')` when replying

You handed `quoted` a message that has **no readable content**. The quote path normalizes it, gets nothing, then indexes `undefined` with `undefined`. Three common ways to get there:

| What you quoted | Why it has no content |
| --- | --- |
| A message that failed to decrypt | its `messageStubType` is `CIPHERTEXT`; the key is real but `message` is missing |
| A message read back from a store | some stores keep the key and drop the body |
| A hand-built `{ key }` | there is no `message` field at all |

This is now guarded — the send goes ahead **without** the quote and logs once:

```
WARN  nothing quotable here, sending without the quote
      jid: "120363000000000000@g.us"  quotedId: "3EB0…"  quotedContentType: undefined
```

That matters more than it sounds. A bot that quotes the message it replies to, in a chat whose messages cannot be decrypted, used to throw on **every send** — so it went completely silent in that one chat while every other chat looked fine. The failure was in building the reply, not in the group.

If you would rather not send at all than send without the quote, check before calling:

```js
import { normalizeMessageContent, getContentType } from '@teamolduser/khichdi'

const quotable = !!getContentType(normalizeMessageContent(m.message))
await sock.sendMessage(m.key.remoteJid, { text: 'hello' }, quotable ? { quoted: m } : {})
```

### The bot answers in every group except one

A group where no message gets through — not one reply, while every other group is fine — is almost always a **sender key** problem, not your handler. Group messages are encrypted once with a single group sender key and then fanned out; that key has to reach each member device separately, and the library remembers who already has it in `sender-key-memory`, keyed **per group**. That is why the symptom is one group and not the whole account.

Encryption is attempted per device, and a device that fails must not be recorded as having received the key. A device is marked only once its key node is really inside the stanza; the rest are logged and retried on the next send:

```
WARN  sender key did not reach every device, leaving them unmarked so the next send retries
      jid: "120363000000000000@g.us"
      skipped: [ "628000:12@s.whatsapp.net" ]
```

If a group got stuck before that, clear its memory once and the next message will redistribute the key to everyone:

```js
const reset = await sock.resetGroupSenderKey('120363000000000000@g.us')
console.log(reset)
// { jid: '120363000000000000@g.us', cleared: 4, devices: [ '628000:12@s.whatsapp.net', … ] }

await sock.sendMessage('120363000000000000@g.us', { text: 'hello' })
```

It only accepts a group jid, and it does not delete sessions or keys — it just forgets who was told, so the next send tells everyone again. It is safe to run on any group at any time; the cost is one larger stanza.

**Read the `cleared` number, it is the diagnosis.** Above zero means there really was stale bookkeeping and the next send should fix the group. `cleared: 0` means nothing was stored for that jid at all — so the sender key is not the problem, and the cause is one of the three below. Clearing again will not help.

Before blaming the sender key, rule out two cheaper causes:

| What to check | What it means |
| --- | --- |
| Does the group message reach `messages.upsert` at all? | If nothing arrives, it is decryption on the way in, not sending. Look for `failed to decrypt message` in the log — the library answers that with an automatic retry request. |
| Is `messageStubType` `CIPHERTEXT`? | The message arrived but cannot be read. Same as above; it usually clears itself within a message or two. |
| Does `sendMessage` throw for that jid? | Then it is the group metadata fetch, not the encryption — check the error, not the key. |

### The pairing code must be exactly 8 characters

When using a custom pairing code:

```js
await sock.requestPairingCode(phone, 'ANYA0001')
```

The custom value must be exactly eight characters.

### `phoneNumber must be in international format`

`requestPairingCode` takes digits only, as `<country code><national number>` — no leading `0`, between 6 and 15 digits. Punctuation is stripped for you, so `+91 98765-43210` works; `098765 43210` does not.

### A pairing code shows up but the phone never prompts

Look at what the request threw before blaming the notification. `requestPairingCode` waits for the server and reports a refusal instead of returning a code that never registered:

| Message | Meaning |
|---|---|
| `rate-overlimit` (`429`) | too many attempts — wait, trying again makes it worse |
| `not-allowed` / a feature error | link-with-phone-number is not enabled for that account |
| `phoneNumber must be in international format` (`400`) | the number is not `<country code><national number>` |
| `the server accepted the pairing request without registering it` (`500`) | the server answered but sent no pairing reference, so the code could never be entered; nothing is saved, request a new one |
| `Companion registration timed out` | no answer came from the server at all |

If none of these appears and the code was registered, enter it by hand through **WhatsApp → Linked Devices → Link with phone number**. If it is accepted there, the registration is fine and only the push notification is not arriving, which is decided on the server side.

Verify from outside your bot with `node script/testpairing.js <number> --check-only` (run `yarn build` first).

### The pairing request is rejected with 409

Another code is still pending. Wait for it to expire or call `sock.cancelPairingCode()` first — see [Request custom pairing code](#-request-custom-pairing-code).

### `Socket is required`

The builder classes need a live Baileys socket:

```js
const button = new MB.Button(sock)
```

Do not create one without handing it `sock`.

### Button or AIRich renders differently

WhatsApp's interactive payloads can depend on:

- the WhatsApp app version
- Web protocol changes
- account/server rollout
- message-type compatibility

Always test experimental message formats before using them in production.

### I got a LID, not a phone-number JID

This is normal in WhatsApp's newer addressing flow. Check `participantAlt` or `remoteJidAlt` when available, rather than blindly turning `@lid` into `@s.whatsapp.net`. See [JID utilities & LID support](#17-jid-utilities--lid-support).

### The session was logged out

If WhatsApp returns `DisconnectReason.loggedOut`, delete the invalid local session and pair the account again.

---

# About This Fork (@teamolduser/khichdi)

This is an extended fork of the original open-source Baileys library, adding
35+ addon modules (rich responses, interactive buttons, scheduling, status
posting, call handling, extra auth-state backends, and more), a WhatsApp
username API, album send, sticker packs, and other fork-exclusive features
documented in [@teamolduser/khichdi Fork-Exclusive Features](#-teamolduserkhichdi-fork-exclusive-features)
above.

## Security Fixes (informational — no API surface)

- **Proto globals** (`$Object`, `$BigInt`, `$Array` etc.): WAProto/index.js
  now accesses all builtins via `$util.global.*` — prevents prototype
  pollution and scope shadowing attacks. `protobufjs` upgraded `^7.5.6` →
  `^8.7.0`. Critical checks (`__proto__` guard + recursion depth limit)
  were already present; globals are the remaining layer. Ported from
  `@biled` (AgusXzz/biled).
- **`extractVideoThumb`**: FFmpeg invocation switched from shell-string
  `exec()` to argument-array `spawn()`, closing a shell injection vector.
- **`Panoramic Profile Picture`**: fixed wire attribute
  (`type: 'preview'` → `'fullsize'`) that likely caused WhatsApp's server
  to reject/ignore the wide banner image.
- **`sharp` / `@napi-rs/image`**: both are now regular dependencies (installed automatically, like
  `@innovatorssoft/baileys`), so sticker-pack conversion works out of the box instead of failing with
  "No image processing library ... available".
- **Single-file auth atomic write**: `useSingleFileAuthState` now writes
  to a `.temp` file first and atomically renames it — prevents partial/corrupt
  auth files on crash mid-write.

##

- Baileys does not require Selenium or any other browser to be interface with WhatsApp Web, it does so directly using a **WebSocket**.
- Not running Selenium or Chromium saves you like **half a gig** of ram :/
- Baileys supports interacting with the multi-device & web versions of WhatsApp.
- Thank you to [@pokearaujo](https://github.com/pokearaujo/multidevice) for writing his observations on the workings of WhatsApp Multi-Device. Also, thank you to [@Sigalor](https://github.com/sigalor/whatsapp-web-reveng) for writing his observations on the workings of WhatsApp Web and thanks to [@Rhymen](https://github.com/Rhymen/go-whatsapp/) for the **go** implementation.

> [!IMPORTANT]
> The original repository had to be removed by the original author - we now continue development in this repository here.
> This is the only official repository and is maintained by the community.
> **Join the Discord [here](https://discord.gg/WeJM5FP9GG)**

# Links
- [Innovators](https://discord.gg/G3RfM6FDHS)
- [Itsukichan](https://discord.gg/nqssuNjjSH)
- [Teamolduser Discord](https://discord.gg/WeJM5FP9GG)

# License

Copyright (c) 2026 Teamolduser
Copyright (c) 2026 Rajeh Taher/WhiskeySockets
Copyright (c) 2026 Elaina Baileys contributors

Derived from [@whiskeysockets/baileys](https://github.com/WhiskeySockets/Baileys) and
[@rexxhayanasi/elaina-baileys](https://github.com/rexxzyid/Elaina-baileys), both MIT. Their notices are preserved as the
licence requires.

Licensed under the MIT License:
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Thus, the maintainers of the project can't be held liable for any potential misuse of this project.

## Direct Native Flow examples (without helper builders)

These examples construct and send the payload directly. They do **not** call Anya's `generateCombinedButtons()` or Elaina's `new Button(sock)` builder. `jid` must be the destination JID and `sock` must be an authenticated, connected socket.

### Anya: direct native-flow payload

Anya's `src/Addons/interactive-message.ts` defines the native-flow payload fields used below. The helper examples send the returned `interactiveMessage` object as the message content; this example constructs that same content shape inline:

```ts
await sock.sendMessage(jid, {
  body: { text: 'Choose an option' },
  footer: { text: 'Anya Bot' },
  nativeFlowMessage: {
    buttons: [
      {
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({
          display_text: 'Ping',
          id: '.ping',
        }),
      },
      {
        name: 'cta_url',
        buttonParamsJson: JSON.stringify({
          display_text: 'Open Website',
          url: 'https://example.com',
          merchant_url: 'https://example.com',
        }),
      },
      {
        name: 'cta_copy',
        buttonParamsJson: JSON.stringify({
          display_text: 'Copy Code',
          copy_code: 'ABC123',
        }),
      },
    ],
    messageParamsJson: '',
  },
})
```

This is the raw content shape used by the Anya helper. If your application is calling a different Baileys API/version, check that version's `sendMessage()` accepted content types before using this exact call.

### Elaina: direct native-flow payload and relay

Elaina's `Button` builder creates a full WhatsApp message with `generateWAMessageFromContent()` and relays it with the `biz` / `native_flow` additional nodes. To do that directly, use the same lower-level steps without `new Button(sock)`:

```js
import { generateWAMessageFromContent } from '../../lib/index.js'

const message = await generateWAMessageFromContent(
  jid,
  {
    interactiveMessage: {
      body: { text: 'Choose an option' },
      footer: { text: 'Elaina native-flow demo' },
      nativeFlowMessage: {
        messageParamsJson: '{}',
        buttons: [
          {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({
              display_text: 'Ping',
              id: '.ping',
            }),
          },
          {
            name: 'cta_url',
            buttonParamsJson: JSON.stringify({
              display_text: 'Open Website',
              url: 'https://example.com',
              merchant_url: 'https://example.com',
            }),
          },
        ],
      },
    },
  },
  {},
)

await sock.relayMessage(message.key.remoteJid, message.message, {
  messageId: message.key.id,
  additionalNodes: [
    {
      tag: 'biz',
      attrs: {},
      content: [
        {
          tag: 'interactive',
          attrs: { type: 'native_flow', v: '1' },
          content: [
            { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } },
          ],
        },
      ],
    },
  ],
})
```

**Path note:** the import above matches the relative path from `assets/buttonsbuilder/MessageBuilder.js`. If this code lives in another directory, adjust the relative import to the project's exported `generateWAMessageFromContent` entry. Elaina's builder also adds context and payload options; include those explicitly if your use case needs them.

### Which one should I use?

- Use Anya's inline payload when you want to construct the native-flow content directly with `sock.sendMessage()`.
- Use Elaina's lower-level `generateWAMessageFromContent()` + `sock.relayMessage()` path when you need to reproduce the builder's native-flow relay metadata without instantiating `Button`.
- These are direct-payload examples, not proof that WhatsApp renders every button type identically on every client. Test with the target WhatsApp clients.

## Elaina-derived interactive APIs (V2 naming)

Elaina-derived carousel, native-flow, section, list, card and rich-message helpers have explicit `V2` aliases exported from `src/Extras/v2.ts` and re-exported through `src/Extras/index.ts`. These aliases are a naming layer for the ported API, not a separate wire protocol. The Elaina general-purpose builder is also exported as `ElainaButtonV2`; do not infer that Anya had a pre-existing `ButtonV2` API.

See [the V2 naming guide](elaina-interactive-apis-v2.md) for import guidance and the alias families.

## Usage index — everything, old and new

One table set for the whole library: what existed before this merge, and what was added by it. Each row links to the
section that shows how to use it.

### Core socket

| Feature | Where |
| --- | --- |
| Connect, auth state, event handling | [Connect to WhatsApp](#-connect-to-whatsapp-quick-step), [Quick Start](#-quick-start) |
| Implementing a data store | [Implementing Data Store](#-implementing-data-store) |
| JID formats (`@s.whatsapp.net`, `@g.us`, `@newsletter`, LID) | [WhatsApp IDs Explained](#-whatsapp-ids-explain), [JID utilities & LID](#17-jid-utilities--lid-support) |
| Socket config options | [New socket config options](#new-socket-config-options) |
| **Endpoint allowlist (`allowCustomEndpoint`)** | [Endpoint allowlist](#endpoint-allowlist) |

### Messages

| Feature | Where |
| --- | --- |
| Text, media, reply, forward | [Sending Messages](#-sending-messages), [Sending Media Messages](#-sending-media-messages) |
| Buttons, lists, native flow, carousel, templates | [Sending Interactive Messages](#-sending-interactive-messages), [§35 unified interactive](#35-interactive-messages--buttons-list-native-flow-carousel-template-fixed--unified) |
| Payments, polls, events, live location, shop | [Sending Payment Messages](#-sending-payment-messages), [innovatorssoft compatibility](#innovatorssoft-readme-compatibility) |
| Edit / delete / modify sent messages | [Modify Messages](#-modify-messages) |
| MessageBuilder / AIRich (`MB`, `sock.MB`) | [MessageBuilder / AIRich](#messagebuilder--airich), [builder guide](en/builder.md) |
| AIRich widgets (html card, quiz, comparison table, sports) | [AIRich widgets](#airich-widgets-addhtmlcard-addselectabletext-addquiz-addcomparisontable-addsports) |
| A2UI cards | [A2UI cards and AIRichMessage](#a2ui-cards-and-airichmessage) |
| Albums | [Album Send](#20-album-send) |
| Raw payloads (`raw: true`) | [Raw message](#raw-message-raw-true) |
| New content keys (question, comment, event, statusMention…) | [New message content keys](#new-message-content-keys) |

### Auth and storage

| Feature | Where |
| --- | --- |
| Multi-file auth | [Auth State](#-auth-state) |
| MongoDB, SQLite, PostgreSQL, MySQL, Redis, NekoDB, **Turso (local + cloud)** | [Database auth states](#database-auth-states), [Turso](#turso--libsql-auth-state-usetursoauthstate), [session guide](en/sessions.md) |
| Alternate auth backends | [§15 Alternate Auth State Backends](#15-alternate-auth-state-backends) |
| Store APIs (`makeInMemoryStore`, `makeOrderedDictionary`, `ObjectRepository`) | [Store APIs at the package root](#store-apis-at-the-package-root) |

### Fork-exclusive features (pre-existing)

| Feature | Where |
| --- | --- |
| Rich AI-style responses, buttons, carousels | [§1](#1-rich-ai-style-responses) · [§2](#2-interactive-buttons) · [§3](#3-carousel-messages-multi-card-native-flow) |
| Sticker packs (flat and nested syntax) | [§4 Sticker Packs](#4-sticker-packs), `sticker-pack guide` |
| Newsletter extensions, chat history, past participants | [§5](#5-newsletter-extensions) · [§6](#6-chat-history-helpers) · [§6b](#6b-past-group-participants-history-sync) |
| Auto-reply, scheduler, anti-delete, chat control | [§7](#7-auto-reply-system) · [§8](#8-message-scheduler) · [§9](#9-anti-delete) · [§10](#10-chat-control-typing--pinned-messages--read-receipts) |
| Status posting, templates, vCard, search | [§11](#11-status-posting-statushelper) · [§12](#12-message-templates) · [§13](#13-vcard-contact-builder) · [§14](#14-message-search-client-side-index) |
| Calls (WASM VoIP, same session) | [§16](#16-call-handling-full) · [§30](#30-voice-calling-wasm-based-same-session) · [VoIP guide](en/voip.md) |
| Username socket | [§21](#21-whatsapp-username-socket) |
| Enterprise bot framework | [§22](#22-enterprise-bot-framework-srcframework) |
| WAProto schema extensions | [§23](#23-waproto-schema-extensions) |
| Hidden-voter polls, phone-generated link previews | [§24](#24-hidden-voter-polls-v6) · [§25](#25-phone-generated-link-previews) |
| Passkey companion linking, Jimp PP generators, panoramic PP | [§26](#26-shortcake-passkey-companion-linking) · [§27](#27-jimp-profile-picture-generators-media-messagests--media-setts) · [§28](#28-panoramic-widebanner-profile-picture) |
| Profile status emoji / auto-expiry | [§29](#29-profile-status--emoji--auto-expiry) |
| Presence monitor | [§33](#33-presence-monitor-onlineoffline-tracking) |
| Extra message and addon recipes | [§34](#34-additional-message--addon-recipes) |

### Merged from other forks (this work)

| Feature | Where |
| --- | --- |
| **Newsletter API — 55 methods** (follow, metadata, discovery, audience, posting, admin, insights) | [Newsletter API](#newsletter-api) |
| **Mute — two paths** (settings vs dedicated `mute_v2`) | [Mute: two paths](#mute-two-paths) |
| **Generic dispatch** (`newsletterAction`) | [Generic dispatch](#generic-dispatch) |
| **Newsletter types** — 11 exports, 18-field `NewsletterMetadata` | [Types](#types) |
| **Query ids** — 63 `QueryIds`, 51 `XWAPaths`, `_ALT` generations | [Query ids and generations](#query-ids-and-generations) |
| **Chat/account helpers merged onto the socket** (`getUsername`, `fetchAbout`, `reportSpam`, …) | [Helpers merged onto the socket](#helpers-merged-onto-the-socket) |
| **Optional `ffmpeg-static`**, pinned `libsignal` fork | [Dependencies](#dependencies) |
| **Guards** — auto-follow, socket surface, types, Signal, endpoint | [Tests and guards](#tests-and-guards) |

### Ported utilities (byte-identical to elaina)

| Utility | Where |
| --- | --- |
| TTL cache | [TTL cache](#ttl-cache) |
| HTML mini-apps (validation, multiplayer) | [HTML mini-app validation](#html-mini-app-validation-and-multiplayer-prelude) |
| Voice transcription, wake phrases | [Voice transcription](#voice-transcription-and-wake-phrase-events) |
| Status stickers, annotations | [Status stickers](#status-stickers-and-annotation-helpers) |
| Social/video link previews | [Link-preview metadata](#socialvideo-link-preview-metadata) |
| Scheduled-message helpers | [Scheduled-message helpers](#scheduled-message-protocol-helpers) |
| Optional media deps | [Optional media dependencies](#optional-media-dependencies) |
| Native-flow validation, group-metadata guards | [Native-flow validation](#native-flow-validation-and-group-metadata-guards) |
| Unified VoIP | [Unified VoIP API](#unified-voip-api) |

---

## Newsletter API

Everything the four merged forks expose for channels is on the socket returned by `makeWASocket()` — 55 methods,
no extra wiring. This section is the usage reference; the [newsletter guide](en/newsletter.md) covers setup and
lifecycle.

**Contents**

- [Quick start](#quick-start)
- [Method reference](#method-reference) · [lifecycle](#channel-lifecycle) · [reading](#reading-a-channel) ·
  [audience](#audience-and-engagement) · [posting](#posting-and-settings) · [admin](#admin) ·
  [discovery](#discovery) · [moderation](#moderation-and-insights)
- [Mute](#mute-two-paths) · [Generic dispatch](#generic-dispatch)
- [Types](#types) · [Query ids](#query-ids-and-generations)
- [Helpers merged onto the socket](#helpers-merged-onto-the-socket)
- [Endpoint allowlist](#endpoint-allowlist) · [Dependencies](#dependencies)
- [Tests](#tests-and-guards) · [Build](#build-and-test) · [Not merged](#what-is-not-merged)

### Quick start

```js
import makeWASocket, { useMultiFileAuthState } from '@teamolduser/khichdi'

const { state } = await useMultiFileAuthState('auth')
const sock = makeWASocket({ auth: state, logger: pino({ level: 'silent' }) })

const channel = '120363410154606795@newsletter'

// read
const meta = await sock.newsletterMetadata('jid', channel)

// follow, then post
await sock.newsletterFollow(channel)
await sock.newsletterUpdateName(channel, 'Daily updates')
```

`jid` values are `120363…@newsletter`. A channel can also be addressed by its invite code with
`newsletterMetadata('invite', 'AB12CdEfGh')`.

---

### Method reference

#### Channel lifecycle

| Method | Signature | Returns | Notes |
| --- | --- | --- | --- |
| `newsletterCreate` | `(name: string, description?: string)` | `NewsletterMetadata` | creates a channel you own |
| `newsletterDelete` | `(jid: string)` | `unknown` | owner only |
| `newsletterFollow` | `(jid: string)` | `unknown` | subscribe your account |
| `newsletterUnfollow` | `(jid: string)` | `unknown` | |
| `newsletterChangeOwner` | `(jid: string, newOwnerJid: string)` | `unknown` | owner only |
| `newsletterFetchAllParticipating` | `()` | `Record<string, NewsletterMetadata>` | every channel this account follows |

```js
const created = await sock.newsletterCreate('My Channel', 'About things')
const mine = await sock.newsletterFetchAllParticipating()
console.log(Object.keys(mine))   // ['120363…@newsletter', …]
```

#### Reading a channel

| Method | Signature | Returns | Notes |
| --- | --- | --- | --- |
| `newsletterMetadata` | `(type: 'invite' \| 'jid', key: string, options?)` | `NewsletterMetadata \| null` | `options`: `fetchCreationTime`, `fetchFullImage`, `fetchViewerMetadata`, `fetchPinnedMessages`, `fetchStatusMetadata`, `fetchWamoSub`, `viewRole` |
| `newsletterSubscribers` | `(jid: string, options?: { count?: number })` | `unknown` | subscriber list |
| `newsletterAdminCount` | `(jid: string)` | `number` | |
| `newsletterAdminInfo` | `(jid: string)` | `unknown` | admin roster |
| `newsletterSubscribed` | `(options?)` | `unknown` | channels *you* are subscribed to |

```js
const meta = await sock.newsletterMetadata('jid', channel, {
    fetchViewerMetadata: true,
    fetchPinnedMessages: true
})

const byInvite = await sock.newsletterMetadata('invite', 'AB12CdEfGh')
const admins = await sock.newsletterAdminCount(channel)
```

#### Audience and engagement

| Method | Signature | Returns | Notes |
| --- | --- | --- | --- |
| `newsletterFollowers` | `(jid: string, options?)` | `unknown` | `options`: `count` |
| `newsletterPollVoters` | `(jid: string, serverId: string, options?)` | `unknown` | who voted on a poll |
| `newsletterReactionSenders` | `(jid: string, serverId: string)` | `unknown` | who reacted |
| `newsletterQuestionResponses` | `(jid: string, serverId: string, options?)` | `unknown` | answers to a question post |
| `newsletterQuestionResponseState` | `(jid, serverId, responseServerId, state)` | `unknown` | |
| `newsletterSendPollVote` | `(jid, parentServerId, options)` | `unknown` | vote as this account |
| `newsletterFetchMessageUpdates` | `(jid: string, options?)` | `unknown` | views/reactions without bodies |
| `newsletterFetchMessages` | `(jid, count, since, after)` | `unknown` | message bodies |
| `newsletterFetchUpdates` | `(jid, count, after?, since?)` | `unknown` | low-level update feed |

```js
const followers = await sock.newsletterFollowers(channel, { count: 50 })
const voters = await sock.newsletterPollVoters(channel, serverId, { count: 20 })
const reactors = await sock.newsletterReactionSenders(channel, serverId)
const updates = await sock.newsletterFetchMessageUpdates(channel, { count: 20 })
```

#### Posting and settings

| Method | Signature | Notes |
| --- | --- | --- |
| `newsletterUpdateName` | `(jid: string, name: string)` | |
| `newsletterUpdateDescription` | `(jid: string, description: string)` | |
| `newsletterUpdatePicture` | `(jid: string, content: WAMediaUpload)` | buffer, path or stream |
| `newsletterRemovePicture` | `(jid: string)` | |
| `newsletterPinMessages` | `(jid: string, serverIds: string \| string[])` | |
| `newsletterUnpinMessages` | `(jid: string, serverIds: string \| string[])` | |
| `newsletterReactionMode` | `(jid: string, mode: string)` | `ALL` · `BASIC` · `NONE` · `BLOCKLIST` |
| `newsletterUpdateReactions` | `(jid: string, setting: string)` | validates against the same four values |
| `newsletterUpdateUserSetting` | `(jid, type, value: boolean)` | `type`: `ADMIN_NOTIFICATIONS` · `FOLLOWER_NOTIFICATIONS` |
| `newsletterReactMessage` | `(jid, serverId, reaction?: string)` | empty string removes the reaction |
| `newsletterCanPostStatus` | `(jid: string)` | whether this account may post status |
| `newsletterLabelAiContent` | `(jid, serverId, messageType = 'MESSAGE')` | AI-content label |
| `newsletterLabelPaidPartnership` | `(jid, serverId, messageType = 'MESSAGE')` | paid-partnership label |

```js
await sock.newsletterUpdatePicture(channel, fs.readFileSync('banner.jpg'))
await sock.newsletterPinMessages(channel, ['100', '101'])
await sock.newsletterReactionMode(channel, 'BASIC')
await sock.newsletterReactMessage(channel, serverId, '👍')
```

#### Admin

| Method | Signature | Notes |
| --- | --- | --- |
| `newsletterCreateAdminInvite` | `(jid: string, userJid: string)` | |
| `newsletterRevokeAdminInvite` | `(jid: string, userJid: string)` | |
| `newsletterAcceptAdminInvite` | `(jid: string)` | accept an invite you received |
| `newsletterPendingAdminInvites` | `(jid: string)` | |
| `newsletterAdminCapabilities` | `(jid: string)` | what this account may do in the channel |
| `newsletterDemote` | `(jid: string, userJid: string)` | |

```js
await sock.newsletterCreateAdminInvite(channel, '919999999999@s.whatsapp.net')
const pending = await sock.newsletterPendingAdminInvites(channel)
const caps = await sock.newsletterAdminCapabilities(channel)
```

#### Discovery

| Method | Signature | Notes |
| --- | --- | --- |
| `newsletterRecommended` | `(options?)` | `limit`, `countryCodes`, `fetchStatusMetadata` |
| `newsletterSimilar` | `(jid: string, options?)` | channels like this one |
| `newsletterDirectoryList` | `(options?)` | `limit`, `cursorToken` |
| `newsletterDirectorySearch` | `(searchText: string, options?)` | `categories`, `limit`, `cursorToken` |
| `newsletterDirectoryCategories` | `(options?)` | category tree |

```js
const recs = await sock.newsletterRecommended({ limit: 10, countryCodes: ['IN'] })
const similar = await sock.newsletterSimilar(channel, { limit: 10 })
const found = await sock.newsletterDirectorySearch('football', { limit: 20 })
```

#### Moderation and insights

| Method | Signature | Notes |
| --- | --- | --- |
| `newsletterInsights` | `(jid: string, options?)` | reach and engagement |
| `newsletterEnforcements` | `(jid: string, locale = 'en_US')` | enforcement records |
| `newsletterReports` | `(locale = 'en_US')` | reports against channels |
| `newsletterAppealReport` | `(reportId: string, reason: string)` | appeal one |
| `newsletterMyAddOns` | `(options?)` | your add-ons (`limit`, `jid`) |
| `newsletterStatusMyAddOns` | `(options?)` | status add-ons |

```js
const insights = await sock.newsletterInsights(channel, { limit: 20 })
const reports = await sock.newsletterReports('en_US')
await sock.newsletterAppealReport(reportId, 'posted by mistake')
```

---

### Mute: two paths

The forks disagree about how muting works, so both paths exist. The default is elaina's.

| Method | Path | When to use |
| --- | --- | --- |
| `newsletterMute(jid)` / `newsletterUnmute(jid)` | user settings (`ADMIN_NOTIFICATIONS`) | **default** — works against this repo's pinned client revision |
| `newsletterMuteLegacy(jid)` / `newsletterUnmuteLegacy(jid)` | dedicated `mute_v2` query | client generations that still serve `mute_v2` (whiskeysockets / itsliaaa) |

```js
await sock.newsletterMute(channel)          // setting-based
await sock.newsletterMuteLegacy(channel)    // dedicated query
```

If the legacy pair answers `400`, the setting-based pair is the one that works.

### Generic dispatch

```js
await sock.newsletterAction(jid, 'FOLLOW')   // any QueryIds name
```

User-called only: nothing in the library invokes it, and `test/no-auto-follow.test.js` fails if anything starts to.
It is the one place `QueryIds[…]` may be indexed dynamically.

---

### Types

All of them are declared in `src/Types/Mex.ts` alongside `QueryIds` and `XWAPaths`, so the whole newsletter surface is
one file. Import them from the package root or from `Types/Mex` — there is no separate newsletter types module.

```ts
import type {
    NewsletterMetadata, NewsletterState, NewsletterVerification, NewsletterMute,
    NewsletterReactionMode, NewsletterViewerMetadata, NewsletterReaction,
    NewsletterFetchedUpdate, SubscriberAction, ReactionModeUpdate,
    NewsletterSettingsUpdate, NewsletterMetadataExtended
} from '@teamolduser/khichdi'
```

#### `NewsletterMetadata` — 18 fields

elaina's shape is the base (what every method above returns); innovatorssoft's extra fields are merged in.

| Field | Type | From |
| --- | --- | --- |
| `id` | `string` | elaina |
| `owner` | `string?` | elaina |
| `name` | `string` | elaina |
| `description` | `string?` | elaina |
| `invite` | `string?` | elaina |
| `creation_time` | `number?` | elaina |
| `subscribers` | `number?` | elaina |
| `verification` | `'VERIFIED' \| 'UNVERIFIED'?` | elaina |
| `mute_state` | `'ON' \| 'OFF'?` | elaina |
| `thread_metadata` | `{ creation_time?, name?, description? }?` | elaina |
| `picture` | `{ url?, directPath?, mediaKey?, id? } \| string \| null?` | **both** — object here, path string there |
| `reaction_codes` | `{ code, count }[] \| NewsletterReactionMode?` | **both** — tally here, single mode there |
| `state` | `NewsletterState?` | innovatorssoft |
| `nameTime` | `number?` | innovatorssoft |
| `descriptionTime` | `number?` | innovatorssoft |
| `handle` | `null?` | innovatorssoft |
| `preview` | `string \| null?` | innovatorssoft |
| `viewer_metadata` | `NewsletterViewerMetadata?` | innovatorssoft |

`NewsletterMetadataExtended` is an alias of `NewsletterMetadata`.

#### Exported union types

| Type | Values |
| --- | --- |
| `NewsletterState` | `'ACTIVE' \| 'GEOSUSPENDED' \| 'SUSPENDED'` |
| `NewsletterVerification` | `'VERIFIED' \| 'UNVERIFIED'` |
| `NewsletterMute` | `'ON' \| 'OFF' \| 'UNDEFINED'` |
| `NewsletterReactionMode` | `'ALL' \| 'BASIC' \| 'NONE'` |
| `SubscriberAction` | `'promote' \| 'demote'` |

---

### Query ids and generations

`QueryIds` has 63 members, `XWAPaths` 51. The **primary** values are elaina's — the generation this repo's pinned
client revision speaks. Other forks' values are kept as `_ALT` constants, each commented with its source:

```ts
QueryIds.FOLLOW      // '24404358912487870'  — use this
QueryIds.FOLLOW_ALT  // '7871414976211147'   — innovatorssoft's older generation, do not use
```

| Group | Count | Source |
| --- | --- | --- |
| primary | 45 | elaina |
| ours only | 3 | this repo |
| `_ALT` alternates | 15 | whiskeysockets + itsliaaa, and innovatorssoft |

`test/no-auto-follow.test.js` forbids any file outside `src/Types/Mex.ts` from referencing an `_ALT` / `_LEGACY`
constant — a wrong-generation id fails at runtime, and a used id is a live capability.

---

### Helpers merged onto the socket

`makeWASocket()` runs `makeUsernameSocket()` and then `makePortedSocket()`, so ported helpers sit on the socket even
though they live outside `Socket/`:

```js
await sock.getUsername('919999999999')      // Extras/chats-extras
await sock.setUsername('myhandle')          // Socket/username
await sock.fetchAbout(jid)
await sock.reportSpam(jid)
await sock.checkAccountHealth()
await sock.updateTextStatus('text', {})
await sock.fetchPrivacySettings()
await sock.updateLastSeenPrivacy('contacts')
```

---

### Endpoint allowlist

The websocket refuses any `waWebSocketUrl` that is not a WhatsApp host or loopback.

```js
makeWASocket({ ... })                                    // wss://web.whatsapp.com — allowed
makeWASocket({ waWebSocketUrl: 'wss://proxy.local' })     // throws
makeWASocket({ waWebSocketUrl: 'wss://proxy.local',
               allowCustomEndpoint: true })               // allowed, logs a warning naming the host
```

Deliberate: a library that connects anywhere is indistinguishable from one that phones home. Details in
`[`SECURITY.md`](../SECURITY.md)`.

### Dependencies

| Dependency | State | Why |
| --- | --- | --- |
| `libsignal` | `npm:@teamolduser/libsignal@1.0.1` | upstream 6.0.0 with its own `console.*` calls commented out; diff recorded in [`SECURITY.md`](../SECURITY.md) |
| `ffmpeg-static` | **optional** | present → bundled binary; absent → system `ffmpeg`, and features that need it report a clear error instead of crashing at import |

---

### Tests and guards

```bash
node --test test/*.test.js                                  # 128 tests
node scripts/audit-elaina-parity.mjs ../elaina-baileys      # byte parity, 15 ported modules
node scripts/check-revision.mjs                             # pinned revision vs the live web client
node scripts/verify-live.mjs --payments                     # real send path, your own paired session
```

| Test file | Locks down |
| --- | --- |
| `no-auto-follow.test.js` | no automatic follow, no hardcoded `@newsletter` JID, alternates never used |
| `socket-surface.test.js` | every chats/communities/groups/newsletter method from all four forks exists |
| `newsletter-types.test.js` | the 11 newsletter types and the 18-field metadata shape |
| `newsletter-surface.test.js` | the 55 newsletter methods in the compiled module |
| `signal-roundtrip.test.js` | Signal encrypt/decrypt through the pinned libsignal |
| `endpoint-allowlist.test.js` | the websocket guard, including lookalike-host and userinfo spoofing |

### Build and test

```bash
node -v            # 24.x or newer
npm install
npm run build      # src/*.ts → lib/*.js
node --test test/*.test.js
```

### What is *not* merged

Stated plainly so nobody assumes more than is true: `Socket/business*`, `messages-recv`, `messages-send`,
`rich-messages`, `mex`, `socket` and `username` were **not** diffed method-by-method against the four forks. Only the
15 modules under `src/Extras/` have byte-level parity coverage, and `Utils/`, `WABinary/`, `Defaults/` are covered by
the elaina parity audit alone.
