# Upstream sync — WhiskeySockets/Baileys, December 2026

What WhiskeySockets shipped in December 2026, and what happened to each change in this fork. Upstream moved to a
**monorepo with a Rust core** in v7.1.0, so a good part of December is an architecture change rather than a patch.

## Added

| Upstream commit | What it does | Where it lives here |
|---|---|---|
| `a1ace04` | **fix(app-state): stop sync work from a closed connection** — a connection counter invalidates in-flight app-state syncs, so a reconnect cannot keep writing stale pages | `src/Socket/chats.ts`: `appStateConnection`, `isAppStateConnectionActive()`, the `resyncAppState` loop guard, `assertPatchConnection()` on the patch path, and the increment on `connection.update` → `close` |

## Skipped, with the reason

| Upstream commit(s) | What it is | Why it is not here |
|---|---|---|
| `8aa776c`, `65c39a6` | The Noise session and app-state page processing moved into a **Rust core** (`packages/baileys` + native bindings) | This fork is a single TypeScript package. Porting it would mean shipping a native binary and rewriting the socket, not applying a patch |
| `f8a483a` | Proto release tooling: `packages/proto/scripts/update.mjs` now emits revisioned data | That `protococktail` tooling does not exist here; this fork regenerates the proto with `pbjs`/`pbts` (`WAProto/fix-imports.js`) |
| `2a30322` | Release workflows for the monorepo (`core-release.yml`, `libsignal-release.yml`) | This fork publishes one package through its own `publish-release*.yml` |
| `14e169f` | Test-only: isolate lifecycle auth state in memory | Written against the Rust harness |
| `84ada74`, `b86a5a9`, `ae39ce7`, `39ee2f4`, `eb22be4`, `18e2c5f`, `f352e5c`, `0c83ea4`, `defcf1d`, `2f3dc19`, `c6dc0c9`, `d1677b3`, `cb8bf90`, `cfa5fd0`, `1dcd33a`, `559997e`, `295b5c9` | README, docs navigation, logo and Discord links | Documentation for the monorepo. The one piece of real information in them — the migration paths — is below |
| `b8ea761`, `185e605`, `94d544c`, `a829688`, `67ddb76`, `1ed67f8` | Merge commits | Nothing of their own |

## What the migration notes say

Upstream's December README edits boil down to three things, kept here so the links are not lost:

- **Do not install from `master`.** Use the npm releases; they are regular now.
- **v7.0.x migration:** <https://baileys.wiki/migration/v7>
- **v7.1.x migration:** <https://baileys.wiki/migration/v7-1-0> — the release that introduced the Rust core.

This fork is on its own version line (`1.0.0-beta.x`) and does not follow those migrations; the links are here only so a
reader coming from upstream knows where to look.

## Earlier months

For November and the commits before it — the `<status>` stanza ack (`#2958`), the `a.whatsapp.net` placeholder media host
(`#2900`, which was already handled here), the WhatsApp Web revision bumps and the copyright year — see the
"WhiskeySockets sync" section of the README.
