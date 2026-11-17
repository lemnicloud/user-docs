---
title: Pocket ID
---

Pocket ID is an OpenID Connect and OAuth 2.0 provider that lets users sign in with passkeys. It is a public web service. The image is FreeBSD 15.1; when it is built, the setup script installs the latest `pocket-id_freebsd_amd64` release, so the catalog does not pin a Pocket ID version. The default port is 1411.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## Environment

You must set `ENCRYPTION_KEY` as a [secret](../secrets.md). It must be at least 16 bytes; the catalog description suggests `openssl rand -base64 32`. The value is immutable after create. `DB_CONNECTION_STRING` defaults to the SQLite file `/srv/data/pocket-id.db` and can be a `postgresql://` URL instead. The image includes a PostgreSQL client for that case.

| Variable | Value |
| --- | --- |
| `ENCRYPTION_KEY` | required secret, immutable |
| `DB_CONNECTION_STRING` | `/srv/data/pocket-id.db` by default; SQLite path or `postgresql://` |
| `TRUST_PROXY` | `true` |
| `UPLOAD_PATH` | `/srv/data/uploads` |

The create form fills port 1411. The Actions setup probe uses `PORT`, or 1411 if `PORT` is unset.

## First run

After create, **Finish setting up Pocket ID** appears as a post-install step and stays in [Actions](actions.md). It is a message link to `/setup` on the service's public hostname, not a form. Open it and create the first administrator in Pocket ID itself. Continue in the console only marks the instructions acknowledged; it does not prove Pocket ID is configured. The link is not an Action run and creates no activity event.

## Connect from another service

Use the public URL for browser sign-in. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can use `<service>.<network>.internal:1411`.

## Actions

- **Finish setting up Pocket ID** (`setup.open`) — post-install message that opens `/setup`. There is no invoke body and no password field.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../snapshots.md) to keep the SQLite database (or point `DB_CONNECTION_STRING` at a PostgreSQL service you back up separately) and uploads under `UPLOAD_PATH`.
