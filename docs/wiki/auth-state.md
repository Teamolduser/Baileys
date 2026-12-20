# Auth state adapters

Every adapter accepts the same eight call shapes — positional, an options object, or any mix:

```ts
// the same eight shapes, shown on the PostgreSQL adapter
usePostgresAuthState(connectionString, table, session)
usePostgresAuthState({ connectionString, table, session })
usePostgresAuthState(connectionString)
usePostgresAuthState({ connectionString })
usePostgresAuthState(connectionString, { table, session })
usePostgresAuthState({ connectionString }, table, session)
usePostgresAuthState(connectionString, table, { session })
usePostgresAuthState(connectionString, { table }, session)
```

Three adapters speak PostgreSQL, and all three take the same shapes, the same table and the same `session`:

| Adapter | Driver |
| --- | --- |
| `usePostgresAuthState` | `pg` (node-postgres), loaded lazily |
| `usePostgresAuthState2` | `postgres` (postgres.js) — reads the URL: port 6543 / `?pgbouncer=true` / `-pooler.` host → `prepare: false`, any remote host → `ssl: 'require'` (default `ssl: 'auto'`) |
| `usePostgresAuthState3` | `pg`, explicit `ssl` switch and its own pool `config` |

The first argument is always where the data lives — a filename, a folder, a dbPath, a url, a uri, a connection string,
or a live handle such as a pool, client or collection. The second is the next level down, when the backend has one: a
token, a collection, a table or a connection name. The third is the session, so several bots can share one database or
folder. Adapters without a middle level simply take the session in its place.



[← back to the README](../README.md)

## Database auth states

```ts
import makeWASocket, { usePostgresAuthState, useMySQLAuthState, useRedisAuthState, useNekoDBAuth, useNedbAuthState, useTursoAuthState } from '@teamolduser/khichdi'

// PostgreSQL (`pg` is installed with the package) - pass a connectionString / config, or your own Pool
const { state, saveCreds, clearAuth, close } = await usePostgresAuthState({ connectionString: process.env.DATABASE_URL, session: 'bot-1' })
// MySQL / MariaDB (`mysql2` is installed with the package)
const mysql = await useMySQLAuthState({ uri: 'mysql://user:pass@host/db', table: 'baileys_auth', session: 'bot-1' })
// Redis - one hash per key type: <prefix>:<session>:<type>
// `useRedisAuthState` speaks both clients and loads whichever package is installed (`ioredis` ships with the package,
// `redis` is yours to add). `useRedisAuthState2` is the node-redis-only variant: same layout, explicit API.
const redis = await useRedisAuthState({ uri: 'redis://localhost:6379', session: 'bot-1' })
// `url` is the same option — handy when the value comes from REDIS_URL
const redisFromEnv = await useRedisAuthState({ url: process.env.REDIS_URL, session: 'bot-1' })
const redis2 = await useRedisAuthState2({ uri: 'redis://localhost:6379', session: 'bot-2' })

// or bring your own client - both accept one, and neither closes a client it did not create
const ioredis = new Redis('redis://localhost:6379')
await useRedisAuthState({ client: ioredis })
const nodeRedis = createClient({ url: 'redis://localhost:6379' })
await nodeRedis.connect()
await useRedisAuthState2({ client: nodeRedis })
// NekoDB - pass a connected NekoDB instance
const neko = await useNekoDBAuth(db, 'baileys_auth')
// NeDB - embedded, file or in-memory, no server to run (`@seald-io/nedb` ships with the package)
const nedb = await useNedbAuthState({ filename: './auth.db' })
// Turso / libSQL - local file, or Turso cloud with a token
const tursoLocal = await useTursoAuthState({ path: './auth.db', session: 'bot-1' })
const tursoCloud = await useTursoAuthState({ url: 'libsql://my-db-myorg.turso.io', authToken: process.env.TURSO_TOKEN, session: 'bot-1' })

const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)
```

- The MongoDB (`mongodb`), MySQL/MariaDB (`mysql2`), PostgreSQL (`pg`), SQLite (`better-sqlite3`), Turso (`@libsql/client`) and Redis (`ioredis` **and** `redis`) drivers are declared as runtime dependencies, so the package manager installs them automatically. They are loaded only when the corresponding adapter is used. NekoDB still expects you to pass an already connected database instance; NeDB takes a filename (or an existing datastore) and needs no server.
- `session` is supported by **every** adapter — multi-file (subfolder), single-file and mongo-file (key prefix), and
  every database adapter (prefix or table suffix). `useMongoFileAuthState(collection, { session })` prefixes the
  document `_id`s with `<session>:`, so several bots can share one collection.
- `session` lets several bots share one backend — a table, a Redis prefix, a folder or a file. Every adapter takes it
  now, including the file-based ones (`useMultiFileAuthState(folder, { session })`, `useSingleFileAuthState(file, { session })`);
  see sessions across the file-based adapters. `clearAuth()`
  deletes only that session, `close()` closes a connection the helper created itself (a pool / client you passed in is
  never closed).
- Writes are transactional (PostgreSQL / MySQL) or `MULTI` (Redis). Table names must be plain identifiers.
- `makeAuthStateFromStore(store)` builds the same thing on top of any key/value store that implements
  `AuthStore`, and `initAuthCreds()` produces the blank credentials every adapter starts from.

## Cloud auth states

Five adapters store the same records in a cloud backend instead of a local database. They are built on the same
`AuthStore` / `makeAuthStateFromStore` contract as the database adapters above, so they return the same
`{ state, saveCreds, clearAuth, close }` and implement `list()` / `listIds()`, which means `migrateAuthState` works with
them too.

| Adapter | Backend | Peer dependency |
|---|---|---|
| `useFirebaseAuthState` | Firebase Realtime Database | `firebase-admin` |
| `useFirestoreAuthState` | Cloud Firestore | `firebase-admin` |
| `useFirebaseDataConnectAuthState` | Firebase Data Connect (GraphQL over Cloud SQL) | none — global `fetch` + a Google access token |
| `useS3AuthState` | Amazon S3 bucket — one object per record | `@aws-sdk/client-s3` |
| `useS3DbAuthState` | Amazon S3 database — the whole session in one object (`<prefix>/<session>.db.json`) | `@aws-sdk/client-s3` |
| `useR2AuthState` | Cloudflare R2 bucket, or any S3-compatible endpoint (B2, MinIO, Wasabi) — one object per record | `@aws-sdk/client-s3` |
| `useR2DbAuthState` | Cloudflare R2 database, or any S3-compatible endpoint — the whole session in one object | `@aws-sdk/client-s3` |
| `useDynamoDBAuthState` | Amazon DynamoDB table | `@aws-sdk/client-dynamodb` |
| `useD1AuthState` | Cloudflare D1 (serverless SQLite) — through the REST API, or a Workers `D1Database` binding | none — global `fetch` + a Cloudflare API token |
| `useTursoDatabaseAuthState` | Turso embedded engine — a local database file, no network or token | `@tursodatabase/database` (native; prebuilt for darwin-arm64, linux-x64, linux-arm64 and win32-x64 only) |
| `useTursoWebAuthState` | Turso cloud over HTTP — no native code, installs on Android | `@tursodatabase/serverless` |

