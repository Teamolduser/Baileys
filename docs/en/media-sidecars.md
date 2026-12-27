# Media sidecars

`encryptedStream` produces the sidecars WhatsApp Web sends alongside encrypted media, so the receiver can start
playing before the whole file has arrived. Nothing needs to be called: `sendMessage` goes through `encryptedStream`,
so every media send carries them.

| Media type | Field | Meaning |
|---|---|---|
| `video`, `audio` | `streamingSidecar` | one 10-byte HMAC per 64 KiB slice |
| `sticker` | `firstFrameSidecar`, `firstFrameLength` | the encrypted first frame |
| `image` | `scansSidecar`, `scanLengths` | one hash per progressive-JPEG scan |

```ts
import { encryptedStream } from '@teamolduser/khichdi'

const out = await encryptedStream(fileBuffer, 'video')
out.streamingSidecar   // Buffer | undefined — 10 bytes per 64 KiB slice
```

## Builders

`src/Utils/media-sidecar.ts` exports them so a caller can feed a stream by hand:

- `createStreamingSidecar(macKey, iv)` → `update(cipherChunk)`, `finalize()`
- `createFirstFrameSidecar(macKey, iv)` → `feedPlaintext(chunk)`, `feedCipher(chunk)`, `finalize(fileLength)`
- `createScansSidecar(macKey, iv, logger)` → `feedPlaintext(chunk)`, `finalize(fileLength, encFilePath)`

`alignScanLengthsToAesBlocks` is exported too, for the scan lengths WhatsApp expects.

## When a sidecar is empty

- `scansSidecar` needs a **progressive** JPEG. A baseline JPEG has one scan, so nothing is emitted.
- `firstFrameSidecar` needs a readable first frame in the sticker.
- A file that does not parse yields no sidecar and never blocks the send.
