# V2 interactive API names

[← back to the README](../README.md)

V2 is a naming layer over two things:

1. The Elaina-derived aliases that were already in `src/Extras/v2.ts` — carousel, cards, native flow, sections, lists
   and the rich-message helpers.
2. The button, list and template sender aliases added later.

Both are re-exported through `src/Extras/index.ts`. These are names, not a separate wire protocol: a V2 alias points at
the same function as the unversioned name.

```ts
import { sendButtonsV2, buildListMessageV2, CarouselV2 } from '@teamolduser/khichdi'

await sendButtonsV2(sock, jid, {
	text: 'Choose',
	footer: 'Bot',
	buttons: [{ id: 'yes', text: 'Yes' }, { id: 'no', text: 'No' }]
})
```

## Button and list senders

| Alias | Source |
|---|---|
| `sendButtonsV2` | `Addons/button-sender.ts` |
| `sendInteractiveMessageV2` | `Addons/button-sender.ts` (defined there, not aliased) |
| `buildInteractiveButtonsV2`, `convertToInteractiveMessageV2` | `Addons/button-sender.ts` |
| `validateSendButtonsPayloadV2`, `validateSendInteractiveMessagePayloadV2`, `validateInteractiveMessageContentV2`, `validateAuthoringButtonsV2` | `Addons/button-sender.ts` |
| `generateInteractiveButtonMessageV2`, `generateInteractiveListMessageV2`, `generateTemplateMessageV2`, `generateNativeFlowMessageV2` | `Addons/interactive-message-basic.ts` |
| `generateCopyCodeButtonV2`, `generateUrlButtonMessageV2`, `generateQuickReplyButtonsV2`, `generateCombinedButtonsV2` | `Addons/interactive-message-basic.ts` |
| `buildInteractiveMessageV2`, `buildButtonsMessageV2`, `buildTemplateMessageV2`, `buildListMessageV2` | `Utils/interactive-messages.ts` |
| `buildReplyButtonsV2`, `buildTemplateButtonsV2`, `buildListSectionsV2`, `buildNativeFlowButtonV2`, `buildNativeFlowResponseV2` | `Utils/interactive-messages.ts` |

## Elaina-derived aliases

`CarouselV2` / `AIRichCarouselV2` (same class as `MB.Carousel`), `ElainaButtonV2`, `NativeFlowButtonV2`,
`AI_RICH_*V2` constants, `DividerTypeV2`, `ImagineTypeV2`, `ThinkingIconV2`, `TaskStatusV2`, `FooterActionTypeV2`,
`AddonActionTypeV2`, plus the native-flow constants `NATIVE_FLOW_NAMESV2`, `WEB_SUPPORTED_INTERACTIVE_FLOWSV2`,
`NATIVE_FLOW_BUTTON_LIMITV2`, `getNativeFlowNameByButtonNameV2`, `isWebSupportedButtonNameV2`,
`checkNativeFlowButtonsV2`.

`CarouselV2` is the Elaina name for the carousel builder: the bare `Carousel` name is a message *type* in this package,
so the class is exported as `CarouselV2` (also `AIRichCarousel`, `MB.Carousel`).

See [Interactive APIs: V1, V2 and V3](./interactive-versions.md) for how the three layers relate.
