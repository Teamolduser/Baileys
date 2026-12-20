# V2 interactive API names

[← back to the README](../README.md)

## Elaina-derived interactive APIs (V2 naming)

Elaina-derived carousel, native-flow, section, list, card and rich-message helpers have explicit `V2` aliases exported from `src/Extras/v2.ts` and re-exported through `src/Extras/index.ts`. These aliases are a naming layer for the ported API, not a separate wire protocol. The Elaina general-purpose builder is also exported as `ElainaButtonV2`; do not infer that Anya had a pre-existing `ButtonV2` API.

See the V2 naming guide for import guidance and the alias families.

## Legacy buttons and lists go out as a hosted business

The phone apps only render a legacy `buttonsMessage` or `listMessage` when it arrives from a **hosted business**, so
`getBizNodeForMessage` (in `Utils/interactive-messages.ts`) now builds that node instead of the bare one:

| message | `<biz>` child |
|---|---|
| `listMessage` | `list { type: product_list, v: 2 }` |
| `buttonsMessage` | `interactive { type: native_flow, v: 1 } > native_flow { v: 9, name: mixed }` |

Both carry `actual_actors=2`, `host_storage=2`, a `privacy_mode_ts` and a third-party `<quality_control>` child, so the
recipient sees the "this business uses a secure service from Meta" notice in the chat. Nothing changes on the sending
side: `sendMessage` with `buttons` or a list still takes the same payload. Native-flow (`interactive`) messages keep
their own `<biz>` node, because their flow name has to match it.
