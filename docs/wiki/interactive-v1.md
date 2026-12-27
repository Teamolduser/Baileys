# V1 interactive API (upstream port)

[← back to the README](../README.md)

V1 is WhiskeySockets/Baileys `packages/baileys/src/Utils/interactive-messages.ts` ported 1:1 into
`src/Utils/interactive-messages-v1.ts`, with every export re-exported under a `V1` name from `src/Extras/v1.ts`.

Use V1 when you want upstream's exact shapes and behaviour. It is a copy of the upstream file, not Anya's older code.

```ts
import { buildListMessageV1, buildNativeFlowButtonV1 } from '@teamolduser/khichdi'

const list = buildListMessageV1({
	body: 'Pick one',
	buttonText: 'Open',
	sections: [{ title: 'Options', rows: [{ id: 'a', title: 'A' }] }]
})
```

## Functions

| Function | Kya banata hai |
|---|---|
| `buildInteractiveMessageV1` | `interactiveMessage` (body, footer, header, native flow or carousel) |
| `buildInteractiveContentV1` | interactive content, picking native flow vs carousel |
| `patchInteractiveMessageForDeviceV1` | device-specific patch on an interactive message |
| `buildButtonsMessageV1` | **retired** — throws `Boom 400` (see below) |
| `buildReplyButtonsV1` | `buttonsMessage`-free reply buttons |
| `replyButtonsToInteractiveV1` | reply buttons converted into an interactive message |
| `buildTemplateMessageV1` | `templateMessage` with hydrated buttons |
| `buildTemplateButtonsV1` | hydrated template buttons |
| `buildListMessageV1` | `listMessage` (sections and rows) |
| `buildListSectionsV1` | `listMessage.sections` |
| `buildNativeFlowButtonV1` | one native-flow button |
| `buildNativeFlowResponseV1` | `interactiveResponseMessage` answering a flow |
| `getNativeFlowNameV1` | button name → native-flow name |
| `getInteractiveResponseV1` | reads the response out of an interactive message |
| `getBizNodeForMessageV1` | the biz node an interactive message carries |

## Types

`InteractiveMessageOptionsV1`, `NativeFlowOptionsV1`, `NativeFlowButtonV1`, `ListOptionsV1`, `ListSectionV1`,
`ReplyButtonV1`, `ReplyButtonsOptionsV1`, `TemplateButtonV1`, `TemplateOptionsV1`, `ButtonsHeaderV1`,
`InteractiveHeaderV1`, `InteractiveCarouselCardV1`, `InteractiveCarouselOptionsV1`, `InteractiveResponseV1`,
`NativeFlowResponseOptionsV1`, `LimitedTimeOfferOptionsV1`, `InteractiveMediaPreparerV1`.

## The retired stub

`buildButtonsMessageV1` still exists in the file but refuses to build:

```ts
buildButtonsMessageV1()
// Boom 400: buttonsMessage is no longer sent; use replyButtons or interactive (native flow) instead
```

WhatsApp no longer renders `buttonsMessage`, and upstream keeps the stub so old call sites fail loudly instead of
silently producing an unrenderable message. Use `buildReplyButtonsV1` or the native-flow builders instead.

## Carousel and cards

`buildInteractiveMessageV1` takes exactly one of `nativeFlow` or `carousel`:

```ts
buildInteractiveMessageV1({
	body: 'Pick a card',
	carousel: { cards: [{ header: { image: media }, body: 'Card 1', buttons: [] }] }
})
// Boom 400 if both, or if a carousel has no cards
```
