# Chat themes, audio stickers, presence and the newer proto types

Everything on this page was merged from the elaina-baileys, innovatorssoft and WhiskeySockets forks. Each call below is
the same one the README shows, and the same one `test/chat-theme.test.js` and `test/elaina-1.4.12.test.js` assert.

## Chat themes

A chat theme is a `CHAT_THEME_SETTING` protocol message. Every call returns a `protocolMessage` of type `34` with a
`chatThemeSetting` inside it.

```ts
import { prepareChatThemeMessage, prepareChatThemeMessages } from '@teamolduser/khichdi'

await sock.sendMessage(jid, await prepareChatThemeMessage({ bubble: 'royal-blue' }))
await sock.sendMessage(jid, await prepareChatThemeMessage({ color: '#ff69b4' }))
await sock.sendMessage(jid, await prepareChatThemeMessage({ animatedWallpaper: 'aurora' }))
await sock.sendMessage(jid, await prepareChatThemeMessage({ reset: true }))

// a theme plus a different bubble needs two messages — use the plural helper
for (const message of await prepareChatThemeMessages({ theme: 'pink', bubble: 'royal-blue' })) {
    await sock.sendMessage(jid, message)
}
```

### What each call produces

| Call | `chatThemeSetting` |
|---|---|
| `{ bubble: 'royal-blue' }` | `colorSchemeId: "Royal-Blue"` + `settingTimestampMs` |
| `{ reset: true }` | `clearTheme: true` |
| `{ color: '#ff69b4' }` | `solidColor: { backgroundLightArgb: 4294928820, backgroundDarkArgb: 4294928820 }` |
| `{ animatedWallpaper: 'aurora' }` | `animatedWallpaper: { animatedWallpaperId: "aurora" }` |
| `{ theme: 'pink', bubble: 'royal-blue' }` | two messages — the theme first, then the bubble override |
| `{ bubble: 'not-a-theme' }` | throws `bubble is unknown; use setThemeGroup(jid, 'example')` |

### The preset tables

`CHAT_THEME_PRESETS` (49 IDs, e.g. `'royal-blue' → 'Royal-Blue'`, `'pink-tonal' → 'Pink@Tonal'`),
`CHAT_BUBBLE_PRESETS` (the same table), `CHAT_THEME_COLOR_PRESETS` (9 named colours) and
`CHAT_ANIMATED_WALLPAPER_PRESETS` (`gradient`, `iridescent`, `aurora`, `lava-lamp`).

`getChatThemeExamples()` returns all of them with usage lines, and `isChatThemeExample(value)` tells you whether a chat
command was asking for that list.

A custom wallpaper image is uploaded encrypted under the `'Chat Wallpaper'` HKDF info rather than its media type, which is
why `encryptedStream` takes an `hkdfInfo` override.

## Sound stickers (a sticker that plays a clip)

A sticker can carry a short sound (1–20 s, ogg/opus). WhatsApp sends it as `audioStickerMessage` (field 134) wrapping
the sticker, with the audio on `stickerMessage.audioMessage`. Optional — pass `audio` and it is a sound sticker, leave it
out and nothing changes:

```ts
await sock.sendMessage(jid, { sticker: fs.readFileSync('./cat.webp') })            // plain
await sock.sendMessage(jid, { sticker: fs.readFileSync('./cat.webp'),
                              audio: fs.readFileSync('./meow.ogg'),
                              audioEmoji: '🎵' })                                  // with sound
```

Receiving unwraps it like every other `FutureProofMessage`, so `getContentType()` still returns `stickerMessage` and
`stickerMessage.audioMessage` downloads through the normal media path.

`sound` is upstream's name for the same clip, and it adds WhatsApp Web's own limits (`Utils/sticker-sound.ts`): Ogg
Opus or MP4/M4A only, at most **1 MB** and **30 s**, and never in channels, statuses or bot chats — those throw a
`Boom` with status 400 instead of sending something the recipient would drop. `audio` / `audioUrl` keep working exactly
as before. A forward, and a quoted sticker, go out **without** the sound, which is what WA Web does.