```ts
import makeWASocket, {
	useFirebaseAuthState,
	useFirestoreAuthState,
	useS3AuthState,
	useS3DbAuthState,
	useR2AuthState,
	useR2DbAuthState,
	useDynamoDBAuthState,
	useD1AuthState
} from '@teamolduser/khichdi'

// Firebase Realtime Database - pass a databaseURL plus a credential, or an existing app/database
const rtdb = await useFirebaseAuthState({ databaseURL: process.env.FIREBASE_DB_URL, serviceAccount: './service-account.json' })

// Cloud Firestore - one document per record under <prefix>/<session>/<type>/<id>
const firestore = await useFirestoreAuthState({ projectId: 'my-bot', serviceAccount: './service-account.json' })

// Amazon S3 - one object per record under <prefix>/<session>/<type>/<id>.json
const s3 = await useS3AuthState({ bucket: 'my-bot-auth', region: 'ap-south-1', session: 'bot-1' })

// Cloudflare R2 (or any S3-compatible endpoint) - the endpoint is built from the account id
const r2 = await useR2AuthState({
	bucket: 'my-bot-auth',
	accountId: process.env.R2_ACCOUNT_ID,
	accessKeyId: process.env.R2_ACCESS_KEY_ID,
	secretAccessKey: process.env.R2_SECRET_ACCESS_KEY
})

// Amazon S3 as a database - the whole session in ONE object, <prefix>/<session>.db.json
const s3db = await useS3DbAuthState({ bucket: 'my-bot-auth', region: 'ap-south-1', session: 'bot-1' })

// Cloudflare R2 as a database - the same single-object layout on R2
const r2db = await useR2DbAuthState({
	bucket: 'my-bot-auth',
	accountId: process.env.R2_ACCOUNT_ID,
	accessKeyId: process.env.R2_ACCESS_KEY_ID,
	secretAccessKey: process.env.R2_SECRET_ACCESS_KEY
})

// Amazon DynamoDB - single table: pk = <prefix>#<session>#<type>, sk = <id>, v = JSON
const dynamo = await useDynamoDBAuthState({ table: 'my-bot-auth', region: 'ap-south-1', session: 'bot-1' })

// Cloudflare D1 - one row per record in a baileys_auth table, over the REST API (inside a Worker: useD1AuthState(env.DB))
const d1 = await useD1AuthState({
	accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
	databaseId: process.env.D1_DATABASE_ID,
	apiToken: process.env.CLOUDFLARE_API_TOKEN,
	session: 'bot-1'
})

const sock = makeWASocket({ auth: r2.state })
sock.ev.on('creds.update', r2.saveCreds)
```

- **The driver packages are optional peer dependencies.** `firebase-admin`, `@aws-sdk/client-s3` and
  `@aws-sdk/client-dynamodb` are not installed with the package; install the one your adapter needs and nothing else.
  Each is loaded lazily, on the first call to the adapter, and a missing package produces a message naming it.
- **Record ids are base64url-encoded in the store.** Signal key ids look like `5511999:12@s.whatsapp.net`; a `.` or
  `@` is illegal in a Realtime Database key and a `/` would break an object key path, so the id is encoded on write and
  decoded again on read, `list()` and `listIds()`.
- **DynamoDB uses a single table** with `pk` (String) as partition key and `sk` (String) as sort key, and the JSON in a
  `v` attribute. `list(type)` is a `Query` on the partition key; `clear()` scans for the session prefix, because the
  type names are not known up front. The adapter never creates or deletes the table.
- **Firestore writes go through batched commits** (450 operations per batch, under the 500 cap) and `clear()` uses
  `recursiveDelete` when the admin SDK provides it.
- **An existing client is never closed.** Pass `app` / `database` / `firestore` / `client` and the adapter leaves it
  open; when it created the client itself, `close()` shuts it down.
- `session` works here too, so several bots can share one bucket, table or Firestore database.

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

## SQLite Auth State, Baileys port (`useSqliteAuthStateBaileys`)

`useSqliteAuthStateBaileys` is the WhiskeySockets/Baileys SQLite adapter, exported under the `Baileys` suffix so it does not clash with Anya's `useSqliteAuthState`. It returns `{ state, saveCreds, close }` (no `clearAuth()`), writes every `set` in one `BEGIN IMMEDIATE` transaction and uses the same `creds` / `signal_keys` tables. `better-sqlite3` is loaded lazily, only when the adapter runs.

```ts
import makeWASocket, { useSqliteAuthStateBaileys } from '@teamolduser/khichdi'

const { state, saveCreds, close } = await useSqliteAuthStateBaileys({ dbPath: './auth.db' })
const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)

// Closes the SQLite handle (also closes one you passed in as `database`).
close()
```

Options: `dbPath` (required, `':memory:'` works for tests) and an optional pre-opened `database` handle from `better-sqlite3`. It can read a store written by `useSqliteAuthState` / `useSqliteAuthState2`, so `migrateAuthState({ from, to })` moves a session in either direction.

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

## Migrating between adapters

`migrateAuthState` copies creds and every signal key record from one adapter to another, so the device stays paired and
no QR scan is needed.

```ts
import { migrateAuthState } from '@teamolduser/khichdi'

const from = await useMultiFileAuthState('./auth')
const to = await usePostgresAuthState({ pool, session: 'prod' })

const result = await migrateAuthState({ from, to })
```

`from` and `to` each accept either the adapter object or the bare `.state`. Passing the adapter lets the migrator call
`saveCreds()` for you; with a bare state you must call it yourself.

| Option | Default | Meaning |
|---|---|---|
| `batchSize` | `100` | records buffered between a `list` pull and a `set` push |
| `skipExisting` | `true` | skip ids already on the destination, so a partial run resumes |
| `verify` | `true` | re-enumerate both sides afterwards and compare id sets |
| `logger` | — | receives `info` / `warn` progress lines |

Result:

```ts
{
	creds: { copied: true, saved: true },
	counts: { 'pre-key': 32, session: 14, 'app-state-sync-key': 3 },
	verified: true,
	warnings: []
}
```

The source is never modified. Listing bypasses the cache layer, so the durable content is what gets copied.

### Which adapters can be a source?

All of them — each implements `list(type)`:

