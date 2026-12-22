# Lasagna Lending

A small loan application and account portal built with Next.js, TypeScript, SQLite, and encrypted cookie sessions.

## Setup and run

Requires Node.js 22.13 or newer and npm.

```sh
npm ci
cp .env.example .env.local
```

In `.env.local`, set `SESSION_SECRET` to a random value of at least 32 characters. You can generate one with `openssl rand -base64 48`. Keep `APP_ORIGIN=http://localhost:3000` for local use.

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```sh
npm run build
npm start
```

The app creates `lasagna-lending.db` in the project root on its first database access. Stop the server and delete that file, plus any `lasagna-lending.db-wal` or `lasagna-lending.db-shm` sidecar files, to reset all local data.