## Polls with an end time or hidden voter names

Those arrive as `pollCreationMessageV6` (field 119) and decode like any other poll. The V6 format is chosen
automatically when you pass `endDate`, `hideParticipantName` or `canAddOption` to a `poll` message.

## Audio stickers

A sticker whose `audioMessage` carries the sound, so the client plays it when the sticker is tapped.

```ts
import { prepareAudioStickerMessage } from '@teamolduser/khichdi'

const { audioStickerMessage } = await prepareAudioStickerMessage({
    sticker: fs.readFileSync('./cat.webp'), // exactly one of sticker / image / video
    audio: fs.readFileSync('./meow.ogg') // converted to ogg/opus with ffmpeg unless it already is
})
await sock.sendMessage(jid, audioStickerMessage)
```

`image` goes through `sharp` / `@napi-rs/image` when installed; `video` and any audio that is not already ogg/opus go
through ffmpeg (the bundled `ffmpeg-static` binary, or the system one).

## Presence tracker

`PresenceTracker` (from innovatorssoft) keeps per-contact sessions, resolves LIDs, resubscribes on reconnect and emits
diagnostic events. It supersedes the smaller `presence-monitor`, and the root exports point at it.

```ts
import { createPresenceTracker, formatTimeAgo, parseTimezone } from '@teamolduser/khichdi'

const tracker = createPresenceTracker({ sock, logToConsole: false })
tracker.on('presence', event => console.log(event.contactJid, event.currentPresence, formatTimeAgo(event.timestamp)))
```

Time helpers travel with it: `formatDuration`, `formatTime`, `formatDateTime`, `formatTimeAgo`, `parseTimezone`,
`getTimezone` / `setTimezone`, plus `normalizeContactJid`, `isOnlinePresence`, `isOfflinePresence`.

## Newer proto types

### Drafts (elaina 1.4.12)

```ts
proto.ConversationDraft   // content, editTimestampMs, editorDeviceId — carried by Conversation.draft (field 570)
proto.DraftMessageSync    // chatJid, altChatJid, action, editTimestampMs, draft, clearReason (ProtocolMessage field 346)
proto.StatusPixKey        // key, keyType, displayName (InteractiveAnnotation field 74)
proto.DeviceCapabilities.DraftSync
proto.DeviceCapabilities.RecentConversationsOnDemand
proto.DeviceCapabilities.AiMuseJarvisGzip
proto.SyncActionValue.BusinessFolderChatPreferenceAction
```

### Fields the stock bundle does not declare

```ts
proto.StatusAttribution.StatusTemplate
proto.DeviceCapabilities.PhoneNumberSharing
proto.ClientPayload.IntegrationAttestation
proto.MembershipFormKeyFingerprintVerification
proto.GroupRootKeyRequest
proto.GroupRootKey
```

### `Message.vpcRequestMessage` (field 139)

Typed: `payloadSchemaVersion`, `requestId`, `scopeHint` (enum `ScopeHint`: `UNKNOWN`, `WA_ONLY`, `WAFFLE`, `WA_META_AI`,
`META_AI_ONLY`, `FOA_ONLY`).

### Two `ChatSolidColorWallpaper` types

A `.proto` cannot put two fields on tag 1, so the two shapes are separate types:

```ts
proto.ChatSolidColorWallpaper         // colorLight / colorDark, strings
proto.Message.ChatSolidColorWallpaper // backgroundLightArgb / backgroundDarkArgb, fixed32
proto.Message.ChatThemeSetting        // the theme message, under the name elaina uses
```

`Reader.discardUnknown` is `true` in this build, so an undeclared field is dropped on decode rather than kept as bytes —
which is why these types are declared instead of relying on a passthrough.
