# Interactive APIs: V1, V2 and V3

[← back to the README](../README.md)

Buttons, interactive messages, carousel, cards, lists, templates and native flow exist in three versioned naming
layers. No name is renamed or removed: the unversioned exports keep working, and each layer is an alias family over
real code.

| Layer | File | What it is |
|---|---|---|
| **V1** | `src/Utils/interactive-messages-v1.ts`, `src/Extras/v1.ts` | WhiskeySockets/Baileys `Utils/interactive-messages.ts` ported 1:1, re-exported with a `V1` suffix |
| **V2** | `src/Extras/v2.ts` | Elaina-derived aliases plus the button and list senders (`sendButtonsV2`, `generateTemplateMessageV2`, …) |
| **V3** | `src/Extras/v3.ts` | every alias that already existed in V2, re-exported with a `V3` suffix |

## Picking one

```ts
import {
	buildInteractiveMessageV1,   // upstream shape, upstream behaviour
	buildInteractiveMessageV2,   // Elaina-shaped alias
	buildInteractiveMessageV3,   // same function, newest name
	sendButtonsV2,
	buildListMessageV1
} from '@teamolduser/khichdi'
```

- New code: `sendButtonsV2` (quick replies) or the `nativeFlow` content key.
- Code that must match upstream Baileys exactly: the `V1` names.
- Pinning the newest name without changing behaviour: `V3`.

## V1 is upstream, not older Anya code

`src/Utils/interactive-messages-v1.ts` is a copy of the upstream file, so it behaves exactly like upstream — including
its retired stubs:

```ts
buildButtonsMessageV1 // throws Boom 400: buttonsMessage is no longer sent; use replyButtons or native flow
```

The implementation is still in the file; it refuses to build a `buttonsMessage` because WhatsApp no longer renders
that message type. Use `buildReplyButtonsV1` or the native-flow builders instead.

V1 exports: `buildInteractiveMessageV1`, `buildInteractiveContentV1`, `patchInteractiveMessageForDeviceV1`,
`buildButtonsMessageV1`, `buildReplyButtonsV1`, `replyButtonsToInteractiveV1`, `buildTemplateMessageV1`,
`buildTemplateButtonsV1`, `buildListMessageV1`, `buildListSectionsV1`, `buildNativeFlowButtonV1`,
`buildNativeFlowResponseV1`, `getNativeFlowNameV1`, `getInteractiveResponseV1`, `getBizNodeForMessageV1`, plus the
matching `…V1` type aliases (`InteractiveMessageOptionsV1`, `NativeFlowOptionsV1`, `ListSectionV1`, …).

## V2 has two parts

- The Elaina-derived aliases that were already in `src/Extras/v2.ts` (`CarouselV2`, `AIRichCarouselV2`, `ElainaButtonV2`, …).
- The button, list and template sender aliases added later: `sendButtonsV2`, `sendInteractiveMessageV2`,
  `buildInteractiveButtonsV2`, `generateInteractiveButtonMessageV2`, `generateInteractiveListMessageV2`,
  `generateTemplateMessageV2`, `generateNativeFlowMessageV2`, `buildButtonsMessageV2`, `buildTemplateMessageV2`,
  `buildListMessageV2`, `buildReplyButtonsV2`, `buildTemplateButtonsV2`, `buildListSectionsV2`,
  `buildNativeFlowButtonV2`, `buildNativeFlowResponseV2`.

See [Elaina-derived interactive APIs (V2 naming)](./interactive-v2.md) for the Elaina side.

## V3 adds no behaviour

`src/Extras/v3.ts` re-exports every V2 alias under a `V3` name, so `buildListMessageV3 === buildListMessageV2`. Its only
job is to let a caller pin the newest name. `sendInteractiveMessageV2` is defined in `Addons/button-sender.ts`, so
`sendInteractiveMessageV3` points there rather than at `src/Extras/v2.ts`.

## Retired vs available

| Function | State |
|---|---|
| `buildListMessageV1`, `buildTemplateMessageV1`, `buildNativeFlowButtonV1`, `buildInteractiveMessageV1` | work |
| `buildReplyButtonsV1`, `replyButtonsToInteractiveV1` | work |
| `buildButtonsMessageV1` | throws `Boom 400` (retired upstream) |

## Per-version pages

- [V1 — upstream port](./interactive-v1.md)
- [V2 — Elaina-derived aliases and senders](./interactive-v2.md)
- [V3 — alias of V2](./interactive-v3.md)
