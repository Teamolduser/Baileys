# VoIP V2 (`VoipV2`)

`VoipV2` is [WhiskeySockets/Baileys `packages/voip`](https://github.com/WhiskeySockets/Baileys/tree/master/packages/voip)
ported into this package: 1:1 and group calls, call links, audio and video players, on WhatsApp's calling stack
compiled to WebAssembly. It is exported as a namespace because its names overlap the Anya/Elaina layer
(`Call`, `CallStatus`, `CallState`, `AudioPlayer` …).

```ts
import makeWASocket, { VoipV2 } from '@teamolduser/khichdi'

const sock = makeWASocket({ auth: state })
const manager = await VoipV2.createCallManager(sock)

manager.on('call', async call => {
	await call.answer()
	await call.play(VoipV2.createAudioResource('./greeting.mp3'))
})

const call = await manager.call('919999999999@s.whatsapp.net')
await call.play(VoipV2.createAudioResource('./hold-music.mp3'))
await call.hangup()
```

## Answering, holding and hanging up

```ts
manager.on('call', async call => {
	console.log('from', call.peerJid, 'kind', call.kind) // audio | video
	await call.answer()
	await call.play(VoipV2.createAudioResource('./hello.mp3'))
	// wait until the call ends, or end it yourself
	await VoipV2.entersState(call, VoipV2.CallStatus.ended, 60_000).catch(() => {})
})
```

## Video

```ts
const call = await manager.call(jid, { video: true })
await call.sendVideo(VoipV2.createVideoResource('./clip.mp4'))
```

## Relay transport

Media rides a data channel opened by a dialer:

```ts
import { VoipV2 } from '@teamolduser/khichdi'

const manager = await VoipV2.createCallManager(sock, {
	dialer: VoipV2.createNodeDatachannelDialer() // needs the optional `node-datachannel` peer
})
```

In a browser, use `createBrowserDatachannelDialer()` instead. The relay channel itself is opened by `openRelay`
(`VoipV2/relay/connection.ts`), and the answer SDP comes from `buildRelayAnswerSdp` (`VoipV2/relay/sdp.ts`).

## Modules

| Module | Exports | What it does |
|---|---|---|
| `VoipV2/manager.ts` | `createCallManager`, `CallManager`, `IncomingCall` | owns the calls for one socket, emits incoming calls, group calls and missed calls |
| `VoipV2/call.ts` | `Call`, `CallStatus`, `CallKind`, `CallStats`, `VideoOptions` | one call: `answer`, `hangup`, `play`, `sendVideo`, reactions, stats |
| `VoipV2/host.ts` | `VoipHost`, `RelayDialer`, `RelayChannel`, `RelayEndpoint`, `DeviceKeyPolicy` | the contracts the engine talks to |
| `VoipV2/baileys-host.ts` | `createVoipHost` | adapts a Baileys socket to the engine's host contract |
| `VoipV2/tc-token-bridge.ts` | `readTokenFor`, `issueTokenFor` | the two tc-token hooks, written against this fork's store |
| `VoipV2/wasm.ts` | `loadEngine`, `forwardEngineLogs` | loads the WASM engine and routes its Rust logs to your logger |
| `VoipV2/wire.ts` | `CallMedia`, `CallLink`, `GroupCallRoster`, `WaitingRoom`, `WireAction`, `CallEngineEvent` | wire-level call and group-call shapes |
| `VoipV2/receiver.ts` | `CallReceiver`, `SpeakingMap` | receives call media and reports who is speaking |
| `VoipV2/player.ts` | `createAudioPlayer`, `AudioPlayer`, `AudioPlayerStatus` | plays an audio resource into a call |
| `VoipV2/resource.ts` | `createAudioResource`, `AudioResource`, `StreamType` | what a player plays |
| `VoipV2/audio.ts` | `SAMPLE_RATE`, `FRAME_MS`, `FRAME_SAMPLES`, `FRAME_BYTES`, `frameLevel`, `FrameSplitter`, `frameToBuffer` | the audio clock and frame helpers |
| `VoipV2/video.ts` | `createVideoResource`, `createVideoFileWriter`, `VideoResource`, `VIDEO_CODEC`, `VIDEO_CLOCK_RATE` | video resources and file writers |
| `VoipV2/video-player.ts` | `createVideoPlayer`, `VideoPlayer`, `VideoPlayerStatus` | plays a video resource into a call |
| `VoipV2/video-receiver.ts` | `VideoReceiver`, `ReceivedVideoFrame` | receives the peer's video frames |
| `VoipV2/annexb.ts` | `AnnexBSplitter`, `splitNalUnits`, `splitAccessUnits`, `joinNalUnits`, `nalType`, `spsCodec`, `NalUnitType` | H.264 Annex-B parsing |
| `VoipV2/util.ts` | `entersState` | waits until a call reaches one of the given states |
| `VoipV2/relay/node.ts` | `createNodeDatachannelDialer` | the Node relay dialer, on the optional `node-datachannel` peer |
| `VoipV2/relay/browser.ts` | `createBrowserDatachannelDialer` | the browser relay dialer |
| `VoipV2/relay/connection.ts` | `openRelay`, `RELAY_CHANNEL_LABEL`, `RELAY_CHANNEL_OPTIONS`, `RelayDialerOptions` | the data channel both dialers open |
| `VoipV2/relay/sdp.ts` | `buildRelayAnswerSdp` | the SDP answer the relay needs |

## The engine

- **Rust compiled to WebAssembly.** The engine is vendored already built under `src/VoipV2/pkg/`; upstream does not
  commit the build output, so it is taken from the published `baileys-voip` package.
- **Using it needs no Rust toolchain.** `npm run build` copies `src/VoipV2/pkg/` into `lib/VoipV2/pkg/`
  (`node scripts/copy-voip2-assets.mjs`), because `tsc` emits only what it compiles. Rust plus `wasm-pack` are needed
  only to rebuild the engine from upstream's `packages/voip/rust/`.
- **`node-datachannel` is an optional peer** (`>=0.33.6`), needed only by `createNodeDatachannelDialer`.

## Anya's own VoIP layer

`src/Voip` and the `sock.makeVoipClient()` API are a separate, older engine (the Elaina-style unified `voip` client:
`voip.call()`, `voip.callGroup()`, `voip.joinGroupCall()`). See [Calls](./calls.md) for that one. Both can live in the
same process; pick one per socket.