| Adapter | How it enumerates |
|---|---|
| multi-file | scans the session folder |
| single-file | scans the JSON keys |
| sqlite / sqlite2 | `SELECT id, value FROM signal_keys` |
| Postgres / MySQL / Turso | paged `SELECT`, 500 rows at a time |
| Redis / Redis2 | `HGETALL <prefix>:<session>:<type>` |
| mongo / mongo-file | `find({ session, type })` |
| NekoDB | `findMany` plus a key prefix |
| NeDB (`@seald-io/nedb`) | `find` on the `k` prefix |
| cache-manager | `keys()` plus a key prefix |

`useSingleFileAuthStateLegacy` is the exception: it is a byte-for-byte upstream reference kept for parity and is
deprecated — migrate *away* from it by first opening the same file with `useSingleFileAuthState`.

### Clearing the old auth afterwards

The migrator does not delete anything on the source. That is deliberate: if verification fails you would lose your
only copy.

Clear it yourself, and only once `verified` came back true:

```ts
const result = await migrateAuthState({ from: oldAuth, to: newAuth })

if (result.verified) {
	await oldAuth.clearAuth()
} else {
	console.warn('not verified — keeping the old state', result.warnings)
}
```

| Adapter | How to clear |
|---|---|
| multi-file | `clearAuth()` — removes that session's `.json` files |
| single-file | `clearAuth()` — removes that session's keys from the shared file |
| sqlite2, Postgres, MySQL, Turso, Redis, Redis2, mongo2, NekoDB | `clearAuth()` — deletes only this session's rows |
| cache-manager | `clearState()` (the name differs) |
| mongo-file | no `clearAuth()` — delete the documents from the collection yourself |

Take a backup first — `cp -r ./auth ./auth.bak`, or a database dump. Clearing is not reversible, and clearing the
wrong session costs another QR scan.

## Credentials: where to get them

Every adapter that needs a URL, a password, a token or an access key, written as one path you can follow without knowing
the provider. Each backend below goes through the same six stages:

1. **Create the account** — sign up on the provider's website.
2. **Set the account up** — verify it, pick a plan, make the organization / project / IAM user the provider wants.
3. **Create the database** — the database, table, bucket or cluster itself.
4. **Set the database up** — the database user, the permissions, the IP allow-list, the schema.
5. **Connect** — the address your bot connects to, and how the adapter takes it.
6. **Get the URL / token / password / key** — where the credential is shown, and the exact string to copy.

Adapters that need nothing at all are at the end. Provider dashboards move their buttons around from time to time, so the
labels below name the page and the action; if a label differs, look for the same word. Free plans and prices change too —
check the provider's pricing page before you rely on one.

### At a glance

