---
title: Pocket ID
---

Pocket ID is an OpenID Connect and OAuth 2.0 provider that lets users sign in with passkeys. This application is the latest Pocket ID. It is a public web service on port 1411.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## Environment

You must set `ENCRYPTION_KEY` as a [secret](../secrets.md). It must be at least 16 bytes. The value is immutable after create. `openssl rand -base64 32` is a typical way to generate one. Or just try randomly mashing your keyboard. `DB_CONNECTION_STRING` defaults to the SQLite file `/srv/data/pocket-id.db` and can be a `postgresql://` URL instead. A PostgreSQL client is available if you use that.

| Variable | Value |
| --- | --- |
| `ENCRYPTION_KEY` | required secret, immutable |
| `DB_CONNECTION_STRING` | `/srv/data/pocket-id.db` by default; SQLite path or `postgresql://` |
| `TRUST_PROXY` | `true` |
| `UPLOAD_PATH` | `/srv/data/uploads` |

The create form fills port 1411. The Actions setup probe uses `PORT`, or 1411 if `PORT` is unset.

## First run

After create, **Finish setting up Pocket ID** appears and stays in [Actions](actions.md). It is a link labelled **Open Pocket ID setup** that opens `/setup` on the service's public hostname, not a form. Open it and create the first administrator in Pocket ID itself. Continue in the console only marks the instructions acknowledged; it does not prove Pocket ID is configured. The link is not an Action run and creates no activity event.

## Connect from another service

Use the public URL for browser sign-in. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can use `<service>.<network>.internal:1411`.

## Actions

- **Finish setting up Pocket ID** — appears after create. The **Open Pocket ID setup** link opens `/setup`. There is no form and no password field.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../snapshots.md) to keep the SQLite database (or point `DB_CONNECTION_STRING` at a PostgreSQL service you back up separately) and uploads under `UPLOAD_PATH`.
