## Database auth states

```ts
import makeWASocket, { usePostgresAuthState, useMySQLAuthState, useRedisAuthState, useNekoDBAuth, useTursoAuthState } from '@teamolduser/khichdi'

// PostgreSQL (`pg` is installed with the package) - pass a connectionString / config, or your own Pool
const { state, saveCreds, clearAuth, close } = await usePostgresAuthState({ connectionString: process.env.DATABASE_URL, session: 'bot-1' })
// MySQL / MariaDB (`mysql2` is installed with the package)
const mysql = await useMySQLAuthState({ uri: 'mysql://user:pass@host/db', table: 'baileys_auth', session: 'bot-1' })
// Redis (`ioredis` is installed with the package) - one hash per key type: <prefix>:<session>:<type>
const redis = await useRedisAuthState({ uri: 'redis://localhost:6379', session: 'bot-1' })
// NekoDB - pass a connected NekoDB instance
const neko = await useNekoDBAuth(db, 'baileys_auth')
// Turso / libSQL - local file, or Turso cloud with a token
const tursoLocal = await useTursoAuthState({ path: './auth.db', session: 'bot-1' })
const tursoCloud = await useTursoAuthState({ url: 'libsql://my-db-myorg.turso.io', authToken: process.env.TURSO_TOKEN, session: 'bot-1' })

const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)
```

- The MongoDB (`mongodb`), MySQL/MariaDB (`mysql2`), PostgreSQL (`pg`), and Redis (`ioredis`) drivers are declared as runtime dependencies, so the package manager installs them automatically. They are loaded only when the corresponding adapter is used. NekoDB still expects you to pass an already connected database instance.
- `session` lets several bots share one backend — a table, a Redis prefix, a folder or a file. Every adapter takes it
  now, including the file-based ones (`useMultiFileAuthState(folder, { session })`, `useSingleFileAuthState(file, { session })`);
  see sessions across the file-based adapters. `clearAuth()`
  deletes only that session, `close()` closes a connection the helper created itself (a pool / client you passed in is
  never closed).
- Writes are transactional (PostgreSQL / MySQL) or `MULTI` (Redis). Table names must be plain identifiers.
- `makeAuthStateFromStore(store)` builds the same thing on top of any key/value store that implements `AuthStore`.

## MongoDB Auth State 2 (`useMongoAuthState2`)

`useMongoAuthState2` is the Elaina-compatible MongoDB adapter added without changing the existing `useMongoAuthState` API. The `mongodb` driver is declared as a runtime dependency and is installed automatically with the package. Create a MongoDB-backed auth state from a URI:

```ts
import makeWASocket, { useMongoAuthState2 } from '@teamolduser/khichdi'

const auth = await useMongoAuthState2({
  uri: process.env.MONGODB_URI!,
  dbName: 'whatsapp',
  collectionName: 'baileys_auth',
  session: 'bot-1'
})

const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// On an intentional logout/reset, this deletes only the selected session.
// await auth.clearAuth()

// Call only when this auth-state instance is no longer needed.
// Since the adapter created the client from `uri`, close() closes that client.
// await auth.close()
```

You can instead pass an existing MongoDB `client`, `db`, or `collection`; those resources remain caller-owned and `close()` will not close them. Use the same `session` string to resume a bot and a different string for each independent bot sharing the collection. `clearAuth()` is destructive for that session. The adapter creates a unique `{ session, type, id }` index and uses batched reads plus `bulkWrite` for key updates/removals.

## Three Postgres adapters

All three write the same `baileys_auth` table with the same row shape and the same `session` namespacing, so you can
move between them without migrating anything.

| Adapter | Driver | Notes |
| --- | --- | --- |
| `usePostgresAuthState` | `pg` | the original port, loaded lazily |
| `usePostgresAuthState2` | `postgres` (postgres.js) | fits a project already using postgres.js / Supabase examples |
| `usePostgresAuthState3` | `pg` | explicit `ssl` switch plus your own pool `config` |

```ts
import { usePostgresAuthState2, usePostgresAuthState3 } from '@teamolduser/khichdi'

const a = await usePostgresAuthState2({ connectionString: process.env.DATABASE_URL, session: 'bot-1' })
const b = await usePostgresAuthState3({
	connectionString: process.env.DATABASE_URL,
	ssl: true,
	session: 'bot-1',
	config: { max: 5 }
})
```

Supabase pooler: `5432` is session mode, `6543` is transaction mode — and you do not have to say which. Both adapters
read the connection string: `usePostgresAuthState2` sets `prepare: false` for a transaction-mode pooler (port `6543`,
`?pgbouncer=true`, or a `-pooler.` host) and `ssl: 'require'` for any remote host — Supabase, Neon, Railway or plain
Postgres alike; `usePostgresAuthState3` infers the same TLS setting. `options` / `ssl` still win.

A leftover placeholder such as `hidden` in the host shows up as `getaddrinfo ENOTFOUND`, not as an auth error.