| adapter | provider this guide uses | what you end up with | env var used below | website |
|---|---|---|---|---|
| `useMongoAuthState2`, `useMongoAuthState`, `useMongoFileAuthState` | MongoDB Atlas | connection string `mongodb+srv://…` | `MONGO_URL` | [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register) |
| `usePostgresAuthState` | Neon, or Supabase | connection string `postgresql://…` | `DATABASE_URL` | [neon.com](https://neon.com) · [supabase.com](https://supabase.com) |
| `useMySQLAuthState` | TiDB Cloud Starter (MySQL-compatible), or any MySQL | URI `mysql://…` | `MYSQL_URL` | [tidbcloud.com](https://tidbcloud.com) |
| `useRedisAuthState`, `useRedisAuthState2` | Upstash, or Redis Cloud | URI `rediss://default:<token>@host:port` | `REDIS_URL` | [upstash.com](https://upstash.com) · [redis.io/cloud](https://redis.io/cloud/) |
| `useTursoAuthState` | Turso | database URL + auth token | `TURSO_URL`, `TURSO_TOKEN` | [turso.tech](https://turso.tech) |
| `useNekoDBAuth` | a NekoDB server | host + username + password | `NEKODB_HOST`, `NEKODB_USERNAME`, `NEKODB_PASSWORD` | [@nekodb/client on npm](https://www.npmjs.com/package/@nekodb/client) |
| `useFirebaseAuthState` | Firebase Realtime Database | database URL + service-account JSON | `FIREBASE_DB_URL` | [console.firebase.google.com](https://console.firebase.google.com) |
| `useFirestoreAuthState` | Cloud Firestore | project id + service-account JSON | `FIREBASE_PROJECT_ID` | [console.firebase.google.com](https://console.firebase.google.com) |
| `useFirebaseDataConnectAuthState` | Firebase Data Connect (SQL Connect) | connector endpoint + Google access token | `DATACONNECT_ENDPOINT` | [firebase.google.com/docs/data-connect](https://firebase.google.com/docs/data-connect) |
| `useDynamoDBAuthState` | Amazon DynamoDB | region + access key id + secret access key | `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | [aws.amazon.com](https://aws.amazon.com) |
| `useS3AuthState`, `useS3DbAuthState` | Amazon S3 | bucket + region + access key id + secret access key | same three | [aws.amazon.com/s3](https://aws.amazon.com/s3/) |
| `useR2AuthState`, `useR2DbAuthState` | Cloudflare R2 | bucket + account id + access key id + secret access key | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) |
| `useD1AuthState` | Cloudflare D1 | account id + database id + API token | `CLOUDFLARE_ACCOUNT_ID`, `D1_DATABASE_ID`, `CLOUDFLARE_API_TOKEN` | [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) |

Official docs for each provider, in case a screen no longer matches:

| provider | docs |
|---|---|
| MongoDB Atlas | [mongodb.com/docs/atlas/getting-started](https://www.mongodb.com/docs/atlas/getting-started/) |
| Neon | [neon.com/docs/get-started/connect-neon](https://neon.com/docs/get-started/connect-neon) |
| Supabase | [supabase.com/docs/guides/database/connecting-to-postgres](https://supabase.com/docs/guides/database/connecting-to-postgres) |
| TiDB Cloud | [docs.pingcap.com/tidbcloud](https://docs.pingcap.com/tidbcloud/) |
| Upstash | [upstash.com/docs/redis/overall/getstarted](https://upstash.com/docs/redis/overall/getstarted) |
| Turso | [docs.turso.tech/quickstart](https://docs.turso.tech/quickstart) |
| Firebase | [firebase.google.com/docs/admin/setup](https://firebase.google.com/docs/admin/setup) |
| Amazon DynamoDB | [docs.aws.amazon.com/amazondynamodb](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/) |
| Amazon S3 | [docs.aws.amazon.com/AmazonS3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/) |
| Cloudflare R2 | [developers.cloudflare.com/r2](https://developers.cloudflare.com/r2/) |
| Cloudflare D1 | [developers.cloudflare.com/d1](https://developers.cloudflare.com/d1/) |

### Before you start

- Keep every URL, password, token and key in environment variables (a `.env` file next to `package.json`, loaded with
  `node --env-file=.env index.js`), never in the source. Add `.env` and any service-account `*.json` to `.gitignore`.
- A password that goes inside a URL must be percent-encoded: `@` → `%40`, `:` → `%3A`, `/` → `%2F`, `?` → `%3F`,
  `#` → `%23`, space → `%20`. Easiest is to generate a password that is only letters and digits.
- Most dashboards show a secret **once** (a token, a secret access key, a generated password). Copy it into your `.env`
  right then. If you lose it, you do not recover it — you make a new one.
- Test any adapter in ten seconds with a throw-away session; if this prints, the connection, the credential and the
  permissions all work:

```ts
const auth = await useXAuthState({ /* … the options for your backend … */ session: 'connection-test' })
await auth.saveCreds()
console.log('connected: creds written for session "connection-test"')
await auth.clearAuth() // removes only that session
```

### MongoDB Atlas (`useMongoAuthState`, `useMongoAuthState2`, `useMongoFileAuthState`)

Website: [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register) · Docs:
[mongodb.com/docs/atlas/getting-started](https://www.mongodb.com/docs/atlas/getting-started/)

**Stage 1 — Create the account.** Open the sign-up page above and register with Google, GitHub or an email address. If
you used an email, open the confirmation mail and verify it.

**Stage 2 — Set the account up.** Atlas asks you for an *organization* and a *project*; the defaults are fine (they only
group your clusters). The free tier needs no payment card.

**Stage 3 — Create the database.** In your project open **Clusters** (or **Database**) and press **Create** /
**Build a Database**. Choose the free **M0** (Shared) tier, a cloud provider and a region close to the machine your bot
runs on, give the cluster a name, **Create**. It is ready after one to three minutes, when the status dot turns green.
The *database* and *collection* inside the cluster do not need creating: they appear on the first write (you name them
with `dbName` and `collectionName`).

**Stage 4 — Set the database up.** Two things, both under **Security**; a new cluster accepts no connections until both
exist.

- **Database Access → Add New Database User.** Pick *Password* authentication, a username (for example `baileys`) and a
  password — use **Autogenerate Secure Password** and copy it. Give it the built-in role *Read and write to any
  database* (or limit it to your database). This user is separate from the account you log in with.
- **Network Access → Add IP Address.** Press **Add Current IP Address** to allow your own machine. A bot on a server or a
  phone needs that machine's public IP; for a first test you can allow `0.0.0.0/0` (anywhere) and tighten it later.

**Stage 5 — Connect.** On the cluster press **Connect → Drivers**, choose **Node.js**, and Atlas shows the connection
string for the driver this package already ships with (`mongodb`). The adapter takes it as `uri`.

**Stage 6 — Get the URL.** Copy the string; it looks like
`mongodb+srv://baileys:<db_password>@cluster0.ab1cd.mongodb.net/?retryWrites=true&w=majority`. Atlas never prints your
password in it — replace `<db_password>` with the password from stage 4 (percent-encoded if it has special characters)
and save it as `MONGO_URL`.

```ts
const auth = await useMongoAuthState2({
	uri: process.env.MONGO_URL,
	dbName: 'bot',
	collectionName: 'baileys_auth',
	session: 'bot-1'
})
```

If it fails: a **timeout** means your IP is not in Network Access; **bad auth** means the user or password is wrong (or a
special character was not percent-encoded); **querySrv ENOTFOUND** means your network blocks the `+srv` DNS lookup — pick an
older driver version in the Connect dialog (for example *Node.js 2.2.12 or later*), which gives the non-SRV `mongodb://`
string, or fix the DNS resolver. `useMongoFileAuthState(collection)`
takes a collection you opened yourself with the same string. Prefer a terminal? `atlas setup` (the Atlas CLI) signs you
up, creates a free cluster, adds your IP and a database user and prints the connection string in one command.

### PostgreSQL (`usePostgresAuthState`) — Neon

Website: [neon.com](https://neon.com) · Docs: [neon.com/docs/get-started/connect-neon](https://neon.com/docs/get-started/connect-neon)

**Stage 1 — Create the account.** On neon.com press **Sign up** and use email, GitHub or Google. You land in the Neon
Console.

**Stage 2 — Set the account up.** Accept the default organization. A free plan is enough for one bot.

**Stage 3 — Create the database.** **Create project**: give it a name, choose a Postgres version, the *database name*
(for example `bot`) and a region close to your bot, then **Create project**. The default branch is called `main`.

**Stage 4 — Set the database up.** Nothing more is needed: the project's default role owns the database and the adapter
creates its own `baileys_auth` table on first use. (You may create a separate role under **Roles** if you prefer a
dedicated login; it needs permission to create a table in the `public` schema.)

**Stage 5 — Connect.** In the project dashboard press **Connect**. Choose the `main` branch, your database and role, and
turn **Connection pooling** on: the host then contains `-pooler`, which survives serverless sleeps and reconnects. The
adapter takes the string as `connectionString` (or `url`).

**Stage 6 — Get the URL and password.** Copy the full string,
`postgresql://bot_owner:<password>@ep-cool-name-123456-pooler.us-east-2.aws.neon.tech/bot?sslmode=require`; the password
is already inside it (if the dialog masks it, use its option to show the password). Lost it? **Roles → Reset password**, then copy
the string again. Save it as `DATABASE_URL`.

```ts
const auth = await usePostgresAuthState({
	connectionString: process.env.DATABASE_URL,
	table: 'baileys_auth',
	session: 'bot-1'
})
```

### PostgreSQL — Supabase (the other free option)

Website: [supabase.com](https://supabase.com) · Docs:
[supabase.com/docs/guides/database/connecting-to-postgres](https://supabase.com/docs/guides/database/connecting-to-postgres)

**Stage 1 — Create the account.** **Start your project** on supabase.com and sign in with GitHub or an email address.

**Stage 2 — Set the account up.** Create an *organization* (a name and the free plan).

**Stage 3 — Create the database.** **New project**: a name, a **database password** and a region. Generate the password
and save it now — the dashboard never shows it again. Wait for the project to finish provisioning.

**Stage 4 — Set the database up.** Nothing more: the `postgres` role is already there and the adapter creates its table.

**Stage 5 — Connect.** Press **Connect** at the top of the dashboard and pick a method. From a VPS, a home network or a
phone — anything IPv4-only — choose **Session pooler**: the shared pooler is reachable over IPv4 on every plan, while the
*Direct connection* host is IPv6-only unless you buy the IPv4 add-on.

**Stage 6 — Get the URL and password.** Copy the string and replace `[YOUR-PASSWORD]` with the password from stage 3
(percent-encode special characters):
`postgresql://postgres.<project-ref>:[YOUR-PASSWORD]@aws-0-<region>.pooler.supabase.com:5432/postgres`. Note the pooler's
user name is `postgres.<project-ref>`, not just `postgres`. Forgot the password? **Project Settings → Database → Reset
database password**. Save the string as `DATABASE_URL` and use it exactly like the Neon example.

If it fails: *Tenant or user not found* is almost always the user name missing its `.<project-ref>` part; *ENETUNREACH* /
*ENOTFOUND* on a `db.<ref>.supabase.co` host means you used the IPv6-only direct string on an IPv4 network — switch to the
session pooler. No account and just testing? `docker run --rm -e POSTGRES_PASSWORD=pass -p 5432:5432 postgres:16` and
`postgres://postgres:pass@localhost:5432/postgres`.

### MySQL / MariaDB (`useMySQLAuthState`) — TiDB Cloud Starter, or your own MySQL

Website: [tidbcloud.com](https://tidbcloud.com) · Docs: [docs.pingcap.com/tidbcloud](https://docs.pingcap.com/tidbcloud/)

Free managed MySQL has mostly gone: **Aiven stopped creating free MySQL services on 6 November 2026 and deletes the
remaining ones on 21 December 2026** (its cheapest MySQL is now a paid Developer plan). TiDB Cloud Starter is a free,
serverless, **MySQL-compatible** database — the adapter only issues ordinary `CREATE TABLE`, `SELECT` and
`INSERT … ON DUPLICATE KEY UPDATE` statements, which it understands. It is a MySQL-compatible engine, not MySQL itself,
and this guide's steps were taken from its documentation rather than run against it; if you want real MySQL, use the
Docker or paid-hosting route at the end of this section.

**Stage 1 — Create the account.** On tidbcloud.com press **Sign up** and use Google, GitHub or an email address.

**Stage 2 — Set the account up.** Accept the default organization and project. The Starter plan needs no payment card.

**Stage 3 — Create the database.** **Create Cluster** → plan **Starter** → name, cloud provider and a region close to
your bot → **Create**. A database called `test` exists from the start.

**Stage 4 — Set the database up.** Nothing more for a single bot: the adapter creates its `baileys_auth` table in `test`
(or in any database you name in the URL).

**Stage 5 — Connect.** Open the cluster's **Overview**, press **Connect** (top right), and set *Connection Type* to
**Public**, *Branch* to `main`, *Connect With* to **General**. The dialog lists the host, port `4000`, user and password.
The **public endpoint requires TLS**.

**Stage 6 — Get the URL and password.** If no password is set yet, press **Generate Password** in that dialog and copy
it — it is shown once. Assemble the URI, with the TLS option as a query parameter:
`mysql://<user>:<password>@<host>:4000/test?ssl={"minVersion":"TLSv1.2"}` and save it as `MYSQL_URL` (quote it in `.env`
because of the braces). Pass it as `uri`; do **not** also pass `config` — when `config` is given it replaces `uri`
completely.

```ts
const auth = await useMySQLAuthState({ uri: process.env.MYSQL_URL, table: 'baileys_auth', session: 'bot-1' })
```

Real MySQL or MariaDB instead: locally
`docker run --name bot-mysql -e MYSQL_ROOT_PASSWORD=pass -e MYSQL_DATABASE=bot -p 3306:3306 -d mysql:8` and
`mysql://root:pass@localhost:3306/bot`; on a hosting provider (Aiven Developer, a VPS panel, your host's MySQL), create a
database and a user with *all privileges* on it, allow your bot's IP, and use the host, port, user and password the panel
shows as `mysql://user:password@host:port/database`.

### Redis (`useRedisAuthState`, `useRedisAuthState2`) — Upstash

Website: [upstash.com](https://upstash.com) · Console: [console.upstash.com](https://console.upstash.com) · Docs:
[upstash.com/docs/redis/overall/getstarted](https://upstash.com/docs/redis/overall/getstarted)

**Stage 1 — Create the account.** On upstash.com press **Sign up** (Google, GitHub or email) to reach the console.

**Stage 2 — Set the account up.** The free tier is enough for one bot. Nothing else is required.

**Stage 3 — Create the database.** In the console open the **Redis** tab → **+ Create Database**. Enter a name, choose a
primary region near your bot, pick the free plan, **Create**.

**Stage 4 — Set the database up.** Leave **Eviction** off (it is off by default). With eviction on, Redis may delete keys
when it fills up, and a deleted session key silently logs the bot out. TLS is always on and cannot be switched off.

**Stage 5 — Connect.** Open the database and look at its **Details** tab. The connection data is an **Endpoint**, a
**Port** and a **Token**. There is no separate password: *the token is the password* of the `default` user. Ignore the
`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` pair shown next to it — that is for Upstash's HTTP SDK, not for
these adapters.

**Stage 6 — Get the URL and token.** Build the URI from those three values, with `rediss://` (two *s* = TLS):
`rediss://default:<TOKEN>@<ENDPOINT>:<PORT>` and save it as `REDIS_URL`. A token can be reset from the database page.

```ts
const auth = await useRedisAuthState({ uri: process.env.REDIS_URL, session: 'bot-1' }) // ioredis
const auth2 = await useRedisAuthState2({ uri: process.env.REDIS_URL, session: 'bot-1' }) // node-redis
```

Both drivers (`ioredis` and `redis`) ship with the package. An existing client works too: `useRedisAuthState({ client })`.
Not Upstash? **Redis Cloud** ([redis.io/cloud](https://redis.io/cloud/)) follows the same path: sign up, create a free
database, then copy its public endpoint and the default user's password into `redis://default:<password>@<host>:<port>`.
Locally: `docker run --rm -p 6379:6379 redis:7` and `redis://localhost:6379`.

### Turso / libSQL (`useTursoAuthState`)

Website: [turso.tech](https://turso.tech) · Docs: [docs.turso.tech/quickstart](https://docs.turso.tech/quickstart)

**Stage 1 — Create the account.** Install the Turso CLI — `curl -sSfL https://get.tur.so/install.sh | bash` (macOS:
`brew install tursodatabase/tap/turso`) — then run `turso auth signup`. It opens the browser to finish; on a machine
without one use `turso auth signup --headless`. Already registered: `turso auth login`.

**Stage 2 — Set the account up.** Pick the free plan if asked; your organization slug is created for you.

**Stage 3 — Create the database.** `turso db create baileys-auth`. Create a **libSQL** database — that is the default.
Turso Cloud also offers a newer engine behind `--tursodb`; this adapter uses `@libsql/client`, so do **not** pass that
flag.

**Stage 4 — Set the database up.** Nothing: the adapter creates its table. To look around, `turso db shell baileys-auth`.

**Stage 5 — Connect.** A Turso database is reached by URL plus a token. The adapter takes them as `url` and `authToken`.

**Stage 6 — Get the URL and token.**

```bash
turso db show baileys-auth --url      # libsql://baileys-auth-<org>.turso.io   → TURSO_URL
turso db tokens create baileys-auth   # a long string, shown once               → TURSO_TOKEN
```

Add `--expiration 30d` to the token command if you want it to expire. Do not create a `--read-only` token: the bot has
to write.

```ts
const auth = await useTursoAuthState({
	url: process.env.TURSO_URL,
	authToken: process.env.TURSO_TOKEN, // the option is `authToken`, not `token`
	session: 'bot-1'
})
```

No cloud account at all? `useTursoAuthState({ path: './auth.db' })` is a local libSQL file — no URL, no token.

### NekoDB (`useNekoDBAuth`)

Package: [@nekodb/client on npm](https://www.npmjs.com/package/@nekodb/client)

NekoDB is a **self-hosted** document database: there is no sign-up website that hands you a database. The "account" is
one on a NekoDB server that you run, or that someone gives you. I could not find a public hosted NekoDB service.

**Stage 1 — Create the account.** Get a NekoDB server (run your own, or ask whoever runs one) and have an account on it:
a **host**, a **username** and a **password**.

**Stage 2 — Set the account up.** Make sure the account may create and write collections, and that the server is
reachable from your bot's machine (firewall / port).

**Stage 3 — Create the database.** Nothing to create: the adapter's collection (`baileys_auth` by default) is created on
first use.

**Stage 4 — Set the database up.** Nothing more.

**Stage 5 — Connect.** Install the client (`npm i @nekodb/client`), connect, and hand the **connected** instance to the
adapter: it takes a ready `db`, not a URL.

**Stage 6 — Get the credentials.** Host, username and password are the three values from stage 1; keep them in
`NEKODB_HOST`, `NEKODB_USERNAME` and `NEKODB_PASSWORD` (the client reads exactly those names in `NekoDB.fromEnv()`).

```ts
import NekoDB from '@nekodb/client'

const db = NekoDB.fromEnv()
await new Promise(resolve => db.on('connected', resolve))
const auth = await useNekoDBAuth(db, 'baileys_auth', { session: 'bot-1' })
```

### Firebase Realtime Database (`useFirebaseAuthState`)

Website: [console.firebase.google.com](https://console.firebase.google.com) · Docs:
[firebase.google.com/docs/admin/setup](https://firebase.google.com/docs/admin/setup)

`firebase-admin` is an optional peer dependency: `npm i firebase-admin`.

**Stage 1 — Create the account.** Open the Firebase console and sign in with a Google account (create one at
accounts.google.com if you have none).

**Stage 2 — Set the account up.** **Add project** (or *Create a project*): give it a name, switch Google Analytics off
unless you want it, **Create project**. The free *Spark* plan is enough.

**Stage 3 — Create the database.** **Build → Realtime Database → Create Database**, choose a location (it becomes part
of the URL), and start in **locked mode**.

**Stage 4 — Set the database up.** Keep the locked rules. The bot connects with a *service account* through the Admin
SDK, and the Admin SDK bypasses security rules — so locked rules keep every app and browser out while the bot still
works. Nothing else to configure.

**Stage 5 — Connect.** The adapter needs two things: the database URL, and a service-account key.

**Stage 6 — Get the URL and the key.**

- **Database URL** — the top of the **Realtime Database → Data** tab shows it, for example
  `https://my-bot-default-rtdb.asia-southeast1.firebasedatabase.app` (some regions give a `….firebaseio.com` address; copy
  whatever is shown) → `FIREBASE_DB_URL`.
- **Service-account key** — click the gear → **Project settings → Service accounts → Generate new private key →
  Generate key**. A `.json` file downloads. Move it next to your bot (for example `./service-account.json`), add it to
  `.gitignore`, and pass its path. Anyone holding this file has full access to your project: treat it like a password.

```ts
const auth = await useFirebaseAuthState({
	databaseURL: process.env.FIREBASE_DB_URL,
	serviceAccount: './service-account.json',
	session: 'bot-1'
})
```

### Cloud Firestore (`useFirestoreAuthState`)

Website: [console.firebase.google.com](https://console.firebase.google.com) · Docs:
[firebase.google.com/docs/firestore](https://firebase.google.com/docs/firestore)

**Stage 1 — Create the account.** Same Google account and Firebase console as above.

**Stage 2 — Set the account up.** Reuse the Firebase project from the Realtime Database steps, or **Add project** as
described there.

**Stage 3 — Create the database.** **Build → Firestore Database → Create database**. Use **Native mode** (the
Standard edition), choose a location — it cannot be changed afterwards — and start in production (locked) mode.

**Stage 4 — Set the database up.** Keep the locked rules; the Admin SDK bypasses them. No indexes or collections need
creating: the adapter writes to `baileys_auth` documents on first use.

**Stage 5 — Connect.** The adapter needs the project id and the service-account key.

**Stage 6 — Get the project id and the key.** The project id is under **Project settings → General → Project ID** →
`FIREBASE_PROJECT_ID`. Generate the key at **Project settings → Service accounts → Generate new private key**, exactly as
in the Realtime Database section (`.json` file, keep it secret). Add `databaseId` only if your project uses a *named*
Firestore database instead of `(default)`.

```ts
const auth = await useFirestoreAuthState({
	projectId: process.env.FIREBASE_PROJECT_ID,
	serviceAccount: './service-account.json',
	session: 'bot-1'
})
```

### Firebase Data Connect: the endpoint and the token (`useFirebaseDataConnectAuthState`)

Website: [firebase.google.com/docs/data-connect](https://firebase.google.com/docs/data-connect) (Google's newer pages call
it *SQL Connect*) · Console: [console.firebase.google.com](https://console.firebase.google.com)

Data Connect is a GraphQL layer over a Cloud SQL for PostgreSQL database that **you** define and deploy; there is no
key-value API. This is the most involved backend here — pick Postgres (Neon, Supabase) or Firestore unless you already
use Data Connect. The schema and the adapter options are in
[Firebase Data Connect](#firebase-data-connect-usefirebasedataconnectauthstate) below.

**Stage 1 — Create the account.** A Google account and a Firebase project, as in the Realtime Database section.

**Stage 2 — Set the account up.** Data Connect needs the Cloud SQL for PostgreSQL instance behind it. A new project can
start on a no-cost trial instance; keeping a permanent instance and linking existing Cloud SQL ones needs the **Blaze**
(pay-as-you-go) plan, which means adding a billing account. Install the CLI: `npm i -g firebase-tools`, then
`firebase login`.

**Stage 3 — Create the database.** In the console open **Build → Data Connect** (or run `firebase init dataconnect`),
create a **service** — a name and a location — and let it create the Cloud SQL instance and database. A permanent instance
takes about 5 to 20 minutes to provision.

**Stage 4 — Set the database up.** Put the `BaileysAuth` table (see the section linked above) in the service's schema,
create the connector, then run `firebase dataconnect:sql:migrate` (or `firebase dataconnect:sql:diff` first, to see the
SQL) and `firebase deploy --only dataconnect`.

**Stage 5 — Connect.** The adapter calls the connector over HTTPS. Its address is
`https://firebasedataconnect.googleapis.com/v1/projects/<project>/locations/<region>/services/<service>/connectors/<connector>`
— the project id, the region you picked, and the service and connector names → `DATACONNECT_ENDPOINT`.

**Stage 6 — Get the token.** There is no static key: requests carry a Google OAuth2 **access token**, which you derive
from a service account. Create one in the Google Cloud console (**IAM & Admin → Service Accounts → Create service
account**) or reuse the Firebase one, download a key (**Keys → Add key → Create new key → JSON**), and grant that account
a Firebase Data Connect role in **IAM** that allows it to run the connector's queries and mutations. Then:

```ts
import { GoogleAuth } from 'google-auth-library' // npm i google-auth-library

const google = new GoogleAuth({
	keyFile: './service-account.json',
	scopes: ['https://www.googleapis.com/auth/cloud-platform']
})

const auth = await useFirebaseDataConnectAuthState({
	endpoint: process.env.DATACONNECT_ENDPOINT,
	accessToken: async () => (await google.getAccessToken()) as string // refreshed on every request
})
```

### Amazon DynamoDB (`useDynamoDBAuthState`)

Website: [aws.amazon.com](https://aws.amazon.com) · Console: [console.aws.amazon.com](https://console.aws.amazon.com) ·
Docs: [docs.aws.amazon.com/amazondynamodb](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/)

`@aws-sdk/client-dynamodb` is an optional peer dependency: `npm i @aws-sdk/client-dynamodb`.

**Stage 1 — Create the account.** On aws.amazon.com press **Create an AWS Account**: an email address, a password, an
account name, your contact details, a payment card (AWS asks for one even though the free tier covers a small bot) and a
phone-verification code. Pick the **Basic (free)** support plan.

**Stage 2 — Set the account up.** Do not let the bot use the root login. Sign in once as root, switch on **MFA** for it
(*account name → Security credentials → Assign MFA device*), then open **IAM → Users → Create user**, name it
`baileys-bot`, and leave console access off — it only needs a programmatic key. On the permissions step choose
**Attach policies directly → Create policy → JSON** and paste the policy in stage 4.

**Stage 3 — Create the database.** Open **DynamoDB → Tables → Create table**. Table name `baileys_auth`, **Partition key**
`pk` (type *String*), **Sort key** `sk` (type *String*); the names and types matter, the adapter uses exactly these.
Choose *Customize settings → Capacity mode: On-demand* so a quiet bot costs almost nothing, then **Create table**. The
region is the one selected in the console's top-right corner — note its code (for example `ap-south-1` for Mumbai).

**Stage 4 — Set the database up.** The bot's user needs only these actions on this one table. Replace the region, the
12-digit account id and the table name:

```json
{
	"Version": "2012-10-17",
	"Statement": [
		{
			"Effect": "Allow",
			"Action": [
				"dynamodb:GetItem",
				"dynamodb:BatchGetItem",
				"dynamodb:PutItem",
				"dynamodb:DeleteItem",
				"dynamodb:BatchWriteItem",
				"dynamodb:Query",
				"dynamodb:Scan"
			],
			"Resource": "arn:aws:dynamodb:ap-south-1:123456789012:table/baileys_auth"
		}
	]
}
```

Name the policy (for example `baileys-dynamodb`), attach it to the `baileys-bot` user, and finish creating the user.

**Stage 5 — Connect.** The adapter needs the table name and the region; the SDK finds the key on its own from the three
environment variables below. A bot that runs on AWS itself (EC2, ECS, Lambda) can use an IAM *role* instead and needs no
key at all.

**Stage 6 — Get the key.** **IAM → Users → `baileys-bot` → Security credentials → Create access key** → use case
**Application running outside AWS** → **Create access key**. Copy the **Access key ID** and the **Secret access key**
(or **Download .csv**) — the secret is shown only once.

```bash
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=AKIA…
AWS_SECRET_ACCESS_KEY=…
```

```ts
const auth = await useDynamoDBAuthState({ table: 'baileys_auth', session: 'bot-1' }) // region and keys from the env
```

### Amazon S3 (`useS3AuthState`, `useS3DbAuthState`)

Website: [aws.amazon.com/s3](https://aws.amazon.com/s3/) · Docs:
[docs.aws.amazon.com/AmazonS3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/)

`@aws-sdk/client-s3` is an optional peer dependency: `npm i @aws-sdk/client-s3`. `useS3AuthState` keeps one object per
record; `useS3DbAuthState` keeps the whole session in one object (`<prefix>/<session>.db.json`) — the setup is identical.

**Stage 1 — Create the account.** Exactly as in the DynamoDB section: an AWS account with a card and phone verification.

**Stage 2 — Set the account up.** Also as above: MFA on root, then an IAM user (`baileys-bot`) with no console access.
You can reuse the DynamoDB user and simply attach a second policy.

**Stage 3 — Create the database.** **S3 → Create bucket.** A bucket name that is unique across all of AWS (for example
`my-bot-auth-7391`), the **AWS Region** you want, and keep **Block all public access** ticked — an auth bucket must never
be public. Default encryption (SSE-S3) is fine. **Create bucket**.

**Stage 4 — Set the database up.** Policy for the bot's user (replace `my-bot-auth-7391` with your bucket):

```json
{
	"Version": "2012-10-17",
	"Statement": [
		{
			"Effect": "Allow",
			"Action": ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"],
			"Resource": "arn:aws:s3:::my-bot-auth-7391/*"
		},
		{
			"Effect": "Allow",
			"Action": "s3:ListBucket",
			"Resource": "arn:aws:s3:::my-bot-auth-7391"
		}
	]
}
```

**Stage 5 — Connect.** Bucket name plus region; the keys come from the environment variables, as for DynamoDB.

**Stage 6 — Get the key.** Create the access key exactly as in the DynamoDB section (**IAM → Users → Security
credentials → Create access key → Application running outside AWS**) and copy the Access key ID and Secret access key.

```ts
const bucket = await useS3AuthState({ bucket: 'my-bot-auth-7391', region: 'ap-south-1', session: 'bot-1' })
const db = await useS3DbAuthState({ bucket: 'my-bot-auth-7391', region: 'ap-south-1', session: 'bot-1' })
```

If it fails: *AccessDenied* is the policy (a wrong bucket name in the ARN, or a missing `/*`); *PermanentRedirect* or
*The bucket you are attempting to access must be addressed using the specified endpoint* is the wrong `region`.

### Cloudflare R2 (`useR2AuthState`, `useR2DbAuthState`)

Website: [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) · Docs:
[developers.cloudflare.com/r2](https://developers.cloudflare.com/r2/)

`@aws-sdk/client-s3` is an optional peer dependency (R2 speaks the S3 API): `npm i @aws-sdk/client-s3`.
`useR2AuthState` keeps one object per record; `useR2DbAuthState` keeps the whole session in one object.

**Stage 1 — Create the account.** Open the sign-up page, enter an email address and a password, and verify the email.

**Stage 2 — Set the account up.** R2 has to be switched on before it issues keys: in the dashboard open **Storage &
databases → R2** and follow **Get started / Purchase R2**; Cloudflare asks for a payment method even though R2 has a free
monthly allowance (see the R2 pricing page for the current limits). Your **Account ID** is in the dashboard URL
(`dash.cloudflare.com/<ACCOUNT_ID>/…`) and on the R2 overview page.

**Stage 3 — Create the database.** **R2 → Create bucket.** A name (lowercase letters, digits and hyphens), a location
(*Automatic* is fine) and the *Standard* storage class. Keep the bucket **private** — do not enable the public URL.

**Stage 4 — Set the database up.** Nothing else on the bucket. Leave the *jurisdiction* at its default unless you need the
EU or FedRAMP one — those buckets use a different endpoint, which you would then pass as `endpoint`.

**Stage 5 — Connect.** R2's S3 endpoint is `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`; the adapter builds it from
`accountId`. The R2 overview page and the token confirmation page both show it.

**Stage 6 — Get the key.** **R2 → Manage** (next to *API Tokens* in the *Account Details* box) → **Create Account API
token** (or *Create User API token*) → give it a name → permission **Object Read & Write** → under *Specify bucket(s)*
choose your bucket → **Create API Token**. Copy the **Access Key ID** and the **Secret Access Key** — the secret is shown
only once. (The long *Token value* on that page is not what the adapter uses.)

```ts
const bucket = await useR2AuthState({
	bucket: 'my-bot-auth',
	accountId: process.env.R2_ACCOUNT_ID,
	accessKeyId: process.env.R2_ACCESS_KEY_ID,
	secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
	session: 'bot-1'
})

const db = await useR2DbAuthState({
	bucket: 'my-bot-auth',
	accountId: process.env.R2_ACCOUNT_ID,
	accessKeyId: process.env.R2_ACCESS_KEY_ID,
	secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
	session: 'bot-1'
})
```

Any other S3-compatible service (Backblaze B2, MinIO, Wasabi) follows the same six stages with its own console; pass its
address as `endpoint` instead of `accountId`.

### Cloudflare D1 (`useD1AuthState`)

Website: [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) · Docs:
[developers.cloudflare.com/d1](https://developers.cloudflare.com/d1/)

No peer dependency: the adapter talks to Cloudflare's REST API with the global `fetch`.

**Stage 1 — Create the account.** As for R2: sign up on Cloudflare and verify the email.

**Stage 2 — Set the account up.** Nothing to buy: D1 is on the Free and Paid plans. Note your **Account ID** (the dashboard
URL `dash.cloudflare.com/<ACCOUNT_ID>/…`, or the account's overview page) → `CLOUDFLARE_ACCOUNT_ID`.

**Stage 3 — Create the database.** **Storage & Databases → D1 SQL Database → Create Database**, give it a name
(`baileys-auth`) and press **Create**. In a terminal the same is `npx wrangler@latest d1 create baileys-auth`, which prints
the database id.

**Stage 4 — Set the database up.** Nothing: the adapter creates its `baileys_auth` table on first use.

**Stage 5 — Connect.** Over REST the adapter calls
`https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/d1/database/<DATABASE_ID>/query`; it needs the account id, the
database id and a token. (Inside a Cloudflare Worker you skip all three and pass the `env.DB` binding instead.)

**Stage 6 — Get the database id and the token.**

- **Database id** — a UUID shown on the database's page in **D1 SQL Database**, and in the output of
  `wrangler d1 create` / `wrangler d1 list` → `D1_DATABASE_ID`.
- **API token** — open [dash.cloudflare.com/profile/api-tokens](https://dash.cloudflare.com/profile/api-tokens) →
  **Create Token** → **Create Custom Token** → permission **Account → D1 → Edit**, account resources **Include → your
  account** → **Continue to summary → Create Token**. Copy the token now; it is shown once → `CLOUDFLARE_API_TOKEN`.

```ts
const auth = await useD1AuthState({
	accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
	databaseId: process.env.D1_DATABASE_ID,
	apiToken: process.env.CLOUDFLARE_API_TOKEN,
	session: 'bot-1'
})
```

### Adapters that need no credentials

| adapter | what it needs |
|---|---|
| `useMultiFileAuthState(folder)` | a writable folder |
| `useSingleFileAuthState(file)` | a writable file |
| `useSingleFileAuthStateLegacy(file)` | a writable file (the old JSON layout) |
| `useSqliteAuthState({ dbPath })`, `useSqliteAuthState2`, `useSqliteAuthStateBaileys` | a writable file path (`better-sqlite3` ships with the package) |
| `useNedbAuthState({ filename })` | a file path, or `{ inMemory: true }`, or a datastore you created (`@seald-io/nedb` ships with the package) |
| `useTursoAuthState({ path })` | a local libSQL file path |
| `useCacheManagerAuthState(store)` | a `cache-manager` store you already created |
| `useMongoFileAuthState(collection)` | a Mongo collection you already opened |

`session` is optional everywhere and only changes where the records live (`<folder>/<session>` for the file adapters, a
prefix or table suffix for the databases), so several bots can share one backend.

## Firebase Data Connect (`useFirebaseDataConnectAuthState`)

Data Connect is Firebase's GraphQL layer over Cloud SQL (Postgres), so there is no key/value API: define the table in
your connector schema and let Data Connect generate the GraphQL type.

```graphql
type BaileysAuth @table(name: "baileys_auth", key: [{ field: "type" }, { field: "id" }]) {
  type: String!
  id: String!
  value: String!
}
```

```ts
const auth = await useFirebaseDataConnectAuthState({
  endpoint:
    'https://firebasedataconnect.googleapis.com/v1/projects/<project>/locations/<region>/services/<service>/connectors/<connector>',
  accessToken: async () => (await credential.getAccessToken()).access_token
})
```

1. **Enable Data Connect** in the Firebase console → **Build → Data Connect**, create a service and a connector.
2. **Add the schema** above to `dataconnect/schema/schema.gql`, then run `firebase dataconnect:sql:migrate` (or
   `firebase dataconnect:sql:diff` first) to create the table.
3. **Deploy** with `firebase deploy --only dataconnect`; the endpoint above is shown on the connector's page.
4. **Token**: any Google OAuth2 access token — `firebase-admin`'s credential, `google-auth-library`, or a
   service-account exchange. Pass `authorizedFetch` instead if you already have an authenticated `fetch`.
5. The generated operation names are used by default (`<table>_upsert`, `<table>_delete`, `<table>_deleteMany`); pass
   `operations` to point at the connector's own names if your schema differs.
