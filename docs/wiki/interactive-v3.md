# V3 interactive API names

[← back to the README](../README.md)

`src/Extras/v3.ts` re-exports every alias that already existed in V2 under a `V3` name. It adds no behaviour: each V3
alias is the same function object as its V2 alias.

```ts
import { buildListMessageV2, buildListMessageV3 } from '@teamolduser/khichdi'

buildListMessageV3 === buildListMessageV2 // true
```

## Why it exists

So a caller can pin the newest name in their own code without depending on which V2 alias they started with, and so a
future breaking change has a name to land on while V2 keeps its current behaviour.

## Coverage

246 aliases: every `…V2` export of `src/Extras/v2.ts` has a `…V3` twin — buttons, senders, builders, carousel, cards,
lists, templates, native flow, AI-rich constants and the Elaina-derived helpers.

One alias points elsewhere: `sendInteractiveMessageV3` re-exports `sendInteractiveMessageV2` from
`Addons/button-sender.ts`, because that function is defined in the addon rather than aliased in `src/Extras/v2.ts`.

## When to use which

| Need | Use |
|---|---|
| Upstream Baileys shapes and behaviour | `…V1` |
| Elaina-derived names, current Anya senders | `…V2` |
| Newest name, same behaviour as V2 | `…V3` |

See [Interactive APIs: V1, V2 and V3](./interactive-versions.md) for the full picture.