`ssl` defaults to `'auto'`: a remote host gets TLS (`'require'`), localhost and private ranges get none, and an
`sslmode=` in the URL is respected. Pass `ssl: false` for a remote server without TLS, or `ssl: 'verify-full'` to also
verify the certificate — `'require'` encrypts without verification.

## SQLite Auth State 2 (`useSqliteAuthState2`)

`useSqliteAuthState2` is a separate Elaina-compatible SQLite adapter. The existing `useSqliteAuthState` remains unchanged. This adapter adds `clearAuth()` and `close()` lifecycle methods.

```ts
import makeWASocket, { useSqliteAuthState2 } from '@teamolduser/khichdi'

const auth = await useSqliteAuthState2({ dbPath: './auth.db' })
const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// Destructive: clears auth rows from the `creds` and `signal_keys` tables.
// await auth.clearAuth()

// Closes the database only when the adapter opened it from dbPath.
await auth.close()
```

To reuse an existing `better-sqlite3` connection, pass `{ database: db }`. The adapter will not close a caller-owned database handle. The adapter uses the Elaina-compatible `creds` and `signal_keys` schema. `better-sqlite3` is already a dependency of this package.

---

## Turso / libSQL Auth State (`useTursoAuthState`)

One adapter for both shapes Turso offers, because `@libsql/client` speaks the same protocol for each:

| Target | What to pass | Resulting URL |
| --- | --- | --- |
| Local file | `{ path: './auth.db' }` | `file:./auth.db` |
| Turso cloud | `{ url: 'libsql://<db>-<org>.turso.io', authToken: '…' }` | used as given |
| Explicit | `{ url: 'file:./auth.db' }` | used as given |

```ts
import makeWASocket, { useTursoAuthState } from '@teamolduser/khichdi'

// local database file — no account, no token
const auth = await useTursoAuthState({ path: './auth.db', session: 'bot-1' })

const sock = makeWASocket({ auth: auth.state })
sock.ev.on('creds.update', auth.saveCreds)

// Turso cloud
const cloud = await useTursoAuthState({
    url: 'libsql://my-db-myorg.turso.io',
    authToken: process.env.TURSO_TOKEN,
    session: 'bot-1'
})

// Destructive: removes every row of this session
// await auth.clearAuth()

// Closes the client only when the adapter created it
await auth.close()
```

- A token is only sent when you supply one, so the local file needs neither an account nor a token.
- `session` lets several bots share one database; `table` (default `baileys_auth`) names the table. Rows are
  `(session, type, id, value)` with a composite primary key.
- `apply()` runs through `client.batch(…, 'write')`, so an app-state patch lands in one transaction.
- `@libsql/client` is a declared runtime dependency but is loaded lazily — a bot that never uses Turso does not touch it.
- `toLibsqlUrl({ path })` is exported if you want to resolve the URL yourself before calling.

---

## Moving credentials to another backend

`migrateAuthState` copies creds and every signal key record from one adapter to another, so the device stays paired.

```ts
import { migrateAuthState } from '@teamolduser/khichdi'

const from = await useMultiFileAuthState('./auth')
const to = await usePostgresAuthState({ pool, session: 'prod' })

const { creds, counts, verified } = await migrateAuthState({ from, to })
// creds: { copied: true, saved: true }   counts: { 'pre-key': 32, … }   verified: true
```

- `from` and `to` take the adapter object or the bare `.state`. With the adapter, `saveCreds()` is called for you.
- Records stream in batches (`batchSize`, default 100); re-running resumes because existing ids are skipped.
- The source is never modified. Once `verified` is true, clear it yourself with `oldAuth.clearAuth()` — take a backup
  first.
- Every adapter implements `list(type)`, so any of them can be the source.

### TLS defaults per adapter

Every network adapter decides TLS in one place, and defaults to "on for a remote host, off for a local one":

| Adapter | Default | Override |
| --- | --- | --- |
| `usePostgresAuthState` / `2` / `3` | remote → TLS on (`ssl: 'require'`); localhost, private ranges, docker/k8s names → off; `sslmode=` in the URL respected | `ssl: false`, `ssl: true`, `ssl: 'verify-full'` |
| `useMySQLAuthState` | remote → `{ rejectUnauthorized: false }`; local → off; `ssl=` in the URI respected | `ssl: false`, `ssl: true`, `ssl: {…}` |
| `useMongoAuthState2` | `mongodb+srv://` → TLS on (driver default); plain `mongodb://` to a remote host → `tls: true`; local → off; `tls=`/`ssl=` in the URI or `clientOptions` respected | `clientOptions: { tls: false }` |
| `useRedisAuthState` / `2` | scheme decides: `rediss://` → TLS, `redis://` → plain. Hosted Redis hands out a `rediss://` URL | use `rediss://` |
| `useSqliteAuthState*`, `useNedbAuthState`, `useNekoDBAuth`, `useMultiFileAuthState` | local files only — no TLS | — |

`rejectUnauthorized: false` encrypts the connection but does not verify the server certificate. Where the provider
gives you a CA certificate, pass it explicitly (`ssl: { ca }` / `ssl: 'verify-full'`).

