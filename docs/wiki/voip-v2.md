# VoIP V2 (`VoipV2`)

`src/VoipV2` is [WhiskeySockets/Baileys `packages/voip`](https://github.com/WhiskeySockets/Baileys/tree/master/packages/voip)
ported into this package: 1:1 and group calls, call links, audio and video players, on WhatsApp's
calling stack compiled to WebAssembly.

It lives in its own namespace because its names overlap the Anya/Elaina layer in `src/Voip`
(`Call`, `CallStatus`, `CallState`, `AudioPlayer` …), so nothing above breaks:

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

- `createCallManager(sock)` / `CallManager` own the calls for one socket; `IncomingCall` and the
  `MissedCallInfo` / `GroupCallNotice` types describe what comes in.
- `Call` exposes `answer`, `hangup`, `play`, `sendVideo`, `reaction` and the `CallStatus` /
  `CallState` / `CallEndReason` types; `CallReceiver` + `SpeakingMap` report who is talking.
- Media: `createAudioPlayer` / `AudioPlayer` / `createAudioResource` / `AudioResource` /
  `StreamType` for audio, `createVideoPlayer` / `VideoPlayer` / `createVideoResource` /
  `VideoResource` / `VIDEO_CODEC` / `VIDEO_CLOCK_RATE` for video, and `AnnexBSplitter`,
  `splitNalUnits`, `splitAccessUnits`, `joinNalUnits`, `nalType`, `spsCodec`, `NalUnitType` for
  H.264 Annex-B handling. `FRAME_MS`, `FRAME_SAMPLES`, `SAMPLE_RATE` and `frameLevel` are the audio
  clock constants.
- Relay: `createNodeDatachannelDialer` (`relay/node.ts`, needs the optional `node-datachannel` peer)
  and `createBrowserDatachannelDialer` (`relay/browser.ts`); `openRelay`, `RELAY_CHANNEL_LABEL`,
  `RELAY_CHANNEL_OPTIONS` and `buildRelayAnswerSdp` are the pieces they are built from, with
  `RelayDialer`, `RelayChannel`, `RelayEndpoint` and `RelayEvents` as the contracts.
- `entersState()` is the small wait-for-state helper, `loadEngine()` / `forwardEngineLogs()` load the
  WASM engine and route its Rust log records to your logger.
- `createVoipHost(sock, dialRelay)` (`baileys-host.ts`) adapts a socket to the engine's `VoipHost`
  contract. Two hooks needed adapting for this fork, in `tc-token-bridge.ts`: `readTokenFor` reads
  the stored tc token, and `issueTokenFor` is a no-op because this fork has no on-demand issuance
  (tokens arrive with the server's notifications). `isConnected` uses the socket's websocket.

## The engine

The engine is Rust compiled to WebAssembly. The build output (`baileys_voip.js`,
`baileys_voip.d.ts`, `baileys_voip_bg.wasm`) is vendored under `src/VoipV2/pkg/` from the published
`baileys-voip@0.1.1` package, because upstream does not commit it — it is produced by
`packages/voip/scripts/build-wasm.mjs` from `packages/voip/rust/`. Using it needs no Rust toolchain, because the build output is vendored already built.

`tsc` emits only what it compiles, so `npm run build` finishes with `node scripts/copy-voip2-assets.mjs`, which copies
`src/VoipV2/pkg/` into `lib/VoipV2/pkg/` (`npm run check:voip2-assets` fails when that copy is stale). Rebuilding the
engine from `packages/voip/rust/` is the only thing that needs a Rust toolchain plus `wasm-pack`.

[← back to the README](../README.md)

## Setup

Nothing to build: the engine is vendored already compiled, and `npm run build` copies `src/VoipV2/pkg/` into
`lib/VoipV2/pkg/` for you.

1. **Pick your relay dialer.** The browser dialer needs nothing. The Node one needs the optional peer:

   ```bash
   npm i node-datachannel
   ```

2. **Import the namespace** — the engine loads on the first call, so nothing happens at import time:

   ```ts
   import { VoipV2 } from '@teamolduser/khichdi'

   const manager = await VoipV2.createCallManager(sock)
   ```

3. **Check the copy after a build** (CI does this too):

   ```bash
   npm run build                     # tsc + tsc-esm-fix + copy-voip2-assets.mjs
   npm run check:voip2-assets        # fails when lib/VoipV2/pkg is stale
   ```

4. **Only to rebuild the engine** from upstream's Rust crate do you need `cargo`, `wasm-pack` and `wasm-opt`; the
   output is the three files in `src/VoipV2/pkg/`. Using the port never needs a Rust toolchain.
