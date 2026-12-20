# VoIP calls

`src/Voip` is the merged Anya + Elaina calling layer: a WebAssembly calling engine plus a relay
transport over `@roamhq/wrtc`, wrapped in one client so callers never pick an engine themselves.

```ts
import makeWASocket, { makeVoipClient, CallState } from '@teamolduser/khichdi'

const sock = makeWASocket({ auth: state, voip: true }) // `voip` enables incoming calls
const voip = await makeVoipClient(sock, { ffmpegPath: '/usr/bin/ffmpeg' })

// place a call, then hang up when you are done
const call = await voip.initiateCall('919999999999@s.whatsapp.net', { video: false })
call.on('state', (state: CallState) => console.log('call state', state))

await voip.endCall(call.id)

// or answer what is ringing
const [ringing] = await voip.activeCalls()
if (ringing) await voip.acceptCall(ringing.id)
```

- `makeVoipClient(socket, options)` returns the merged client: `initiateCall`, `acceptCall`,
  `rejectCall`, `endCall`, `activeCalls`, `sendVideoFrame`. Options cover `socket` / `sock` / `conn`
  aliases, `logger`, `debug`, and the `ffmpegPath` / `wasmPath` / `resourcesPath` overrides.
- `attachVoipToSocket(sock, voipConfig)` is the lower-level wiring: it handles the call stanzas on a
  socket you already own, and only accepts incoming calls when the socket was created with `voip`.
- `createVoipClient(config)` / `VoipClient` is the Elaina-style separate-session client.
- Media: `AudioFeeder` and `PlaylistAudioFeeder` stream audio into a call, `VideoFeeder` with
  `VIDEO_FORMAT_I420` streams video, and `checkFfmpegAvailable()` tells you whether the video path
  can run at all.
- Diagnostics: `voipDiagnostics` / `VoipDiagnostics` and `CallTimelineStore` record a per-call
  timeline; `sanitizeJid`, `summarizeAttrs` and `summarizeNode` redact and summarise log payloads.
  `normalizeTerminateReason` maps a raw terminate reason onto the public set.

[← back to the README](../README.md)

## Setup

Nothing to install for audio calls: the engine (`assets/wasm/whatsapp.wasm`, `loader.js`, `worker-modules.js`) and the
WebRTC relay (`@roamhq/wrtc`) ship with the package.

1. **Check the engine assets are there.** `ensureWasmAssets()` returns the directory they live in, or `null` when the
   package was installed with assets stripped:

   ```ts
   import { ensureWasmAssets, makeVoipClient } from '@teamolduser/khichdi'

   const wasmDir = ensureWasmAssets() // bundled <package>/assets/wasm
   // containers / read-only node_modules: copy them somewhere writable, then point the client at it
   const copied = ensureWasmAssets('./voip-assets')
   const voip = await makeVoipClient(sock, { resourcesPath: copied ?? wasmDir ?? undefined })
   ```

2. **Video calls need ffmpeg.** `ffmpeg-static` ships with the package, so `checkFfmpegAvailable()` normally returns
   `true`. If your deployment strips it (Alpine, distroless, Lambda), install ffmpeg in the image and pass the binary:

   ```ts
   if (!(await checkFfmpegAvailable())) throw new Error('install ffmpeg for video calls')
   const voip = await makeVoipClient(sock, { ffmpegPath: '/usr/bin/ffmpeg' })
   ```

3. **Incoming calls need the socket flag.** `makeWASocket({ auth, voip: true })` is what makes the call stanzas reach
   `attachVoipToSocket`; without it the layer only places calls.

4. **Overrides**, when the defaults do not fit: `wasmPath` (the `.wasm` file), `resourcesPath` (the folder holding the
   assets), `ffmpegPath`, `logger`, `debug`.
